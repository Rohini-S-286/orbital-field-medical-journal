# Orbital Field Medical Journal — 7-Slide Official Pitch Deck
**NASA Space Apps Challenge 2026 Submission**  
**Presenter:** Rohini S (Senior Full-Stack Engineer & UX Lead)  
**Live Interactive Deck:** [https://rohini-s-286.github.io/orbital-field-medical-journal/slides.html](https://rohini-s-286.github.io/orbital-field-medical-journal/slides.html)  
**Total Slide Count:** 7 Slides (Meets the "no more than 7 slides" eligibility constraint)

---

## Slide 1: Title & Overview
- **Header:** 🛰️ NASA Space Apps Challenge 2026 Submission
- **Title:** **Orbital Field Medical Journal**
- **Subtitle:** Autonomous Spaceflight Physiological Decision Support & Predictive Decompensation Forecasting
- **Key Badges:**
  - Mission Profile: Expedition 72 / Deep Space Mars Transit
  - Clinical Architecture: Three-Reference Adaptation Model
  - Verification Status: 123 / 123 Automated Tests Passing (100%)
- **Visual:** Clean medical typography, mission status pill (`MET Day 19 • 12:24:00 UTC`), Mars / ISS environment icons.
- **Presenter Script (15s):**  
  *"Welcome. I am Rohini S, and this is the Orbital Field Medical Journal—an offline-first, zero-dependency clinical decision support system engineered for autonomous astronaut health assessment during long-duration spaceflight."*

---

## Slide 2: The Problem: The 24-Minute Telemedicine Boundary
- **Header:** 🚨 The Deep Space Clinical Challenge
- **Title:** **The 24-Minute Telemedicine Boundary**
- **Subtitle:** Why Earth-dependent telemedicine fails beyond Low Earth Orbit
- **Key Points:**
  1. **Speed-of-Light Radio Latency:** In deep space (Mars transit), radio transmissions take up to 24 minutes one-way (48 minutes round-trip). Real-time telemedicine from Earth is impossible.
  2. **Microgravity Remodeling:** Weightlessness shifts ~2 liters of venous fluid headward, induces neuro-ocular changes (SANS), and alters baroreflex sensitivity.
  3. **Terrestrial Envelopes Are Invalid:** Comparing in-flight telemetry against 1g sea-level medical norms triggers false-alarm triage.
- **Presenter Script (15s):**  
  *"When crews travel to Mars, ground communication delay reaches up to 24 minutes each way. When acute cephalad fluid shifts or vision changes begin, astronauts cannot wait an hour for ground flight surgeons. They need trustworthy, in-cabin decision autonomy."*

---

## Slide 3: Solution Architecture: The Three-Reference Model
- **Header:** 🏛️ System Architecture
- **Title:** **Three-Reference Adaptation Model & 10 Anatomical Systems**
- **Subtitle:** Editorial-clinical clarity replacing high-glare sci-fi HUDs
- **The Tripartite Reference Architecture:**
  1. **Earth 1g Range:** Standard terrestrial resting norms.
  2. **In-Flight 0g Envelope:** Expected non-pathological microgravity remodeling (NASA-STD-3001).
  3. **Personal Baseline:** Individual rolling pre-flight and in-flight mean.
- **Human-System Ergonomics:**
  - 10 anatomical organ systems with high-contrast SVG line-art contours.
  - Multi-signal red-green colorblind redundancy: every status uses Color + Distinct Geometric Shape (● Circle, ▲ Triangle, ◆ Diamond, ⬢ Octagon) + Text Label.
  - 48×48px pressurized spacesuit glove targets and WCAG AAA 14.2:1 contrast.
- **Presenter Script (15s):**  
  *"Our solution evaluates ten anatomical systems against three concurrent benchmarks: Earth 1g, the expected in-flight microgravity envelope, and the astronaut's personal baseline. Combined with colorblind-safe shape markers and glove-friendly touch targets, it provides calm, fatigue-reducing clarity."*

---

## Slide 4: Clinical Simulation: Mission Day 19 SANS Incident
- **Header:** ⚡ Clinical Simulation Drill
- **Title:** **Mission Day 19: SANS Threshold Breach Drill**
- **Subtitle:** Autonomous multi-system triage executed without ground consultation
- **4-Stage Escalation Sequence:**
  - **Step 1 (Raw Metric):** Peripapillary retinal thickness drifts to **328 µm** (+26 µm baseline shift; +3 µm above 325 µm limit).
  - **Step 2 (Classification):** Autonomously classifies early Spaceflight-Associated Neuro-ocular Syndrome (SANS) optic disc edema.
  - **Step 3 (Readiness Adjustment):** Multi-system readiness recalibrates to **82% (95% CI: 77%–87%)**.
  - **Step 4 (Countermeasures):** Initiates non-pharmacologic self-care (LBNP -25 mmHg, 15° head-up sleep elevation, optical re-scan). *Strict zero drug dosing.*
- **Presenter Script (15s):**  
  *"On Mission Day 19, retinal thickness crosses the 325 µm upper limit to 328 µm. Instantly, our four-stage incident banner triggers: capturing the metric, classifying early optic disc edema, recalibrating readiness to 82%, and prescribing operational physical countermeasures—with strictly zero drug dosing."*

---

## Slide 5: Predictive Intelligence: Decompensation Forecast Engine
- **Header:** 📈 Predictive Intelligence
- **Title:** **Predictive Decompensation Forecast Engine**
- **Subtitle:** Detecting trajectory acceleration before irreversible vision loss occurs
- **Key Analytics:**
  - **Least-Squares Regression Slope:** **+4.5 µm/day** ($R^2 = 0.997$, $SE = 0.48\text{ µm}$) calculated across D15–D19.
  - **Decompensation Projection:** Predicts peripapillary thickness will cross the **335 µm Flight Surgeon Review Threshold in ~2 days (Day 21)** without intervention.
  - **Visualizer:** 285px+ SVG chart rendering 280–325 µm nominal band, 325 µm limit, 335 µm threshold line, dashed projection, and shaded $\pm 1.96 \cdot SE$ uncertainty band.
- **Presenter Script (15s):**  
  *"Instead of waiting for irreversible vision impairment, our built-in forecast engine executes linear regression across historical epochs. It calculates a cephalad fluid velocity of +4.5 µm per day, projecting the crewmember will breach the Flight Surgeon alert threshold in approximately two days."*

---

## Slide 6: Clinical Governance & Automated Verification
- **Header:** 🛡️ Clinical Safety & Verification
- **Title:** **Authentic NASA Sourcing & 100% Automated Testing**
- **Subtitle:** Built on verified spaceflight literature and validated with 123 browser assertions
- **Authentic Evidence Grounding:**
  - Derived strictly from 5 NASA sources: NASA HRP Evidence Report on SANS, NASA OSDR, NASA Human Research Roadmap, Mader et al. (2011), and NASA LSAH.
  - Strict clinical mandate: Zero drug dosing or unverified pharmacological regimens.
- **Verification Proofs:**
  - **123 / 123 Automated Assertions Passing (100%)** in `tests.html`.
  - Proves single source of truth architecture (`MissionState`), crisis floor safety caps ($\le 35\%$), impossible vital rejection, and WCAG AA accessibility.
- **Presenter Script (15s):**  
  *"The platform is grounded in five authentic NASA Human Research Program publications, completely eliminates drug dosing risks, and is validated by a 123-assertion automated browser test suite that guarantees mathematical consistency across all components."*

---

## Slide 7: Summary & Official Submission Links
- **Header:** 🚀 Summary & Submission Links
- **Title:** **Empowering Astronauts Beyond Low Earth Orbit**
- **Subtitle:** Calm, trustworthy, predictive clinical software engineered for humanity's next giant leap
- **Official Public URLs:**
  - **Live Web Application:** [https://rohini-s-286.github.io/orbital-field-medical-journal/](https://rohini-s-286.github.io/orbital-field-medical-journal/)
  - **Interactive Test Suite (123 Tests):** [https://rohini-s-286.github.io/orbital-field-medical-journal/tests.html](https://rohini-s-286.github.io/orbital-field-medical-journal/tests.html)
  - **Source Code Repository:** [https://github.com/Rohini-S-286/orbital-field-medical-journal](https://github.com/Rohini-S-286/orbital-field-medical-journal)
  - **Live 7-Slide Presentation:** [https://rohini-s-286.github.io/orbital-field-medical-journal/slides.html](https://rohini-s-286.github.io/orbital-field-medical-journal/slides.html)
- **Presenter Script (15s):**  
  *"The Orbital Field Medical Journal brings clinical mission control directly into the astronaut's cabin. You can explore the live prototype and test suite at the public links above. Thank you."*

---

# Alternative: 30-Second Rapid Video Storyboard & Script
*(For submissions choosing a video under 30 seconds)*

| Timestamp | Visual Screen Action | Voiceover Narration |
|---|---|---|
| **0:00 – 0:06** (6s) | Show initial 1440×900 desktop screen. Switch environment to `Mars (0.38g)` showing 12-min comm delay badge. | *"On long-duration missions to Mars, communication latency with Earth reaches 24 minutes. When acute physiological shifts occur, astronauts cannot wait for Houston."* |
| **0:06 – 0:14** (8s) | Click `Experience Day 19 Incident`. The 4-step escalation banner triggers; Readiness ring animates to 82% (95% CI: 77%–87%). | *"Meet the Orbital Field Medical Journal. On Mission Day 19, retinal thickness crosses the in-flight limit to 328 µm. The system autonomously classifies early SANS and adjusts readiness to 82%."* |
| **0:14 – 0:23** (9s) | Switch to `Ocular & SANS Deep Dive` tab. Highlight SVG trend chart with +4.5 µm/day drift slope and projection to 335 µm threshold. | *"Our predictive engine forecasts that swelling will reach the Flight Surgeon threshold in ~2 days, prescribing non-pharmacologic countermeasures with zero drug dosing."* |
| **0:23 – 0:30** (7s) | Quick flash to `tests.html` showing 123/123 passing, then conclude on the live GitHub URL. | *"100% offline-ready, backed by NASA research, and verified by 123 automated tests. Autonomous health for deep space exploration."* |
