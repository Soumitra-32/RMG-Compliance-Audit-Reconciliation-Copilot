# API Specification — Planned (Round 3)

> No endpoints are implemented for the Round 1 submission. This document describes the intended REST API to show the client–server split. Base URL (planned): `https://api.rmg-copilot.example/api/v1`

## Auth
- `POST /auth/login` — email + password → JWT
- `POST /auth/refresh` — refresh token
- Roles: owner, compliance, read-only (RBAC on every route)

## Factories & Configuration
- `GET /factories` — list factories for the tenant
- `GET /factories/{factoryId}` — profile (address, units, workers, buyers)
- `PUT /factories/{factoryId}` — update profile
- `GET /factories/{factoryId}/buyers` — buyer profiles (required standards, shipment dates)
- `PUT /factories/{factoryId}/buyers/{buyerId}`

## Rule Packs
- `GET /rule-packs` — list versions (effective dates, changelog)
- `GET /rule-packs/{version}` — full rule catalogue for that version

## Uploads
- `POST /uploads/attendance` — multipart CSV; validates schema; returns `uploadId` + data-quality report
- `POST /uploads/payroll` — multipart CSV; validates schema, grade → wage floor lookup
- `POST /uploads/certificates` — multipart PDF/image(s); queues OCR; returns `certificateUploadId` per file
- `GET /uploads/{uploadId}` — status, row counts, validation errors
- `GET /uploads/{uploadId}/rows?limit=&offset=` — paginated rows (for review)

## OCR Review
- `GET /certificates?factoryId=` — extracted records with per-field confidence
- `GET /certificates/{certId}` — fields, source page refs, confidence
- `PATCH /certificates/{certId}` — correct low-confidence fields (human-in-the-loop); creates audit-log entry

## Reconciliation Runs
- `POST /reconcile` — body: `{ factoryId, attendanceUploadId, payrollUploadId, certificateIds[], rulePackVersion, period }` → returns `runId`
- `GET /runs` — list runs for a factory
- `GET /runs/{runId}` — status (queued/running/done), score, counts
- `GET /runs/{runId}/score` — overall + category scores, band, gate info
- `GET /runs/{runId}/findings?severity=&category=&status=` — paginated findings
- `GET /runs/{runId}/findings/{findingId}` — evidence rows, legal basis, suggested action
- `PATCH /runs/{runId}/findings/{findingId}` — update status (open/acknowledged/fixed) + comment

## Reports
- `GET /runs/{runId}/report.pdf` — remediation PDF (cover, summary, critical findings, action plan, certificate calendar, appendix)
- `GET /runs/{runId}/export.csv` — findings as CSV

## Common Conventions
- Auth: `Authorization: Bearer <jwt>`
- Pagination: `?limit=50&offset=0`
- Errors: `{ error: { code, message, details } }` with HTTP 400/401/403/404/422/500
- Audit log: every upload, OCR correction, run and status change is immutable and timestamped
- External AI: only certificate images are sent to the OCR provider; attendance/payroll never leave the backend

## Example: create a run

```
POST /api/v1/reconcile
Authorization: Bearer <jwt>
Content-Type: application/json

{
  "factoryId": "DAL-U2",
  "attendanceUploadId": "upl_att_9f3a",
  "payrollUploadId": "upl_pay_4c1b",
  "certificateIds": ["cert_8841","cert_11207","cert_44902","cert_771"],
  "rulePackVersion": "2026.11.25",
  "period": "2026-11"
}
→ 202 Accepted { "runId": "run_7e2a", "status": "queued" }
```
