# Aussie Home Water Filter (AHWF) CRM - Requirement Specification

This document provides the exhaustive Functional and Non-Functional Requirements, User Stories, and Sitemap specifications for the **AHWF CRM and Enterprise Admin Panel**.

---

## 1. Executive Summary & Product Scope

Aussie Home Water Filter (AHWF) is a premium water filtration provider in Australia. The AHWF CRM is a full-stack enterprise resource planning (ERP) and customer relationship management (CRM) platform built to manage customer lifecycles, site property installs, quote proposals, automated recurring subscription contracts, physical inventory levels, field plumber dispatch schedules, and technical service checklists.

The platform integrates **Gemini 3.5 Flash** server-side to provide AI-assisted insights, including water telemetry analysis, customer sales pitch formulation, and plumber voice memo transcription structuring.

---

## 2. Functional Requirements

### 2.1 Customer Relationship Management (CRM)
- **FR-CRM-1: Customer Profile Management**  
  The system must store and manage unified customer profiles with unique identifiers (e.g., `CUST-XXXX`), primary/secondary contact numbers, email addresses, dates of birth, GST registration numbers (for commercial clients), and company names.
- **FR-CRM-2: Multi-Site Asset Tracking**  
  Each customer profile must support a one-to-many relationship with site properties. Each site property record must capture physical street addresses, suburbs, states, Australian postcodes, property type classification (`Residential`, `Commercial`, `Industrial`), and installation system notes.
- **FR-CRM-3: Lead Intake and Pipeline Management**  
  Leads must be visualized using a dynamic, interactive **Kanban board** representing pipeline stages: `New`, `In Progress`, `Quoted`, `Won`, and `Lost`. Each lead card must display estimated deal value, product of interest, contact notes, and and acquisition source.
- **FR-CRM-4: Quotes & Estimates Registry**  
  The system must generate, view, and modify multi-line estimates (including unit price, quantity, and GST calculations) with custom status indicators (`Draft`, `Sent`, `Approved`, `Converted`, `Expired`).

### 2.2 Field Operations & Plumber Dispatch
- **FR-OPS-1: Job Dispatch Scheduling**  
  Operations managers must be able to schedule, assign, and dispatch jobs to field technicians (plumbers) specifying appointment dates, custom service types (e.g., "Routine Flush", "Membrane Replace", "Leak Rectification"), and priority ratings (`Low`, `Medium`, `High`, `Emergency`).
- **FR-OPS-2: Digital Service Checklist**  
  Field plumbers must be provided with step-by-step task trackers to verify operating pressure limits (not to exceed Australian municipal limits of 500 kPa), execute high-pressure flushes, sanitize housings, replace nitrile O-rings, and record carbon filtration compliance.
- **FR-OPS-3: Warranty Registry & Compliance**  
  The system must track product warranties including coverage periods, activation dates, and claims.
- **FR-OPS-4: Pre-Expiry Subscriptions Engine**  
  The system must automatically flag water filtration subscriptions that are within 30 days of their renewal date to trigger proactive early customer retention alerts.

### 2.3 Inventory & Parts Warehouse
- **FR-INV-1: Water Filtration Parts Inventory**  
  The warehouse team must track stock volumes of filters, cartridges (Sediment, Carbon block), RO membranes, brass plumbing adapters, pressure valves, and UV sterilizer lamps.
- **FR-INV-2: Reorder Alerts**  
  The platform must automatically flag parts that fall below pre-defined reorder safety thresholds to prevent service dispatch delays.

### 2.4 Financials & Subscriptions Billing
- **FR-FIN-1: Recurring Subscription Contracts**  
  The finance team must track active water filter filter cartridge replacement subscriptions (e.g., monthly/bi-annual billing), monthly recurring revenue (MRR), and annual recurring revenue (ARR) forecasts.
- **FR-FIN-2: GST & Auditing Reports**  
  The system must generate transaction tables detailing net sales, Australian 10% GST amounts, total invoices, and payment statuses.

### 2.5 Marketing & Referral Tracking
- **FR-MKT-1: Campaign Performance & ROI**  
  Marketers must be able to track leads acquired, conversion rates, and return on investment (ROI) across multi-channels (Google Search, Facebook, Instagram, Local Plumber Network, Leaflets).
- **FR-MKT-2: Customer Referrals**  
  Track referral codes, coupon conversions, and referee payouts to drive organic growth.

