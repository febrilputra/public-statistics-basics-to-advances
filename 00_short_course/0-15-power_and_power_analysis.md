# Short Course 15 - Power and Power Analysis

> **Full chapter:** [Chapter 15 - Power and Power Analysis](../15_power_and_power_analysis/) (Lessons 15.1-15.5) · **Previous:** [Short course 14](0-14-multiple_regression.md) · **Next:** [Short course 16](0-16-p_value_pitfalls.md)

## The one idea

- Power is the chance a study detects an effect of a given size if it is really there.
- It grows with the effect size and the sample size and falls with noise.

Power analysis turns this around:

- choose the smallest effect that matters and the error rates you accept;
- solve for the sample size, before collecting data.

![Left: a 2-by-2 table of decisions against truth, with Type I error (α) in red, power in green, Type II error (β) in light orange. Right: two normal curves for the difference in sample means, blue centred at 0 if H0 is true and orange centred at 2 if the true difference is 2 minutes; dashed cutoffs at ±1.39; red tails of the blue curve are α, the light-orange part of the orange curve inside the cutoffs is β ≈ 0.19, and the green part beyond the cutoff is power ≈ 0.81](../15_power_and_power_analysis/figures/power_two_curves.png)

---

## The fundamental concepts

**1. What power is.**

- Power $= P(\text{reject } {\color{#0072B2}H_0} \mid \text{a specified effect is real}) = 1 - \beta$.
- $\alpha$ is the false-alarm rate with no effect; power is the detection rate with one.
- A common target is 80%.

*(Lesson 15.1)*

**2. Effect size for planning.**

- Cohen's $d = |\Delta|/\sigma$, the difference in standard deviations.
- Base it on the smallest difference that matters in practice, not on an optimistic pilot.

*(Lesson 15.2)*

**3. What affects power.**

- Power grows with $d\sqrt{n/2}$: bigger effects, bigger samples and less noise all help.
- Halving the detectable effect needs about four times the sample.
- Reducing noise (pairing, better measurement) is often cheapest.

*(Lesson 15.3)*

![Three panels. Left: with 16 per group the null and alternative curves are wide and overlap a lot, so power ≈ 0.29. Middle: with 64 per group the curves are narrow, so power ≈ 0.81. Right: power curves against n per group for d = 0.8, 0.5, 0.3 and 0.2, crossing 80% at 26, 64, 176 and 394 per group](../15_power_and_power_analysis/figures/what_affects_power.png)

**4. Sample size for two means.**

$$n \approx \frac{2(z_{\alpha/2} + z_\beta)^2}{d^2} \text{ per group}$$

- For $d = 0.5$, $\alpha = 0.05$ and 80% power: 64 per group (exact t calculation).
- Round up, then inflate for dropout, $n/(1 - L)$.

*(Lesson 15.4)*

**5. Power by simulation.**

- Generate data under the assumed effect, run the real analysis, count rejections.
- "Observed power" after the fact adds nothing.
- A non-significant result from a low-power study is inconclusive.

*(Lesson 15.5)*

---

## Formulas to remember

| Quantity | Formula |
|---|---|
| power | $1 - \beta$ |
| effect size | $d = \lvert\Delta\rvert/\sigma$ |
| sample size per group | $n \approx 2(z_{\alpha/2} + z_\beta)^2/d^2$ |
| common values | $z_{0.025} = 1.96$, $z_{0.20} = 0.84$ |
| dropout | $\lceil n/(1 - L)\rceil$ |
| simulation SE | $\sqrt{\hat p(1 - \hat p)/B}$ |

## Quick check

A study needs 64 per group for $d = 0.5$.

How many are needed for $d = 0.25$, and how many to recruit for $d = 0.5$ if 20% will drop out?

**Answers:**

- Halving $d$ needs about four times as many: about 250 per group.
- With dropout: $64/0.8 = 80$ per group.

## Where it leads

Chapter 16 looks at how p-values mislead when many tests are run.
