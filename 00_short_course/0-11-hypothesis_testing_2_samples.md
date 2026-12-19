# Short Course 11 - Hypothesis Testing: Two Samples

> **Full chapter:** [Chapter 11 - Hypothesis Testing - 2 Samples](../11_hypothesis_testing-2_samples/) (Lessons 11.1-11.4) · **Previous:** [Short course 10](0-10-hypothesis_testing_1_sample.md) · **Next:** [Short course 12](0-12-the_chi_square_distribution.md)

## The one idea

- Comparing two groups uses the same recipe as one sample: the difference between them divided by its standard error.
- Two sources of chance error make that standard error bigger, unless the data are paired.
- With paired data, working with the differences removes person-to-person variation.
- A significant difference is not necessarily a big one, so report an effect size too.

![Mean plus or minus SD bars for both pairs of groups, and the t and z test curves](../11_hypothesis_testing-2_samples/figures/difference_of_two_means.png)

---

## The fundamental concepts

**1. Difference of two means.**

${\color{#0072B2}H_0}$: the means are equal.

The standard error of a difference is $\sqrt{SE_1^2 + SE_2^2}$:

$$z\text{ or }t = \frac{\bar x_1 - \bar x_2}{\sqrt{s_1^2/n_1 + s_2^2/n_2}}$$

Small samples use $t$ with Welch's degrees of freedom. *(Lesson 11.1)*

![Left: sampling distributions of the two class means, 82 with SE 0.62 and 84 with SE 0.49. Right: if H0 is true, the difference wobbles around 0 with SE 0.79; the observed difference −2 gives t = −2.53, beyond −1.63, so reject H0](../11_hypothesis_testing-2_samples/figures/why_variances_add.png)

- Left: each class mean has its own wobble.
- Right: if ${\color{#0072B2}H_0}$ is true, the difference $\bar x_1 - \bar x_2$ wobbles around 0, and the wobble is wider than either one alone.
- The observed difference, $-2$, is $2.53$ standard errors below 0, beyond the critical value, so we reject ${\color{#0072B2}H_0}$.

**2. Effect size: Cohen's d.**

- $d = |\bar x_1 - \bar x_2|/s_p$, the difference in pooled standard deviations: 0.2 small, 0.5 medium, 0.8 large.
- The test asks *whether* there is a difference; $d$ asks *how large*.

*(Lesson 11.2)*

![Pairs of overlapping normal curves for small, medium and large effects, and for the two examples](../11_hypothesis_testing-2_samples/figures/cohens_d.png)

- Cohen's d measures how far apart the two curves sit, in units of the pooled standard deviation.
- The more the curves overlap, the smaller the effect.
- Example 1 (d ≈ 0.85) is a large effect; Example 2 (d ≈ 0.56) is medium.

**3. Two proportions.** Under ${\color{#0072B2}H_0}: p_1 = p_2$, pool the data, $\bar p = (x_1 + x_2)/(n_1 + n_2)$:

$$z = \frac{\hat p_1 - \hat p_2}{\sqrt{\bar p(1 - \bar p)(1/n_1 + 1/n_2)}}$$

*(Lesson 11.3)*

![Flow diagram: batch 1 with 32 of 800 defective (4%) and batch 2 with 30 of 500 defective (6%) are combined into a pooled rate of 62/1300 = 4.77%, which gives SE ≈ 0.0121 and z ≈ −1.65, inside ±1.96, so fail to reject H0. A side panel compares one proportion, where H0 gives p, with two proportions, where p must be pooled](../11_hypothesis_testing-2_samples/figures/why_pool_two_proportions.png)

- If ${\color{#0072B2}H_0}$ is true, the two batches are really one population, so we estimate its single defect rate from all 1300 laptops.
- That pooled rate goes into the standard error.

**4. Matched or paired samples.**

- Work with the differences $x_d$ and run a one-sample t-test on them, with $n - 1$ df where $n$ is the number of pairs.
- Pairing removes variation between individuals, so real effects are easier to detect.

*(Lesson 11.4)*

![Left: before and after weights plotted as two separate groups overlap heavily; the independent test gives t = −1.22, fail to reject H0. Right: the ten differences cluster below 0; the paired test gives t = −3.18, reject H0](../11_hypothesis_testing-2_samples/figures/why_pairing_helps.png)

---

## Formulas to remember

| Quantity | Formula |
|---|---|
| SE of a difference | $\sqrt{s_1^2/n_1 + s_2^2/n_2}$ |
| Cohen's d | $\lvert\bar x_1 - \bar x_2\rvert/s_p$ |
| pooled SD (equal $n$) | $s_p = \sqrt{(s_1^2 + s_2^2)/2}$ |
| pooled proportion | $\bar p = (x_1 + x_2)/(n_1 + n_2)$ |
| paired test | $t = \bar x_d/(s_d/\sqrt n)$, df $n - 1$ |

## Quick check

Two groups of 50 have means 52 and 48 and SDs 8 and 6.

Is the difference significant at 5%, and how large is it?

**Answers:**

- SE $= \sqrt{64/50 + 36/50} = \sqrt2 = 1.41$
- $z = 4/1.41 = 2.83 > 1.96$: significant.
- $s_p = \sqrt{50} = 7.07$
- $d = 0.57$: a medium effect.

## Where it leads

Chapter 12 tests counts in categories and spreads: the chi-square distribution.
