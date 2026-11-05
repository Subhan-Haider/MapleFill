# 🍁 MapleFill - Canadian Test Data Generator, Smart AutoFill, Form Inspector & Developer Testing Platform

[![Tests](https://img.shields.io/badge/tests-19%20passed-emerald)](https://github.com/maplefill/maplefill)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Privacy: Local-First](https://img.shields.io/badge/privacy-100%25%20local--first-green)](https://github.com/maplefill/maplefill)
[![Manifest V3](https://img.shields.io/badge/extension-Manifest%20V3-blueviolet)](https://github.com/maplefill/maplefill)

> **MapleFill** is a privacy-first, local-first developer platform and Chromium browser extension designed to generate realistic Canadian test data, automatically fill website forms, inspect input fields, validate form rules, generate mock API responses, and seed relational databases with foreign-key referential integrity.

---

## 🌟 Key Features

### 🇨🇦 Canadian Localization & Identity Studio
- **13 Provinces & Territories**: Authentic names, regional area codes, and capital cities for AB, BC, MB, NB, NL, NS, NT, NU, ON, PE, QC, SK, and YT.
- **Postal Code FSA Conformance**: Forward Sortation Area (FSA) validation where prefix letters match designated provinces (e.g., `M` for Toronto, `V` for British Columbia, `H` for Montreal). Rejects illegal OCR letters (`D`, `F`, `I`, `O`, `Q`, `U`).
- **Safe Canadian Phone Numbers**: Generates numbers within the North American Numbering Plan Administrator (**NANPA**) reserved fictional range `555-0100` through `555-0199` that will never ring real subscribers.
- **Reserved Test Emails**: RFC 2606 compliant email addresses using reserved domains (`example.com`, `example.net`, `example.org`, `maplefill.test`).
- **Safe Test SINs**: Fictional Canadian Social Insurance Numbers prefixed with non-issued test ranges (`046-XXX-XXX`).
- **Bulk Chunked Processing**: Generate from 1 to 10,000+ records asynchronously without freezing the UI.

### ⚡ Chromium Browser Extension (Manifest V3)
- **Framework-Safe AutoFill**: Safely overrides React 16+, Vue, Angular, and Svelte property descriptor setters and dispatches synthetic `input`, `change`, and `blur` events.
- **Keyboard Shortcuts**: Instant active tab autofill via `Ctrl + Shift + F` (Mac: `Cmd + Shift + F`) and new profile generation via `Ctrl + Shift + G`.
- **Side Panel & Popup**: Persistent side-by-side live inspector and testing drawer.
- **Strict Guardrails**: Never bypasses CAPTCHAs, bot challenges, or auth gates, and never automatically submits forms.

### 🧪 Form Inspector & Validation Tester
- **Heuristic Detection Engine**: Analyzes HTML tags, autocomplete attributes (`given-name`, `postal-code`, `address-line1`), ARIA labels, and placeholders with 0–100% confidence scoring.
- **WCAG Accessibility Audit**: Identifies unlabeled fields, missing autocomplete tokens, and input constraint ambiguities.
- **Automated Validation Matrix**: Generates valid, invalid, boundary, French diacritic unicode (`é`, `à`, `ô`), extreme length, and whitespace test scenarios.
- **Live Testing Sandbox**: Embedded Canadian checkout and registration form for testing.

### 🛠️ API Mock Builder & Database Seeder
- **Fake API Response Builder**: Build mock endpoints (`GET /users`, `GET /products`, `GET /orders`, `POST /orders`, `GET /transactions`) with custom latency delays, status codes (`200`, `201`, `400`, `404`, `500`), and headers.
- **Relational Database Seeder**: Generates relational seed datasets for **PostgreSQL**, **MySQL**, **SQLite**, and **MongoDB** with guaranteed referential foreign-key integrity across Customers, Products, and Orders.

### 🔒 Privacy Test Mode & Smart Clipboard
- **PII Anonymization**: Replaces real emails, phone numbers, postal codes, and Canadian SINs in staging text/JSON with realistic test values.
- **Diff & Restoration**: Inspects before-and-after replacements and restores original values from memory.
- **Local Smart Clipboard**: Stores, pins, searches, and exports recently generated values.

---

## 🏗️ Architecture & Monorepo Structure

```
├── apps/
│   ├── web/                    # React 18, Vite, Tailwind CSS, Lucide, Zustand
│   └── extension/              # Chromium Manifest V3 (Popup, SidePanel, Options, Content, Worker)
├── packages/
│   ├── shared/                 # Shared TypeScript models, schemas, and types
│   ├── canadian-data/          # Canadian geographical datasets, postal & area code rules
│   ├── generator/              # Core identity, address, phone, and email generator engine
│   ├── form-detection/         # DOM scanner & heuristic field classification engine
│   ├── form-filling/           # Framework-safe event dispatching & input setters
│   ├── form-testing/           # Validation test scenario generator & runner
│   ├── api-builder/            # Mock API response builder & custom schema generator
│   ├── database-seeder/        # Relational SQL & MongoDB seed generator
│   └── privacy/                # Sensitive PII masking and restoration engine
├── tests/
│   └── unit/                   # Vitest automated test suites (19 passed)
├── scripts/
│   ├── generate-icons.js       # Extension icon asset generator
│   └── pack-extension.js       # Extension ZIP packaging utility
├── pnpm-workspace.yaml
└── package.json
```

---

## 🚀 Quickstart & Development Setup

### Prerequisites
- **Node.js** >= 18.0.0 (v24.12.0 recommended)
- **pnpm** >= 9.0.0 (v10.30.0 recommended)

### 1. Install Dependencies
```bash
pnpm install
```

### 2. Run Automated Test Suite
```bash
pnpm test
```
Runs 19 comprehensive Vitest unit tests verifying Canadian postal code syntax, NANPA phone rules, bulk chunking, React-controlled input dispatching, foreign-key integrity, and PII masking.

### 3. Start the Web Application
```bash
pnpm dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build the Browser Extension
```bash
pnpm --filter @maplefill/extension build
```
Builds the Chromium Manifest V3 extension into `apps/extension/dist`.

### 5. Package Extension for Chrome Web Store
```bash
pnpm pack:extension
```
Creates `maplefill-extension.zip` in the root directory ready for upload or distribution.

---

## 🧩 Loading the Extension in Chromium Browsers

1. Open your browser and navigate to the extensions page:
   - **Chrome**: `chrome://extensions`
   - **Brave**: `brave://extensions`
   - **Edge**: `edge://extensions`
2. Enable **Developer mode** (toggle in the top-right corner).
3. Click **Load unpacked**.
4. Select the folder: `<project-directory>/apps/extension/dist`.
5. Open any webpage or navigate to MapleFill's **Live Testing Sandbox** (`/sandbox`), then press `Ctrl + Shift + F` to autofill!

---

## 🌐 Deploying the Web Application

The web application is pure static client-side React and can be deployed in seconds to any static hosting provider.

### Vercel
```bash
pnpm --filter @maplefill/web build
vercel deploy --prod apps/web/dist
```

### Cloudflare Pages
- **Build command**: `pnpm --filter @maplefill/web build`
- **Output directory**: `apps/web/dist`

### Netlify
```bash
netlify deploy --prod --dir=apps/web/dist
```

---

## 🛡️ Privacy & Security Model

MapleFill enforces a strict local-first architecture:
- **No Remote Telemetry**: Zero tracking scripts, analytics beacons, or remote logs.
- **No Background Collection**: Does not monitor browsing history or passively collect form inputs.
- **Explicit User Activation**: Forms are only inspected and filled upon direct user click or shortcut invocation.
- **Fictional Data Only**: All outputs are clearly declared as synthetic test personas.

---

## 📄 License
MIT License. Built for software engineers, QA automation professionals, and Canadian developers.