### 2.6 Server-Side AI Intelligence (Gemini 3.5 Flash)
- **FR-AI-1: Lead Smart Heuristics**  
  Analyze CRM lead details and generate professional, high-converting customer sales pitches, recommended filter configurations, and water quality alerts.
- **FR-AI-2: Voice Memo Transcription Structuring**  
  Process rough spoken plumber audio notes into formatted action items, estimated routine follow-up days, and a materials inventory audit.
- **FR-AI-3: Telemetry Analysis Chemistry Engine**  
  Evaluate suburb water quality parameters (Total Dissolved Solids, pH, free chlorine, CaCO3 hardness) to output water quality classification and specific mechanical recommendations (such as anti-scaling membranes or alkaline stabilizers).

---

## 3. Non-Functional Requirements

### 3.1 Performance & Scalability
- **NFR-PERF-1: Response Times**  
  The user interface must remain highly fluid and responsive. Client-side state transitions should complete within **50ms**.
- **NFR-PERF-2: API Latency**  
  Server-side API calls proxying to the Gemini SDK should handle rate-limits elegantly, failing back to local rule-based heuristics within **1500ms** if network latency or rate-limiting is detected.

### 3.2 Security, Privacy & Compliance
- **NFR-SEC-1: API Key Security**  
  All critical third-party API tokens, specifically `GEMINI_API_KEY`, must remain **strictly server-side** in Node/Express and never be leaked to the client browser's bundle or console logs.
- **NFR-SEC-2: Compliance**  
  Data handling and visual structures must adhere to Australian Consumer Law (ACL) guidelines and regional plumbing codes regarding certified system pressures and device lifespans.

### 3.3 Reliability & Offline-First Strategy
- **NFR-REL-1: Fail-Safe Heuristics**  
  If the internet connection or Gemini API key is missing, the backend must dynamically use local, rule-based water quality algorithms to guarantee the platform remains 100% operational for field technicians.

---

## 4. Sitemap & Navigation Architecture

The AHWF CRM utilizes a responsive **Single-Page Application (SPA)** framework. The user interface is driven by a sidebar control panel routing across dedicated modules:

```
[AHWF CRM & Enterprise Admin Portal]
│
├── 📊 Executive Dashboard
│   ├── High-Level KPIs (Leads, Recurring Revenue, Dispatch Jobs, Inventory Warnings)
│   ├── Real-Time Operations Stream & System Logs
│   └── Water Telemetry Heatmap (Brisbane Suburbs Analysis)
│
├── 👥 CRM Hub
│   ├── Lead Pipelines (Interactive Kanban Board & Detailed Tabular List)
│   ├── Customer Profiles & Multi-Site Property Assets Registry
│   └── Quotes & Estimates proposal center (multi-line item generator)
│
├── 🔧 Field Operations Center
│   ├── Field Dispatch & Technician Route Scheduler
│   ├── Plumber Service Checklists & Technical Compliance logs
│   ├── Warranties Registry (Coverage status, claims, active records)
│   └── Pre-Expiry Subscription Renewals Engine (30-day proactive flags)
│
├── 🛠️ Plumber Field Hub (Mobile-Optimized Portal)
│   ├── Plumber Schedule View & Active Job Instructions
│   ├── On-Site Pressure (kPa) & Technical Task Verification Checklists
│   └── AI voice memo recorder/transcription helper
│
├── 📥 Leads Intake / Inquiries
│   ├── Live Public Inquiry Stream (Inbound emails, contact forms, social leads)
│   └── Automated Lead Classification (Pending, Contacted, Qualified, Spam)
│
├── 📦 Parts Warehouse (Inventory)
│   ├── Parts Registry & Stock Volumes (Cartridges, Seals, Valves, Membranes)
│   └── Threshold Level Indicators & Reorder Alerts
│
├── 💰 Financials Hub
│   ├── Active Subscriptions (Monthly, Quarterly, Bi-Annual)
│   ├── MRR/ARR Recurring Revenue Graphs & GST Auditing
│   └── Invoice Registry & Paid/Unpaid Status Tracker
│
├── 🎯 Marketing Suite
│   ├── Multi-Channel Campaign ROI Analytics
│   └── Customer Referral Code Registry & Conversion Metrics
│
├── 🧠 AI Control Hub
│   ├── Lead Analyst Playground
│   ├── Suburb Water Chemistry Analyzer
│   └── Technician Voice Memo Parser
│
└── ⚙️ System Admin Panel
    ├── System Logs & Activity Telemetry
    ├── Environment Flags & Server Settings
    └── Laravel DB Schema Blueprint Exporter
```
