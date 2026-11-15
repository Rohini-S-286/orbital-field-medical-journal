# Orbital Field Medical Journal

> **Autonomous Spaceflight Physiological Decision Support & Clinical Telemetry Prototype**  
> Developed for the **NASA Space Apps Challenge 2026** • Expedition 72 / Deep Space Long-Duration Missions

[![NASA Space Apps 2026](https://img.shields.io/badge/NASA%20Space%20Apps-2026%20Submission-0B7A56.svg)](https://www.spaceappschallenge.org/)
[![Automated Verification Suite](https://img.shields.io/badge/Automated%20Tests-123%2F123%20Passing%20(100%25)-046A38.svg)](./tests.html)
[![Single Source of Truth](https://img.shields.io/badge/Architecture-Single%20Source%20of%20Truth-0B7A56.svg)](#-single-source-of-truth-architecture)
[![Clinical Safety Mandate](https://img.shields.io/badge/Clinical%20Safety-Zero%20Drug%20Dosing-0B7A56.svg)](#-strict-non-pharmacologic-guidance-mandate)
[![PWA Ready](https://img.shields.io/badge/PWA-Offline--First%20(v16)-0B7A56.svg)](#-offline-pwa--service-worker)
[![WCAG AA](https://img.shields.io/badge/WCAG%202.1-AA%20Compliant%20(14.2%3A1)-0B7A56.svg)](#-spaceflight-ergonomics--accessibility)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

*Clinical Decision Support Note: Prototype for spaceflight human-system research and operational training. Not a certified medical diagnostic device. Not affiliated with or endorsed by NASA. All physiological metrics and scenarios are simulated and illustrative.*

---

## 🔗 Quick Links & Live Demonstrations

- **Live Web Application (GitHub Pages):** [https://rohini-s-286.github.io/orbital-field-medical-journal/](https://rohini-s-286.github.io/orbital-field-medical-journal/)
- **Official 7-Slide Interactive Presentation:** [https://rohini-s-286.github.io/orbital-field-medical-journal/slides.html](https://rohini-s-286.github.io/orbital-field-medical-journal/slides.html)
- **Interactive Verification Suite (123 Tests):** [https://rohini-s-286.github.io/orbital-field-medical-journal/tests.html](https://rohini-s-286.github.io/orbital-field-medical-journal/tests.html)
- **Source Code Repository:** [https://github.com/Rohini-S-286/orbital-field-medical-journal](https://github.com/Rohini-S-286/orbital-field-medical-journal)
- **7-Slide Pitch Deck Document:** [docs/SLIDES.md](docs/SLIDES.md)
- **90-Second Timed Narration Script:** [docs/DEMO_SCRIPT.md](docs/DEMO_SCRIPT.md)
- **Authentic NASA Evidence & Literature Audit:** [docs/SOURCES.md](docs/SOURCES.md)

---

## 📸 Interface Showcase

| 1. Overview Tab (Day 19 SANS Incident & 4-Step Chain) |
|:---:|
| ![Overview Tab 1440x900](screenshots/overview_1440x900.png) |

| 2. SANS Deep Dive Tab (Forecast Engine & Trend Chart) | 3. Night Cabin Dark Mode (Circadian Lighting) |
|:---:|:---:|
| ![SANS Deep Dive Tab](screenshots/sans_deep_dive_tab.png) | ![Night Cabin Dark Mode](screenshots/overview_night_cabin.png) |

---

## 🛰️ Problem Statement & Operational Challenge

**NASA Space Apps Challenge Statement:**  
> *"A visual tool that helps astronauts assess their own health during space missions and provides guidance on treatments and health improvements."*

### The Deep-Space Communication Boundary
During long-duration interplanetary exploration (Artemis Lunar Gateway, Mars transit, and surface habitation), speed-of-light radio transmission latency scales drastically:
- **Low Earth Orbit (ISS):** 0.5–2.0 s round-trip latency.
- **Lunar Vicinity (Gateway/Artemis):** ~2.6 s round-trip latency.
- **Mars Transit & Surface:** **Up to 24 minutes one-way (48 minutes round-trip)**.

When microgravity physiological shifts occur—such as progressive cephalad fluid displacement, Spaceflight-Associated Neuro-ocular Syndrome (SANS), neurovestibular ataxia, or cardiovascular deconditioning—crews cannot wait nearly an hour for ground flight surgeons to review telemetry packets. 

### The Solution: Autonomous Field Decision Support
**Orbital Field Medical Journal (OFMJ)** is an offline-first, zero-dependency clinical decision support prototype engineered for autonomous astronaut health assessment. It synthesizes multi-system telemetry, detects subtle physiological drift using least-squares predictive forecasting, and escalates tiered non-pharmacologic countermeasures before acute decompensation occurs.

---

## 🏆 Standout Innovations & Core Capabilities

### 1. 10-Second Judge Rule (First-Screen Clarity)
On a standard desktop viewport (1440×900), the entire clinical triage story is visible **without scrolling**:
1. **Mission Header & Compact Ops Bar:** Mission Day 19, MET 12:24:00 UTC, real-time speed-of-light comm status, and one-click Guided Demo.
2. **Day 19 Incident Escalation Banner:** The complete 4-step clinical escalation sequence:
   $$\text{Trigger (+3 µm breach)} \;\longrightarrow\; \text{Multi-system impact (Ocular/Cardio/Neuro)} \;\longrightarrow\; \text{Guidance escalation (Self-Care/Watch)} \;\longrightarrow\; \text{Scheduled check-in}$$
3. **Crew Physiological Body Map:** High-contrast front-view line-art figure with 10 anatomical organ systems and colorblind-safe shape markers.
4. **Mission Physiological Readiness Ring:** Calibrated SVG progress gauge displaying **82% Readiness (95% CI: 77%–87%)**.
5. **Synchronized Countdown Timer:** Shared millisecond countdown (38:14) synchronizing the top KPI telemetry card and Next Due measurement card.

### 2. Single Source of Truth Architecture (`src/data/missionState.js`)
Every number, threshold, and label displayed in the application flows from a single immutable configuration and reactive state store. **There are zero hardcoded numbers in UI templates or strings.**

```javascript
// Canonical Day 19 Mission Parameters
baselineThicknessUm: 302,              // Personal rolling baseline
inflightNominalBand: [280, 325],        // In-flight nominal adaptation envelope (µm)
inflightUpperLimitUm: 325,              // Clinical watch threshold (µm)
currentThicknessUm: 328,                // Day 19 peripapillary measurement (µm)
deltaFromBaseline: +26,                 // Computed: 328 - 302 (+26 µm)
deltaOverLimit: +3,                     // Computed: 328 - 325 (+3 µm breach)
readinessPct: 82,                       // Multi-system weighted score
readinessCI: [77, 87],                  // 95% Confidence Interval (77%–87%)
dailySeriesUm: [301, 302, 310, 315, 320, 324, 328] // D13 to D19 daily tracking
```

### 3. Predictive Decompensation Forecast Engine (`src/lib/forecast.js`)
Instead of reactive alerts after injury occurs, OFMJ detects progressive microgravity remodeling early.
- **Least-Squares Linear Regression:** Analyzes the 5-day post-adaptation window (D15–D19):
  $$\text{Slope } m = \frac{\sum (t_i - \bar{t})(y_i - \bar{y})}{\sum (t_i - \bar{t})^2} = +4.5\text{ µm/day} \quad (R^2 = 0.997)$$
- **Trajectory Forecast:** Extrapolates future peripapillary retinal thickening ($y(t) = 328 + 4.5(t - 19)$).
- **Time-to-Breach Projection:** Reaches the Flight Surgeon escalation threshold ($335\text{ µm}$) in **$\approx 2$ days (Mission Day 21)**.
- **Interactive SVG Visualizer:** Renders the 280–325 µm nominal envelope, the 325 µm upper limit dashed line, the 335 µm flight surgeon threshold, and a shaded 95% prediction interval band ($\pm 1.96 \cdot SE$).

### 4. Weighted Multi-System Readiness Engine (`src/lib/readiness.js`)
Terrestrial fit-for-duty scores rely on single isolated organs. OFMJ calculates composite physiological readiness across all 10 anatomical systems with clinically calibrated weights:
$$R = \sum_{i=1}^{10} w_i S_i$$

| Anatomical System | Weight ($w_i$) | Day 19 Status | System Subscore ($S_i$) | Weighted Contribution |
|---|:---:|:---:|:---:|:---:|
| **Ocular & SANS** | 0.20 | Watch | 64 | 12.8% |
| **Cardiovascular** | 0.15 | Watch | 64 | 9.6% |
| **Neurovestibular** | 0.15 | Watch | 64 | 9.6% |
| **Spine & Axial** | 0.0714 | In Range | 100 | 7.14% |
| **Pulmonary** | 0.0714 | In Range | 100 | 7.14% |
| **Lower Limbs** | 0.0714 | In Range | 100 | 7.14% |
| **Brain & Behavior** | 0.0714 | In Range | 100 | 7.14% |
| **Sleep & Circadian** | 0.0714 | In Range | 100 | 7.14% |
| **Immune & Radiation** | 0.0714 | In Range | 100 | 7.14% |
| **Metabolic Core** | 0.0714 | In Range | 100 | 7.14% |
| **Composite Score** | **1.00** | — | — | **82.0%** |

- **Measurement Error Margin:** Standard error $SE = 2.45\% \implies \pm 1.96 \cdot SE = \pm 5\%$.
- **Reported Metric:** `82% (95% CI: 77%–87%)`.
- **Crisis Floor Cap:** Any life-threatening indicator (e.g., $pCO_2 > 5.0\text{ mmHg}$ or intracranial pressure emergency) immediately caps overall readiness to $\le 35\%$, eliminating dangerous false-normal assessments.

### 5. Three-Reference Adaptation Model
Terrestrial 1g sea-level medical norms are clinically inaccurate in spaceflight: microgravity induces instantaneous upward fluid shifts, spinal elongation (+3–7 cm), and cardiovascular autonomic resets. OFMJ evaluates telemetry against three simultaneous reference envelopes:
1. **Earth 1g Range:** Terrestrial resting baseline.
2. **In-Flight 0g Adaptation Envelope:** Expected non-pathological microgravity remodeling.
3. **Astronaut Personal Baseline:** Rolling personal 14-day pre-flight and in-flight mean.

### 6. Strict Non-Pharmacologic Guidance Mandate
To ensure crew safety and preserve clinical ethics, **the prototype enforces a strict zero-drug-dosing architecture**:
- **No pharmaceutical agents, dosages, or administration instructions.**
- Triage recommendations are restricted strictly to validated physical and operational countermeasures:
  - Lower Body Negative Pressure (LBNP, 25 mmHg for 2 hours) to draw fluid caudally.
  - Verification of cabin ambient $pCO_2$ scrubbers ($< 2.5\text{ mmHg}$).
  - Scheduled 2.5-hour ARED resistive exercise session.
  - Visual field Amsler grid self-assessment and OCT optical re-scan scheduling.

---

## 🏛️ System Architecture & Data Flow

```mermaid
flowchart TD
  subgraph DataLayer ["1. Single Source of Truth (data/ & src/data/)"]
    MS["MissionState.js<br/>• Canonical Day 19 & Day 14 Scenarios<br/>• Daily Series D13..D19<br/>• Synchronized Countdown Store"]
    Ind["indicators.json<br/>10 Anatomical Systems<br/>Three-Reference Bounds"]
    Sources["sources.json & docs/SOURCES.md<br/>5 Authentic NASA Citations"]
  end

  subgraph AnalyticsLayer ["2. Predictive & Readiness Engines (src/lib/)"]
    FE["ForecastEngine.js<br/>Least-Squares Linear Regression<br/>Slope +4.5 µm/day • R²=0.997<br/>Projection to 335 µm Threshold"]
    RE["ReadinessEngine.js<br/>10-System Calibrated Weights<br/>Composite: 82% (95% CI: 77%–87%)<br/>Crisis Safety Floor Caps"]
  end

  subgraph PresentationLayer ["3. Editorial-Clinical User Interface"]
    Banner["Incident Escalation Banner<br/>4-Step Clinical Triage Chain"]
    BodyMap["Interactive Body Map<br/>10 Anatomical Anchors + Shape Markers"]
    Gauge["SVG Readiness Ring<br/>Dynamic Dashoffset + Inner Metric"]
    Chart["280px+ SVG Trend Chart<br/>Nominal Band + Thresholds + Uncertainty Band"]
    Guidance["Tiered Decision Support Card<br/>Routine / Self-Care / Surgeon / Emergency"]
    Journal["Local Clinical Journal<br/>LocalStorage + Memory Fallback"]
  end

  MS --> FE
  MS --> RE
  MS --> Banner
  MS --> Gauge
  Ind --> RE
  FE --> Chart
  RE --> Gauge
  RE --> BodyMap
  RE --> Guidance
  Sources --> Guidance
```

---

## 📚 Authentic NASA Literature & Data Sourcing

All clinical ranges, physiological mechanisms, and countermeasure guidelines are derived strictly from published NASA human spaceflight literature. For complete citation details, see [docs/SOURCES.md](docs/SOURCES.md).

| # | NASA Source | Scope in Application | Clinical Relevance |
|---|---|---|---|
| **1** | **NASA HRP Evidence Report: "Risk of SANS"** ([hrp.nasa.gov](https://humanresearchroadmap.nasa.gov/evidence/reports/SANS.pdf)) | Ocular & SANS Deep Dive, peripapillary retinal thickness thresholds (280–325 µm), LBNP countermeasure protocols. | Documents cephalad venous fluid shift, optic disc edema, and posterior globe flattening in microgravity. |
| **2** | **NASA Open Science Data Repository (OSDR)** ([osdr.nasa.gov](https://osdr.nasa.gov/)) | Physiological telemetry distributions, omics biomarkers, radiation dosimetry baselines. | Provides empirical spaceflight telemetry envelopes from ISS Expeditions. |
| **3** | **NASA Human Research Roadmap (HRR)** ([humanresearchroadmap.nasa.gov](https://humanresearchroadmap.nasa.gov/)) | Spaceflight 5 Hazards lens (RIDGE: Radiation, Isolation, Distance, Gravity, Environment). | Framework for classifying physiological stressors during exploration missions. |
| **4** | **Mader TH et al. (2011), Ophthalmology** ([hrp.nasa.gov](https://humanresearchroadmap.nasa.gov/)) | SANS clinical classification, visual acuity tracking, cotton wool spot / nerve fiber layer changes. | Landmark clinical publication establishing spaceflight optic disc edema criteria. |
| **5** | **NASA Lifetime Surveillance of Astronaut Health (LSAH)** ([hrp.nasa.gov](https://www.nasa.gov/lsah)) | Multi-system longitudinal baselines, resting cardiovascular recovery curves, post-flight orthostatic recovery. | Defines normative long-duration astronaut adaptation trajectories. |

---

## 🧪 Automated Verification Test Suite (123 Tests)

The embedded test runner at [`tests.html`](https://rohini-s-286.github.io/orbital-field-medical-journal/tests.html) runs **123 automated browser assertions** across 14 specialized test groups with zero external test frameworks:

| Group | Category | Assertions | Verification Proof |
|:---:|---|:---:|---|
| **1** | Indicator Registry & Schema | 14 | Validates all clinical indicators conform to schema and resolve to verified NASA sources. |
| **2** | Three-Reference Status Engine | 14 | Verifies correct status classification across Earth 1g, In-Flight 0g, and personal baseline. |
| **3** | Readiness Formula & Weights | 8 | Validates 10-system weighting mathematics, rounding, and confidence interval bounds. |
| **4** | Safety Bounds & Crisis Floor Caps | 6 | Asserts catastrophic sensor inputs strictly force readiness scores $\le 35\%$. |
| **5** | Dynamic Escalation & Tier Logic | 10 | Verifies dynamic transition between Routine, Self-Care, Flight Surgeon, and Emergency tiers. |
| **6** | Telemetry Validation & Rejection | 8 | Asserts rejection of biologically impossible vitals (e.g., negative pulse, 300 mmHg BP). |
| **7** | Statistical Quality Control (EWMA) | 6 | Tests EWMA ($\alpha=0.3$) and CUSUM drift detection sensitivity for subtle physiological shifts. |
| **8** | Colorblind Accessibility & Redundancy | 8 | Confirms every status level includes unique geometric shape markers and text labels. |
| **9** | Clinical Safety (Zero Drug Dosing) | 6 | Regex audit confirming zero pharmaceutical drug names, units, or dosing instructions. |
| **10** | Offline PWA & Storage Fallback | 8 | Verifies graceful degradation to in-memory caching when `localStorage` is disabled. |
| **11** | PVT Psychomotor Vigilance Timing | 6 | Validates millisecond timer resolution, false start rejection, and attention lapse tracking. |
| **12** | SANS Clinical Deviation Scenario | 8 | Verifies Day 19 scenario parameters, 328 µm thickness, and Flight Surgeon escalation. |
| **13** | Keyboard Navigation & WCAG AA | 6 | Validates ARIA attributes, tab semantics, and keyboard focus traps in modal dialogs. |
| **14** | **Single Source of Truth & Forecasting** | 15 | **Proves 100% agreement between `MissionState`, `ForecastEngine`, `ReadinessEngine`, and DOM.** |

---

## ♿ Spaceflight Ergonomics & Accessibility

- **Pressurized Spacesuit Glove Operation:** All interactive elements (buttons, sliders, tabs, nodes) enforce minimum **$48 \times 48\text{ px}$ hit targets** with generous padding.
- **Colorblind-Safe Multi-Signal Redundancy:** Telemetry status is never communicated by color alone:
  - **In Range:** Emerald `#0B7A56` + Circle marker (`●`) + `"In range"` + solid border.
  - **Watch / Attention:** Ochre `#C98A1B` + Alert Triangle (`▲`) + `"Watch"` + dashed border.
  - **Contact Flight Surgeon:** Vermillion `#E34234` + Diamond marker (`◆`) + `"Contact flight surgeon"` + 2px border.
  - **Emergency:** Vermillion Fill + Octagon marker (`⬢`) + `"Emergency"` + high-contrast outline.
- **Ultra-High Contrast Ratios:**
  - Day Cabin Body Text on Warm Ivory: **13.7:1** (Exceeds WCAG AAA).
  - Night Cabin Body Text on Deep Slate: **14.2:1** (Exceeds WCAG AAA).
  - Minimum caption text size: **13px** (contrast $\ge 6.2:1$).
- **Circadian Night Cabin Mode:** One-click toggle switches the interface from daytime warm ivory to deep melanopic-preserving red/amber slate, reducing circadian phase disruption during sleep shifts.

---

## 📦 Offline PWA & Service Worker

The application operates **100% offline without network access** via a versioned cache-first Service Worker (`ofmj-v16`):
- Precaches all HTML, CSS, JavaScript modules, fonts (`Fraunces`, `Inter`), icons, and data dictionaries.
- Strict relative pathing (`./`) ensures seamless execution under root domains (`https://example.com/`) or GitHub Pages project subpaths (`/orbital-field-medical-journal/`).
- Web App Manifest configured for standalone fullscreen installation on iPad, Android tablets, and mission laptops.

---

## 💻 How to Run Locally

Because OFMJ is built entirely with standard modern web technologies, **it requires zero build steps, zero transpilers, and zero `npm install` packages**.

### Option A: Python Standard Library (Recommended)
```bash
# Clone the repository
git clone https://github.com/Rohini-S-286/orbital-field-medical-journal.git
cd orbital-field-medical-journal

# Start local HTTP server
python -m http.server 8080
```
Open **`http://localhost:8080/`** in any modern web browser.

### Option B: Node.js
```bash
npx serve -l 8080 .
```

---

## 🚀 How to Deploy

The application is a pure static web bundle and can be deployed to any host in seconds:

### Deploy to Vercel
```bash
# Install Vercel CLI (optional) or deploy directly
npx vercel deploy --prod
```
- **Framework Preset:** `Other`
- **Root Directory:** `./`
- **Build Command:** *(Leave empty)*
- **Output Directory:** `./`

### Deploy to Netlify
A pre-configured [`netlify.toml`](netlify.toml) is included with security headers and caching rules:
```bash
npx netlify deploy --prod --dir .
```

### Deploy to GitHub Pages
1. Push to your repository's `main` branch.
2. Under **Settings > Pages**, set **Source** to `Deploy from a branch` and select `/ (root)`.
3. The included `.nojekyll` file prevents GitHub Pages from ignoring folders starting with underscores.

---

## ⚖️ Limitations & Clinical Ethics

1. **Simulation & Training Purpose:** Orbital Field Medical Journal is an interactive prototype developed for research, operational concept demonstration, and the NASA Space Apps Challenge 2026. It is **not a certified medical diagnostic device** and is not approved for actual clinical flight operations.
2. **Zero Drug Dosing Policy:** To prevent improper medical intervention without real-time telemedicine oversight, the system strictly provides operational and physical countermeasures (e.g., LBNP, exercise, ventilation checks). No pharmaceutical dosing is provided.
3. **Linear Extrapolation Caveats:** The single-subject linear forecast model ($m = +4.5\text{ µm/day}$) is an illustrative engineering demonstration. Biological tissue remodeling in microgravity is non-linear and exhibits individual-specific plateau dynamics. Actual deep-space operations require crew-specific baseline calibration, optical coherence tomography (OCT) imaging, and flight surgeon confirmation.
4. **NASA Non-Affiliation:** This project is not affiliated with, funded by, or officially endorsed by NASA or any national space agency.

---

## 👥 Project Team

- **Rohini S** — *Senior Full-Stack Engineer & UX Lead*  
  Architecture, telemetry analytics engines, predictive forecasting, accessibility design, and clinical modeling.

---

## 📄 License

This project is open-source under the [MIT License](LICENSE) © 2026 Rohini S.
