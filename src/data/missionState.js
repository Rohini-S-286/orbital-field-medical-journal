/**
 * Orbital Field Medical Journal - Mission State & Single Source of Truth
 * Canonical scenario definitions, derived physiological metrics, and synchronized stores.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.MissionState = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  // 10 Anatomical Physiological Systems
  const SYSTEMS_CONFIG = [
    { id: 'ocular', name: 'Ocular / SANS', category: 'Neuro-Sensory', weight: 0.20, day14Status: 'in-range', day19Status: 'attention' },
    { id: 'cardio', name: 'Cardiovascular', category: 'Hemodynamic', weight: 0.15, day14Status: 'in-range', day19Status: 'attention' },
    { id: 'neuro', name: 'Neurovestibular', category: 'Sensorimotor', weight: 0.15, day14Status: 'in-range', day19Status: 'attention' },
    { id: 'spine', name: 'Spine & Axial', category: 'Musculoskeletal', weight: 0.10, day14Status: 'in-range', day19Status: 'in-range' },
    { id: 'pulmonary', name: 'Pulmonary', category: 'Respiratory', weight: 0.10, day14Status: 'in-range', day19Status: 'in-range' },
    { id: 'cranial', name: 'Brain & Behavior', category: 'Cognitive', weight: 0.10, day14Status: 'in-range', day19Status: 'in-range' },
    { id: 'sleep', name: 'Sleep & Circadian', category: 'Circadian', weight: 0.05, day14Status: 'in-range', day19Status: 'in-range' },
    { id: 'immune', name: 'Immune & Radiation', category: 'Cellular', weight: 0.05, day14Status: 'in-range', day19Status: 'in-range' },
    { id: 'metabolic', name: 'Metabolic Core', category: 'Endocrine', weight: 0.05, day14Status: 'in-range', day19Status: 'in-range' },
    { id: 'limbs', name: 'Lower Limbs', category: 'Musculoskeletal', weight: 0.05, day14Status: 'in-range', day19Status: 'in-range' }
  ];

  // Least-Squares Linear Regression Calculation
  function computeLinearRegression(dataPoints) {
    if (!dataPoints || dataPoints.length < 2) {
      return { slope: 0, intercept: 0, r2: 0, se: 0, formattedSlope: '+0.0 µm/day' };
    }
    const n = dataPoints.length;
    let sumX = 0, sumY = 0;
    for (let i = 0; i < n; i++) {
      sumX += dataPoints[i].day;
      sumY += dataPoints[i].value;
    }
    const meanX = sumX / n;
    const meanY = sumY / n;

    let ssXX = 0, ssYY = 0, ssXY = 0;
    for (let i = 0; i < n; i++) {
      const dx = dataPoints[i].day - meanX;
      const dy = dataPoints[i].value - meanY;
      ssXX += dx * dx;
      ssYY += dy * dy;
      ssXY += dx * dy;
    }

    const slope = ssXX !== 0 ? ssXY / ssXX : 0;
    const intercept = meanY - slope * meanX;

    // Residual Sum of Squares (SSE) and Standard Error
    let sse = 0;
    for (let i = 0; i < n; i++) {
      const predY = intercept + slope * dataPoints[i].day;
      const err = dataPoints[i].value - predY;
      sse += err * err;
    }
    const r2 = ssYY !== 0 ? Math.max(0, 1 - (sse / ssYY)) : 1;
    const df = Math.max(1, n - 2);
    const se = Math.sqrt(sse / df);
    const sign = slope >= 0 ? '+' : '';
    const formattedSlope = `${sign}${slope.toFixed(1)} µm/day`;

    return {
      n,
      slope,
      intercept,
      r2,
      se,
      formattedSlope
    };
  }

  // Canonical Daily Series for D13..D19
  const CANONICAL_SERIES_D13_D19 = [
    { day: 13, value: 301 },
    { day: 14, value: 302 },
    { day: 15, value: 310 },
    { day: 16, value: 315 },
    { day: 17, value: 320 },
    { day: 18, value: 324 },
    { day: 19, value: 328 }
  ];

  // Regression over last 5 days (D15..D19)
  const regressionD15_D19 = computeLinearRegression(CANONICAL_SERIES_D13_D19.slice(2));

  // Shared Synchronized Countdown Timer Store
  class SynchronizedCountdownStore {
    constructor(initialSeconds = 38 * 60 + 14) {
      this.seconds = initialSeconds;
      this.subscribers = new Set();
      this.intervalId = null;
    }

    getSeconds() {
      return this.seconds;
    }

    getTimeString() {
      if (this.seconds <= 0) return 'DUE NOW';
      const m = Math.floor(this.seconds / 60);
      const s = this.seconds % 60;
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    subscribe(callback) {
      this.subscribers.add(callback);
      // Immediately notify with current value
      callback(this.seconds, this.getTimeString());
      return () => this.subscribers.delete(callback);
    }

    notify() {
      const timeStr = this.getTimeString();
      for (const fn of this.subscribers) {
        try {
          fn(this.seconds, timeStr);
        } catch (err) {
          console.error('Countdown subscriber error:', err);
        }
      }
    }

    tick() {
      if (this.seconds > 0) {
        this.seconds--;
        this.notify();
      }
    }

    start() {
      if (!this.intervalId) {
        this.intervalId = setInterval(() => this.tick(), 1000);
      }
    }

    stop() {
      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
    }

    reset(seconds = 38 * 60 + 14) {
      this.seconds = seconds;
      this.notify();
    }
  }

  const countdownStore = new SynchronizedCountdownStore();

  // Canonical Mission Scenario Definitions
  const DAY_19_SCENARIO = {
    day: 19,
    scenarioName: 'Day 19: Simulated Scenario: SANS Threshold Breach',
    scenarioShortName: 'Day 19 SANS Incident',
    metricName: 'Peripapillary retinal thickness',
    clinicalFinding: 'Optic disc edema pattern under cephalad fluid shift',
    unit: 'µm',
    baselineThicknessUm: 302,
    inflightNominalBand: [280, 325],
    inflightUpperLimitUm: 325,
    earth1gBand: [270, 300],
    currentThicknessUm: 328,
    escalationThresholdUm: 335, // Simulated Flight Surgeon Consult threshold

    // Computed derived properties (never typed)
    get deltaFromBaseline() {
      return this.currentThicknessUm - this.baselineThicknessUm; // +26
    },
    get deltaOverLimit() {
      return this.currentThicknessUm - this.inflightUpperLimitUm; // +3
    },
    get deltaFromBaselineFormatted() {
      const d = this.deltaFromBaseline;
      return `${d >= 0 ? '+' : ''}${d} µm`;
    },
    get deltaOverLimitFormatted() {
      const d = this.deltaOverLimit;
      return `${d >= 0 ? '+' : ''}${d} µm`;
    },

    dailySeries: CANONICAL_SERIES_D13_D19,
    regression: regressionD15_D19,

    // Readiness & CI
    readinessPct: 82,
    readinessCI: [77, 87],
    readinessCILabel: '95% CI: 77%–87%',
    readinessRationale: 'Ocular SANS optic disc thickening (328 µm) drifts above 325 µm in-flight limit.',

    // Multi-system Status
    systems: SYSTEMS_CONFIG.map(s => ({
      ...s,
      status: s.day19Status
    })),
    get systemsInRangeCount() {
      return this.systems.filter(s => s.status === 'in-range').length; // 7
    },
    get flaggedForReviewCount() {
      return this.systems.filter(s => s.status !== 'in-range').length; // 3
    },
    get systemsRatioText() {
      return `${this.systemsInRangeCount} / ${this.systems.length}`;
    },
    get systemsSummaryText() {
      return `${this.flaggedForReviewCount} flagged for review`;
    },

    // Adherence
    protocolAdherenceDays: 19,
    protocolAdherencePct: 100,
    protocolAdherenceText: '19 days, 100%'
  };

  const DAY_14_SCENARIO = {
    day: 14,
    scenarioName: 'Day 14: Mid-Mission Routine',
    scenarioShortName: 'Day 14 Nominal Routine',
    metricName: 'Peripapillary retinal thickness',
    unit: 'µm',
    baselineThicknessUm: 302,
    inflightNominalBand: [280, 325],
    inflightUpperLimitUm: 325,
    earth1gBand: [270, 300],
    currentThicknessUm: 302,
    escalationThresholdUm: 335,

    get deltaFromBaseline() {
      return this.currentThicknessUm - this.baselineThicknessUm; // 0
    },
    get deltaOverLimit() {
      return Math.max(0, this.currentThicknessUm - this.inflightUpperLimitUm); // 0
    },
    get deltaFromBaselineFormatted() {
      return '±0 µm';
    },
    get deltaOverLimitFormatted() {
      return '0 µm';
    },

    dailySeries: [
      { day: 10, value: 302 },
      { day: 11, value: 301 },
      { day: 12, value: 302 },
      { day: 13, value: 301 },
      { day: 14, value: 302 }
    ],
    regression: {
      n: 5,
      slope: 0.0,
      intercept: 301.6,
      r2: 0.05,
      se: 0.5,
      formattedSlope: '+0.0 µm/day'
    },

    readinessPct: 100,
    readinessCI: [95, 100],
    readinessCILabel: '95% CI: 95%–100%',
    readinessRationale: 'All systems nominal within in-flight adaptation envelope.',

    systems: SYSTEMS_CONFIG.map(s => ({
      ...s,
      status: s.day14Status
    })),
    get systemsInRangeCount() {
      return this.systems.filter(s => s.status === 'in-range').length; // 10
    },
    get flaggedForReviewCount() {
      return this.systems.filter(s => s.status !== 'in-range').length; // 0
    },
    get systemsRatioText() {
      return `${this.systemsInRangeCount} / ${this.systems.length}`;
    },
    get systemsSummaryText() {
      return 'All systems nominal';
    },

    protocolAdherenceDays: 14,
    protocolAdherencePct: 100,
    protocolAdherenceText: '14 days, 100%'
  };

  return {
    SYSTEMS_CONFIG,
    DAY_19_SCENARIO,
    DAY_14_SCENARIO,
    computeLinearRegression,
    countdownStore,
    // Helper to get active scenario by day number
    getScenario: function (dayNumber) {
      if (dayNumber === 19) return DAY_19_SCENARIO;
      return DAY_14_SCENARIO;
    }
  };
});
