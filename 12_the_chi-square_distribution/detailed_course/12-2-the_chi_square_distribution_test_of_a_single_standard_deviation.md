# Lesson 12.2 - The Chi Square Distribution Test of a Single Standard Deviation

> **Video:** [Chi Square Distribution Test of a Single Variance or Standard Deviation](https://www.youtube.com/watch?v=O6a76Dnn104) by The Organic Chemistry Tutor
> **Chapter:** [12 - The Chi-Square Distribution](https://www.video-tutor.net/chi-square-distributions.html)

## The big picture: testing spread instead of center

Every test so far has been about a **center**: a mean or a proportion.

Sometimes the question is about **consistency**:

- Does a machine fill bags more evenly after a repair?
- Are this professor's exam scores less spread out than the department's?
- Is a new investment less risky (less variable)?

These questions make a claim about the population **standard deviation** $\sigma$ (or the variance $\sigma^2$), so we need a test for spread.

**1. Compare the sample's spread with the claim.** The natural measure is the ratio

$$\frac{s^2}{\sigma_0^2}$$

- If ${\color{#0072B2}H_0}$ is true, this ratio should be close to 1.
- A ratio well below 1 suggests a smaller spread, and well above 1 a bigger one.
- In the example, $6.9^2 / 8.6^2 = 0.64$.
- Is that far enough below 1?

**2. Why multiply by $(n - 1)$?**

The sample variance is $s^2 = \dfrac{\sum (x - \bar x)^2}{n - 1}$, so $(n - 1)s^2 = \sum (x - \bar x)^2$.

Then:

$$\chi^2 = \frac{(n - 1)s^2}{\sigma_0^2} = \sum \left(\frac{x - \bar x}{\sigma_0}\right)^2$$

- That is a **sum of squared z-scores**, just like in Lesson 12.1.
- It follows the χ² distribution, provided the population is roughly normal.
- "Roughly normal" matters more here than in a test of a mean. The central limit theorem does not repair it, so look at a histogram first.

**3. Why df $= n - 1$?**

- The deviations $x - \bar x$ always add up to 0.
- Once you know $n - 1$ of them, the last one is forced.
- This is the same reason that df $= k - 1$ in Lesson 12.1.

**Where the lost degree of freedom goes.** With the true mean $\mu$ we would have $n$ squared z-scores. We start from their sum of squares and split each gap in two, through $\bar x$:

$$\sum (x - \mu)^2 = \sum \big[(x - \bar x) + (\bar x - \mu)\big]^2.$$

*Step 1. Expand the square.* $\bar x - \mu$ is the same number for every $x$, so it can go in front of the sums:

$$\sum (x - \mu)^2 = \sum (x - \bar x)^2 + 2(\bar x - \mu)\sum (x - \bar x) + n(\bar x - \mu)^2.$$

*Step 2. Remove the middle term.* The deviations from the sample mean add up to 0:

$$\sum (x - \mu)^2 = \sum (x - \bar x)^2 + n(\bar x - \mu)^2.$$

*Step 3. Divide by $\sigma^2$.* In the last term, $\frac{n(\bar x - \mu)^2}{\sigma^2} = \left(\frac{\bar x - \mu}{\sigma/\sqrt n}\right)^2$:

$$\sum \left(\frac{x - \mu}{\sigma}\right)^2 = \sum \left(\frac{x - \bar x}{\sigma}\right)^2 + \left(\frac{\bar x - \mu}{\sigma/\sqrt n}\right)^2.$$

*Step 4. Count the squared z-scores.* The left side has $n$ of them. The last term is the z-score of the mean, squared, so it takes 1. What is left for our χ² is

$$\boxed{\text{df} = n - 1}$$

**One thing we do not prove.** For normal data the two terms on the right are independent. That makes the count in Step 4 exact, but the proof is beyond this course.

**What this says about $s^2$.** A χ² with $n - 1$ df has mean $n - 1$ and variance $2(n - 1)$ (Lesson 12.1). We start from the formula, solved for $s^2$:

$$s^2 = \frac{\sigma^2}{n - 1}\,\chi^2.$$

*Step 1. Take the average.*

$$E[s^2] = \frac{\sigma^2}{n - 1}\,(n - 1) = \sigma^2.$$

*Step 2. Take the variance.* A constant in front comes out squared (Lesson 11.1):

$$\boxed{\text{Var}(s^2) = \frac{\sigma^4}{(n - 1)^2}\cdot 2(n - 1) = \frac{2\sigma^4}{n - 1}}$$

**In words.** Step 1 is the reason for dividing by $n - 1$ in the sample variance: on average it hits $\sigma^2$ exactly. Step 2 says that $s^2$ becomes steadier when $n$ grows.

**Back to the example.**

- When ${\color{#0072B2}H_0}$ is true, χ² averages about df.
- Here that's 19, and we got 12.23: lower than usual, but is it low enough?

![Left: two normal curves with the same center, a wider one for the claimed σ = 8.6 and a narrower one for a smaller spread. Right: the distribution of the sample SD s across many samples of 20 when σ = 8.6; the lowest 5% is below s = 6.28, and the observed s = 6.9 is not in it. A box shows χ² = (n − 1)s²/σ0² = 19 × 6.9²/8.6² = 12.23, which is above 10.117, so we fail to reject H0](../figures/testing_a_spread.png)

- Even when $\sigma$ really is 8.6, samples of 20 give a range of $s$ values: about 90% fall between 6.3 and 10.8.
- To land in the lowest 5%, $s$ would have to be below 6.28 (that is, χ² below 10.117).
- How to get 6.28: solve $\chi^2 = \frac{(n - 1)s^2}{\sigma_0^2}$ for $s$. That gives $s = \sigma_0\sqrt{\dfrac{\chi^2}{n - 1}} = 8.6\sqrt{\dfrac{10.117}{19}} = 6.28$. The upper end is $8.6\sqrt{\dfrac{30.14}{19}} = 10.8$.
- Our $s = 6.9$ isn't low enough.

**4. The curve is not symmetric.**

χ² can't be negative and is skewed right, so the left and right critical values are **not** mirror images like $\pm 1.96$.

χ² tables list **right-tail** areas:

- **Right-tailed test:** look up $\alpha$.
- **Left-tailed test:** look up $1 - \alpha$ (here, 0.95).
- **Two-tailed test:** look up both $1 - \alpha/2$ and $\alpha/2$.

**5. Variance or standard deviation, it's the same test.**

- A claim about $\sigma$ is a claim about $\sigma^2$.
- Square the claimed SD: $\sigma_0 = 8.6$ becomes $\sigma_0^2 = 73.96$.

The 5 steps are the same as always.

Only step 4 uses a new formula:

1. Write ${\color{#0072B2}H_0}$ ($\sigma^2 = \sigma_0^2$) and ${\color{#D55E00}H_a}$ ($<$, $>$ or $\ne$).
2. Choose $\alpha$.
3. Find the χ² critical value(s) with df $= n - 1$, using right-tail areas.
4. **Compute** $\chi^2 = (n - 1)s^2/\sigma_0^2$. ← this lesson
5. In the rejection region → reject ${\color{#0072B2}H_0}$. Otherwise → fail to reject ${\color{#0072B2}H_0}$.

---

## Test statistic

To test a claim about a population **variance** $\sigma^2$ (or standard deviation $\sigma$):

$$\chi^2 = \frac{(n - 1)\,s^2}{\sigma_0^2}, \qquad \text{df} = n - 1$$

- $s^2$ = sample variance
- $\sigma_0^2$ = the variance claimed in ${\color{#0072B2}H_0}$

![Left: the chi-square curve for df = 19 drawn over two aligned scales, χ² on top and the ratio s²/σ0² below; ratio 1 lines up with χ² = 19, our ratio 0.64 with χ² = 12.23, and the critical ratio 0.53 with χ² = 10.117, which cuts off the lowest 5%. Right: 20 bars, one squared z-score ((x − x̄)/σ0)² per score, which add up to 12.23; the deviations sum to 0, so only 19 are free and df = n − 1. A box shows χ² = (n − 1)s²/σ0² = 19 × 6.9²/8.6² = 12.23, which is above 10.117, so we fail to reject H0](../figures/variance_test_formula.png)

Two ways to read the formula.

Left: $\chi^2 = \text{df} \times \dfrac{s^2}{\sigma_0^2}$, the spread ratio stretched by df.

- A ratio of 1 (what ${\color{#0072B2}H_0}$ expects) becomes χ² = df = 19.
- Our ratio of 0.64 becomes 12.23, which is not below the critical value 10.117 (ratio 0.53).

Right: multiplying by $n - 1$ turns $s^2$ back into a sum of squared deviations, so χ² is a sum of squared z-scores.

That's why it follows the χ² distribution, with df $= n - 1$.

| ${\color{#D55E00}H_a}$ | Test | Rejection region |
|---|---|---|
| $\sigma^2 < \sigma_0^2$ | Left-tailed | $\chi^2 <$ critical value, with area $\alpha$ on the left (look up right-tail area $1 - \alpha$) |
| $\sigma^2 > \sigma_0^2$ | Right-tailed | $\chi^2 >$ critical value, with right-tail area $\alpha$ |
| $\sigma^2 \ne \sigma_0^2$ | Two-tailed | both tails, $\alpha/2$ each |

**All three cases with df = 19 and $\alpha = 0.05$.** Suppose the same sample ($\chi^2 = 12.23$, worked out below) were used for each question:

| Question | Look up right-tail area | Critical value(s) | Decision for $\chi^2 = 12.23$ |
|---|---|---|---|
| Is $\sigma$ smaller? | 0.95 | 10.117 | not below 10.117: fail to reject |
| Is $\sigma$ bigger? | 0.05 | 30.144 | not above 30.144: fail to reject |
| Is $\sigma$ different? | 0.975 and 0.025 | 8.907 and 32.852 | between the two: fail to reject |

- The distances from 19 are not equal: $19 - 8.907 = 10.1$, but $32.852 - 19 = 13.9$. That is the skew.
- In Excel: `=CHISQ.INV.RT(0.95, 19)` gives 10.117.

---

## Example - is the spread of exam scores smaller?

- The math department's exam scores have $\sigma = 8.6$.
- A professor thinks it is **less**.
- A sample of 20 scores has $s = 6.9$.
- Test at $\alpha = 0.05$.

**Known values:**

- $\sigma_0^2 = 8.6^2$
- $s^2 = 6.9^2$
- $n = 20$
- $\text{df} = n - 1 = 19$

**Hypotheses:**
$${\color{#0072B2}H_0}: \sigma^2 = 8.6^2 \qquad {\color{#D55E00}H_a}: \sigma^2 < 8.6^2 \quad\text{(left-tailed)}$$

**Critical value:**

- The left-tail area is 0.05, so the right-tail area is 0.95.
- With df = 19 the table gives $\chi^2 = 10.117$.
- Reject ${\color{#0072B2}H_0}$ only if the calculated $\chi^2$ is **less than 10.117**.

**Test statistic:**
$$\chi^2 = \frac{(n - 1)\,s^2}{\sigma_0^2} = \frac{19 \times 6.9^2}{8.6^2} = \frac{19 \times 47.61}{73.96} \approx 12.23$$

- $12.23 > 10.117$, which is in the do-not-reject region.
- **Fail to reject ${\color{#0072B2}H_0}$.**

At the 5% level the sample does not provide enough evidence that the standard deviation is less than 8.6.

**With a p-value.** Left-tailed, so it is the area to the left of 12.23: `=CHISQ.DIST(12.23, 19, TRUE)` gives $0.124$. If $\sigma$ really is 8.6, about 1 sample in 8 has a spread this small or smaller. That is not rare enough.

**A 95% interval for $\sigma$.** The sample can also say which values of $\sigma$ are possible. We start from the middle 95% of the χ² curve with df = 19:

$$8.907 \le \frac{(n - 1)s^2}{\sigma^2} \le 32.852.$$

*Step 1. Put in the sample.* $(n - 1)s^2 = 19 \times 47.61 = 904.59$:

$$8.907 \le \frac{904.59}{\sigma^2} \le 32.852.$$

*Step 2. Turn all parts upside down.* For positive numbers this turns the inequality signs around:

$$\frac{1}{32.852} \le \frac{\sigma^2}{904.59} \le \frac{1}{8.907}.$$

*Step 3. Multiply by 904.59.*

$$27.5 \le \sigma^2 \le 101.6.$$

*Step 4. Take the roots.*

$$\boxed{5.2 \le \sigma \le 10.1}$$

**What it says.** The claimed 8.6 is inside, so it stays possible. Note that the **bigger** χ² value gives the **lower** end, because $\sigma^2$ is at the bottom of the fraction. The interval is not centred on $s = 6.9$, because the χ² curve is skewed.

![Chi-square curves for several degrees of freedom, and a left-tailed test with df 19](../figures/chi_square_shapes_and_variance_test.png)

- Left: χ² is never negative and is skewed to the right; with more degrees of freedom it moves right and spreads out.
- Right: for the left-tailed variance test the rejection region is the left tail below 10.117, and 12.23 does not reach it.

---

## Key takeaways

- Testing a variance or SD: $\chi^2 = (n - 1)s^2/\sigma_0^2$ with df $= n - 1$.
- If ${\color{#0072B2}H_0}$ is true, $s^2/\sigma_0^2 \approx 1$, so χ² is near df. A χ² far below df suggests less spread, and far above suggests more.
- χ² tables list **right-tail areas**. For a left-tailed test, look up $1 - \alpha$.
- Left-tailed: reject only when $\chi^2$ is **below** the critical value.
