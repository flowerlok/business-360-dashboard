# BUSINESS 360° — Nova AI Automation

**One Business. One Dashboard. Complete Control.**

A responsive executive dashboard demo for a fictional B2B AI automation agency. All figures and records shipped in this repository are **DEMO DATA** and must not be treated as actual business records.

## Included in this starter

- Executive overview with KPI cards, revenue/profit trend charts, target attainment and management attention items.
- Sales pipeline with editable lead stages and an add-lead form.
- Marketing channel metrics and illustrative ROI comparisons.
- Finance overview with a P&L summary, expense ledger, add-expense form, payment-status toggle and CSV export.
- Project/task tracking with status updates and filtering.
- Customer directory, employee overview, productivity and ROI pages.
- Rule-based AI-advisor demo mode (no LLM is connected).
- Reports, notifications, currency display toggle, mobile navigation and reset-demo-data action.

## Run locally

Requirements: Node.js 20 or newer and npm.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy to Vercel

1. Connect the GitHub repository `flowerlok/business-360-dashboard` to your Vercel account.
2. Select the Next.js framework preset.
3. Keep the default build command `npm run build` and output settings.
4. Deploy.

The app currently needs no environment variables. A Vercel connection is required to trigger a deployment from this workspace.

## Important limitations before production use

This is a front-end demonstration, not yet the full production system described in the master specification.

- Current CRUD changes are held in React client state and are not stored in a database; a browser refresh resets them.
- The visible sample KPI totals, lead totals, employee counts and historical charts include illustrative summary assumptions; they are not reconciled against a complete underlying accounting dataset.
- Authentication, role-based authorization, audit logs and protected server-side operations are not implemented.
- Supabase/PostgreSQL, bank/accounting integrations, real email/CRM integrations and an external AI model are not connected.
- The AI-advisor page explicitly operates in rule-based demo mode.
- CSV export is available for the currently supported table data. PDF and Excel report generation are not yet implemented.

Do not use this demo for payroll, financial reporting, customer data or operational decisions. For production, implement a secured backend, persistent relational database, audit trail, permission checks and validated business calculations before loading real data.
