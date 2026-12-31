# Lesson 15.5 - Checking Power by Simulation (and Power Mistakes)

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Chapter 9 (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 15 - Power and Power Analysis

## The big picture: if you can describe the study, you can simulate it

**1. Power is a long-run fraction, so count it.**

Power = the fraction of repeated studies that reject ${\color{#0072B2}H_0}$ when the effect is real.

A computer can **run the study** thousands of times with made-up data that has the planned effect, apply the real analysis each time, and count the rejections:

1. Generate data for both groups from the assumed model ($\Delta = 2$, $\sigma = 4$, $n = 64$ per group).
2. Run the planned test (pooled two-sample t-test, $\alpha = 0.05$).
3. Record whether $p < 0.05$.
4. Repeat $B = 10{,}000$ times. **Estimated power** = fraction of rejections.

![Left: a histogram of 10,000 simulated t statistics, centred near 2.8; the 80.3% beyond the cutoff 1.979 are green (significant) and the 19.7% below are light orange. Right: the running estimate of power against the number of simulated studies on a log scale, wandering at first and then settling inside a narrowing ±2 Monte Carlo SE band around the theoretical 0.8015](../figures/simulated_power.png)

- Left: in 80.3% of the 10,000 simulated studies the t statistic passed the cutoff.
- Right: the estimate jumps around for the first few hundred studies, then settles near the theoretical 0.80.

**2. A simulation has its own error.** The estimate $\hat p$ is a sample proportion (Lesson 9.4), so its standard error is

$$\text{MC SE} = \sqrt{\frac{\hat p(1 - \hat p)}{B}}$$

- With $B = 10{,}000$ and $\hat p \approx 0.80$, MC SE ≈ 0.004.
- Our 0.803 is well within ±0.008 of the exact 0.8015.

**Where the MC SE comes from.** "Monte Carlo" is another name for a random simulation. Give each simulated study a number: $X_i = 1$ if it rejects, 0 if it does not. The estimated power is the mean of these numbers:

$$\hat p = \frac{X_1 + X_2 + \dots + X_B}{B}.$$

*Step 1. Find the mean of one $X_i$.* It is 1 with chance $p$ and 0 with chance $1 - p$:

$$E(X_i) = 1 \times p + 0 \times (1 - p) = p.$$

*Step 2. Find the variance of one $X_i$.* Weight the squared distances from $p$ by their chances, then take out $p(1 - p)$:

$$\text{Var}(X_i) = (1 - p)^2\,p + (0 - p)^2(1 - p) = p(1 - p)\big[(1 - p) + p\big] = p(1 - p).$$

*Step 3. Divide by $B$ for the mean.* The studies are independent, so the rule $\sigma^2/n$ of Lesson 8.5 holds with $n = B$:

$$\text{Var}(\hat p) = \frac{p(1 - p)}{B}.$$

*Step 4. Take the root.* We do not know $p$, so we use $\hat p$ in its place:

$$\boxed{\text{MC SE} = \sqrt{\frac{\hat p(1 - \hat p)}{B}}}$$

**How many studies $B$ do I need?** Solve the formula for $B$. For $\hat p \approx 0.8$ and a wanted MC SE of 0.002:

$$B = \frac{\hat p(1 - \hat p)}{\text{MC SE}^2} = \frac{0.8(0.2)}{0.002^2} = \frac{0.16}{0.000004} = 40{,}000.$$

Half the error costs four times the studies.

**3. Why bother, when there's a formula?**

- Formulas exist only for simple designs.
- Simulation handles anything you can write down: unequal SDs, skewed data, clusters, missing values, several outcomes, interim looks.
- **Simulate the whole planned procedure**, including every rule for stopping, excluding or choosing results.
- The simulation is only as realistic as the model you feed it, though.

**4. Mistake 1: "observed power".**

- After a study, some people plug the **observed** effect back into the power formula and report the result.
- This adds nothing. It is just the p-value in disguise (a non-significant result always gives low "observed power"), and the observed effect is noisy.
- Report the **estimate and its confidence interval** instead.

**Why it is the p-value in disguise.** The power formula of Lesson 15.1 needs $\Delta/\text{SE}$. "Observed power" puts in the observed difference. But that ratio is the test statistic itself:

$$\text{observed power} \approx P\!\left(Z > 1.96 - \frac{\hat\Delta}{\text{SE}}\right) = P(Z > 1.96 - z_\text{obs}).$$

A two-sided p-value also depends only on $z_\text{obs}$. So each p-value belongs to exactly one observed power:

| p-value | $z_\text{obs}$ | Observed power $P(Z > 1.96 - z_\text{obs})$ |
|---:|---:|---|
| 0.01 | 2.576 | $P(Z > -0.616) = 0.73$ |
| 0.05 | 1.960 | $P(Z > 0) = 0.50$ |
| 0.20 | 1.282 | $P(Z > 0.678) = 0.25$ |
| 0.50 | 0.674 | $P(Z > 1.286) = 0.10$ |

A result with $p > 0.05$ always has an "observed power" below 50%. So "not significant, but the power was low" says the same thing twice.

**5. Mistake 2: "not significant, so no effect".**

- A non-significant result from a low-power study is **inconclusive**, not proof of no effect.
- Look at the confidence interval: does it exclude the differences that would matter?

**An example.** Take 20 per group and SD 4, so $\text{SE} = 4\sqrt{2/20} = 1.265$. The study finds a difference of 1 minute.

- With $df = 38$ the t cutoff is 2.024, so the 95% interval is $1 \pm 2.024(1.265) = 1 \pm 2.56$, or $[-1.56,\ 3.56]$.
- 0 is inside, so the result is not significant.
- But 2 minutes, the saving that matters, is inside too. The study rules out neither. That is what **inconclusive** means.

**6. Mistake 3: "add data until it's significant".**

- Checking the p-value again and again while adding observations inflates false positives (Lesson 16.5).
- Repeated looks are fine only with a **pre-planned sequential design** that adjusts the cutoffs.

---

## Goal

Estimate power by simulation, judge the simulation's accuracy with the Monte Carlo SE, and avoid the common power mistakes.

## Formulas

$$\widehat{\text{Power}} = \frac{\#\text{ simulated studies with } p < \alpha}{B}, \qquad \text{MC SE} = \sqrt{\frac{\hat p(1 - \hat p)}{B}}$$

---

## Example

Simulate the workshop plan: $n = 64$ per group, $\sigma = 4$, $\Delta = 2$, pooled t-test at $\alpha = 0.05$.

**Step 1: run it.** In 10,000 simulated studies, 8,029 had $p < 0.05$:
$$\widehat{\text{Power}} = \frac{8029}{10000} = 0.803$$

**Step 2: simulation accuracy.**
$$\text{MC SE} = \sqrt{\frac{0.803(0.197)}{10000}} = \sqrt{0.0000158} = 0.004$$

The top is $0.803 \times 0.197 = 0.158$. Divide by 10,000 to get 0.0000158. The root is 0.00398.

**Step 3: compare with theory.**

- Exact power = 0.8015.
- The difference is $0.803 - 0.8015 = 0.0015$, less than half an MC SE.
- The simulation agrees with the calculation in Lesson 15.4.

**Step 4: the t cutoff.** With $df = 2(64) - 2 = 126$, the two-sided cutoff is $t_{0.025,126} = 1.979$ (a little more than 1.96).

The two groups have $64 + 64 = 128$ observations, and each group mean uses up one degree of freedom: $128 - 2 = 126$.

**A Python sketch:**

```python
import numpy as np
from scipy import stats
rng = np.random.default_rng(2024)
a = rng.normal(0, 4, (10_000, 64))          # 10,000 studies, old process
b = rng.normal(2, 4, (10_000, 64))          # new process: true difference of 2 minutes
p = stats.ttest_ind(b, a, axis=1).pvalue
print((p < 0.05).mean())                    # about 0.80
```

---

## Doing it in Excel

`=SQRT(0.803*(1-0.803)/10000)` → 0.004 (the MC SE). Excel can simulate too, using `=NORM.INV(RAND(), 2, 4)` and *Data Table*, but it's slow for 10,000 studies.

---

## Your turn

1. Does 90% power mean that a significant result has a 90% chance of being true?
2. Why shouldn't a paired study (before/after on the same 30 machines) just use the independent-groups sample size?

**Answers:**

**1.**

- No.
- Power assumes the effect is real and asks how often we detect it.
- The probability that a significant finding is true also depends on how plausible the effect was to begin with.
- Power alone can't give it.

An example with counts shows it. Test 1,000 ideas, of which only 100 are really true. The power is 90% and $\alpha = 0.05$:

- true ideas found: $100 \times 0.90 = 90$;
- false alarms: $900 \times 0.05 = 45$;
- so $90/(90 + 45) = 0.67$ of the significant results are true, not 90%.

This is Bayes' theorem (Lesson 18.2) done with counts.

**2.**

- A paired test works with the **differences** within each pair, and their SD (which depends on how strongly before and after are correlated).
- The unit is the pair, so the degrees of freedom are $n_\text{pairs} - 1$.
- The calculation uses $d$ = mean difference / SD of differences.

**How many pairs?** Say before and after each have SD $\sigma = 4$, their correlation is $\rho = 0.75$, and we want to find $\Delta = 2$ with 80% power. We start from the variance of a difference (Lesson 18.3):

$$\sigma_d^2 = \sigma^2 + \sigma^2 - 2\rho\,\sigma\,\sigma = 2\sigma^2(1 - \rho).$$

*Step 1. Find the SD of the differences.*

$$\sigma_d = \sqrt{2(4^2)(1 - 0.75)} = \sqrt 8 = 2.828.$$

*Step 2. Find the effect size of the differences.*

$$d = \frac{\Delta}{\sigma_d} = \frac{2}{2.828} = 0.707.$$

*Step 3. Set up the sample size.* There is one column of differences, so the SE is $\sigma_d/\sqrt n$. This has no factor 2, so the 2 of Lesson 15.4 disappears:

$$n \approx \frac{(z_{\alpha/2} + z_\beta)^2}{d^2} = \frac{(1.960 + 0.842)^2}{0.707^2} = \frac{7.85}{0.5} = 15.7.$$

*Step 4. Round up.* The quick formula gives 16 pairs. The exact t calculation gives 17.7, so plan

$$\boxed{18 \text{ pairs}}$$

Independent groups needed 64 per group for the same 2 minutes.

---

## Key takeaways

- Power by simulation: generate data under the assumed effect, run the real analysis, count rejections.
- MC SE $= \sqrt{\hat p(1 - \hat p)/B}$, about 0.004 for $B = 10{,}000$ and $\hat p = 0.8$.
- Simulate the **entire** procedure, including any stopping or selection rules.
- "Observed power" after the fact adds nothing. Report the estimate and its confidence interval.
- A non-significant result from a low-power study is inconclusive, not evidence of no effect.
