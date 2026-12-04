# Architecture & Technical Feasibility

**Status:** design document for the Round 1 submission. This repository contains **no backend, database or AI code**; implementation starts only after 11 December 2026, 12:00 PM, per the competition rules.

---

## 1. Design principles

1. **AI reads, rules decide.** OCR/vision models only extract text and fields from scanned documents. Every compliance judgement is a deterministic, versioned rule with a legal basis.
2. **Explainable by default.** Each flag shows the rule ID, the legal basis, the input rows and the arithmetic.
3. **Human in the loop.** Low-confidence OCR fields go to a review queue before they affect the score.
4. **Configuration, not code, for law.** Thresholds, wage tables and buyer requirements are data, with effective dates, so changes such as the new Tk 17,000 wage structure do not need a release.
5. **Privacy by design.** Pseudonymised worker IDs; no names, NIDs or photos are needed.
6. **Risk indicators, not verdicts.** Output is decision support, not a legal determination.

## 2. System context

```
 Factory user (Compliance / HR)                  Auditor-ready outputs
        |                                          ^
        v                                          |
+-------------------+      REST/JSON      +---------------------+
|  Next.js dashboard| <-----------------> |   FastAPI backend   |
|  (upload, review, |                     |  (auth, orchestration)|
|  flags, score)    |                     +----------+----------+
+-------------------+                                |
                 +-----------------+-----------------+------------------+
                 |                 |                 |                  |
          +------v-----+    +------v------+   +------v------+    +------v------+
          | Ingestion  |    | OCR service |   | Rules engine|    | Report      |
          | CSV schema |    | Gemini      |   | + anomaly   |    | generator   |
          | validation |    | Vision /    |   | + scoring   |    | (PDF)       |
          |            |    | Tesseract   |   |             |    |             |
          +------+-----+    +------+------+   +------+------+    +------+------+
                 |                 |                 |                  |
                 +-----------------+--------+--------+------------------+
                                            |
                              +-------------v--------------+
                              | PostgreSQL + object storage|
                              | (files, findings, audit log)|
                              +----------------------------+
```

## 3. Components

| Component | Technology | Responsibility |
|---|---|---|
| Web dashboard | Next.js (React) | Upload, OCR review, score, row-level flags, PDF download |
| API | Python, FastAPI | Auth, job orchestration, data access |
| Ingestion | pandas + schema validation | Validate columns, types, date ranges; reject or quarantine bad rows |
| OCR service | Gemini multimodal API (primary), Tesseract with Bengali + English data (fallback) | Extract certificate fields with per-field confidence and page reference |
| Rules engine | Pure Python, config-driven | Evaluate rule catalogue (section 6) per worker-week / worker-month / document |
| Anomaly module | NumPy/pandas robust statistics | Flag spikes and duplicates (section 7) |
| Scoring | Pure Python | Compute category and overall scores (section 8) |
| Report generator | HTML-to-PDF or ReportLab | Remediation PDF (section 10) |
| Storage | PostgreSQL, S3-compatible object store | Files, findings, rule-pack versions, immutable audit log |
| Hosting | Vercel (frontend), managed container host (backend), managed Postgres | Simple, low-cost deployment |

## 4. Input data contracts

**Attendance CSV**

| Column | Required | Notes |
|---|---|---|
| worker_id | yes | Factory-assigned, pseudonymised at ingestion |
| date | yes | ISO date |
| in_time, out_time | yes | 24h time; overnight shifts allowed |
| break_minutes | no | Default from factory profile |
| shift_code | no | For shift-aware checks |
| line_or_section | no | For cohort comparison |

**Payroll CSV (monthly)**

| Column | Required | Notes |
|---|---|---|
| worker_id, month | yes | Joins to attendance |
| grade | yes | For minimum-wage lookup |
| basic, dearness_allowance, ad_hoc_wage | yes (0 if none) | Statutory overtime base |
| house_rent, medical, conveyance, other | no | Outside overtime base |
| ot_hours_paid, ot_amount_paid | yes | |
| gross, net, payment_date | yes | |

**Certificates (PDF/image):** BSCI, WRAP, SMETA, GOTS, in Bangla or English.

**Extracted certificate record:** standard, certificate number, issuing body, facility name and address, issue date, expiry date, scope (units, processes, product categories), per-field confidence, source page.

**Buyer profile (configuration):** buyer name, required standards, product-category scope, stricter-than-law thresholds if any.

## 5. Processing pipeline

