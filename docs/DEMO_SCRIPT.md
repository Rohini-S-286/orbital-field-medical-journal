# Orbital Field Medical Journal — 90-Second Hackathon Demo Script

**Project Title:** Orbital Field Medical Journal  
**Challenge:** NASA Space Apps Challenge 2026 — Clinical Spaceflight Human Factors & Decision Support  
**Target Viewport:** Desktop (1440 × 900) / Mobile Responsive (PWA)  
**Total Duration:** 90 Seconds  

---

## Timed Narration Track & On-Screen Action Flow

### [0:00 – 0:15] Act I: The Deep Space Clinical Challenge
- **Narrator Voice:**
  > *"When astronauts travel beyond Low Earth Orbit toward the Moon and Mars, ground communication delay grows from seconds to over twenty minutes. In deep space, crews cannot wait for a real-time telemedicine consultation from Earth when acute physiological changes begin. They need calm, trustworthy, autonomous clinical decision-support software."*
- **On-Screen Action:**
  - View begins on the initial 1440×900 first screen.
  - Hover over the Environment Selector (`ISS (0g)` → `Mars (0.38g)` showing comm latency increase to 12 minutes).
  - Point out the persistent non-diagnostic disclaimer and the compact 5-chip NASA References strip citing the NASA HRP Evidence Report, OSDR, and Human Research Roadmap.

---

### [0:15 – 0:30] Act II: Multi-System Baseline & The Tripartite Model
- **Narrator Voice:**
  > *"The Orbital Field Medical Journal monitors ten physiological subsystems using a three-reference clinical model: terrestrial Earth 1g normal ranges, expected in-flight microgravity adaptation envelopes, and individualized astronaut pre-flight baselines. At Mission Day 14, our crewmember is in nominal steady-state routine: physiological readiness is 100%, and all ten subsystems are strictly in-range."*
- **On-Screen Action:**
  - Click `Reset (Day 14)` to demonstrate baseline nominal status.
  - Show the 10-system Crew Physiological Map contour with all nodes glowing soft emerald.
  - Hover over the Ocular node: displays `Peripapillary retinal thickness: 302 µm (±0 µm baseline shift)`.
  - Point to the synchronized countdown timer (`38:14`) ticking down simultaneously in the KPI card and the Next Due Measurement card.

---

### [0:30 – 0:50] Act III: Longitudinal Drift & Autonomous Detection (Days 15–17)
- **Narrator Voice:**
  > *"Under prolonged weightlessness, roughly two liters of venous blood and interstitial fluid shift headward. On Day 15, daily Optical Coherence Tomography detects the first sub-clinical deviation: peripapillary retinal thickness drifts upward to 310 µm. By Day 17, our longitudinal EWMA statistical engine flags an emerging trajectory shift as thickness reaches 320 µm, autonomously escalating the ocular system to Watch status."*
- **On-Screen Action:**
  - Slide the simulation scrubber from Day 14 → Day 15 → Day 17 (or let Guided Demo advance).
  - Observe the body map marker for Ocular / SANS transitioning to an amber triangle marker (▲) with soft ochre radial glow.
  - Show the 7-day trend telemetry chart updating with non-color-redundant triangle glyphs.

---

### [0:50 – 1:15] Act IV: The Incident — Day 19 SANS Threshold Breach
- **Narrator Voice:**
  > *"On Mission Day 19, the in-flight nominal limit of 325 µm is officially breached as peripapillary retinal thickness reaches 328 µm (+26 µm from personal baseline). Instantly, the 4-stage Clinical Escalation Banner triggers across the top:
  > Step 1 captures the raw 328 µm OCT metric;
  > Step 2 autonomously classifies early Frisén Grade 1 optic disc edema;
  > Step 3 computes multi-system readiness at exactly 82% with a 95% confidence interval of 77% to 87%;
  > And Step 4 prescribes non-pharmacologic self-care countermeasures: fifteen-degree head-up sleep elevation, lower body negative pressure sessions, and workstation diffuse lighting recalibration."*
- **On-Screen Action:**
  - Click `▶ Guided Demo (90s)` or `Experience Day 19 SANS Incident`.
  - The Day 19 Incident Banner displays with its four progression cards and timeline strip.
  - The circular Readiness Progress Ring animates smoothly to 82% with centered text: `82% / READINESS / 95% CI: 77%–87%`.
  - Click `How this is calculated` to open the mathematical modal displaying the exact ten-system weights ($\sum w_i = 1.00$) and the subscore breakdown ($0.20 \times 64 + 0.15 \times 64 + 0.15 \times 64 + 0.50 \times 100 = 82$).

---

### [1:15 – 1:30] Act V: Predictive Intelligence & Clinical Governance
- **Narrator Voice:**
  > *"Here is the critical intelligence: rather than waiting for irreversible vision damage, our built-in forecast engine executes least-squares linear regression over the preceding five epochs. It computes a steady cephalad fluid velocity of +4.5 µm per day, and projects that unmitigated swelling will breach the Flight Surgeon alert threshold of 335 µm in approximately two days (Day 21). 
  > Fully offline-first with PWA field cache, zero drug dosing, and 123 automated clinical safety tests passing 100%. This is the calm, precise mission control software future astronauts deserve."*
- **On-Screen Action:**
  - Switch to the `Ocular & SANS Deep Dive` tab.
  - Highlight the 285px SVG Trend Chart displaying the shaded nominal band (280–325 µm), the 302 µm personal baseline, the dashed 335 µm surgeon consult line, and the predictive extrapolation line with its shaded $\pm 1.96 \cdot SE$ uncertainty envelope.
  - Highlight the Decompensation Forecast card: `Drift Velocity: +4.5 µm/day`, `Projected to reach 335 µm in ~2 days (D21)`, `Confidence: High`.
  - Click `Acknowledge & Log Field Note` to demonstrate offline localStorage persistence in the Crew Clinical Journal.
  - Conclude on the clean footer reviewing the Limitations & Ethical AI framework.
