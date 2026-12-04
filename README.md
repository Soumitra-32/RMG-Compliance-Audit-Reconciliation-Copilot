# RMG Compliance & Audit Reconciliation Copilot

**An automated pre-audit engine for Bangladeshi garment factories. Not a chatbot.**

Factories upload attendance and payroll CSVs plus scanned compliance certificates. The system reconciles them against the Bangladesh Labour Act and buyer requirements, then returns a live **Audit Readiness Score**, **row-level red flags** and a downloadable **Remediation PDF**, *before* a DIFE inspector or buyer auditor arrives.

> **Track:** Industry & Enterprise Automation (Track 2.5) · **Submission:** Round 1 (static mockup + documentation only)
> **SDG:** Target 8.8 (protect labour rights, promote safe and secure working environments)

| Item | Link |
|---|---|
| Live frontend mockup | **ADD DEPLOYED URL HERE (Vercel / Netlify / GitHub Pages / Figma)** |
| Pitch deck | [`docs/pitch-deck.pdf`](docs/pitch-deck.pdf) |
| Market research | [`docs/market-research.md`](docs/market-research.md) |
| Architecture & feasibility | [`docs/architecture.md`](docs/architecture.md) |
| Sources | [`docs/references.md`](docs/references.md) |

---

## 1. The problem

Bangladesh's garment sector earned **US$38.70 billion** in FY2025-26, over 80% of national merchandise exports, and the EU alone takes roughly **47-49%** of it [R12, R13]. Access to those buyers depends on passing audits. Compliance teams still reconcile attendance, payroll and certificates **by hand**, in spreadsheets, weeks before every audit. Four pressures make this urgent *now*:

1. **New law.** The Bangladesh Labour (Amendment) Act, 2026 (**Act No. 43 of 2026**, gazetted 10 April 2026) rewrote large parts of the Labour Act 2006, so older checklists and payroll policies are out of date [R1-R3].
2. **New wage floor.** On 25 November 2026 a wage board set the entry-level garment minimum at **Tk 17,000** (from Tk 12,500), with higher floors for grades 1-3, after weeks of protests [R17]. Every payroll must be re-checked against the new structure.
3. **More complaint channels.** The Accord/RSC worker complaints mechanism now extends beyond safety to wages, benefits and terminations [R9, R10].
4. **EU Forced Labour Regulation.** Regulation (EU) 2024/3015 applies from **14 December 2027**; excessive overtime and withheld wages are ILO forced-labour indicators [R20-R23].

Public inspection capacity cannot close the gap: DIFE's Inspector General reported only **314 labour inspectors against 575 posts** (2021) [R19]. Factories must self-check.

## 2. The solution

| Step | What happens | Technique |
|---|---|---|
| 1. Upload | Attendance CSV, payroll CSV, scanned certificates (Bangla/English PDFs) | Schema validation |
| 2. Extract | Certificate type, number, issuer, validity dates, scope | OCR (Gemini Vision, Tesseract fallback) with confidence scores and human review |
| 3. Reconcile | Attendance hours vs. payroll overtime, per worker and per week | Deterministic rules |
| 4. Detect | Working-hour spikes, duplicate or ghost records | Explainable statistics (median/MAD) |
| 5. Report | Audit Readiness Score, row-level flags, Remediation PDF | Transparent scoring |

**Design principle:** AI is used only to *read documents*. Every legal judgement is made by a deterministic, versioned, explainable rule, so each flag can be traced to a row and a legal basis.

### What it checks

| Area | Examples |
|---|---|
| Working hours | Weekly hours > 60; daily hours > 10; annual average > 56 h/week; no weekly holiday; sudden spikes |
| Wages & overtime | Overtime in attendance but not in payroll; overtime paid below 2 x (basic + allowances in the statutory base) / 208; wage below the applicable grade minimum |
| Certificates | Expired or expiring BSCI, WRAP, SMETA, GOTS; scope or entity mismatch; low-confidence OCR |
| Buyer codes | Buyer-required standard missing or lapsing before shipment |
| Forced-labour risk indicators | Excessive overtime and wage-withholding patterns mapped to ILO indicators (risk flags, not legal findings) |

Full rule catalogue, formulas and worked example: [`docs/architecture.md`](docs/architecture.md).

