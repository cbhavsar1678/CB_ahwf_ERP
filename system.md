# Aussie Home Water Filter (AHWF) CRM - System Architecture Document

This document defines the software engineering architecture, module structure, server configurations, API specifications, and database blueprint for the **AHWF CRM and Enterprise Admin Panel**.

---

## 1. System Architecture Overview

The AHWF CRM is a full-stack JavaScript application designed around a **Monolithic SPA** paradigm with an Express-based Node.js backend proxying AI payloads, and a React + Vite frontend for a rich, interactive desktop & mobile experience.

### Architectural Blueprint Diagram
```
                     +---------------------------------------+
                     |         Web Browser Clients           |
                     |  (React SPA / Tailwind CSS / Motion)  |
                     +-------------------+---------------+---+
                                         |               ^
                     Client API Requests |               | SPA Static Assets / HMR
                     (JSON / REST)       v               | (Development)
                     +-------------------+---------------+---+
                     |         Full-Stack Express Server     |
                     |  (Node.js / tsx / Vite Middleware)    |
                     +-------------------+-------------------+
                                         |
                        Proxy AI Calls   |  (Server-Side API Key Security)
                        (Google GenAI)   v
                     +-------------------+-------------------+
                     |          Gemini 3.5 Flash API         |
                     |       (AI Analytics / Chemistry)      |
                     +---------------------------------------+
```

---

## 2. Technical Stack & Dependencies

