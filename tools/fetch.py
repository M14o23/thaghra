"""Thaghra data refresh.

Pulls the newest entries of the CISA KEV catalog and enriches each one from
public sources only:
  - CISA KEV feed        : exploitation status, deadline, required action, ransomware use
  - CVE.org record (CNA) : description, affected / fixed versions, vendor solutions and workarounds, CVSS, CWE
  - CISA Vulnrichment    : SSVC decision points, fallback CVSS
  - FIRST EPSS           : exploitation probability
  - Saudi NCA (cert)     : public security alerts, matched to a CVE by the vendor advisory link or the CVE id

Writes data/cves.json, which the site reads. Standard library + curl only.
Usage:  python tools/fetch.py [count]
"""
import html, json, re, subprocess, sys, time
from datetime import datetime, timezone
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
RAW = DATA / "raw"
KEV_URL = "https://www.cisa.gov/sites/default/files/feeds/known_exploited_vulnerabilities.json"
CVE_URL = "https://cveawg.mitre.org/api/cve/"
EPSS_URL = "https://api.first.org/data/v1/epss?cve="
UA = "thaghra-fetch/0.1"


def get(url, tries=3):
    for n in range(tries):
        r = subprocess.run(["curl", "-sS", "-L", "--max-time", "40", "-A", UA, url],
                           capture_output=True)
        if r.returncode == 0 and r.stdout:
            try:
                return json.loads(r.stdout.decode("utf-8", "replace"))
            except ValueError:
                pass
        time.sleep(1.5 * (n + 1))
    return None


NCA_LIST = "https://nca.gov.sa/en/cert/"
NCA_BACKFILL = 12  # detail pages fetched per run at most, to stay polite
NCA_KEEP = 4000


def get_text(url):
    r = subprocess.run(["curl", "-sS", "-L", "--max-time", "40", "-A", UA, url], capture_output=True)
    return r.stdout.decode("utf-8", "replace") if r.returncode == 0 else ""


def nca_objects(page):
    """Alert objects embedded in an nca.gov.sa/cert page (Next.js payload)."""
    txt = ""
    for c in re.findall(r'self\.__next_f\.push\(\[1,"((?:[^"\\]|\\.)*)"\]\)', page):
        try:
            txt += json.loads('"' + c + '"')
        except ValueError:
            pass
    dec, out = json.JSONDecoder(), {}
    for m in re.finditer(r'\{"id":\d+,"warningNumber"', txt):
        try:
            o = dec.raw_decode(txt[m.start():])[0]
            out[o["id"]] = o
        except ValueError:
            pass
    return out


def strip(h):
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", h or ""))).strip()


def nca_slim(o):
    blob = " ".join(str(o.get(k) or "") for k in ("bodyEn", "preventiveMeasuresEn", "threatsEn", "bodyAr", "preventiveMeasuresAr"))
    urls = []
    for u in re.findall(r'href="(https?://[^"]+)"', blob):
        u = html.unescape(u)
        if u not in urls:
            urls.append(u)
    cves = sorted({"CVE-%s-%s" % m for m in re.findall(r"CVE[-_](\d{4})[-_](\d{4,})", blob, flags=re.I)})
    return {
        "id": o["id"], "number": o.get("warningNumber", ""), "date": (o.get("warningDate") or "")[:10],
        "severity": o.get("severityLevel") or "", "vendor": ((o.get("vendor") or {}).get("nameEn") or "").strip(),
        "title_en": o.get("titleEn") or "", "title_ar": o.get("titleAr") or "",
        "body_en": strip(o.get("bodyEn")), "body_ar": strip(o.get("bodyAr")),
        "advice_en": strip(o.get("preventiveMeasuresEn")), "advice_ar": strip(o.get("preventiveMeasuresAr")),
        "urls": urls, "cves": cves,
    }


def nca_refresh():
    path = DATA / "nca.json"
    known = {}
    if path.exists():
        try:
            known = {a["id"]: a for a in json.loads(path.read_text(encoding="utf-8"))["alerts"]}
        except (ValueError, KeyError):
            known = {}
    found = nca_objects(get_text(NCA_LIST))
    if found:
        newest = max(found)
        found.update(nca_objects(get_text(f"{NCA_LIST}{newest}/")))
        missing = [i for i in range(newest, (max(known) if known else newest - NCA_BACKFILL), -1) if i not in known and i not in found]
        for i in missing[:NCA_BACKFILL]:
            found.update(nca_objects(get_text(f"{NCA_LIST}{i}/")))
            time.sleep(0.8)
    else:
        print("NCA alerts page unreachable, using the cached copy")
    for i, o in found.items():
        known[i] = nca_slim(o)
    alerts = sorted(known.values(), key=lambda a: a["id"], reverse=True)[:NCA_KEEP]
    path.write_text(json.dumps({"source": NCA_LIST, "alerts": alerts}, ensure_ascii=False, indent=1), encoding="utf-8")
    print("NCA alerts on file:", len(alerts))
    return alerts


