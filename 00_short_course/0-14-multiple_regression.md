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

![Left: eight batches plotted as preparation time against batch size, blue circles uncoated and orange squares coated, with two parallel fitted lines. A black arrow shows the 3-minute gap, a green step shows +1 item gives +2 minutes, and dotted red residuals are all 1 minute. Right: a table coding uncoated as z = 0 and coated as z = 1, and a second table coding three finishes with two dummies, with a warning about the dummy variable trap](../14_multiple_regression/figures/dummy_variable_parallel_lines.png)

- The two fitted lines are parallel because the model gives both groups the same slope.
- The gap between them is $b_2 = 3$ minutes everywhere.
- Every data point misses its line by exactly 1 minute.

**3. Adjustment and interactions.**

- Leaving out a predictor related to both $x$ and $y$ can bend a slope (confounding).
- An interaction term $xz$ lets the slope of $x$ differ between groups; keep the main terms too.

*(Lesson 14.3)*

![Three panels. A: six batches where big batches are coated; ignoring coating gives a dashed line with slope 2.9, while each group has slope 2. B: two parallel lines, uncoated and coated, with green arrows showing a gap of 3 at x = -1, 0 and 1. C: with an interaction the coated line is steeper and the gaps are 2, 3 and 4](../14_multiple_regression/figures/confounding_and_interaction.png)

- A: leaving coating out bends the size slope from 2 up to 2.9, because the larger batches here are mostly coated.
- B: without an interaction the gap is the same everywhere.
- C: with an interaction the lines spread apart, so the gap depends on batch size.

**4. Nested models and the F-test.** Adding predictors never raises SSE, so test whether the drop beats chance:

$$F = \frac{(\text{SSE}_R - \text{SSE}_F)/(K_F - K_R)}{\text{SSE}_F/(n - K_F)}$$

With one added coefficient, $F = t^2$. *(Lesson 14.4)*

![Left: bars of SSE falling from 58 for the mean-only model to 26 after adding batch size and to 8 after adding coating, with drops of 32 and 18 marked. Right: the F distribution with 1 and 5 degrees of freedom, the critical value 6.61 dashed, and the observed F = 11.25 in the far right tail; an inset zooms in on the tail, where the red area beyond 11.25 is the p-value 0.020](../14_multiple_regression/figures/nested_models_f_test.png)

- Left: each added term lowers SSE. Adding coating removes another 18.
- Right: compared with the F(1, 5) distribution, an F of 11.25 is far out in the right tail. Only 2% of the area lies beyond it, so p = 0.020.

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

![Three panels. A: a scatter of x1 against x2 with r = 0.98. B: estimated slopes b1 and b2 from 400 repeated samples; with unrelated predictors the estimates form a tight green cluster around the true values (1, 1), but with r = 0.98 they form a long red streak along b1 + b2 ≈ 2. C: the VIF curve 1/(1 − R²j) rising steeply, with points at R²j = 0.5, 0.8, 0.9 giving VIF = 2, 5, 10](../14_multiple_regression/figures/multicollinearity_vif.png)

- A: two predictors with correlation 0.98.
- B: when the same experiment is repeated 400 times, unrelated predictors give slope estimates that cluster tightly around the truth (green). Nearly duplicate predictors give estimates that swing wildly, though always along the line $b_1 + b_2 \approx 2$ (red).
- C: the variance inflation factor rises steeply as $R^2_j$ approaches 1.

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