1. **Validate** uploads against the contracts; produce a data-quality report.
2. **Normalise**: compute daily and weekly hours from punches (overnight aware), apply breaks.
3. **Extract** certificate fields; route fields below the confidence threshold (default 0.85) to review.
4. **Reconcile** attendance and payroll per worker-month: attendance overtime vs. paid overtime; recompute overtime pay.
5. **Evaluate** rules; **detect** anomalies.
6. **Score** and generate findings with evidence rows.
7. **Report**: dashboard views and Remediation PDF.

## 6. Rule catalogue (initial pack)

Legal bases: Bangladesh Labour Act 2006 as amended (including by Act No. 43 of 2026) [R3-R6]. Thresholds are configuration values; confirm against the consolidated text with counsel.

| ID | Rule | Basis | Severity |
|---|---|---|---|
| WH-01 | Weekly hours > 60 | s.102 proviso | Critical |
| WH-02 | Daily hours > 10 (including overtime) | s.100 proviso / s.108 | Critical |
| WH-03 | Average weekly hours > 56 over the trailing year (needs enough history; otherwise shown as "partial-year trend") | s.102 proviso | Major |
| WH-04 | No weekly holiday in a 7-day window | s.103 (weekly holiday) | Major |
| WH-05 | Hour spike: weekly hours jump by more than 25% vs. the worker's trailing median, or robust z-score above 3 | Heuristic | Minor (warning) |
| OT-01 | Overtime hours in attendance but not in payroll (unpaid overtime) | s.108 | Critical |
| OT-02 | Overtime rate paid < 2 x (basic + dearness allowance + ad hoc wage) / 208 per hour | s.108; Rules divisor [R4, R6] | Critical |
| OT-03 | Attendance overtime differs from paid overtime by more than tolerance (default 0.5 h/month) | s.108 | Major |
| OT-04 | Payroll worker with no attendance, or attendance with no payroll (possible ghost record) | Data integrity | Major |
| WG-01 | Monthly wage below the minimum for the worker's grade at that date (wage table with effective dates; Tk 12,500 entry grade until the new structure takes effect, Tk 17,000 per the 25 Nov 2026 board decision [R17]) | Wage board decision | Critical |
| CT-01 | Certificate expired | Buyer/standard requirement | Critical |
| CT-02 | Certificate expires within 90 days (30 days escalates to Critical) | Buyer/standard requirement | Major |
| CT-03 | Certificate scope does not cover the unit, process or product category | Buyer/standard requirement | Major |
| CT-04 | Certificate holder name or address differs from the factory profile | Buyer/standard requirement | Major |
| BC-01 | Buyer requires a standard the factory does not hold validly | Buyer code | Critical |
| BC-02 | Required standard lapses before the planned shipment or audit date | Buyer code | Major |
| BC-03 | Buyer threshold stricter than law is exceeded | Buyer code | Major |
| DI-01 | Missing or malformed fields; duplicate punches; low-confidence OCR unreviewed | Data quality | Minor |
| FL-01 | Forced-labour risk indicator: sustained excessive overtime (repeated WH-01/WH-02 for the same workers) | ILO indicator "excessive overtime" [R23] | Flag |
| FL-02 | Forced-labour risk indicator: repeated unpaid or late-recorded overtime or wage shortfalls (OT-01, OT-02, WG-01) | ILO indicator "withholding of wages" [R23] | Flag |

*Note on FL rules:* ILO guidance says irregular or delayed wage payment does not automatically imply forced labour [R23]. FL flags are therefore **risk indicators for review**, never conclusions.

## 7. Anomaly detection (explainable)

- **Robust spike detection:** for each worker, compare weekly hours with the trailing median and MAD; flag a robust z-score above 3 or a jump above 25%.
- **Cohort comparison:** compare a worker or line against peers in the same section and shift; flag extreme outliers.
- **Duplicates and ghosts:** overlapping punches for one worker; identical punch patterns across many IDs; payroll rows without attendance.
- Isolation Forest or similar models are a later option and would only *prioritise* review, never replace rules.

## 8. Audit Readiness Score

**Categories and weights:** Working hours 30 · Wages & overtime 30 · Certificates 20 · Buyer-code coverage 15 · Data integrity 5.

**Severity weights:** Critical 1.0 · Major 0.5 · Minor 0.2.

For each category, let *N* be records evaluated and *nC, nM, nm* the Critical, Major and Minor counts.

- Weighted rate = (1.0 x nC + 0.5 x nM + 0.2 x nm) / N
- **Worker-level categories** (hours, wages, data integrity; N in worker-weeks or worker-months): score = 100 x (1 - min(1, rate / 0.10)). The tolerance ceiling of 10% is configurable: a weighted breach rate of 10% scores 0.
- **Document-level categories** (certificates, buyer-code; N in documents or requirement checks): score = 100 x (1 - min(1, rate)).
- **Overall** = weighted sum of category scores.
- **Gate:** if any Critical finding is open, the overall score is capped at 74.

