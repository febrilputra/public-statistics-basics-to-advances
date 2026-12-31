# Lesson 10.5 - Hypothesis Testing Problems - Z Test and T Statistics

> **Video:** [Hypothesis Testing Problems - Z Test & T Statistics - One & Two Tailed Tests](https://www.youtube.com/watch?v=zJ8e_wAWUzE) by The Organic Chemistry Tutor
> **Chapter:** [10 - Hypothesis Testing - 1 Sample](https://www.video-tutor.net/hypothesis-testing-with-one-sample.html)

## Procedure (critical-value method)

1. State ${\color{#0072B2}H_0}$ (status quo, with the equality) and ${\color{#D55E00}H_a}$ (the claim being tested).
2. Decide on the tails from ${\color{#D55E00}H_a}$: $\ne$ → two-tailed, $<$ → left, $>$ → right.
3. Find the **critical value** from $\alpha$ ($z$-table, or $t$-table with df $= n - 1$).
4. Compute the **test statistic**: $\dfrac{\bar x - \mu_0}{s/\sqrt n}$, treated as $z$ if $n \ge 30$ or as $t$ if $n < 30$ and $\sigma$ is unknown.
5. If the statistic is in the rejection region, **reject ${\color{#0072B2}H_0}$**. Otherwise, **fail to reject ${\color{#0072B2}H_0}$**.

---

## Example 1 - two-tailed z-test (a bottling machine)

- A machine is supposed to dispense **80 mL**.
- An employee thinks the mean is not 80 mL.
- A sample of **40** bottles has $\bar x = 78$ mL and $s = 2.5$ mL.

**(a) Hypotheses**
$${\color{#0072B2}H_0}: \mu = 80 \qquad {\color{#D55E00}H_a}: \mu \ne 80$$

**(b) Is there evidence at 95% confidence that the machine is off?**

- ${\color{#D55E00}H_a}$ uses $\ne$, so this is **two-tailed**: 0.025 in each tail, critical values $z = \pm 1.96$.
- $n = 40 \ge 30$, so use $z$ (with $s$ in place of $\sigma$).

- Standard error first: $\sqrt{40} \approx 6.3246$, so $s/\sqrt n = 2.5/6.3246 \approx 0.39528$ mL.

$$z = \frac{\bar x - \mu}{s/\sqrt n} = \frac{78 - 80}{2.5/\sqrt{40}} = \frac{-2}{0.39528} \approx -5.06$$

- $-5.06 < -1.96$, so the statistic is far into the left rejection region.
- **Reject ${\color{#0072B2}H_0}$.**

At the 5% significance level there is strong evidence that the machine does not dispense 80 mL on average.

**The same decision in mL.** The cutoffs lie 1.96 standard errors from 80:

$$80 \pm 1.96(0.39528) = 80 \pm 0.775 \;\Rightarrow\; 79.23 \text{ and } 80.77.$$

If the machine is right, 95% of all samples of 40 bottles have a mean between these two values. 78 mL is far outside.

![Two-tailed z-test and left-tailed t-test with the test statistics in the rejection regions](../figures/z_and_t_test_examples.png)

Both worked examples.

- The bottling statistic (−5.06) is so extreme it lies off the chart.
- The battery test uses a t-distribution with 9 degrees of freedom, so its left critical value is −2.821, not a z value.

---

## Example 2 - left-tailed t-test (car batteries)

- The company says its batteries last **2 or more years** on average.
- An engineer thinks it's less.
- A sample of **10** batteries has $\bar x = 1.8$ years and $s = 0.15$ years.

**(a) Hypotheses**
$${\color{#0072B2}H_0}: \mu \ge 2 \qquad {\color{#D55E00}H_a}: \mu < 2$$

**(b) Test at 99% confidence**

- ${\color{#D55E00}H_a}$ uses $<$, so this is **left-tailed**, with $\alpha = 0.01$ entirely in the left tail.
- $n = 10 < 30$ and $\sigma$ is unknown, so use the **t-distribution** with df $= 10 - 1 = 9$.
- One-tail t-table, df = 9, $\alpha = 0.01$: $t = 2.821$, so the critical value is **$-2.821$** (left side).

- $\mu = 2$ in the formula is the boundary value of ${\color{#0072B2}H_0}: \mu \ge 2$ (Lesson 10.1).
- Standard error first: $\sqrt{10} \approx 3.1623$, so $s/\sqrt n = 0.15/3.1623 \approx 0.047434$ years.

$$t = \frac{\bar x - \mu}{s/\sqrt n} = \frac{1.8 - 2}{0.15/\sqrt{10}} = \frac{-0.2}{0.047434} \approx -4.22$$

- $-4.22 < -2.821$, which is in the rejection region.
- **Reject ${\color{#0072B2}H_0}$.**

At the 1% significance level there is enough evidence that the mean battery life is less than 2 years.

**The same decision in years.** The cutoff is $2 - 2.821(0.047434) \approx 1.866$ years. The sample mean 1.8 lies below it.

> **Wording:** the video sometimes says "accept the null hypothesis". The standard phrasing is **"fail to reject ${\color{#0072B2}H_0}$"**. Not rejecting doesn't prove ${\color{#0072B2}H_0}$ is true.

---

## Example 3 - right-tailed t-test (waiting time)

- A clinic says that patients wait **at most 5 minutes** on average.
- A patient thinks it is more.
- A sample of **16** waiting times has $\bar x = 5.4$ minutes and $s = 1.0$ minute. The times are roughly normal.

**(a) Hypotheses**

$${\color{#0072B2}H_0}: \mu \le 5 \qquad {\color{#D55E00}H_a}: \mu > 5$$

**(b) The test at 95% confidence.** $\sigma$ is unknown and $n = 16 < 30$, so we use

$$t = \frac{\bar x - \mu}{s/\sqrt n}.$$

*Step 1. Choose the tail.* ${\color{#D55E00}H_a}$ uses $>$, so all of $\alpha = 0.05$ is in the right tail.

*Step 2. Find the critical value.* df $= 16 - 1 = 15$. The t-table gives, for the one-tail area 0.05,

$$t_{15,\,0.05} = 1.753.$$

*Step 3. Find the standard error.*

$$\frac{s}{\sqrt n} = \frac{1.0}{\sqrt{16}} = \frac{1.0}{4} = 0.25.$$

*Step 4. Compute the test statistic.*

$$t = \frac{5.4 - 5}{0.25} = \frac{0.4}{0.25} = 1.6.$$

*Step 5. Decide.* The statistic is not beyond the critical value:

$$\boxed{1.6 < 1.753 \;\Rightarrow\; \text{fail to reject } {\color{#0072B2}H_0}}$$

- At the 5% level there is not enough evidence that the mean waiting time is more than 5 minutes.
- This does not prove that the clinic is right. The sample mean is above 5, but 16 patients are too few to be sure. The cutoff here is $5 + 1.753(0.25) \approx 5.44$ minutes.

---

## Key takeaways

---

## Key takeaways

- ${\color{#D55E00}H_a}$ decides the tails. $n$ and whether $\sigma$ is known decide $z$ or $t$.
- Test statistic = (sample mean − hypothesized mean) ÷ (SD / √n).
- If the statistic is beyond the critical value, reject ${\color{#0072B2}H_0}$. Otherwise, fail to reject ${\color{#0072B2}H_0}$.
- A 95% (99%) "confidence level" in a test corresponds to $\alpha = 0.05$ (0.01).
