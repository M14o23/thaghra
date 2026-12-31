#!/usr/bin/env python3
"""Build the full CVE repository index from the public NVD yearly feeds.

Usage:  python tools/build_index.py            -> all years (first run, slow)
        python tools/build_index.py 2026 2027  -> only these years (daily run)

Writes:
  data/index/<year>/<mm>.json   compact rows for every CVE published that month
  data/index/meta.json     years, counts, build time
  data/stats.json          top vendors / products, counts per year and severity
  data/vendors.json        vendor -> products (for the "My products" picker)
  data/cache/<year>.json   per-year counters, so a daily run only redoes one year

Only the Python standard library and curl are used.
"""
import collections
import datetime
import gzip
import json
import os
import subprocess
import sys
import tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IDX = os.path.join(ROOT, "data", "index")
CACHE = os.path.join(ROOT, "data", "cache")
FEED = "https://nvd.nist.gov/feeds/json/cve/2.0/nvdcve-2.0-%d.json.gz"
FIRST_YEAR = 2002


def download(year, dest):
    for attempt in range(3):
        r = subprocess.run(["curl", "-sS", "-L", "--fail", "--max-time", "600", "-o", dest, FEED % year])
        if r.returncode == 0 and os.path.getsize(dest) > 1000:
            return True
    return False


def records(path):
    """Yield CVE objects one by one without building the whole list in memory."""
    with gzip.open(path, "rt", encoding="utf-8") as f:
        text = f.read()
    dec = json.JSONDecoder()
    i = text.find('"vulnerabilities"')
    i = text.find("[", i) + 1
    n = len(text)
    while i < n:
        while i < n and text[i] in " \r\n\t,":
            i += 1
        if i >= n or text[i] == "]":
            break
        obj, i = dec.raw_decode(text, i)
        yield obj.get("cve") or {}


def score_of(metrics):
    for key in ("cvssMetricV31", "cvssMetricV40", "cvssMetricV30", "cvssMetricV2"):
        arr = metrics.get(key) or []
        arr = sorted(arr, key=lambda m: m.get("type") != "Primary")
        for m in arr:
            s = (m.get("cvssData") or {}).get("baseScore")
            if s is not None:
                return float(s)
    return None


def slug(s):
    return "_".join(str(s).strip().lower().split())


def pairs_of(cve):
    out = []
    for conf in cve.get("configurations") or []:
        for node in conf.get("nodes") or []:
            for m in node.get("cpeMatch") or []:
                if not m.get("vulnerable"):
                    continue
                p = (m.get("criteria") or "").split(":")
                if len(p) > 4 and p[3] not in ("*", "-") and p[4] not in ("*", "-"):
                    vp = p[3] + ":" + p[4]
                    if vp not in out:
                        out.append(vp)
    if not out:
        for a in cve.get("affected") or []:
            for d in a.get("affectedData") or []:
                v, p = slug(d.get("vendor", "")), slug(d.get("product", ""))
                if v and p and v != "n/a" and p != "n/a" and len(v) < 60 and len(p) < 80:
                    vp = v + ":" + p
                    if vp not in out:
                        out.append(vp)
    return out


def sev_of(s):
    if s is None:
        return "none"
    return "critical" if s >= 9 else "high" if s >= 7 else "medium" if s >= 4 else "low"


def build_year(year, tmpdir):
    gz = os.path.join(tmpdir, "%d.json.gz" % year)
    if not download(year, gz):
        print("  %d: download failed, keeping old files" % year, flush=True)
        return False
    rows, vend, prod, sev = [], collections.Counter(), collections.Counter(), collections.Counter()
    byv = collections.defaultdict(list)
    for cve in records(gz):
        if cve.get("vulnStatus") == "Rejected" or not cve.get("id"):
            continue
        desc = ""
        for d in cve.get("descriptions") or []:
            if d.get("lang") == "en":
                desc = " ".join((d.get("value") or "").split())
                break
        s = score_of(cve.get("metrics") or {})
        pairs = pairs_of(cve)
        rows.append([cve["id"], s, (cve.get("published") or "")[:10], desc[:150], "|".join(pairs[:6])])
        sev[sev_of(s)] += 1
        mine = collections.defaultdict(list)
        for p in pairs:
            v, name = p.split(":", 1)
            mine[v].append(name)
        for v, names in mine.items():
            vend[v] += 1
            byv[v].append([cve["id"], s, (cve.get("published") or "")[:10], "|".join(names[:40])])
        for p in pairs:
            prod[p] += 1
    os.remove(gz)
    rows.sort(key=lambda r: (r[2], r[0]), reverse=True)
    months = write_months(year, rows)
    write(os.path.join(CACHE, "%d.json" % year), {"count": len(rows), "months": months, "sev": sev, "vend": vend, "prod": prod})
    write(os.path.join(CACHE, "%d.v.json" % year), byv)
    print("  %d: %d CVEs" % (year, len(rows)), flush=True)
    return True


