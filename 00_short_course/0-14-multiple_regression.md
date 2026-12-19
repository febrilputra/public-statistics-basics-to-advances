# Short Course 14 - Multiple Regression

> **Full chapter:** [Chapter 14 - Multiple Regression](../14_multiple_regression/) (Lessons 14.1-14.6) · **Previous:** [Short course 13](0-13-regression_and_correlation.md) · **Next:** [Short course 15](0-15-power_and_power_analysis.md)

## The one idea

- Multiple regression fits $\hat y = b_0 + b_1x_1 + \dots + b_px_p$ by the same least-squares rule.
- Each slope is the effect of one predictor with the others held fixed.
- Categories enter as dummy variables.
- Interactions let slopes differ.
- F-tests compare models.
- Adjusted $R^2$ and new data guard against overfitting.

![Three panels. Left: preparation time against batch size with one fitted line. Middle: a 3-D scatter of time against batch size and staff experience, with a fitted orange plane and red residual sticks. Right: the design matrix, a table with a y column and columns 1, x1, x2, boxed as K = 3 columns for 3 coefficients](../14_multiple_regression/figures/multiple_regression_idea.png)

---

## The fundamental concepts

**1. The model.**

- Each slope is the change in $\hat y$ when that predictor rises by 1 **and the others stay fixed**.
- With $K$ coefficients (including the intercept) you need $n > K$.
- Predict only inside the range of the data.

*(Lesson 14.1)*

**2. Dummy variables.**

- A 0/1 variable for a category.
- In an additive model it gives parallel lines, and its coefficient is the gap between them.
- $g$ categories need $g - 1$ dummies.
- The noise variance is $s^2 = \text{SSE}/(n - K)$.

*(Lesson 14.2)*

**3. Adjustment and interactions.**

- Leaving out a predictor related to both $x$ and $y$ can bend a slope (confounding).
- An interaction term $xz$ lets the slope of $x$ differ between groups; keep the main terms too.

*(Lesson 14.3)*

**4. Nested models and the F-test.** Adding predictors never raises SSE, so test whether the drop beats chance:

$$F = \frac{(\text{SSE}_R - \text{SSE}_F)/(K_F - K_R)}{\text{SSE}_F/(n - K_F)}$$

With one added coefficient, $F = t^2$. *(Lesson 14.4)*

**5. $R^2$, adjusted $R^2$ and overfitting.**

- $R^2 = 1 - \text{SSE}/\text{TSS}$ never falls when predictors are added; adjusted $R^2$ can.
- Overfitting: training error falls while error on new data rises.

*(Lesson 14.5)*

![Left: a bar of TSS = 58 split into 50 explained and 8 SSE, with R² = 1 − 8/58 = 0.862 and adjusted R² = 0.807. Right: a simulation where only 2 of 30 predictors are real; as predictors are added, error on the 40 training rows falls from 0.94 to 0.50 while error on 3,000 new rows rises from 1.01 to 1.82](../14_multiple_regression/figures/r_squared_and_overfitting.png)

**6. Multicollinearity.**

- Predictors that move together leave little information about their separate effects.
- Slopes become unstable.
- $\text{VIF}_j = 1/(1 - R_j^2)$ multiplies the SE of $b_j$ by $\sqrt{\text{VIF}_j}$.

*(Lesson 14.6)*

---

## Formulas to remember

| Quantity | Formula |
|---|---|
| model | $\hat y = b_0 + b_1x_1 + \dots + b_px_p$ |
| noise variance | $s^2 = \text{SSE}/(n - K)$ |
| partial F | $\dfrac{(\text{SSE}_R - \text{SSE}_F)/(K_F - K_R)}{\text{SSE}_F/(n - K_F)}$ |
| $R^2$ | $1 - \text{SSE}/\text{TSS}$ |
| adjusted $R^2$ | $1 - (1 - R^2)\dfrac{n - 1}{n - K}$ |
| VIF | $1/(1 - R_j^2)$ |

## Quick check

1. A model with 3 predictors fitted to 30 cases has $R^2 = 0.80$. What is the adjusted $R^2$?
2. A predictor has $R_j^2 = 0.9$ against the others. By how much is its standard error inflated?

**Answers:**

**(1)**

- $K = 4$
- $1 - 0.2 \times 29/26 = 0.777$

**(2)**

- VIF $= 10$
- So the SE is $\sqrt{10} = 3.16$ times larger.

## Where it leads

Chapter 15 asks the planning question: how big must a study be to detect an effect?
