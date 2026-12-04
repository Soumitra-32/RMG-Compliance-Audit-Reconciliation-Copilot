# Market Research & Target Audience

**Project:** RMG Compliance & Audit Reconciliation Copilot
**Prepared:** December 2026 · **Method:** secondary research from 2026 sources (see [`references.md`](references.md)), plus a primary-validation protocol (Appendix A).
Numbers like [R12] point to `references.md`. Figures marked **(assumption)** are our own planning inputs, not facts.

---

## 1. Summary

- Bangladesh's garment sector is large (US$38.70B exports in FY2025-26) but under pressure: exports fell 1.64% and at least 402 factories closed between July 2023 and June 2026 [R12, R18]. Margin-squeezed factories cannot afford a failed buyer audit or frozen orders.
- Four dated regulatory and market shifts land within about two years: Act No. 43 of 2026 (April 2026), the RSC complaints-mechanism expansion (2025-26), the new wage structure (25 November 2026) and the EU Forced Labour Regulation (14 December 2027).
- Existing options are manual spreadsheets, periodic third-party audits, self-assessment frameworks (SLCP/Higg) and general HR/payroll software. None is positioned as a continuous, row-level **pre-audit reconciliation of attendance, payroll and certificates**.
- Bottom-up, the verified count of operational factories supports a revenue pool of about **BDT 640M (~US$5.2M) per year** at our price hypothesis. Our 3-year target is 100 factories (about BDT 30M ARR).

## 2. Market context

| Fact | Value | Source |
|---|---|---|
| RMG exports FY2025-26 | US$38.70B, down 1.64% from about US$39.3B | [R12, R12b] |
| RMG share of merchandise exports | more than 80% | [R12] |
| EU share of RMG exports | about 47.6% (Jul-Sep FY26) to 49.2% (Jul-May FY26) | [R13, R14] |
| US share | about 20% (US$7.74B) | [R12b] |
| Garment workers | approximately 4 million, about half women | [R16] |
| Operational BGMEA member factories, Dhaka + Chattogram zones | 2,134 (data as of 23 May 2026) | [R15] |
| Factories covered by Accord/RSC safety programme | 1,881 (Nov 2025); Accord says "over 2,000 factories, 2.5 million workers" | [R7, R8] |
| Factory closures, Jul 2023 - Jun 2026 | at least 402 | [R18] |

*Data note:* total factory counts differ by source and definition (members, exporters, subcontractors). We therefore size the market from the most recent **verified** count (2,134) and treat it as a conservative floor.

## 3. Why now: regulatory and market drivers

| Date | Event | Why it matters to a factory | Source |
|---|---|---|---|
| 10 Apr 2026 | **Bangladesh Labour (Amendment) Act, 2026 (Act No. 43 of 2026)** replaces the 2025 Ordinance; amends 93 sections incl. maternity benefit (120 days), festival holidays (13), new s.318A (labour inspection functions), s.332A (complaints redressal committee) | Existing HR policies, payslips and checklists are out of date | [R1-R3] |
| Nov 2025 - May 2026 | Accord/RSC **Complaints Mechanism expanded beyond safety** to wages, benefits and terminations; all covered factories from May 2026 | Wage and overtime errors can now trigger complaints, not just audits | [R9, R10] |
| 25 Nov 2026 | **Wage board sets Tk 17,000 minimum** (entry grade; Tk 19,200 / 20,000 / 21,500 for grades 3 / 2 / 1) after weeks of unrest; draft gazette follows | Every payroll and overtime base must be recomputed | [R17] |
| 2026 | Act amendment shortens minimum-wage review interval from five to three years | Wage tables change more often; rules must be versioned | [R17b] |
| 31 Dec 2026 | Bangladesh Safety Agreement due to expire; brands and unions preparing renewal talks | Buyer scrutiny of RSC-covered factories continues | [R11] |
| 14 Dec 2027 | **EU Forced Labour Regulation (EU) 2024/3015 applies**; Commission guidelines published in 2026 | EU buyers (about half of exports) will demand due-diligence evidence | [R20-R22] |

Labour representatives also report that some workers earning Tk 19,000-20,000 a month work 15-16 hours a day including overtime [R17b]. This is a claim, not an audited figure, but it illustrates the exposure on the 60-hour weekly cap.

