# Lesson 10.6 - P-Value Method for Hypothesis Testing

> **Video:** [P-Value Method For Hypothesis Testing](https://www.youtube.com/watch?v=8Aw45HN5lnA) by The Organic Chemistry Tutor
> **Chapter:** [10 - Hypothesis Testing - 1 Sample](https://www.video-tutor.net/hypothesis-testing-with-one-sample.html)

## Two ways to make the decision

| | Traditional (critical-value) method | **P-value method** |
|---|---|---|
| Compare | calculated $z$ **vs** critical $z$ | **p-value vs $\alpha$** |
| Reject ${\color{#0072B2}H_0}$ when | $z$ is in the rejection region | $p\text{-value} < \alpha$ |
| Fail to reject when | $z$ is in the fail-to-reject region | $p\text{-value} \ge \alpha$ |

**Significance level:** $\alpha = 1 - \text{confidence level}$.

**p-value** = the area in the tail(s) beyond the calculated test statistic:

| Test | p-value |
|---|---|
| Left-tailed | area to the **left** of $z$ |
| Right-tailed | area to the **right** of $z$ |
| Two-tailed | **2 ×** the area in the tail beyond $\lvert z\rvert$ |

($\lvert z\rvert$ is the size of $z$ without its sign, so $\lvert-2.31\rvert = 2.31$.)

**What the p-value tells you.** Pretend that ${\color{#0072B2}H_0}$ is true. The p-value is the chance of a sample that is at least as far from ${\color{#0072B2}H_0}$, in the direction of ${\color{#D55E00}H_a}$, as the one we got.

- Small p-value: such a sample would be rare if ${\color{#0072B2}H_0}$ were true, so we doubt ${\color{#0072B2}H_0}$.
- It is **not** the probability that ${\color{#0072B2}H_0}$ is true. It is calculated as if ${\color{#0072B2}H_0}$ were true.

**Why double it for two tails?** With ${\color{#D55E00}H_a}: \mu \ne \mu_0$, a sample equally far away on the other side would count as evidence too. The curve is symmetric, so that second tail has the same area.

**Why do both methods always agree?** Take a right-tailed test. The area to the right of the critical value is $\alpha$. The area to the right of the calculated $z$ is the p-value.

- If $z$ lies beyond the critical value, less area is left beyond it, so the p-value is smaller than $\alpha$. Both methods reject.
- If $z$ lies before the critical value, more area is left beyond it, so the p-value is larger than $\alpha$. Neither method rejects.

**All three kinds of test for one number.** Suppose $z = 1.8$ and $\alpha = 0.05$. The table gives a left area of 0.96407:

| Test | p-value | Decision |
|---|---|---|
| right-tailed | $1 - 0.96407 = 0.0359$ | below 0.05 → reject ${\color{#0072B2}H_0}$ |
| left-tailed | $0.96407$ | above 0.05 → fail to reject ${\color{#0072B2}H_0}$ |
| two-tailed | $2 \times 0.03593 = 0.0719$ | above 0.05 → fail to reject ${\color{#0072B2}H_0}$ |

**And for a t-test?** The p-value is the same kind of area, but under the t curve. A t-table has only a few columns, so by hand you get a range. In Lesson 10.5, Example 3, $t = 1.6$ with df 15:

- The row for df 15 has 1.341 (one-tail area 0.10) and 1.753 (one-tail area 0.05).
- 1.6 lies between them, so the p-value lies between 0.05 and 0.10. That is enough: it is above 0.05, so we fail to reject ${\color{#0072B2}H_0}$. A computer gives 0.065.

---

## Example 1 - two-tailed (town weights)

- Town XYZ's mean weight is claimed to be **168 lb**.
- A nutritionist thinks it is different.
- A sample of **36** people has $\bar x = 169.5$ lb and $s = 3.9$ lb.

**(a)**
$${\color{#0072B2}H_0}: \mu = 168 \qquad {\color{#D55E00}H_a}: \mu \ne 168$$

**(b) Test at 95% confidence** ($\alpha = 0.05$), two-tailed, $n \ge 30$ so use $z$:

$$z = \frac{\bar x - \mu}{s/\sqrt n} = \frac{169.5 - 168}{3.9/\sqrt{36}} = \frac{1.5}{0.65} \approx 2.31$$

(The bottom is the standard error: $\sqrt{36} = 6$ and $3.9/6 = 0.65$ lb.)

**Traditional method:**

- The critical values are $\pm 1.96$ (left area 0.975).
- $2.31 > 1.96$, so it is in the rejection region → **reject ${\color{#0072B2}H_0}$**.

**P-value method:**

- The table gives a left area of 0.98956 for $z = 2.31$.
- Right tail: $P(z > 2.31) = 1 - P(z < 2.31) = 1 - 0.98956 = 0.01044$.
- Two-tailed p-value: $2 \times P(z > |z_c|) = 2 \times 0.01044 = 0.02088$.
- $0.02088 < 0.05$ → **reject ${\color{#0072B2}H_0}$**.

**In words:** if the mean weight really were 168 lb, only about 2% of all samples of 36 people would have a mean 1.5 lb or more away from it, on either side.

At the 5% level there is enough evidence that the mean weight is not 168 lb.

![Normal curves with p-value areas shaded beyond the test statistics](../figures/p_value_method.png)

- The p-value (dark red) is the tail area beyond the test statistic.
- For a two-tailed test, both tails count.
- In both examples the p-value is smaller than α (the light red region), so ${\color{#0072B2}H_0}$ is rejected.

---

## Example 2 - left-tailed (car warranty)

- A factory gives a **5-year** warranty on the engine and transmission.
- An engineer believes failures happen **in less than 5 years**.
- A sample of **40** cars has $\bar x = 4.8$ years and $s = 0.5$ years.

**(a)**
$${\color{#0072B2}H_0}: \mu \ge 5 \qquad {\color{#D55E00}H_a}: \mu < 5$$

**(b) Is there evidence at the 2% significance level ($\alpha = 0.02$, 98% confidence) to revise the warranty?**

This is left-tailed (shade the left only), and $n = 40 \ge 30$ so use $z$:

$$z = \frac{\bar x - \mu}{s/\sqrt n} = \frac{4.8 - 5}{0.5/\sqrt{40}} = \frac{-0.2}{0.07906} \approx -2.53$$

- The p-value is the area to the left of −2.53 = **0.0057**.
- In the table: row $-2.5$, column 0.03. No doubling, because the test has only one tail.
- Check with the critical value: a left area of 0.02 gives $z \approx -2.05$, and $-2.53 < -2.05$, so the traditional method rejects too.
- $0.0057 < 0.02$ → **reject ${\color{#0072B2}H_0}$**.

There is enough evidence that the mean time to failure is under 5 years, so the warranty should be revised.

---

## Key takeaways

- p-value = the probability, assuming ${\color{#0072B2}H_0}$ is true, of a result at least as extreme as the one observed.
- **Small p-value (< α) → reject ${\color{#0072B2}H_0}$.** Large p-value (≥ α) → fail to reject.
- For a two-tailed test, **double** the one-tail area.
- The p-value method and the critical-value method always give the same decision.
