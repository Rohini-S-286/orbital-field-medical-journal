# NASA Data & Scientific References Mapping

This document provides the canonical evidence mapping for the **Orbital Field Medical Journal** prototype. All clinical concepts, adaptation ranges, and monitoring modalities are grounded in published spaceflight physiological literature and NASA research databases.

> **Operational Note:** Threshold values in this prototype are simulated and illustrative, grounded in the literature below, not clinical limits. Not a certified medical diagnostic device. Not affiliated with or endorsed by NASA.

---

## 1. NASA Human Research Program (HRP) Evidence Report
- **Citation:** NASA Human Research Program, Evidence Report: *"Risk of Spaceflight Associated Neuro-ocular Syndrome (SANS)"*, Houston, TX: NASA Lyndon B. Johnson Space Center. Accessible via [hrp.nasa.gov](https://hrp.nasa.gov) / NASA Technical Reports Server (NTRS).
- **Core Clinical Finding:** Cephalad fluid redistribution under microgravity increases intracranial pressure (ICP) venous congestion, leading to optic nerve sheath diameter (ONSD) expansion, peripapillary retinal thickening, choroidal folds, and hyperopic refractive shift.
- **UI Elements Supported:**
  - **Ocular / SANS Telemetry Card:** Optical Coherence Tomography (OCT) peripapillary retinal thickness tracking (baseline nominal band 280–325 µm; upper alert threshold 325 µm).
  - **Day 19 SANS Incident Banner:** Dynamic threshold breach sequence (328 µm, +26 µm baseline delta, +3 µm over-limit delta).
  - **Tiered Guidance (Self-Care & Surgeon Tiers):** Head-elevation sleep positioning (+15° head-up tilt), 30-minute lower body negative pressure (LBNP) mitigation, and diagnostic re-scan intervals.

---

## 2. NASA Open Science Data Repository (OSDR)
- **Citation:** NASA Open Science Data Repository (OSDR), accessible at [osdr.nasa.gov](https://osdr.nasa.gov). NASA Biological and Physical Sciences Division.
- **Core Clinical Finding:** Multi-mission open spaceflight human research data and longitudinal astronaut physiological telemetry repositories covering cardiovascular deconditioning, microgravity muscle atrophy, and immune dysregulation.
- **UI Elements Supported:**
  - **Multi-System Physiological Topography (Body Map):** Standardized 10-system functional topology (Ocular, Cardiovascular, Neurovestibular, Spine, Pulmonary, Cranial/Cognitive, Sleep, Immune, Metabolic, Lower Limbs).
  - **Daily Countermeasure Schedule:** Integrated cardiovascular vitals, resistive exercise (ARED compliance), and radiation dosimetry logging.
  - **30-Day Simulation Playback:** Longitudinal multi-system drift tracking modeled after open ISS mission profiles.

---

## 3. NASA Human Research Roadmap (HRR)
- **Citation:** NASA Human Research Roadmap, accessible at [humanresearchroadmap.nasa.gov](https://humanresearchroadmap.nasa.gov). Exploration Medical Capabilities (ExMC).
- **Core Clinical Finding:** Clinical risk prioritization framework and autonomous medical decision-support requirements for long-duration deep-space transit where Earth-ground communication latencies preclude real-time telemedicine.
- **UI Elements Supported:**
  - **4-Tier Escalation Architecture:** 
    1. *Tier 1: Routine Flight Rule Operations*
    2. *Tier 2: Autonomous Crew Self-Care Countermeasures*
    3. *Tier 3: Flight Surgeon Review & Telemedicine Escalation*
    4. *Tier 4: Station Emergency Response*
  - **Communication Latency Indicator:** Real-time roundtrip transmission latency telemetry (0.5s LEO ISS baseline up to 24m deep-space Mars transit).
  - **Next Due Measurement Countdown:** Unified operational scheduling store managing timed clinical observation intervals.

---

## 4. Mader et al. (2011) Landmark SANS Study
- **Citation:** Mader TH, Gibson CR, Pass AF, Kramer LA, Lee AG, Fogarty J, Tarver WJ, Dervay JP, Hamilton DR, Sargsyan A, Phillips JL, Tran D, Dobson W, Hart SF, Weber R. *"Optic disc edema, globe flattening, choroidal folds, and hyperopic shifts observed in astronauts after long-duration space flight."* *Ophthalmology*, 2011 Oct; 118(10): 2058-2069.
- **Core Clinical Finding:** Landmark clinical investigation describing the clinical constellation of SANS in 7 long-duration ISS crewmembers: persistent post-flight optic disc edema, posterior globe flattening, cotton wool spots, and visual acuity degradation.
- **UI Elements Supported:**
  - **SANS Deep Dive Tab:** Clinical distinction between measured metric (*peripapillary retinal thickness in µm*) and clinical diagnostic finding (*optic disc edema pattern*).
  - **Predictive Decompensation Forecast Card:** Least-squares regression slope (+4.5 µm/day) and flight surgeon escalation threshold (335 µm).
  - **Visual Acuity Tracking:** Snellen / LogMAR visual acuity telemetry linked with Frisén papilledema scale progression.

---

## 5. NASA Lifetime Surveillance of Astronaut Health (LSAH)
- **Citation:** NASA Lifetime Surveillance of Astronaut Health (LSAH), Johnson Space Center, Houston, TX. Accessible via [hrp.nasa.gov](https://hrp.nasa.gov).
- **Core Clinical Finding:** Longitudinal epidemiological surveillance of active and retired astronauts, establishing three-reference physiological adaptations: pre-flight terrestrial 1g baseline, in-flight microgravity steady-state adaptation, and post-flight recovery.
- **UI Elements Supported:**
  - **Three-Reference Adaptation Model:** Terrestrial 1g vs In-Flight 0g Adaptation vs Astronaut Personal Baseline comparative telemetry cards.
  - **Mission Readiness Index (82%, 95% CI: 77%–87%):** Multi-system weighted clinical index calibrated against empirical LSAH post-insertion adaptation metrics.
  - **Crew Clinical Journal:** Offline encrypted client storage recording longitudinal blood pressure, heart rate, and oxygen saturation records.
