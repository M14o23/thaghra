# Thaghra · ثغرة

I built Thaghra because I was tired of opening five tabs for every new vulnerability: one to see if it is being exploited, one for the fixed version, one for the vendor advisory, one to check whether the Saudi NCA warned about it, and one to work out what to tell management.

Thaghra puts that on one page.

Live: https://m14o23.github.io/thaghra/

![Thaghra home page](docs/screenshot.png)

## What it does

- **Exploited CVEs and public exploits.** Vulnerabilities attackers are using, or whose exploit code is public, each with the fixed version, the vendor's solution and workaround, and what to do until you update.
- **All CVEs.** Every published CVE since 2002, searchable by number, vendor, product or keyword.
- **My products.** Pick what you run and see only the CVEs that affect you. The list stays in your browser.
- **Management report.** One click gives a printable report: priority, required action and a preliminary estimate of the impact (restart, downtime, suggested window).
- **Saudi context.** Matching NCA alerts and the related ECC-2:2024 controls next to each step.
- **Statistics.** Products and vendors with the most CVEs, and CVEs per year.
- **CSV export and RSS** for the lists you care about.
- English by default, Arabic one click away.

## Run it locally

You need Python 3 and curl. Nothing else.

```
python tools/fetch.py            # latest exploited CVEs and NCA alerts
python tools/build_index.py      # full CVE index, first run takes a few minutes
python tools/exploits.py         # public exploit references
python -m http.server 5700
```

Then open http://localhost:5700

To refresh every day on Windows, schedule `run-update.ps1`.

## Things to know

- The "preliminary expected impact" and the priority are my own rules of thumb. They are written out in the report. Always read the vendor advisory before touching production.
- The link between mitigation steps and ECC controls is my mapping, not an official NCA classification.
- This is a personal project, not an official service.

## Author

Mohammed Alharthi · [LinkedIn](https://www.linkedin.com/in/mohammed-t-alharthi/)

MIT licence.
