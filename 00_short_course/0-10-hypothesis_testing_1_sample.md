# Short Course 10 - Hypothesis Testing: One Sample

> **Full chapter:** [Chapter 10 - Hypothesis Testing - 1 Sample](../10_hypothesis_testing-1_sample/) (Lessons 10.1-10.7) · **Previous:** [Short course 9](0-9-confidence_intervals.md) · **Next:** [Short course 11](0-11-hypothesis_testing_2_samples.md)

## The one idea

- A hypothesis test asks whether the sample is too far from a claimed value to blame on chance.
- Measure the gap in standard errors (the test statistic), then compare it with a critical value, or compute the p-value.
- You either reject ${\color{#0072B2}H_0}$ or fail to reject it; you never prove it.

![Normal curves with p-value areas shaded beyond the test statistics](../10_hypothesis_testing-1_sample/figures/p_value_method.png)

---

## The fundamental concepts

**1. Null and alternative hypotheses.**

- ${\color{#0072B2}H_0}$ holds the equality ($=$, $\le$, $\ge$) and gets the benefit of the doubt.
- ${\color{#D55E00}H_a}$ is the claim being tested ($\ne$, $<$, $>$).
- Hypotheses are about parameters ($\mu$, $p$), never sample values.

*(Lesson 10.1)*

![Number lines showing the values covered by H0 and Ha for the four examples](../10_hypothesis_testing-1_sample/figures/hypotheses_number_lines.png)

- ${\color{#0072B2}H_0}$ and ${\color{#D55E00}H_a}$ always cover every possible value between them.
- ${\color{#0072B2}H_0}$ holds the boundary value (the equality).
- With "≠", ${\color{#0072B2}H_0}$ is a single point and ${\color{#D55E00}H_a}$ is everything else.

**2. Type I and Type II errors.**

- Type I = false alarm (rejecting a true ${\color{#0072B2}H_0}$), probability $\alpha$.
- Type II = missed detection, probability $\beta$.
- Power $= 1 - \beta$.

*(Lesson 10.2)*

![Decision table of the four outcomes and two overlapping normal curves showing alpha, beta and power](../10_hypothesis_testing-1_sample/figures/type_i_and_type_ii_errors.png)

**3. One- and two-tailed tests.**

- $\ne$ → two tails (split $\alpha$);
- $<$ → left tail;
- $>$ → right tail.

*(Lesson 10.3)*

![Three normal curves with the rejection region on both sides, the left side, and the right side](../10_hypothesis_testing-1_sample/figures/one_and_two_tailed_tests.png)

The sign in ${\color{#D55E00}H_a}$ decides where α goes: split between both tails for ≠, all in the left tail for <, and all in the right tail for >.

**4. The test statistic.** (sample value − hypothesized value) ÷ standard error:

$$z\text{ or }t = \frac{\bar x - \mu_0}{s/\sqrt n}, \qquad z = \frac{\hat p - p_0}{\sqrt{p_0q_0/n}}$$

Use $t$ ($n - 1$ df) for small samples with unknown $\sigma$. *(Lessons 10.4-10.5, 10.7)*

![Two sampling distributions of the mean under H0: mu = 100. With n = 25 the curve is wide and x-bar = 98 gives z = -1, fail to reject. With n = 400 the curve is narrow and x-bar = 98 gives z = -4, reject](../10_hypothesis_testing-1_sample/figures/same_gap_different_z.png)

- Top: with 25 bags, sample means spread widely around 100, so 98 is well inside the fail-to-reject region.
- Bottom: with 400 bags, sample means bunch tightly around 100, so 98 is far beyond the critical value.
- The gap is 2 g in both cases.

**5. The p-value method.**

- The p-value is the probability, if ${\color{#0072B2}H_0}$ is true, of a result at least as extreme as the one observed.
- Reject when $p < \alpha$.
- Double the one-tail area for a two-tailed test.
- The p-value method always agrees with the critical-value method.

*(Lesson 10.6)*

---

## Formulas to remember

| Quantity | Formula / value |
|---|---|
| significance level | $\alpha = 1 - \text{CL}$ |
| mean test | $(\bar x - \mu_0)/(s/\sqrt n)$ |
| proportion test | $(\hat p - p_0)/\sqrt{p_0q_0/n}$ |
| two-tailed critical $z$ | 10% ±1.645, 5% ±1.96, 1% ±2.575 |
| one-tailed critical $z$ | 10% 1.28, 5% 1.645, 1% 2.33 |
| decision | reject ${\color{#0072B2}H_0}$ if $p < \alpha$ |

## Quick check

A coin lands heads 60 times in 100 tosses.

Test ${\color{#0072B2}H_0}: p = 0.5$ against ${\color{#D55E00}H_a}: p \ne 0.5$ at $\alpha = 0.05$.

**Answers:**

- $z = 0.1/\sqrt{0.25/100} = 0.1/0.05 = 2.0 > 1.96$
- So reject ${\color{#0072B2}H_0}$ (p-value 0.046).

## Where it leads

Chapter 11 compares two groups: two means, two proportions and paired samples.