### 2.1 Backend Server
- **Runtime Environment:** Node.js (with `tsx` transpiler for typescript execution during development).
- **Web Framework:** Express.js (handling API routing, JSON body parsing, static asset hosting, and Vite runtime middleware injection).
- **Core Orchestrator:** `@google/genai` (SDK for secure communication with Google's Gemini models).

### 2.2 Client-Side Frontend
- **UI Engine:** React 19.
- **Build System:** Vite 6 (handling compiling, hot reload simulation, and module bundling).
- **Styling Architecture:** Tailwind CSS v4 (compiled via `@tailwindcss/vite` plugin for lightning-fast performance and advanced utility class handling).
- **Icons:** `lucide-react` (uniform SVG icon library).
- **Animations:** `motion` (imported from `motion/react` for layout transitions and page transitions).

---

## 3. Server API Specifications

The server implements three highly-optimized, secure server-side API routes that integrate with Google Gemini 3.5 Flash. If the `GEMINI_API_KEY` environment variable is not defined, these APIs will transparently fail-safe to localized rules-based state estimators to guarantee on-site system uptime.

### 3.1 Analyze Lead Endpoint
- **Route:** `POST /api/ai/analyze-lead`
- **Request Payload (`application/json`):**
  ```json
  {
    "customerName": "Liam Hemsworth",
    "productOfInterest": "Whole House System",
    "propertyAddress": "14 Depot Lane, Toowong, QLD 4066",
    "notes": "Has high sediment buildup in existing taps.",
    "estimatedValue": 1200
  }
  ```
- **Response Payload (`application/json`):**
  ```json
  {
    "summary": "Liam Hemsworth is seeking to install a Whole House filtration system to address sediment buildup.",
    "recommendation": "Deploy a heavy-duty 20-inch Dual Stage sediment pre-filter prior to the primary carbon filter to eliminate fine silts.",
    "salesPitch": "Hi Liam, thanks for contacting AHWF! We noticed your address is prone to pipeline sediment. Our team suggests...",
    "waterQualityForecast": "Brisbane Western suburbs historically exhibit moderate sediment. Prefiltering is highly recommended."
  }
  ```

### 3.2 Transcribe Plumber Voice Memo Endpoint
- **Route:** `POST /api/ai/transcribe-memo`
- **Request Payload (`application/json`):**
  ```json
  {
    "transcript": "Okay I finished flushing the system for five minutes, checked the pressure, it's 410 kilopascals. Replaced the sediment cartridge and put in a new nitrile O-ring. Will need a routine follow-up in six months.",
    "technicianName": "Liam Walker",
    "jobNo": "JOB-092"
  }
  ```
- **Response Payload (`application/json`):**
  ```json
  {
    "summary": "Completed filter flush and routine cartridge/O-ring replacement on-site.",
    "actionItems": [
      "Flush system for 5 minutes",
      "Validate that municipal pressure is below 500 kPa",
      "Change filter cartridges in 6 months"
    ],
    "followUpInDays": 180,
    "materialsUsed": ["10-inch 5-Micron Sediment Cartridge", "Nitrile O-ring seal"]
  }
  ```

### 3.3 Analyze Suburb Water Telemetry Endpoint
- **Route:** `POST /api/ai/water-report`
- **Request Payload (`application/json`):**
  ```json
  {
    "suburb": "Toowong",
    "state": "QLD",
    "tds": 350,
    "ph": 7.4,
    "chlorine": 1.2,
    "hardness": 140
  }
  ```
- **Response Payload (`application/json`):**
  ```json
  {
    "status": "Balanced",
    "tdsAssessment": "Total Dissolved Solids are within standard municipal targets.",
    "phAssessment": "pH is optimal. Low threat of copper corrosion.",
    "chlorineAssessment": "Slightly high chlorine taste. Activated carbon block filtration strongly recommended.",
    "hardnessAssessment": "Hardness indicates high mineral presence. Suggest anti-scaling polyphosphate filter cartridges.",
    "systemRecommendation": "Aussie Home Water Premium Twin Stage Carbon & Sediment system with scale inhibitor.",
    "maintenanceSchedule": "Replace pre-filter every 6 months; change scale-guard cartridge every 12 months."
  }
  ```

---

## 4. Codebase Directory Map

```
/
├── server.ts               # Express Entrypoint, loads Vite middleware, registers AI Proxy routes
├── package.json            # Script targets (dev, build, start), production dependencies
├── metadata.json           # Application identity definitions & sandboxed frame permissions
├── requirement.md          # Functional and Non-Functional Requirement Specifications & Sitemap
├── system.md               # Technical and Architectural System Blueprints
├── src/
│   ├── main.tsx            # React application entry node mounting the global container
│   ├── index.css           # Global typography definitions, Tailwind imports, and design themes
│   ├── types.ts            # Type structures and schemas for CRM, Jobs, Finances, Inquiries, etc.
│   ├── data/
│   │   └── mockData.ts     # Pre-seeded test assets and telemetry baselines
│   └── components/
│       ├── Sidebar.tsx             # Persistent dynamic sidebar responsive layout
│       ├── DashboardView.tsx       # Main operations KPI metrics dashboard and telemetry maps
│       ├── CRMView.tsx             # Interactive pipeline Kanban board, Customer profile logs, and Quotes
│       ├── OperationsView.tsx      # Sub-routing panel for field service modules
│       ├── FieldDispatchView.tsx   # Visual grid for assigning service orders to field plumbers
│       ├── ServiceChecklistView.tsx# Digital plumbers verification steps & safety checklists
│       ├── WarrantyView.tsx        # Registry tracking component for Australian Consumer Law warranties
│       ├── SubscriptionView.tsx    # Filter replacement contract recurring billing trackers
│       ├── TechnicianView.tsx      # Mobile interface portal for active plumber job verification
│       ├── InquiryView.tsx         # Inbound leads stream and spam qualification
│       ├── InventoryView.tsx       # Warehouse material registries and reorder thresholds
│       ├── FinanceView.tsx         # Recurring revenue reports, GST audits, and cashflow charts
│       ├── MarketingView.tsx       # Referral conversions and multi-channel campaign analytics
│       ├── ReportsView.tsx         # Brisbane suburb-level water analytics reports
│       ├── AIControlHub.tsx        # Technical developer sandboxes for Gemini testing
│       ├── SystemAdminView.tsx     # Operations logger, server configs, environment indicators
│       └── LaravelBlueprintView.tsx# Laravel controllers and database migration exporter
```

---

## 5. Development, Build, and Run Operations

### 5.1 Local Development
The server handles compiling TypeScript files using the `tsx` process runner. During development, the Express server injects Vite dynamically using Vite's `createViteServer` API in `middlewareMode` to preserve client-side Hot Module Replacement capabilities.
```bash
npm run dev
```

### 5.2 Compiling & Bundling (Production Setup)
For production compiles, the build system compiles the React frontend to static assets housed inside `/dist`, then uses `esbuild` to bundle the backend `server.ts` into a single, self-contained, high-performance CommonJS file: `/dist/server.cjs`.
```bash
npm run build
```

### 5.3 Production Execution
Once compiled, the production server launches inside Cloud Run containers or server hosting platforms by executing the unified bundle directly on Node.js.
```bash
npm run start
```
This compilation model ensures extreme file system cold-start speeds and fully mitigates Node's runtime ES-Module import constraint conflicts.