**Bands:** 90-100 Ready · 75-89 Nearly ready · 60-74 At risk · below 60 Not ready.

**Worked example (synthetic "Demo Factory", Gazipur; 420 workers; 4 weeks of attendance; 1 month of payroll)**

| Category | Records (N) | Critical / Major / Minor | Weighted rate | Score | Weight | Contribution |
|---|---|---|---|---|---|---|
| Working hours | 1,680 worker-weeks | 62 / 0 / 118 | 5.10% | 49.0 | 30% | 14.7 |
| Wages & overtime | 420 worker-months | 9 / 15 / 0 | 3.93% | 60.7 | 30% | 18.2 |
| Certificates | 4 certificates | 1 / 1 / 0 | 37.5% | 62.5 | 20% | 12.5 |
| Buyer-code coverage | 6 checks | 1 / 1 / 0 | 25.0% | 75.0 | 15% | 11.3 |
| Data integrity | 420 records | 0 / 0 / 12 | 0.57% | 94.3 | 5% | 4.7 |
| **Overall** | | | | **61.4** | | **At risk** |

The gate does not change the result here because 61.4 is already below 74. Contributions are rounded to one decimal.

## 9. Outputs

**Dashboard:** overall score with band; category breakdown; findings table (filter by severity, rule, category); drill-down to rows; certificate calendar; before/after comparison between runs.

**Row-level red flag columns:** finding ID, rule ID, severity, worker_id (pseudonym), date or month, observed value, expected value, difference, legal basis, suggested action, status (open / acknowledged / fixed).

## 10. Remediation PDF structure

1. Cover: factory, run date, rule-pack version, score and band
2. Executive summary: top 5 risks and estimated unpaid overtime exposure (BDT)
3. Critical findings with evidence rows
4. Corrective action plan: action, owner, deadline, status
5. Certificate renewal calendar
6. Methodology and limitations; appendix of all flags

## 11. Security, privacy and governance

- Transport and at-rest encryption; role-based access (owner, compliance, read-only).
- Pseudonymisation of worker IDs at ingestion; no names, NIDs or biometrics stored.
- Per-factory tenant isolation; no data shared with buyers or third parties without explicit consent.
- Configurable retention and deletion on request.
- **Immutable audit log** of uploads, rule-pack versions and findings, so the tool supports honest remediation and cannot be used to quietly rewrite history.
- External AI calls (Gemini) receive only certificate images, never payroll or attendance data.

## 12. 10-day MVP plan

Day 1 is not before 11 December 2026, 12:00 PM. Scope is deliberately narrow and uses **synthetic data** only.

| Day | Deliverable | Acceptance check |
|---|---|---|
| 1 | Repo structure, FastAPI skeleton, Next.js shell, synthetic data generator (seeded violations) | Generator produces attendance and payroll with known violations |
| 2 | Attendance and payroll ingestion with schema validation | Bad files rejected with clear messages |
| 3 | Hours engine: WH-01 to WH-04 | Every seeded hours violation is caught |
| 4 | Payroll engine: OT-01 to OT-04, WG-01 | Overtime recomputation matches hand-calculated cases |
| 5 | OCR service for the 3 sample PDFs (Bangla/English), confidence and review queue | Expiry date extracted correctly on all 3 samples |
| 6 | Certificate and buyer-code rules CT-01 to CT-04, BC-01 to BC-03 | Seeded expiry and scope gaps flagged |
| 7 | Anomaly module (WH-05, duplicates) and scoring | Worked-example score reproduced (61.4) |
| 8 | Dashboard: score, findings table, row drill-down, certificate calendar | Full flow works end to end |
| 9 | Remediation PDF generation | PDF opens with all six sections |
| 10 | Testing, deployment, demo script, bug fixes | Public demo link; golden tests pass |

**Scope cuts if time runs short:** drop WH-03 and BC-03 (need long history or complex buyer rules), keep the rest.

## 13. Testing and quality targets

- Golden tests: one per rule, with hand-computed expected results.
- Synthetic data with seeded violations: target 100% recall on seeded rule violations.
- OCR: field-level accuracy measured on the 3 sample PDFs; target correct expiry date on all three, with low-confidence fields routed to review.
- Determinism: same inputs and rule-pack version always produce the same findings.

## 14. Limitations and roadmap

- MVP uses sample data and a fixed set of four certificate types; no live ERP integration.
- Rule parameters must be reviewed by qualified counsel before production use.
- Roadmap: ERP and biometric-device connectors; buyer-specific rule packs; multi-factory consultant view; EU Forced Labour Regulation evidence packs; rule packs for Vietnam, India, Cambodia and Pakistan.
