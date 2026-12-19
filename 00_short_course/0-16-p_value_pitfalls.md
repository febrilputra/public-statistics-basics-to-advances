# Short Course 16 - P-Value Pitfalls and Multiple Testing

> **Full chapter:** [Chapter 16 - P-Value Pitfalls and Multiple Testing](../16_p_value_pitfalls/) (Lessons 16.1-16.5) · **Previous:** [Short course 15](0-15-power_and_power_analysis.md) · **Next:** [Short course 17](0-17-anova_and_ancova.md)

## The one idea

- Each test at $\alpha = 0.05$ has a 5% false-alarm risk, so running many tests almost guarantees some false positives.
- Corrections control either the chance of **any** false claim (FWER: Bonferroni, Holm) or the **share** of false claims (FDR: Benjamini-Hochberg).
- Hidden choices, like peeking at the data or picking the best result, are multiple testing too.

![Left: twenty circles, one per null test, each with its p-value; one circle, test 10 with p = 0.028, is red, the others are light blue. Right: the curve 1 − 0.95^m rising with the number of tests, with points m = 1: 0.050, m = 5: 0.226, m = 10: 0.401, m = 20: 0.642 and m = 50: 0.923](../16_p_value_pitfalls/figures/multiple_testing_problem.png)

---

## The fundamental concepts

**1. The multiple testing problem.** With $m$ independent true-null tests,

$$P(\text{at least one false positive}) = 1 - (1 - \alpha)^m$$

- 0.40 for 10 tests, 0.64 for 20.
- The expected number of false positives is $m\alpha$.

*(Lesson 16.1)*

**2. FWER and FDR.**

- FWER $= P(V \ge 1)$, the chance of any false claim: strict, for confirmatory work.
- FDR = the average share of false claims among discoveries: lenient, for screening.

*(Lesson 16.2)*

![Ten rows, one per repeated study, each made of green squares for true discoveries and red squares for false ones; three rows contain a red square. For each row V/R is shown: 1/8 = 0.125, 1/9 = 0.111 and 2/9 = 0.222, and 0 for the rest. Bottom: FWER = 3/10 = 0.30 and FDR = average of the V/R values = 0.046. Right: boxes defining FWER = P(V ≥ 1) and FDR = E(V/max(R, 1))](../16_p_value_pitfalls/figures/fwer_vs_fdr.png)

The same 10 studies scored two ways:

- 3 of the 10 studies contain a false discovery, so the FWER is 0.30.
- But false discoveries are only a small part of each list, so the FDR is just 0.046.

**3. Bonferroni and Holm.**

- Bonferroni rejects when $p \le \alpha/m$.
- Holm sorts the p-values and compares $p_{(k)}$ with $\alpha/(m - k + 1)$, stopping at the first failure.
- Holm controls FWER and always rejects at least as many.

*(Lesson 16.3)*

![Left: five sorted p-values (0.001, 0.012, 0.021, 0.040, 0.200) on a log scale with Bonferroni's flat threshold 0.01 and Holm's rising staircase 0.01, 0.0125, 0.0167, 0.025, 0.05; the first two points are green (rejected by Holm) and an arrow marks the stop at 0.021 > 0.0167. Right: bars of raw, Bonferroni and Holm adjusted p-values for each test with a dashed line at 0.05; Bonferroni rejects only the first test, Holm the first two](../16_p_value_pitfalls/figures/bonferroni_vs_holm.png)

- Left: Bonferroni's cutoff stays at 0.01 for every test. Holm's cutoff rises step by step, so 0.012 passes (≤ 0.0125). Holm stops at 0.021, which is above 0.0167.
- Right: the same decisions as adjusted p-values. A test is rejected if its bar is at or below the 0.05 line.

**4. Benjamini-Hochberg.**

- Compare $p_{(k)}$ with the rising line $(k/m)q$.
- Find the largest $k$ under the line and reject the $k$ smallest.
- It controls FDR and usually finds many more effects.

*(Lesson 16.4)*

![Left: the five sorted example p-values on a log scale against the BH line 0.01, 0.02, 0.03, 0.04, 0.05 and the flat Bonferroni line at 0.01; the first four points are blue and on or under the BH line, and an arrow marks k = 4 as the largest k under the line. Right: a simulation of 3,000 studies with 80 true nulls and 20 real effects; estimated FWER is 0.041 for Bonferroni, 0.044 for Holm and 0.410 for BH, while estimated FDR is 0.006, 0.006 and 0.040; Bonferroni and Holm make 6.4 and 6.5 discoveries per study, BH 12.8](../16_p_value_pitfalls/figures/benjamini_hochberg.png)

**5. Selection, optional stopping and the winner's curse.**

- Choosing the analysis after seeing the data, or stopping at the first $p \le 0.05$, inflates false positives (19% instead of 5% with 10 looks).
- The largest estimate tends to overstate the true effect.
- Pre-plan, report everything, confirm on new data.

*(Lesson 16.5)*

![Three panels. A: p-value paths over 10 looks (every 20 observations) for null studies; red paths cross below p = 0.05 and stop with a star, light-blue paths never cross. B: false positive rate 5.1% for one planned test at n = 200 versus 19.3% for 10 looks with stopping at the first p ≤ 0.05, from 20,000 simulated studies. C: 20 noisy estimates of the same true effect 0.2 with 95% intervals; the largest, the "winner", is 0.44, more than double the truth](../16_p_value_pitfalls/figures/optional_stopping_and_winners_curse.png)

- A: with no real effect, some studies dip below 0.05 at some look just by chance, and peeking catches them.
- B: one planned test keeps the false positive rate at 5%. Peeking 10 times nearly quadruples it, to 19%.
- C: the "winning" estimate (0.44) is more than twice the true effect (0.2), only because it was chosen for being the largest.

---

## Formulas to remember

| Quantity | Formula |
|---|---|
| chance of any false positive | $1 - (1 - \alpha)^m$ |
| expected false positives | $m\alpha$ |
| Bonferroni | reject if $p \le \alpha/m$ |
| Holm | $p_{(k)} \le \alpha/(m - k + 1)$, step down |
| Benjamini-Hochberg | largest $k$ with $p_{(k)} \le (k/m)q$, step up |

## Quick check

Four tests give p = 0.001, 0.012, 0.030 and 0.040.

How many are rejected by Bonferroni, Holm and BH at 0.05?

**Answers:**

- Bonferroni ($p \le 0.0125$): 2.
- Holm: 0.001 ≤ 0.0125, 0.012 ≤ 0.0167, 0.030 > 0.025 → stop: 2.
- BH: 0.040 ≤ $(4/4)(0.05)$, so all 4.

## Where it leads

Chapter 17 compares several group means in one test: ANOVA, and ANCOVA with a covariate.
