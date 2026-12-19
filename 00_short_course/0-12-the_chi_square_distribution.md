# Short Course 12 - The Chi-Square Distribution

> **Full chapter:** [Chapter 12 - The Chi-Square Distribution](../12_the_chi-square_distribution/) (Lessons 12.1-12.3) · **Previous:** [Short course 11](0-11-hypothesis_testing_2_samples.md) · **Next:** [Short course 13](0-13-regression_and_correlation.md)

## The one idea

- When data are counts in categories, compare the observed counts with the counts you would expect if ${\color{#0072B2}H_0}$ were true.
- The gaps $O - E$ always sum to zero, so they are squared and scaled by $E$.
- The total, $\chi^2$, is large when the data don't fit.
- The same distribution also tests a single standard deviation.

![Three panels. 1: the gaps O − E for Monday to Friday are +3, −4, −6, −1 and +8, and they add up to 0. 2: after squaring and dividing by 20, the pieces 0.45, 0.80, 1.80, 0.05 and 3.20 add up to χ² = 6.30. 3: the χ² curve with df 4 has its average at 4, the critical value 9.49 cuts off the top 5%, and 6.3 falls below it, so we fail to reject H0](../12_the_chi-square_distribution/figures/from_gaps_to_chi_square.png)

---

## The fundamental concepts

**1. The goodness-of-fit test.**

$$\chi^2 = \sum\frac{(O - E)^2}{E}$$

with df = number of categories − 1.

It is always right-tailed: a large $\chi^2$ means the data don't fit the expected distribution.

*(Lesson 12.1)*

**2. Testing a single standard deviation.**

- $\chi^2 = (n - 1)s^2/\sigma_0^2$ with df $= n - 1$.
- Under ${\color{#0072B2}H_0}$ it sits near the df; far below suggests less spread, far above more.
- Tables list right-tail areas.

*(Lesson 12.2)*

![Chi-square curves for several degrees of freedom, and a left-tailed test with df 19](../12_the_chi-square_distribution/figures/chi_square_shapes_and_variance_test.png)

- Left: χ² is never negative and is skewed to the right; with more degrees of freedom it moves right and spreads out.
- Right: for the left-tailed variance test the rejection region is the left tail below 10.117, and 12.23 does not reach it.

**3. Tests of independence.** In a contingency table, independence means every row has the same split as the whole table, so

$$E = \frac{\text{row total} \times \text{column total}}{\text{grand total}}, \qquad \text{df} = (r - 1)(c - 1)$$

A large $\chi^2$ means the variables are related. *(Lesson 12.3)*

![Observed and expected counts for freshmen and seniors by study time, and the chi-square curve with df 2](../12_the_chi-square_distribution/figures/test_of_independence.png)

---

## Formulas to remember

| Quantity | Formula |
|---|---|
| chi-square statistic | $\sum(O - E)^2/E$ |
| goodness-of-fit df | $k - 1$ |
| variance test | $(n - 1)s^2/\sigma_0^2$, df $n - 1$ |
| expected count | row total × column total ÷ grand total |
| independence df | $(r - 1)(c - 1)$ |

## Quick check

A die is rolled 60 times: 5, 10, 10, 10, 10 and 15 times for faces 1-6.

Is it fair at $\alpha = 0.05$ (critical value 11.07 for 5 df)?

**Answers:**

- Expected 10 each.
- $\chi^2 = (25 + 0 + 0 + 0 + 0 + 25)/10 = 5.0 < 11.07$: fail to reject.
- No evidence the die is unfair.

## Where it leads

Chapter 13 studies the relationship between two numerical variables: regression and correlation.