## 3. Audit Readiness Score

A 0-100 score with transparent weights: Working hours 30, Wages & overtime 30, Certificates 20, Buyer-code coverage 15, Data integrity 5. Any open **Critical** finding caps the overall score at 74. Bands: **90+ Ready · 75-89 Nearly ready · 60-74 At risk · below 60 Not ready**. For the synthetic demo factory the worked example scores **61.4 (At risk)**.

## 4. Market and business model (summary)

- **Customer:** compliance managers at Tier-2/3 export factories (about 300-5,000 workers) in Gazipur, Savar/Ashulia, Narayanganj and Chattogram.
- **Pricing (hypothesis):** B2B SaaS, **BDT 15,000-40,000 per factory per month**.
- **Sizing:** 2,134 operational BGMEA member factories in Dhaka and Chattogram zones (May 2026) [R15]; bottom-up revenue pool of about BDT 640M (~US$5.2M) per year, SAM about BDT 384M, 3-year target 100 factories (about BDT 30M ARR).
- **Unit economics (assumptions to validate):** 82% gross margin, CAC payback about 4.4 months.
- **Expansion:** Vietnam, India, Cambodia, Pakistan.

Details and assumptions: [`docs/market-research.md`](docs/market-research.md).

## 5. Technical feasibility

Next.js dashboard + Python/FastAPI backend + PostgreSQL, a rules engine, an OCR service and a PDF generator, scoped as a **10-day MVP** with synthetic data. See the day-by-day plan in [`docs/architecture.md`](docs/architecture.md).

## 6. SDG alignment

Primary: **SDG Target 8.8**. Secondary: **Target 8.7** (forced labour). Project-level KPIs: reduction in unpaid or under-paid overtime cases, reduction in weekly-hour breaches, and time to audit remediation. Official indicators 8.8.1 and 8.8.2 are national-level, so our KPIs are *contributing proxies*, not replacements.

## 7. Where to find evidence for each Round 1 criterion

| Criterion | Weight | Evidence |
|---|---|---|
| Problem statement & solution fit | 30% | README s1-2; deck slides 2-5; architecture s7 |
| Market research & target audience | 25% | `docs/market-research.md`; deck slides 6-8 |
| Business model & scalability | 20% | deck slides 9-10; market-research s7-9 |
| Technical feasibility & frontend mockup | 15% | `docs/architecture.md`; live mockup link above |
| UN SDG alignment | 10% | README s6; deck slide 12 |

## 8. Repository structure (Round 1)

```
RMG-Compliance-Audit-Reconciliation-Copilot/
├── README.md
├── client/           # Deploy this folder (static HTML/CSS/JS, Tailwind via CDN, no build step)
│   ├── index.html
│   ├── dashboard.html
│   └── assets/{css,js,img}
├── server/README.md  # Placeholder only — no code before 11 Dec 2026
├── docs/             # architecture, market-research, references, lean-canvas, api-spec, ai-tool-disclosure, pitch-deck.pdf
└── LICENSE
```

## 9. Deployment (client/ is deploy-ready)

No build step. Deploy the `client/` folder directly:

- **Vercel / Netlify:** set publish directory to `client`
- **GitHub Pages:** set source to `client/` on `main` (or copy `client/` to `docs/` if required)
- **Local preview:** `npx serve client` or `python3 -m http.server --directory client 8000`

## 10. AI tool disclosure

Frontend mockup code was generated with assistance from **Gemini 3.8 Flash** and **opencode models**. See [`docs/ai-tool-disclosure.md`](docs/ai-tool-disclosure.md). No backend, database or AI runtime code is included in Round 1.

## 11. Competition compliance statement

This repository was created on or after 25 November 2026 and contains **only documentation and the static frontend mockup**. It contains **no backend, database or AI code**; those are not added before 11 December 2026, 12:00 PM, as required by the rules. All figures, names and records shown in the mockup are **synthetic**.

## 12. Disclaimer

This is a decision-support tool. Findings are risk indicators, not legal determinations. Rule parameters are configurable and must be reviewed by qualified labour-law counsel before production use. Source numbers like [R12] refer to [`docs/references.md`](docs/references.md).

## 13. License

MIT, see [`LICENSE`](LICENSE).