## 4. Target customer

**Primary segment:** Tier-2/3 export-oriented garment and textile factories.

| Attribute | Definition |
|---|---|
| Size | roughly 300-5,000 workers |
| Location | Gazipur, Savar/Ashulia, Narayanganj, Chattogram (first wave) |
| Exposure | at least one buyer audit per year; holds or is pursuing BSCI, SMETA, WRAP and/or GOTS |
| Data maturity | biometric/card attendance exported to Excel/CSV; payroll in spreadsheets or a basic HRM |
| Pain | no dedicated audit-analytics tooling; compliance team of 1-5 people |

**Personas**

| Persona | Role in purchase | Main pain | What they want |
|---|---|---|---|
| Compliance Manager | Champion / daily user | Weeks of manual reconciliation before each audit; fear of surprise findings | Early red flags with evidence rows |
| HR & Payroll Head | User / influencer | New wage structure, overtime base errors | Automatic recomputation checks |
| Commercial / Merchandising Head | Influencer | Orders frozen if audit fails | Certificate expiry calendar tied to buyers |
| Factory MD / Owner | Economic buyer | Cost of failure, buyer relationship | One readiness score; ROI |
| Compliance consultants, buying houses | Channel (later) | Many clients, repetitive pre-audits | Multi-factory view |

## 5. Pain points and evidence level

| Pain point | Evidence level | Basis |
|---|---|---|
| Wage and overtime rules changed repeatedly in 2025-26 | **Evidenced** | Act 43/2026, wage board decision [R1, R17] |
| Overtime pay is computed on a narrower base than gross wage (basic + dearness + ad hoc; divisor 208) | **Evidenced** | Labour Act s.108 and Rules [R4, R6] |
| Public inspection cannot cover all factories | **Evidenced (2021 figure)** | DIFE: 314 inspectors vs 575 posts [R19] |
| Compliance teams spend weeks on manual reconciliation | **Hypothesis, to validate** | Interviews, Appendix A |
| Certificate expiry and buyer-scope gaps cause late surprises | **Hypothesis, to validate** | Interviews, Appendix A |
| Willingness to pay BDT 15,000-40,000 per month | **Hypothesis, to validate** | Price test, Appendix A |

## 6. Existing alternatives and the gap

| Alternative | What it does well | Gap our product fills |
|---|---|---|
| Manual Excel + compliance staff | Flexible, no new cost | Slow, error-prone, no consistent rule versioning |
| Third-party audit / verification firms (e.g. SGS offers SLCP verification in Bangladesh [R25]) | Credible, buyer-accepted | Periodic and expensive; finds problems *at* the audit, not before |
| SLCP / Higg FSLM self-assessment + verification | Reduces audit duplication: 10,200 assessments in 2024, 16,000+ facilities registered [R24] | Questionnaire-based; it does not recompute attendance vs payroll row by row |
| HRM/payroll software with Labour Act rules (e.g. Zetta HRM markets "statutory-ready payroll" [R26]) | Computes payroll correctly going forward | Does not ingest scanned certificates, map buyer codes, or produce an audit-readiness view |
| Audit-data sharing platforms (Sedex, amfori) | Hold and share audit reports | Report *after* audit; no pre-audit analytics |

**Positioning:** we complement SLCP/Higg and payroll tools. We sit *upstream* of the audit, reconcile three data sources and output an action plan.

**Defensibility:** (1) a Bangladesh-specific rule pack updated for Act 43/2026 and wage-board changes; (2) Bangla/English certificate extraction; (3) anonymised benchmark data across factories; (4) workflows embedded in compliance teams' monthly routine.

## 7. Market sizing

Price hypothesis: average revenue per account (ARPA) **BDT 25,000/month = BDT 300,000/year (about US$2,419)**. Exchange rate assumption: BDT 124 per US$ (Bangladesh Bank transaction rate was about 124.5 on 3 Dec 2026 [R28]).

| Layer | Definition | Factories | Annual revenue pool |
|---|---|---|---|
| **TAM** | Operational BGMEA member factories, Dhaka + Chattogram zones [R15] | 2,134 | BDT 640.2M (~US$5.16M) |
| **SAM** | Tier-2/3 factories with active buyer-audit exposure: 60% of TAM **(assumption)** | 1,280 | BDT 384.0M (~US$3.10M) |
| **SOM (year 3)** | Reachable with a small team through direct sales and channels | 100 | BDT 30.0M (~US$242K) |

