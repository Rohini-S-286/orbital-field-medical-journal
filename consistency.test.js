/**
 * Orbital Field Medical Journal - Consistency & Single Source of Truth Test Suite
 * Asserts strict consistency across all components:
 * 1. Readiness CI must be 77%–87% (82 ± 5) on Day 19; rejects 86%–96% and 84%–90%.
 * 2. Day 19 baseline shift must be computed as +26 µm (328 - 302); rejects hardcoded +4 µm.
 * 3. Countdown timer displays must be strictly synchronized and identical.
 * 4. Derived values: deltaFromBaseline (+26 µm), deltaOverLimit (+3 µm), systems ratio (7/10).
 * 5. Drift slope: least-squares linear regression (+4.5 µm/day); rejects 'up 10.8'.
 */

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.ConsistencyTestSuite = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  function runConsistencyTests(context = {}) {
    const results = [];
    function assert(name, condition, details = '') {
      results.push({ name, passed: Boolean(condition), details });
      if (!condition) {
        console.error(`[FAIL] ${name}: ${details}`);
      } else {
        console.log(`[PASS] ${name}`);
      }
    }

    const doc = context.document || (typeof document !== 'undefined' ? document : null);
    const win = context.window || (typeof window !== 'undefined' ? window : null);
    const MS = (win && win.MissionState) || (typeof MissionState !== 'undefined' ? MissionState : null) || (typeof require === 'function' ? require('./src/data/missionState.js') : null);

    // 1. MissionState Object & Canonical Values
    assert('MissionState is exported and defined', !!MS);
    if (MS) {
      const d19 = MS.DAY_19_SCENARIO;
      assert('Day 19 baseline thickness is 302 µm', d19.baselineThicknessUm === 302);
      assert('Day 19 current thickness is 328 µm', d19.currentThicknessUm === 328);
      assert('Day 19 in-flight limit is 325 µm', d19.inflightUpperLimitUm === 325);
      
      // Derived values
      assert('Derived deltaFromBaseline is strictly +26 µm', d19.deltaFromBaseline === 26, `Got: ${d19.deltaFromBaseline}`);
      assert('Derived deltaOverLimit is strictly +3 µm', d19.deltaOverLimit === 3, `Got: ${d19.deltaOverLimit}`);
      assert('Derived deltaFromBaselineFormatted is "+26 µm"', d19.deltaFromBaselineFormatted === '+26 µm', `Got: ${d19.deltaFromBaselineFormatted}`);
      assert('Derived deltaOverLimitFormatted is "+3 µm"', d19.deltaOverLimitFormatted === '+3 µm', `Got: ${d19.deltaOverLimitFormatted}`);

      // Regression slope
      assert('Least-squares linear regression slope is +4.5 µm/day', d19.regression.formattedSlope === '+4.5 µm/day', `Got: ${d19.regression.formattedSlope}`);
      
      // Systems ratio
      assert('Systems in-range count is 7', d19.systemsInRangeCount === 7, `Got: ${d19.systemsInRangeCount}`);
      assert('Systems flagged for review count is 3', d19.flaggedForReviewCount === 3, `Got: ${d19.flaggedForReviewCount}`);
      assert('Systems ratio text is "7 / 10"', d19.systemsRatioText === '7 / 10', `Got: ${d19.systemsRatioText}`);
      assert('Systems summary text is "3 flagged for review"', d19.systemsSummaryText === '3 flagged for review', `Got: ${d19.systemsSummaryText}`);

      // Readiness CI
      assert('Day 19 Readiness is 82%', d19.readinessPct === 82);
      assert('Day 19 Readiness CI is strictly [77, 87]', d19.readinessCI[0] === 77 && d19.readinessCI[1] === 87);
      assert('Day 19 Readiness CI label is "95% CI: 77%–87%"', d19.readinessCILabel === '95% CI: 77%–87%');
    }

    // 2. DOM Rendered Text Checks (if DOM available)
    if (doc) {
      const pageText = doc.body ? doc.body.innerText || doc.body.textContent : '';

      // Assert 86% does not appear anywhere
      assert('No instance of "86%" appears in rendered text', !pageText.includes('86%'), 'Found prohibited "86%" in rendered text');

      // Assert prohibited CI ranges do not appear
      assert('No instance of "86%–96%" in rendered text', !pageText.includes('86%–96%') && !pageText.includes('86%-96%'));
      assert('No instance of "84%–90%" in rendered text', !pageText.includes('84%–90%') && !pageText.includes('84%-90%'));

      // Assert Day 19 elements if Day 19 is active
      const stateObj = (win && win.state) || {};
      const isDay19 = stateObj.demoDay === 19 || pageText.includes('Mission Day 19') || pageText.includes('Threshold Breach');

      if (isDay19) {
        const kpiCi = doc.getElementById('kpi-readiness-sub');
        const ringCi = doc.getElementById('readiness-ci-text');
        if (kpiCi) {
          assert('KPI Readiness CI is "95% CI: 77%–87%"', kpiCi.textContent.includes('77%–87%') || kpiCi.textContent.includes('77%-87%'), `Got: ${kpiCi.textContent}`);
        }
        if (ringCi) {
          assert('Ring Readiness CI is "95% CI: 77%–87%"', ringCi.textContent.includes('77%–87%') || ringCi.textContent.includes('77%-87%'), `Got: ${ringCi.textContent}`);
        }

        const m1Sub = doc.getElementById('overview-selected-m1-sub');
        if (m1Sub) {
          assert('Day 19 baseline shift is "+26 µm"', m1Sub.textContent.includes('+26 µm') || m1Sub.textContent.includes('+26'), `Got: ${m1Sub.textContent}`);
        }
      }

      // Assert Countdown timer elements are synchronized
      const kpiCountdown = doc.getElementById('kpi-countdown-val');
      const dueCountdown = doc.getElementById('measurement-countdown-timer');
      if (kpiCountdown && dueCountdown) {
        const val1 = kpiCountdown.textContent.trim();
        const val2 = dueCountdown.textContent.trim();
        assert('Both countdown elements show identical synchronized value', val1 === val2, `KPI: "${val1}" vs Due Card: "${val2}"`);
      }
    }

    const passedCount = results.filter(r => r.passed).length;
    const failedCount = results.filter(r => !r.passed).length;
    return {
      total: results.length,
      passed: passedCount,
      failed: failedCount,
      isSuccess: failedCount === 0,
      results
    };
  }

  return { runConsistencyTests };
});
