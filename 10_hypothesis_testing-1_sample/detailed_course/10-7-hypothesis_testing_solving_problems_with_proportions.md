# Lesson 10.7 - Hypothesis Testing - Solving Problems with Proportions

> **Video:** [Hypothesis Testing - Solving Problems With Proportions](https://www.youtube.com/watch?v=76VruarGn2Q) by The Organic Chemistry Tutor
> **Chapter:** [10 - Hypothesis Testing - 1 Sample](https://www.video-tutor.net/hypothesis-testing-with-one-sample.html)

## Formulas

| Quantity | Formula |
|---|---|
| Sample proportion | $\hat p = \dfrac{x}{n}$ |
| Hypothesized proportion (from ${\color{#0072B2}H_0}$) | $p_0$, with $q_0 = 1 - p_0$ |
| Test statistic | $z = \dfrac{\hat p - p_0}{\sqrt{\dfrac{p_0 q_0}{n}}}$ |

"Percent" in the problem means you are testing a **proportion** $p$, not a mean $\mu$.

**Where the formula comes from.** It is (estimate − claim) ÷ standard error, as in Lesson 10.4.

- Count each yes as 1 and each no as 0. Then $\hat p$ is the mean of $n$ such numbers.
- If ${\color{#0072B2}H_0}$ is true, one answer has mean $p_0$ and variance $p_0q_0$. So the mean of $n$ answers has standard error $\sqrt{p_0q_0/n}$ (Lesson 9.4 derives this).
- We use $p_0$ and not $\hat p$ under the root, because the whole test is calculated as if ${\color{#0072B2}H_0}$ were true.

**Before you use z,** check that the sample is large enough for a normal curve: $n\,p_0q_0 \ge 10$ (the rule of Lesson 9.4, with the claimed value).

**The steps** are the same every time: hypotheses, $\hat p$, check, critical value, $z$, decision.

---

## Example 1 - two-tailed (cell-phone ownership)

- A tech company says **70%** of residents own a cell phone.
- A marketing manager thinks it is different.
- In a survey of **200**, **130** said yes.

**(a)**
$${\color{#0072B2}H_0}: p = 0.70 \qquad {\color{#D55E00}H_a}: p \ne 0.70$$

**(b) At 95% confidence, is there enough evidence to reject ${\color{#0072B2}H_0}$?**

- $\hat p = \dfrac{x}{n} = \dfrac{130}{200} = 0.65$
- $p_0 = 0.70$
- $q_0 = 1 - p_0 = 0.30$
- $\ne$, so two-tailed: 0.025 per tail, critical values $\pm 1.96$
- Check: $n\,p_0q_0 = 200(0.70)(0.30) = 42 \ge 10$ ✓
- Standard error: $\sqrt{0.70 \times 0.30/200} = \sqrt{0.21/200} = \sqrt{0.00105} \approx 0.0324$

$$z = \frac{\hat p - p_0}{\sqrt{\dfrac{p_0 q_0}{n}}} = \frac{0.65 - 0.70}{\sqrt{\dfrac{0.70 \times 0.30}{200}}} = \frac{-0.05}{\sqrt{0.00105}} = \frac{-0.05}{0.0324} \approx -1.54$$

- $-1.96 < -1.54 < 1.96$, which is in the fail-to-reject region.
- **Fail to reject ${\color{#0072B2}H_0}$.**

At the 5% level there is not enough evidence that the proportion differs from 70%.

**With the p-value (Lesson 10.6).** The left area of $z = -1.54$ is 0.06178. The test has two tails, so double it: $2 \times 0.06178 = 0.1236$. This is above 0.05, the same decision. In words: if 70% is true, about 12% of all surveys of 200 people miss it by 5 points or more.

![Two proportion tests: z = −1.54 inside the middle region and z = 2.58 in the right tail](../figures/proportion_tests.png)

- Example 1 stays in the fail-to-reject region.
- Example 2 is right-tailed, so all 10% of α sits in one tail and the critical value is 1.28.
- The dashed 1.645 is the value you would get by wrongly splitting α between two tails.

---

## Example 2 - right-tailed (vehicle ownership)

- A car company says **60% or less** of residents own a vehicle.
- A sales manager disagrees.
- In a survey of **250**, **170** said yes.

**(a)**
$${\color{#0072B2}H_0}: p \le 0.60 \qquad {\color{#D55E00}H_a}: p > 0.60$$

**(b) At the 10% significance level, is there enough evidence?**

- $\hat p = \dfrac{x}{n} = \dfrac{170}{250} = 0.68$
- $p_0 = 0.60$
- $q_0 = 1 - p_0 = 0.40$
- $>$, so this is a **right-tailed** test with **all** of $\alpha = 0.10$ in the right tail.
- Critical value: the left area is $1 - 0.10 = 0.90$, which gives **$z = 1.28$**.
- Check: $n\,p_0q_0 = 250(0.60)(0.40) = 60 \ge 10$ ✓
- Standard error: $\sqrt{0.60 \times 0.40/250} = \sqrt{0.24/250} = \sqrt{0.00096} \approx 0.03098$

$$z = \frac{\hat p - p_0}{\sqrt{\dfrac{p_0 q_0}{n}}} = \frac{0.68 - 0.60}{\sqrt{\dfrac{0.60 \times 0.40}{250}}} = \frac{0.08}{\sqrt{0.00096}} = \frac{0.08}{0.03098} \approx 2.58$$

- $2.58 > 1.28$, which is in the rejection region.
- **Reject ${\color{#0072B2}H_0}$.**

At the 10% level there is enough evidence that more than 60% of residents own a vehicle.

**With the p-value.** The left area of $z = 2.58$ is 0.99506, so the right tail is $1 - 0.99506 = 0.0049$. This is below 0.10, the same decision.

> **Correction to the video:** the video splits $\alpha = 0.10$ into 5% in each tail and uses a critical value of 1.645. That split is only for **two-tailed** tests. For this **right-tailed** test the whole 10% is in one tail, so the critical value is **1.28**. Here the conclusion is the same, because 2.58 exceeds both.

---

## Example 3 - left-tailed (graduation rate)

- Teachers say that **at least 80%** of students graduate (Lesson 10.1).
- A student thinks it is less.
- In a sample of **100** former students, **74** graduated.

**(a) Hypotheses**

$${\color{#0072B2}H_0}: p \ge 0.80 \qquad {\color{#D55E00}H_a}: p < 0.80$$

**(b) The test at the 5% significance level.** We start from the test statistic for a proportion:

$$z = \frac{\hat p - p_0}{\sqrt{\dfrac{p_0 q_0}{n}}}.$$

*Step 1. Collect the numbers.* The boundary value of ${\color{#0072B2}H_0}$ is 0.80:

$$\hat p = \frac{74}{100} = 0.74, \qquad p_0 = 0.80, \qquad q_0 = 0.20.$$

*Step 2. Check the size of the sample.*

$$n\,p_0q_0 = 100(0.80)(0.20) = 16 \ge 10 \;✓$$

*Step 3. Find the critical value.* ${\color{#D55E00}H_a}$ uses $<$, so all of $\alpha = 0.05$ is in the left tail:

$$z = -1.645.$$

*Step 4. Find the standard error.*

$$\sqrt{\frac{0.80 \times 0.20}{100}} = \sqrt{0.0016} = 0.04.$$

*Step 5. Compute the test statistic.*

$$z = \frac{0.74 - 0.80}{0.04} = \frac{-0.06}{0.04} = -1.5.$$

*Step 6. Decide.* $-1.5$ is not as far left as $-1.645$:

$$\boxed{-1.5 > -1.645 \;\Rightarrow\; \text{fail to reject } {\color{#0072B2}H_0}}$$

- The p-value is the left area of $-1.5$, which is 0.0668. It is above 0.05, the same decision.
- At the 5% level there is not enough evidence that fewer than 80% graduate, even though the sample has only 74%.

---

## Key takeaways

---

## Key takeaways

- Proportion test: $z = (\hat p - p_0)/\sqrt{p_0q_0/n}$, using the **null** value $p_0$ in the standard error.
- Two-tailed: split $\alpha$ between the tails. One-tailed: put all of $\alpha$ in one tail.
- Critical z values: two-tailed 10% → ±1.645, 5% → ±1.96. One-tailed 10% → 1.28, 5% → 1.645.