Ramp (assumption): year 1 = 20 factories (BDT 6M), year 2 = 60 (BDT 18M), year 3 = 100 (BDT 30M).

The subscription-only figure understates the opportunity: add-ons (buyer-portal exports, EU due-diligence evidence packs, consultant multi-factory plans) and expansion to Vietnam, India, Cambodia and Pakistan (the latter already has an Accord programme [R8]) are not counted.

## 8. Unit economics (assumptions to validate)

| Metric | Value | Basis |
|---|---|---|
| ARPA | BDT 25,000/month | midpoint of BDT 15,000-40,000 |
| Cost to serve | BDT 4,500/month | cloud, OCR API calls, support share **(assumption)** |
| Gross margin | BDT 20,500/month = **82%** | calculated |
| CAC | BDT 90,000 | demos, field visits, pilot support **(assumption)** |
| CAC payback | **4.4 months** | 90,000 / 20,500 |
| Monthly churn | 3% **(assumption)** → average life 33 months | |
| LTV (gross margin) | BDT 683,333 | 20,500 x 33.3 |
| LTV : CAC | **7.6 : 1** | calculated |

**Value check (illustrative):** if one failed audit delays shipments worth US$250,000, a year of subscription (about US$2,419) is under 1% of that exposure.

**Proposed tiers (hypothesis):**

| Tier | Price / month | Scope |
|---|---|---|
| Starter | BDT 15,000 | 1 site, up to 500 workers, monthly runs, 2 certificate types |
| Growth | BDT 25,000 | up to 2,000 workers, weekly runs, all four certificate types, buyer-code mapping |
| Enterprise | BDT 40,000 | multi-unit, 5,000+ workers, ERP/CSV automation, custom buyer packs, priority support |

## 9. Go-to-market

1. **Pilots (months 0-3):** 3-5 factories in Gazipur/Savar via compliance consultants; free pilot against real pre-audit pain.
2. **Channels (months 3-9):** compliance consultancies and verifier bodies as resellers; sessions with industry associations (BGMEA, BKMEA).
3. **Content timed to deadlines:** "Is your payroll ready for the Tk 17,000 structure?" and "EU Forced Labour Regulation readiness" checklists.
4. **Expansion (year 2+):** Chattogram and Narayanganj clusters; then Pakistan, India, Vietnam, Cambodia with local rule packs.

## 10. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Factories fear exposing data | Tenant isolation; no sharing with buyers without explicit consent; pseudonymised worker IDs |
| OCR errors on scanned Bangla documents | Confidence scores; mandatory human review below threshold; Tesseract fallback |
| Legal rules change or are misread | Versioned, configurable rule packs; counsel review; disclaimer that flags are risk indicators |
| Misuse to hide violations | Immutable upload and finding log; remediation focuses on correcting pay, not editing records |
| Price sensitivity | Tiered plans; pilot ROI report; consultant channel |
| Wage gazette details still moving | Effective dates and grade tables are configuration, not code |

## Appendix A: Primary validation protocol (to be run by the team)

**Goal:** 10 short interviews (20 minutes) with compliance, HR or commercial staff at factories in at least 3 of the 4 target clusters, plus 2 consultants.

**Questions**
1. When is your next buyer audit, and how many days do you spend preparing?
2. Which files do you reconcile (attendance, payroll, certificates)? With what tools?
3. What was your last audit finding, and when did you first learn about it?
4. How did you handle the new wage structure and overtime base?
5. How do you track certificate expiry and buyer-specific requirements?
6. Would you upload attendance/payroll files to a cloud tool? What would you need to trust it?
7. What would you pay per month for this? (show BDT 15,000 / 25,000 / 40,000)
8. Who else approves such a purchase?

**Success criteria (set before interviewing):** at least 6 of 10 report 3+ days of manual reconciliation per audit; at least 4 agree to a pilot; median acceptable price is at or above BDT 15,000.

**Results log (fill with real answers only; delete this appendix if no interviews are done)**

| # | Role | Cluster | Prep days | Key pain | Pilot? | Price point |
|---|---|---|---|---|---|---|
| | | | | | | |
