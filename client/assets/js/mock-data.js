// mock-data.js — static dataset for Round 1 frontend mockup (no API calls)
const MOCK = {
  factory: {
    id: "DAL-U2",
    name: "Dhaka Apparels Ltd.",
    unit: "Unit 2 — Gazipur",
    workers: 420,
    period: "Nov 2026",
    buyer: "EU Buyer — Autumn/Winter 2027",
    auditDate: "2026-12-18"
  },
  score: {
    overall: 61.4,
    band: "At risk",
    bandColor: "amber",
    capped: false,
    categories: [
      { key: "hours", label: "Working Hours", score: 49, weight: 30, issues: 62 },
      { key: "wages", label: "Wage Compliance", score: 61, weight: 30, issues: 9 },
      { key: "certs", label: "Safety Certificates", score: 63, weight: 20, issues: 2 },
      { key: "buyer", label: "Buyer Code Coverage", score: 75, weight: 15, issues: 2 },
      { key: "data", label: "Data Integrity", score: 94, weight: 5, issues: 12 }
    ]
  },
  extracted: [
    { workerId: "DAL-1023", name: "A. Rahman", attendanceHours: 68, payrollOtHours: 52, certificate: "BSCI", validUntil: "2027-03-14", ocr: 94 },
    { workerId: "DAL-1045", name: "S. Akter", attendanceHours: 72, payrollOtHours: 44, certificate: "WRAP", validUntil: "2026-12-22", ocr: 88 },
    { workerId: "DAL-1089", name: "M. Hossain", attendanceHours: 58, payrollOtHours: 58, certificate: "SEDEX SMETA", validUntil: "2027-08-30", ocr: 96 },
    { workerId: "DAL-1112", name: "R. Begum", attendanceHours: 61, payrollOtHours: 61, certificate: "GOTS", validUntil: "2026-11-10", ocr: 91 },
    { workerId: "DAL-1127", name: "K. Islam", attendanceHours: 54, payrollOtHours: 54, certificate: "BSCI", validUntil: "2027-06-01", ocr: 93 },
    { workerId: "DAL-1150", name: "F. Ahmed", attendanceHours: 66, payrollOtHours: 48, certificate: "WRAP", validUntil: "2027-01-15", ocr: 87 },
    { workerId: "DAL-1183", name: "N. Sultana", attendanceHours: 59, payrollOtHours: 59, certificate: "SEDEX SMETA", validUntil: "2027-09-12", ocr: 95 },
    { workerId: "DAL-1199", name: "J. Uddin", attendanceHours: 70, payrollOtHours: 50, certificate: "GOTS", validUntil: "2027-04-20", ocr: 90 }
  ],
  redFlags: [
    { id: "F-001", workerId: "DAL-1045", issue: "Overtime exceeds legal limit", details: "72 hrs/week; limit 60 hrs/week", legal: "Bangladesh Labour Act 2006, Sec. 102 proviso", severity: "High", category: "Working Hours", status: "Open" },
    { id: "F-002", workerId: "DAL-1023", issue: "Unpaid overtime", details: "16 hrs in attendance not in payroll (68 vs 52)", legal: "BLA Sec. 108 — overtime at 2× basic", severity: "High", category: "Wages", status: "Open" },
    { id: "F-003", workerId: "DAL-1112", issue: "Certificate expired", details: "GOTS expired 2026-11-10 (25 days ago)", legal: "Buyer Code — GOTS required", severity: "High", category: "Certificates", status: "Open" },
    { id: "F-004", workerId: "DAL-1150", issue: "Overtime rate underpaid", details: "Paid Tk 68/hr; recomputed Tk 82/hr (basic Tk 8,500)", legal: "BLA Sec. 108; divisor 208", severity: "High", category: "Wages", status: "Open" },
    { id: "F-005", workerId: "DAL-1199", issue: "No weekly holiday", details: "7 consecutive workdays 2026-11-09 to 11-15", legal: "BLA Sec. 103", severity: "Medium", category: "Working Hours", status: "Open" },
    { id: "F-006", workerId: "DAL-1045", issue: "Certificate expires within 30 days", details: "WRAP expires 2026-12-22 (17 days)", legal: "WRAP renewal required", severity: "Medium", category: "Certificates", status: "Open" },
    { id: "F-007", workerId: "DAL-1089", issue: "Hour spike detected", details: "Week 46: 58 hrs vs median 44 hrs (+31%)", legal: "Heuristic WH-05 (review)", severity: "Low", category: "Working Hours", status: "Acknowledged" },
    { id: "F-008", workerId: "DAL-1127", issue: "Duplicate punch suspected", details: "Overlapping in/out 2026-11-12 13:02 and 13:05", legal: "Data integrity DI-01", severity: "Low", category: "Data Integrity", status: "Acknowledged" },
    { id: "F-009", workerId: "DAL-1183", issue: "Buyer scope mismatch", details: "SMETA covers Unit 1 only, not Unit 2", legal: "Buyer Code BC-01", severity: "Medium", category: "Buyer Code", status: "Open" },
    { id: "F-010", workerId: "DAL-1023", issue: "Wage below grade minimum", details: "Net Tk 16,400; grade-4 minimum Tk 17,000 (Nov 25 board)", legal: "Wage Board decision 25 Nov 2026", severity: "High", category: "Wages", status: "Open" },
    { id: "F-011", workerId: "DAL-1045", issue: "Forced-labour risk indicator", details: "Repeated 68–72 hr weeks (3 of last 4)", legal: "ILO — excessive overtime indicator", severity: "Medium", category: "Working Hours", status: "Open" },
    { id: "F-012", workerId: "DAL-1150", issue: "Attendance–payroll mismatch", details: "18 hr gap (66 vs 48) exceeds 0.5 hr tolerance", legal: "BLA Sec. 108", severity: "Medium", category: "Wages", status: "Open" }
  ],
  certificates: [
    { type: "BSCI", number: "BD-2024-8841", issuer: "amfori BSCI", validUntil: "2027-03-14", status: "Valid", daysLeft: 99 },
    { type: "WRAP", number: "WRAP-11207-GZ", issuer: "WRAP", validUntil: "2026-12-22", status: "Expiring soon", daysLeft: 17 },
    { type: "SEDEX SMETA", number: "SEDEX-44902", issuer: "Sedex", validUntil: "2027-08-30", status: "Valid", daysLeft: 268 },
    { type: "GOTS", number: "GOTS-2023-771", issuer: "GOTS", validUntil: "2026-11-10", status: "Expired", daysLeft: -25 }
  ],
  remediation: {
    summary: "3 expired or expiring certificates, 5 high-severity wage and hour breaches. Estimated unpaid overtime exposure: Tk 184,600 for Nov 2026.",
    actions: [
      { step: 1, title: "Pay wage shortfall for grade-4 workers", detail: "Top up Tk 600 for DAL-1023 and 4 peers to meet Tk 17,000 floor. Payroll deadline: 7 Dec 2026.", owner: "HR & Payroll", severity: "High" },
      { step: 2, title: "Settle unpaid overtime", detail: "Pay 16 hrs to DAL-1023, 28 hrs to DAL-1045, 18 hrs to DAL-1150 at corrected 2× rate (divisor 208).", owner: "Finance", severity: "High" },
      { step: 3, title: "Reduce weekly hours to ≤60", detail: "Re-roster DAL-1045, DAL-1199, DAL-1023. No 7-day continuous duty. Review Line 3 capacity.", owner: "Production", severity: "High" },
      { step: 4, title: "Renew certificates", detail: "GOTS renewal submitted by 8 Dec; WRAP renewal by 12 Dec. Update buyer portal.", owner: "Compliance", severity: "Medium" },
      { step: 5, title: "Fix scope mismatch", detail: "Extend SMETA to Unit 2 or obtain unit-specific addendum before buyer audit.", owner: "Compliance", severity: "Medium" }
    ]
  }
};