def write_months(year, rows):
    """One file per month keeps each download small: data/index/<year>/<mm>.json"""
    ydir = os.path.join(IDX, str(year))
    os.makedirs(ydir, exist_ok=True)
    by = collections.defaultdict(list)
    for r in rows:
        by[r[2][5:7] or "01"].append(r)
    for m, part in by.items():
        write(os.path.join(ydir, m + ".json"), part)
    return {m: len(part) for m, part in sorted(by.items())}


def write(path, obj):
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(obj, f, ensure_ascii=False, separators=(",", ":"))
    os.replace(tmp, path)


def aggregate():
    years, vend, prod, total = [], collections.Counter(), collections.Counter(), 0
    for name in sorted(os.listdir(CACHE)):
        if not name[:4].isdigit() or name.endswith(".v.json"):
            continue
        with open(os.path.join(CACHE, name), encoding="utf-8") as f:
            c = json.load(f)
        years.append({"year": int(name[:4]), "count": c["count"], "months": c.get("months", {}), "sev": c["sev"]})
        total += c["count"]
        vend.update(c["vend"])
        prod.update(c["prod"])
    if "linux:linux" in prod:  # the same product under two names in the feed
        prod["linux:linux_kernel"] += prod.pop("linux:linux")
    now = datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    write(os.path.join(IDX, "meta.json"), {"generated": now, "total": total, "years": years, "source": "NVD yearly JSON feeds"})
    write(os.path.join(ROOT, "data", "stats.json"), {
        "generated": now, "total": total, "years": years,
        "vendors": vend.most_common(40),
        "products": prod.most_common(40),
    })
    by_vendor = collections.defaultdict(list)
    for vp, n in prod.items():
        v, p = vp.split(":", 1)
        by_vendor[v].append((p, n))
    picker = []
    for v, n in vend.most_common():
        if n < 5:
            break
        ps = sorted(by_vendor.get(v, []), key=lambda x: -x[1])[:250]
        picker.append([v, n, ps])
    write(os.path.join(ROOT, "data", "vendors.json"), picker)
    print("total %d CVEs, %d vendors in picker" % (total, len(picker)), flush=True)


def vendor_files():
    """data/v/<n>.json: every CVE of vendor number n in data/vendors.json, newest first."""
    with open(os.path.join(ROOT, "data", "vendors.json"), encoding="utf-8") as f:
        number = {v[0]: i for i, v in enumerate(json.load(f))}
    rows = collections.defaultdict(list)
    for name in sorted(os.listdir(CACHE)):
        if name.endswith(".v.json"):
            with open(os.path.join(CACHE, name), encoding="utf-8") as f:
                for v, part in json.load(f).items():
                    if v in number:
                        rows[v].extend(part)
    out = os.path.join(ROOT, "data", "v")
    os.makedirs(out, exist_ok=True)
    for v, part in rows.items():
        part.sort(key=lambda r: (r[2], r[0]), reverse=True)
        write(os.path.join(out, "%d.json" % number[v]), part)
    print("vendor files: %d" % len(rows), flush=True)


def main():
    os.makedirs(IDX, exist_ok=True)
    os.makedirs(CACHE, exist_ok=True)
    this_year = datetime.date.today().year
    years = [int(a) for a in sys.argv[1:]] or list(range(this_year, FIRST_YEAR - 1, -1))
    with tempfile.TemporaryDirectory() as tmp:
        for y in years:
            if FIRST_YEAR <= y <= this_year:
                build_year(y, tmp)
                aggregate()
    vendor_files()


if __name__ == "__main__":
    main()
