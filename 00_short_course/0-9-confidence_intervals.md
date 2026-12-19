# Short Course 9 - Confidence Intervals

> **Full chapter:** [Chapter 9 - Confidence Intervals](../09_confidence_intervals/) (Lessons 9.1-9.6) · **Previous:** [Short course 8](0-8-normal_probability_distributions.md) · **Next:** [Short course 10](0-10-hypothesis_testing_1_sample.md)

## The one idea

- A sample estimate is never exact, so report it with a margin of error: estimate ± (critical value × standard error).
- Higher confidence widens the interval and bigger samples narrow it.
- The same formula, solved for $n$, tells you how large a sample you need.

![Normal curve with the 90 percent middle area and the matching interval, and 25 simulated 95 percent intervals](../09_confidence_intervals/figures/confidence_interval.png)

---

## The fundamental concepts

**1. Confidence intervals for a mean.** With $\sigma$ known:

$$\bar x \pm z\,\frac{\sigma}{\sqrt n}$$

The margin of error is $E = z\sigma/\sqrt n$. *(Lesson 9.1)*

**2. Critical z-values.**

Look up the left area $(1 + \text{CL})/2$:

- 90% → 1.645
- 95% → 1.96
- 98% → 2.33
- 99% → 2.575

*(Lesson 9.2)*

![Four normal curves showing the middle area and critical z for 90, 95, 98 and 99 percent confidence](../09_confidence_intervals/figures/critical_z_values.png)

- The confidence level is the middle area, and each tail gets half of what is left.
- The left area up to +z is (1 + CL)/2, which is the number to look up in the z-table.

**3. Student's t-distribution.**

- When $\sigma$ is unknown, use $s$ and $t$ with $n - 1$ degrees of freedom: $\bar x \pm t\,s/\sqrt n$.
- For small samples $t > z$, giving a wider, more cautious interval.

*(Lesson 9.3)*

![t curves with 2 and 9 degrees of freedom compared with the normal curve, and the t critical values for 19 degrees of freedom](../09_confidence_intervals/figures/t_vs_normal.png)

**4. Intervals for a proportion.** $\hat p = x/n$, $\hat q = 1 - \hat p$:

$$\hat p \pm z\sqrt{\frac{\hat p\hat q}{n}}$$

Check $n\hat p\hat q \ge 10$ first. *(Lesson 9.4)*

![The laptop interval on a number line: p-hat = 0.73 in the middle, with E = 0.0308 reaching out to 0.6992 on the left and 0.7608 on the right](../09_confidence_intervals/figures/proportion_interval_anatomy.png)

The interval is built outward from the sample result.

- The dot is p̂ = 0.73, and each arm is one margin of error.
- So the two ends are p̂ − E = 0.6992 and p̂ + E = 0.7608.

**5. Sample size.**

Solve $E = z \times \text{SE}$ for $n$:

- $n = z^2\sigma^2/E^2$ for a mean;
- $n = z^2\hat p\hat q/E^2$ for a proportion (use $\hat p = 0.5$ if unknown).

Always round up.

*(Lesson 9.5)*

![Curve of required sample size against margin of error, and the parabola p-hat times one minus p-hat](../09_confidence_intervals/figures/sample_size.png)

- Left: the required n grows fast as the margin of error shrinks, and Example 1's E = 5.367 corresponds to n = 30.
- Right: $\hat p(1 - \hat p)$ is largest at $\hat p = 0.5$, so using 0.5 when nothing is known gives the safest (largest) sample size.

**6. Chebyshev's theorem.**

- For any distribution, at least $1 - 1/k^2$ of the data lie within $k$ SDs of the mean.
- Use it when the data are not known to be normal.

*(Lesson 9.6)*

![Chebyshev bound and normal coverage plotted against k, and the weight example intervals](../09_confidence_intervals/figures/chebyshev.png)

- Left: Chebyshev's guaranteed minimum (orange) is always below the exact share for normal data (blue). For example, it guarantees 75% within 2 SDs, while a normal distribution has 95%.
- Right: the two intervals from the weight example.

---

## Formulas to remember

| Quantity | Formula |
|---|---|
| mean, $\sigma$ known | $\bar x \pm z\sigma/\sqrt n$ |
| mean, $\sigma$ unknown | $\bar x \pm t_{n-1}s/\sqrt n$ |
| proportion | $\hat p \pm z\sqrt{\hat p\hat q/n}$ |
| sample size (mean) | $n = z^2\sigma^2/E^2$ |
| sample size (proportion) | $n = z^2\hat p\hat q/E^2$ |
| Chebyshev | at least $1 - 1/k^2$ |

## Quick check

1. $\bar x = 50$, $\sigma = 10$, $n = 25$. Give the 95% confidence interval.
2. How many people must be surveyed to estimate a proportion within ±3% at 95% confidence, with no prior estimate?

**Answers:**

**(1)**

- $50 \pm 1.96 \times 2 = (46.08, 53.92)$

**(2)**

- $1.96^2 \times 0.25/0.03^2 = 1067.1$
- So 1068.

## Where it leads

Chapter 10 uses the same ingredients to test claims: hypothesis testing.