def nca_backfill(pages):
    """One-off: walk backwards from the oldest alert on file. python tools/fetch.py --nca-back 500"""
    path = DATA / "nca.json"
    known = {a["id"]: a for a in json.loads(path.read_text(encoding="utf-8"))["alerts"]}
    i, done, misses = min(known) - 1, 0, 0
    while done < pages and i > 0 and misses < 25:
        if i not in known:
            objs = nca_objects(get_text(f"{NCA_LIST}{i}/"))
            done += 1
            if i in objs:
                known[i] = nca_slim(objs[i]); misses = 0
            else:
                misses += 1
            if done % 25 == 0:
                alerts = sorted(known.values(), key=lambda a: a["id"], reverse=True)[:NCA_KEEP]
                tmp = path.with_suffix(".tmp")
                tmp.write_text(json.dumps({"source": NCA_LIST, "alerts": alerts}, ensure_ascii=False, indent=1), encoding="utf-8")
                tmp.replace(path)
                print(f"backfill: {done} pages, {len(alerts)} alerts, oldest {alerts[-1]['date']}", flush=True)
            time.sleep(0.7)
        i -= 1
    alerts = sorted(known.values(), key=lambda a: a["id"], reverse=True)[:NCA_KEEP]
    path.write_text(json.dumps({"source": NCA_LIST, "alerts": alerts}, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"backfill finished: {len(alerts)} alerts, oldest {alerts[-1]['date']}", flush=True)


def norm_url(u):
    u = re.sub(r"[?#].*$", "", u.strip().lower())
    return re.sub(r"^https?://(www\.)?", "", u).rstrip("/")


def nca_match(item, alerts):
    mine = {norm_url(u) for u in item.get("vendor_advisories", [])} | {norm_url(r["url"]) for r in item.get("references", [])}
    vend = item["vendor"].lower()
    out = []
    for a in alerts:
        how = ""
        if item["id"] in a["cves"]:
            how = "cve"
        elif any(norm_url(u) in mine for u in a["urls"]):
            how = "advisory"
        if how:
            out.append({k: a[k] for k in ("id", "number", "date", "severity", "title_en", "title_ar", "body_en", "body_ar", "advice_en", "advice_ar", "urls")} | {"match": how})
    return out[:4]


def en(items, key="value"):
    for it in items or []:
        if it.get("lang", "en").lower().startswith("en") and it.get(key):
            return it[key].strip()
    return ""


def texts(items):
    out = []
    for it in items or []:
        v = (it.get("value") or "").strip()
        if v and it.get("lang", "en").lower().startswith("en"):
            out.append(re.sub(r"[ \t]+", " ", v))
    return out


def cvss_from(metrics):
    best = None
    for m in metrics or []:
        for k in ("cvssV4_0", "cvssV3_1", "cvssV3_0", "cvssV2_0"):
            c = m.get(k)
            if c and c.get("baseScore") is not None:
                cand = {"version": c.get("version", k[5:].replace("_", ".")),
                        "score": c["baseScore"],
                        "severity": (c.get("baseSeverity") or "").upper(),
                        "vector": c.get("vectorString", "")}
                if best is None:
                    best = cand
    return best


def severity(score):
    if score is None: return ""
    return "CRITICAL" if score >= 9 else "HIGH" if score >= 7 else "MEDIUM" if score >= 4 else "LOW"


def affected(cna):
    rows, fixed = [], []
    for a in cna.get("affected") or []:
        name = " ".join(x for x in [a.get("vendor"), a.get("product")] if x and x != "n/a")
        if a.get("product", "").lower().startswith((a.get("vendor") or "~").lower()):
            name = a.get("product")
        for v in a.get("versions") or []:
            if v.get("status") != "affected":
                continue  # an "unaffected" version is not always the fixed one, so only lessThan counts
            ver = v.get("version", "")
            fx = v.get("lessThan") or ""
            le = v.get("lessThanOrEqual") or ""
            if fx and fx not in ("*", "unspecified"):
                rng, fix = f"{ver} before {fx}" if ver not in ("0", "unspecified", "") else f"before {fx}", fx
            elif le:
                rng, fix = f"{ver} through {le}" if ver not in ("0", "") else f"through {le}", ""
            else:
                rng, fix = ver, ""
            rows.append({"product": name, "range": rng, "fixed": fix})
            if fix:
                fixed.append(f"{name} {fix}")
    seen, uniq = set(), []
    for f in fixed:
        if f not in seen:
            seen.add(f); uniq.append(f)
    return rows[:40], uniq[:20]


def ssvc(adps):
    for a in adps or []:
        for m in a.get("metrics") or []:
            o = m.get("other") or {}
            if o.get("type") == "ssvc":
                out = {}
                for opt in (o.get("content") or {}).get("options") or []:
                    out.update(opt)
                return out
    return {}


def build(kev_item, old=None, cached=False):
    cid = kev_item["cveID"]
    raw = RAW / f"{cid}.json"
    rec = {}
    if cached and raw.exists():
        try:
            rec = json.loads(raw.read_text(encoding="utf-8"))
        except ValueError:
            rec = {}
    if not rec.get("containers"):
        rec = get(CVE_URL + cid) or {}
        if rec.get("containers"):
            raw.write_text(json.dumps(rec), encoding="utf-8")
    if not rec.get("containers") and old:
        print("   record unreachable, keeping previous data for", cid)
        return old
    c = rec.get("containers") or {}
    cna = c.get("cna") or {}
    adps = c.get("adp") or []
    meta = rec.get("cveMetadata") or {}
    cv = cvss_from(cna.get("metrics"))
    cv_src = "CNA"
    if not cv:
        for a in adps:
            cv = cvss_from(a.get("metrics"))
            if cv:
                cv_src = a.get("title") or "ADP"; break
    if cv and not cv["severity"]:
        cv["severity"] = severity(cv["score"])
    if cv:
        cv["source"] = cv_src
    rows, fixed = affected(cna)
    cwes = []
    for p in cna.get("problemTypes") or []:
        for d in p.get("descriptions") or []:
            if d.get("cweId"):
                name = re.sub(r"^CWE-\d+:?\s*", "", d.get("description", "")).strip()
                cwes.append({"id": d["cweId"], "name": name})
    refs = []
    for r in (cna.get("references") or []):
        if r.get("url"):
            refs.append({"url": r["url"], "tags": r.get("tags") or []})
    notes = [u.strip() for u in re.split(r"[;\s]+", kev_item.get("notes", "")) if u.strip().startswith("http")]
    vendor_urls = [u for u in notes if "nvd.nist.gov" not in u and "cisa.gov" not in u]
    return {
        "id": cid,
        "vendor": kev_item.get("vendorProject", ""),
        "product": kev_item.get("product", ""),
        "name": kev_item.get("vulnerabilityName", ""),
        "title": cna.get("title") or "",
        "summary": kev_item.get("shortDescription", ""),
        "description": en(cna.get("descriptions")),
        "published": (meta.get("datePublished") or "")[:10],
        "updated": (meta.get("dateUpdated") or "")[:10],
        "assigner": meta.get("assignerShortName", ""),
        "cvss": cv,
        "cwe": cwes,
        "kev": {
            "added": kev_item.get("dateAdded", ""),
            "due": kev_item.get("dueDate", ""),
            "ransomware": kev_item.get("knownRansomwareCampaignUse", "Unknown"),
            "action": re.sub(r"[^\x20-\x7e]+", "'", kev_item.get("requiredAction", "")),
        },
        "ssvc": ssvc(adps),
        "affected": rows,
        "fixed": fixed,
        "solutions": texts(cna.get("solutions")),
        "workarounds": texts(cna.get("workarounds")),
        "vendor_advisories": vendor_urls or [r["url"] for r in refs if "vendor-advisory" in r["tags"]][:3],
        "references": refs[:12],
    }


def brief(it):
    """Short row for the home list. The full details load when the CVE is opened."""
    cv = it.get("cvss")
    return {
        "id": it["id"], "vendor": it["vendor"], "product": it["product"], "name": it["name"], "title": it["title"],
        "summary": (it["summary"] or it["description"])[:240],
        "cvss": {"score": cv["score"], "severity": cv["severity"], "vector": cv.get("vector", "")} if cv else None,
        "epss": it.get("epss"),
        "kev": {"added": it["kev"]["added"], "ransomware": it["kev"]["ransomware"]},
        "fixed": it["fixed"][:1], "solutions": it["solutions"][:1] and [1],
        "nca": [1] if it.get("nca") else [],
        "brief": True,
    }


def epss_for(items):
    for i in range(0, len(items), 80):
        part = items[i:i + 80]
        ep = get(EPSS_URL + ",".join(x["id"] for x in part)) or {}
        scores = {d["cve"]: d for d in ep.get("data") or []}
        for it in part:
            sc = scores.get(it["id"])
            if sc:
                it["epss"] = {"score": float(sc["epss"]), "percentile": float(sc["percentile"]), "date": sc.get("date", "")}
            elif "epss" not in it:
                it["epss"] = None


SITE = "https://m14o23.github.io/thaghra/"


def feed(items):
    """feed.xml: the newest exploited CVEs as an RSS feed."""
    def x(t):
        return html.escape(t or "", quote=False)
    rows = []
    for it in items:
        d = datetime.strptime(it["kev"]["added"], "%Y-%m-%d").strftime("%a, %d %b %Y 00:00:00 +0000")
        link = SITE + "#/cve/" + it["id"]
        rows.append("<item><title>%s</title><link>%s</link><guid isPermaLink=\"false\">%s</guid><pubDate>%s</pubDate><description>%s</description></item>"
                    % (x("%s · %s %s" % (it["id"], it["vendor"], it["product"])), link, it["id"], d, x(it["summary"] or it["description"])))
    body = ("<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<rss version=\"2.0\"><channel><title>Thaghra · newest exploited CVEs</title><link>%s</link>"
            "<description>Vulnerabilities that attackers started using, with the fix.</description><language>en</language>\n%s\n</channel></rss>\n") % (SITE, "\n".join(rows))
    (DATA.parent / "feed.xml").write_text(body, encoding="utf-8")


def main():
    if len(sys.argv) > 2 and sys.argv[1] == "--nca-back":
        return nca_backfill(int(sys.argv[2]))
    count = int(sys.argv[1]) if len(sys.argv) > 1 else 40
    RAW.mkdir(parents=True, exist_ok=True)
    kev = get(KEV_URL)
    if kev and kev.get("vulnerabilities"):
        (DATA / "kev.json").write_text(json.dumps(kev), encoding="utf-8")
    else:
        print("KEV feed unreachable, using the cached copy")
        kev = json.loads((DATA / "kev.json").read_text(encoding="utf-8"))
    vulns = kev["vulnerabilities"]
    newest = sorted(vulns, key=lambda v: (v["dateAdded"], v["cveID"]), reverse=True)[:count]
    out_path = DATA / "cves.json"
    prev = {}
    if out_path.exists():
        try:
            prev = {x["id"]: x for x in json.loads(out_path.read_text(encoding="utf-8"))["items"]}
        except (ValueError, KeyError):
            prev = {}
    items = []
    for i, k in enumerate(newest, 1):
        items.append(build(k, prev.get(k["cveID"])))
        print(f"{i:>3}/{len(newest)} {k['cveID']}")
        time.sleep(0.25)
    epss_for(items)
    try:
        alerts = nca_refresh()
    except Exception as e:  # never let the NCA step break the main refresh
        print("NCA step failed:", e)
        alerts = []
    for it in items:
        if alerts or "nca" not in it:
            it["nca"] = nca_match(it, alerts)
    today = datetime.now(timezone.utc).date().isoformat()
    month, year = today[:7], today[:4]
    out = {
        "generated": datetime.now(timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
        "kev_version": kev.get("catalogVersion", ""),
        "stats": {
            "kev_total": len(vulns),
            "added_month": sum(1 for v in vulns if v["dateAdded"].startswith(month)),
            "added_year": sum(1 for v in vulns if v["dateAdded"].startswith(year)),
            "ransomware": sum(1 for v in vulns if v.get("knownRansomwareCampaignUse") == "Known"),
            "nca_alerts": len(alerts),
        },
        "items": items,
    }
    tmp = out_path.with_suffix(".tmp")
    tmp.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    tmp.replace(out_path)
    print("wrote data/cves.json:", len(items), "CVEs")
    feed(items)
    # every other exploited CVE, as short rows (records are cached in data/raw after the first run)
    have = {x["id"] for x in items}
    rest = sorted((v for v in vulns if v["cveID"] not in have), key=lambda v: (v["dateAdded"], v["cveID"]), reverse=True)
    with ThreadPoolExecutor(6) as ex:
        older = list(ex.map(lambda k: build(k, None, True), rest))
    epss_for(older)
    for it in older:
        it["nca"] = nca_match(it, alerts)
    lp = DATA / "kevlist.json"
    tmp = lp.with_suffix(".tmp")
    tmp.write_text(json.dumps([brief(x) for x in older], ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
    tmp.replace(lp)
    print("wrote data/kevlist.json:", len(older), "CVEs")


if __name__ == "__main__":
    main()
