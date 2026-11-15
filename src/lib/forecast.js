/**
 * Orbital Field Medical Journal - Predictive Decompensation Forecast Engine
 * Computes least-squares linear regression on historical trend data,
 * forecasts future trajectory epochs, projects threshold crossings (335 µm),
 * and generates uncertainty bands (±1.96·SE).
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ForecastEngine = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const DEFAULT_ESCALATION_THRESHOLD_UM = 335; // Simulated Flight Surgeon Consult threshold

  /**
   * Run predictive forecast over historical series.
   * @param {Array<{day: number, value: number}>} series - Historical data points.
   * @param {number} forecastDays - Number of days ahead to forecast (default 7: D20..D26).
   * @param {number} escalationThreshold - Threshold in µm (default 335).
   */
  function generateForecast(series, forecastDays = 7, escalationThreshold = DEFAULT_ESCALATION_THRESHOLD_UM) {
    if (!series || series.length < 2) {
      return {
        hasForecast: false,
        slope: 0,
        slopeFormatted: '+0.0 µm/day',
        daysToThreshold: null,
        projectedDay: null,
        projectedCrossingText: 'Insufficient historical data',
        confidence: 'Low',
        r2: 0,
        se: 0,
        projections: [],
        explanation: 'Telemetry window too brief for regression analysis.',
        assumptions: 'Minimum 3 daily observations required.'
      };
    }

    // Use last 5 points for trend regression (or entire series if fewer)
    const windowPoints = series.slice(-5);
    const n = windowPoints.length;

    let sumX = 0, sumY = 0;
    for (let i = 0; i < n; i++) {
      sumX += windowPoints[i].day;
      sumY += windowPoints[i].value;
    }
    const meanX = sumX / n;
    const meanY = sumY / n;

    let ssXX = 0, ssYY = 0, ssXY = 0;
    for (let i = 0; i < n; i++) {
      const dx = windowPoints[i].day - meanX;
      const dy = windowPoints[i].value - meanY;
      ssXX += dx * dx;
      ssYY += dy * dy;
      ssXY += dx * dy;
    }

    const slope = ssXX !== 0 ? ssXY / ssXX : 0;
    const intercept = meanY - slope * meanX;

    // Residual Sum of Squares (SSE) and Standard Error (SE)
    let sse = 0;
    for (let i = 0; i < n; i++) {
      const predY = intercept + slope * windowPoints[i].day;
      const err = windowPoints[i].value - predY;
      sse += err * err;
    }

    const r2 = ssYY !== 0 ? Math.max(0, 1 - (sse / ssYY)) : (slope === 0 ? 1 : 0);
    const df = Math.max(1, n - 2);
    const se = Math.sqrt(sse / df);

    const sign = slope >= 0 ? '+' : '';
    const slopeFormatted = `Drift: ${sign}${slope.toFixed(1)} µm/day`;
    const slopeUmPerDay = Math.round(slope * 10) / 10;

    // Current latest point
    const latestPoint = windowPoints[windowPoints.length - 1];
    const currentDay = latestPoint.day;
    const currentValue = latestPoint.value;

    // Threshold crossing calculation
    let daysToThreshold = null;
    let projectedDay = null;
    let projectedCrossingText = 'No breach projected';

    if (slope > 0 && currentValue < escalationThreshold) {
      const rawDays = (escalationThreshold - currentValue) / slope;
      daysToThreshold = Math.ceil(rawDays);
      projectedDay = currentDay + daysToThreshold;
      projectedCrossingText = `Projected to reach ${escalationThreshold} µm in ~${daysToThreshold} days (D${projectedDay})`;
    } else if (currentValue >= escalationThreshold) {
      projectedCrossingText = `Threshold (${escalationThreshold} µm) currently breached`;
      daysToThreshold = 0;
      projectedDay = currentDay;
    }

    // Confidence classification
    let confidence = 'Low';
    if (r2 >= 0.85 && se < 1.5 && n >= 5) {
      confidence = 'High';
    } else if (r2 >= 0.60 && se < 3.0) {
      confidence = 'Medium';
    }

    // Generate future projections (e.g. D20..D26)
    const projections = [];
    const margin = 1.96 * Math.max(0.6, se);

    for (let i = 1; i <= forecastDays; i++) {
      const fDay = currentDay + i;
      const fitted = intercept + slope * fDay;
      // Slight expansion of confidence interval as forecast horizon extends
      const distanceFactor = Math.sqrt(1 + (1 / n) + (Math.pow(fDay - meanX, 2) / (ssXX || 1)));
      const adjustedMargin = margin * distanceFactor;

      projections.push({
        day: fDay,
        dayLabel: `Day ${fDay}`,
        value: Math.round(fitted * 10) / 10,
        ciLow: Math.round((fitted - adjustedMargin) * 10) / 10,
        ciHigh: Math.round((fitted + adjustedMargin) * 10) / 10
      });
    }

    const explanation = slope > 0 
      ? `Cephalad fluid redistribution velocity of ${slopeFormatted.replace('Drift: ', '')} indicates progressive optic nerve sheath distension. If unmitigated, SANS findings will escalate to Flight Surgeon consultation tier by Day ${projectedDay}.`
      : 'Trajectory within stable steady-state envelope. No acute threshold breach projected.';

    return {
      hasForecast: true,
      slope,
      slopeUmPerDay,
      slopeFormatted,
      intercept,
      r2: Math.round(r2 * 1000) / 1000,
      se: Math.round(se * 100) / 100,
      confidence,
      escalationThresholdUm: escalationThreshold,
      daysToThreshold,
      projectedDay,
      projectedCrossingText,
      projections,
      explanation,
      assumptions: 'Linear least-squares model (n=5 epochs). Simulated dataset. Assumes constant fluid displacement rate without acute microgravity countermeasure intervention.'
    };
  }

  return {
    DEFAULT_ESCALATION_THRESHOLD_UM,
    generateForecast
  };
});
