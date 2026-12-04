# Server — Placeholder for Round 1

> **Backend implementation (OCR, DB, Rules Engine) will be developed during the Round 3 build phase (Dec 11 – Dec 20). No backend code is present here to comply with Aethermind Round 1 rules.**

## Planned stack

- **API:** Python + FastAPI — auth, job orchestration, data access
- **OCR service:** Gemini Vision (primary) with Tesseract (Bengali + English) fallback; per-field confidence and review queue
- **Rules engine:** Pure Python, config-driven; rule pack versioned with effective dates
- **Anomaly module:** NumPy/pandas robust statistics (median/MAD)
- **Storage:** PostgreSQL + S3-compatible object store (files, findings, immutable audit log)
- **PDF:** HTML-to-PDF / ReportLab remediation generator
- **Hosting:** Vercel (frontend), managed container host (backend), managed Postgres

See `docs/architecture.md` for the full workflow and `docs/api-spec.md` for planned endpoints.

## Status

No Python, Node.js or SQL code exists in this folder for the 5 December preliminary submission.
