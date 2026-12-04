# Lean Canvas — RMG Compliance & Audit Reconciliation Copilot

## 1. Problem
- Compliance teams spend weeks manually reconciling attendance, payroll and certificates before each buyer audit.
- New law (Act No. 43 of 2026) and new wage floor (Tk 17,000, 25 Nov 2026) made existing checklists obsolete.
- Public inspection capacity is thin (DIFE: 314 of 575 posts, 2021) — factories must self-check.
- Certificate expiry and buyer-scope gaps discovered too late; EU Forced Labour Regulation (applies 14 Dec 2027) will tighten evidence demands.

## 2. Customer Segments
- **Primary:** Tier-2/3 export factories (300–5,000 workers) in Gazipur, Savar/Ashulia, Narayanganj, Chattogram; at least one buyer audit per year; holds BSCI/SMETA/WRAP/GOTS.
- **Personas:** Compliance Manager (champion), HR & Payroll Head, Commercial/Merchandising Head, Factory MD/Owner (economic buyer).
- **Channel (later):** Compliance consultants, buying houses — multi-factory view.

## 3. Unique Value Proposition
Never fail an audit again. Upload CSVs + scanned certificates, get a live Audit Readiness Score, row-level red flags with legal citations, and a remediation PDF — before the auditor arrives. AI reads documents; deterministic rules decide.

## 4. Solution
1. CSV schema validation + overnight-shift-aware hours computation
2. Bangla/English OCR with confidence and human-in-the-loop review
3. Config-driven rule pack (WH-01..FL-02) against BLA 2006 + Act 43/2026 + wage tables + buyer codes
4. Explainable anomaly detection (median/MAD)
5. Transparent scoring (0–100, weights 30/30/20/15/5, gate at 74) and Remediation PDF

## 5. Channels
- Direct: pilots in Gazipur/Savar via consultants, then BGMEA/BKMEA sessions
- Content timed to deadlines (Tk 17,000 readiness, EU regulation readiness)
- Later: consultant resellers, verifier bodies

## 6. Revenue Streams
- B2B SaaS per factory per month: Starter BDT 15k (1 site, 500 workers), Growth BDT 25k (2k workers, all cert types), Enterprise BDT 40k (multi-unit, ERP automation)
- Add-ons (later): buyer-portal exports, EU evidence packs, consultant multi-factory plans
- **Hypothesis ARPA:** BDT 25,000/month; gross margin 82%; CAC payback 4.4 months

## 7. Cost Structure
- Variable: cloud compute, OCR API calls, support share (~BDT 4,500/month per factory)
- Fixed: product/engineering, field sales, counsel review of rule packs, hosting

## 8. Key Metrics
- Factories with paid subscription; monthly reconciliation runs per factory
- Time to remediation (days from flag to fix); reduction in high-severity flags run-over-run
- Certificate on-time renewal rate; unpaid-overtime exposure closed (BDT)
- CAC, churn (assumed 3%), LTV:CAC (hypothesis 7.6:1)

## 9. Unfair Advantage
- Bangladesh-specific rule pack maintained for Act 43/2026 and wage-board changes
- Bangla/English certificate extraction tuned to local scans
- Anonymised cross-factory benchmarks; workflow embedded in monthly compliance routine
- Sits upstream of SLCP/Higg and payroll tools — not a replacement, a complement

## 10. Market Sizing (assumptions labelled)
- TAM: 2,134 operational BGMEA factories (Dhaka + Chattogram, May 2026) → BDT 640M/year
- SAM: 60% Tier-2/3 with active audit exposure → 1,280 → BDT 384M/year
- SOM year 3: 100 factories → BDT 30M ARR (~US$242k)
- Expansion: Vietnam, India, Cambodia, Pakistan (Accord programme)

## 11. Risks & Mitigations
- Data sensitivity → pseudonymisation, tenant isolation, no buyer sharing without consent, immutable log
- OCR errors → confidence threshold + review queue + Tesseract fallback
- Legal misreading → versioned config + counsel review + disclaimer
- Misuse to hide violations → immutable log, remediation focuses on correcting pay
