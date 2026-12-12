# StrataIQ — SaaS Marketing Site & Analytics Sandbox

**Live Demo:** https://realrohitchauhan.github.io/uiux-frontend-portfolio/strataiq-heavy-saas/  
**Direct App Sandbox:** https://realrohitchauhan.github.io/uiux-frontend-portfolio/strataiq-heavy-saas/app.html

## Overview

StrataIQ is a two-part B2B SaaS project for customer retention and revenue analytics. Instead of stopping at a static landing page, it links directly into a working multi-view frontend dashboard (`app.html`) populated with sample account data.

## Parts

### 1. Landing Page (`index.html`)
- Live risk-feed preview card linking to the sandbox
- Interactive ARR & churn ROI calculator using range sliders (`MRR`, `Monthly Churn %`, `Expected Reduction`)
- SDK code snippet switcher (`Node.js`, `Python`, `cURL`)
- Pricing section with `Monthly / Annual (-25%)` and `USD / INR` toggles

### 2. Dashboard Sandbox (`app.html`)
- **Overview:** `7D / 30D / 90D` timeframe selector updating KPIs and the stacked bar chart
- **Accounts:** Searchable table with health-score filtering (`Healthy`, `Watch`, `At Risk`), playbook action triggers, and a working CSV export (`strataiq-accounts-export.csv`)
- **Playbooks & API Keys:** Interactive automation toggles, API key copy button, and a `Ctrl+K` quick-jump modal
