# Lesson 14.4 - Comparing Nested Models with the F-Test

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Chapter 7 (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 14 - Multiple Regression

## The big picture: is the extra predictor worth it?

**1. Adding a predictor always lowers SSE.**

- The bigger model can always set the new coefficient to 0 and get back the smaller model, so its SSE can only go down or stay the same.
- Even a column of random numbers lowers SSE a little.
- The question is whether the drop is **bigger than chance**.

**2. Nested models.** A **reduced** model is *nested* in a **full** model when you get it by setting some of the full model's coefficients to 0:

- reduced: $\hat y = b_0 + b_1x$ ($K_R = 2$ coefficients)
- full: $\hat y = b_0 + b_1x + b_2z$ ($K_F = 3$ coefficients)

Fit **both** models separately, on exactly the same rows.

Don't just delete a term from the fitted full equation, because the other coefficients can change when you refit.

In the example below you can see it: the intercept is 10 in the full model, but 11.5 in the reduced one.

**3. The F statistic compares "improvement" with "noise".**

$$F = \frac{\text{drop in SSE per added coefficient}}{\text{leftover noise variance}} = \frac{(\text{SSE}_R - \text{SSE}_F)/(K_F - K_R)}{\text{SSE}_F/(n - K_F)}$$

- If the new predictors are useless, the top and bottom both estimate the same noise variance, so $F \approx 1$.
- A large $F$ means the SSE dropped much more than noise alone would explain.

**Why top and bottom estimate the same thing.** Let $\sigma^2$ be the true noise variance.

- **Bottom.** The sample variance divides a sum of squares by its degrees of freedom, and on average gives $\sigma^2$ (Lesson 12.2). In the same way $\text{SSE}_F/(n - K_F)$ is on average $\sigma^2$.
- **Top.** Each useless coefficient still fits a little noise. It uses up one degree of freedom, and one degree of freedom is worth $\sigma^2$ on average. So the drop is about $(K_F - K_R)\,\sigma^2$. Divide by $K_F - K_R$ and you have $\sigma^2$ again.
- If a new coefficient is **not** 0, the drop also holds real signal, and the top becomes larger than $\sigma^2$.

**What the F distribution is.** It is the distribution of a ratio of two independent χ² variables (Lesson 12.1), each divided by its own degrees of freedom:

$$F = \frac{\chi^2_{a}/a}{\chi^2_{b}/b}, \qquad \text{df} = (a,\ b).$$

Here $a = K_F - K_R$ belongs to the top and $b = n - K_F$ to the bottom. The unknown $\sigma^2$ is in both, so it cancels. That is why we can use $F$ without knowing the noise. That the two parts are independent for normal errors is proved in more advanced courses.

**4. Use the right tail of the F distribution.** Under ${\color{#0072B2}H_0}$ (all added coefficients are 0) and the usual regression assumptions (independent, normal errors with constant variance), $F$ follows an **F distribution** with

$$\text{df} = (K_F - K_R,\; n - K_F)$$

Like the chi-square test in Lesson 12.1, only **large** values are evidence against ${\color{#0072B2}H_0}$, so the test is always right-tailed.

![Left: bars of SSE falling from 58 for the mean-only model to 26 after adding batch size and to 8 after adding coating, with drops of 32 and 18 marked. Right: the F distribution with 1 and 5 degrees of freedom, the critical value 6.61 dashed, and the observed F = 11.25 in the far right tail; an inset zooms in on the tail, where the red area beyond 11.25 is the p-value 0.020](../figures/nested_models_f_test.png)

- Left: each added term lowers SSE. Adding coating removes another 18.
- Right: compared with the F(1, 5) distribution, an F of 11.25 is far out in the right tail. Only 2% of the area lies beyond it, so p = 0.020.

**5. Two special cases.**

- **One added coefficient:** $F = t^2$, where $t$ is that coefficient's t statistic. The F-test and the t-test give the same p-value.
- **Overall F-test:** compare the full model with the **mean-only** model $\hat y = \bar y$, whose SSE is the total sum of squares $\text{TSS} = \sum(y - \bar y)^2$. It tests whether **any** predictor helps.
- The mean-only model has one coefficient ($K = 1$). Its best constant is $\bar y$: the normal equation $\sum (y - b_0) = 0$ gives $b_0 = \sum y/n$.

---

## Goal

Test whether one or more added predictors significantly improve a regression model.

## Formulas

$${\color{#0072B2}H_0}: \text{all added coefficients} = 0 \qquad {\color{#D55E00}H_a}: \text{at least one} \ne 0$$

$$F = \frac{(\text{SSE}_R - \text{SSE}_F)/(K_F - K_R)}{\text{SSE}_F/(n - K_F)}, \qquad \text{df} = (K_F - K_R,\; n - K_F)$$

Reject ${\color{#0072B2}H_0}$ if $F > F_{\alpha}$, or equivalently if p-value $< \alpha$.

---

## Example

Same 8 batches as Lesson 14.2.

- Does coating add anything beyond batch size?
- Use $\alpha = 0.05$.

**Step 1: fit both models.**

| Model | Fitted equation | SSE | $K$ |
|---|---|---:|---:|
| mean only | $\hat y = 11.5$ | 58 | 1 |
| reduced (size) | $\hat y = 11.5 + 2x$ | 26 | 2 |
| full (size + coating) | $\hat y = 10 + 2x + 3z$ | 8 | 3 |

The reduced model's SSE, row by row:

- Its line: $S_{xy} = \sum xy = 16$ and $S_{xx} = 8$ (Lesson 14.2, $\bar x = 0$), so the slope is $16/8 = 2$ and the intercept is $\bar y - 2(0) = 11.5$.

- At $x = -1$ it predicts 9.5, and the times 7, 9, 10, 12 give residuals −2.5, −0.5, 0.5, 2.5.
- Their squares add to $6.25 + 0.25 + 0.25 + 6.25 = 13$.
- The same happens at $x = +1$: it predicts 13.5, and the times 11, 13, 14, 16 give the same four residuals. So $\text{SSE}_R = 26$.

**Step 2: F statistic.**

- $n = 8$
- $K_F - K_R = 1$
- $n - K_F = 5$

$$F = \frac{(26 - 8)/1}{8/5} = \frac{18}{1.6} = 11.25$$

**Step 3: decision.**

- Critical value $F_{0.05}(1, 5) = 6.61$.
- Since $11.25 > 6.61$, reject ${\color{#0072B2}H_0}$.
- The p-value is $P(F_{1,5} > 11.25) \approx 0.020 < 0.05$.

**Conclusion:**

- At the same batch size, coating changes the average preparation time.
- The estimate is +3 minutes.

**Check with $t$:** the t statistic for the coating coefficient is $3.354$, and $3.354^2 = 11.25 = F$.

**Where the 3.354 comes from.** We start from the usual form of a t statistic:

$$t = \frac{b_2 - 0}{SE(b_2)}.$$

*Step 1. Write $b_2$ as a difference of two means.* In this balanced data set it is mean coated minus mean uncoated, 4 batches each (Lesson 14.2). Variances add, and the noise variance is $s^2 = 1.6$:

$$SE(b_2) = \sqrt{\frac{s^2}{4} + \frac{s^2}{4}} = \sqrt{\frac{1.6}{2}} = \sqrt{0.8} = 0.894.$$

*Step 2. Divide.*

$$t = \frac{3}{0.894} = 3.354.$$

*Step 3. Square it with letters, to see why it is $F$.*

$$t^2 = \frac{b_2^2}{s^2/2} = \frac{2b_2^2}{s^2} = \frac{2 \times 9}{1.6} = \frac{18}{1.6} = 11.25.$$

**Compare with $F$.** The bottom is the same $s^2$. The top, $2b_2^2 = 18$, is exactly the drop in SSE. The critical values fit too: $t_{0.025,\,5}^2 = 2.571^2 = 6.61$. (For other data the same thing happens, with a different number in the place of the 2.)

**Overall F-test** (full model vs mean only):

$$F = \frac{(58 - 8)/(3 - 1)}{8/5} = \frac{25}{1.6} = 15.625$$

$$\text{df} = (2, 5)$$

$$p \approx 0.007$$

- The 58 is worked out in Lesson 14.5. The top counts two added coefficients, $3 - 1 = 2$.
- The critical value is $F_{0.05}(2, 5) = 5.79$, and $15.6 > 5.79$. So size and coating together help.

---

## Doing it in Excel

| Want | Formula | Result |
|---|---|---|
| p-value | `=F.DIST.RT(11.25, 1, 5)` | 0.0202 |
| Critical value | `=F.INV.RT(0.05, 1, 5)` | 6.608 |

---

## Your turn

- A reduced model has SSE = 120 with $K_R = 2$.
- A full model, fitted to the same 30 rows, has SSE = 90 with $K_F = 4$.

Find $F$, its df and the p-value.

**Answer:**

$$F = \frac{(\text{SSE}_R - \text{SSE}_F)/(K_F - K_R)}{\text{SSE}_F/(n - K_F)}$$

- $K_F - K_R = 4 - 2 = 2$ added coefficients.
- $n - K_F = 30 - 4 = 26$ degrees of freedom are left.

$$F = \frac{(120 - 90)/2}{90/26} = \frac{15}{3.4615} \approx 4.333$$

$$\text{df} = (2, 26)$$

$$p = \texttt{F.DIST.RT(4.333, 2, 26)} \approx 0.024$$

At $\alpha = 0.05$ the two added predictors improve the model.

The critical value agrees: $F_{0.05}(2, 26) = 3.37$, and $4.33 > 3.37$. The test says that **at least one** of the two helps. It does not say which one.

---

## Key takeaways

- Adding predictors never raises SSE, so test whether the drop is bigger than chance.
- Partial F $= \dfrac{(\text{SSE}_R - \text{SSE}_F)/(K_F - K_R)}{\text{SSE}_F/(n - K_F)}$, with df $= (K_F - K_R, n - K_F)$. It is always right-tailed.
- Fit both models separately, on exactly the same rows.
- With one added coefficient, $F = t^2$.
- The overall F-test compares the full model with the mean-only model.
