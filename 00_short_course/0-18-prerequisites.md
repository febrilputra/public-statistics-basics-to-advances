# Short Course 18 - Mathematical and Python Prerequisites

> **Full chapter:** [Chapter 18 - Mathematical and Python Prerequisites](../18_prerequisites/) (Lessons 18.1-18.8) · **Previous:** [Short course 17](0-17-anova_and_ancova.md) · **Back to:** [the short course index](README.md)

## The one idea

A small toolbox sits behind every formula in Chapters 13-17:

- sums and logs;
- probability rules;
- how variances combine;
- why averages become normal;
- derivatives to find a minimum;
- the matrix form of a linear model;
- careful, reproducible Python.

![Three panels. A: a scatter of 600 (X, Y) pairs with positive covariance, correlation 0.5. B: a histogram of X − Y with the correct normal curve of variance 4 + 9 − 2·3 = 7 and a wider dashed curve of variance 13 that ignores the covariance; the simulated variance is 7.03. C: points on the parabola Y = X² for X from −1 to 1, labelled Cov(X, Y) = 0 but Y is completely determined by X](../18_prerequisites/figures/variance_rules.png)

---

## The fundamental concepts

**1. Sums, products and logarithms.**

- $\sum$ adds and $\prod$ multiplies.
- Parentheses decide whether you square before or after adding.
- $\log(ab) = \log a + \log b$ turns likelihood products into sums, but $\log(a + b) \ne \log a + \log b$.

*(Lesson 18.1)*

**2. Probability rules and Bayes.**

- $P(A \mid B) = P(A \cap B)/P(B)$, and $P(A \mid B) \ne P(B \mid A)$.
- A p-value is $P(\text{data} \mid {\color{#0072B2}H_0})$, not $P({\color{#0072B2}H_0} \mid \text{data})$.

*(Lesson 18.2)*

**3. Expectation, variance and covariance.**

$$\text{Var}(aX + bY) = a^2\text{Var}X + b^2\text{Var}Y + 2ab\,\text{Cov}(X, Y)$$

For $n$ independent observations $\text{Var}(\bar X) = \sigma^2/n$, so SE $= \sigma/\sqrt n$. *(Lesson 18.3)*

**4. The LLN and the CLT.**

- The sample mean settles at $\mu$ and is approximately normal with SD $\sigma/\sqrt n$.
- Neither makes the raw data normal, and skewed data need larger $n$.

*(Lesson 18.4)*

**5. Derivatives and least squares.**

To minimise a smooth function, set its derivative to zero.

Doing that for $\text{SSE}(m, b)$ gives the normal equations,

$$\hat m = \frac{S_{xy}}{S_{xx}}, \qquad \hat b = \bar y - \hat m\bar x$$

*(Lessons 18.5-18.6)*

![Left: four points (0, 1), (1, 2), (2, 2), (3, 4) with the line ŷ = 0.9 + 0.9x, residuals +0.1, +0.2, −0.7, +0.4, and the point of means (1.5, 2.25) on the line. Right: contour lines of SSE over slope m and intercept b, forming nested ellipses around a star at m = 0.9, b = 0.9 where the minimum SSE is 0.7](../18_prerequisites/figures/least_squares_derivation.png)

**6. Matrix notation, $R^2$ and Python.**

- Every linear model is $\mathbf y = X\boldsymbol\beta + \boldsymbol\varepsilon$, solved by $\hat{\boldsymbol\beta} = (X^\mathsf TX)^{-1}X^\mathsf T\mathbf y$.
- In NumPy, check `.shape` and `axis`, use `ddof=1` for sample variances, and seed random generators.

*(Lessons 18.7-18.8)*

---

## Formulas to remember

| Quantity | Formula |
|---|---|
| linearity of expectation | $E(aX + bY) = aE(X) + bE(Y)$ |
| variance of a combination | $a^2\text{Var}X + b^2\text{Var}Y + 2ab\,\text{Cov}$ |
| SE of a mean | $\sigma/\sqrt n$ |
| least-squares slope | $S_{xy}/S_{xx}$ |
| matrix solution | $(X^\mathsf TX)^{-1}X^\mathsf T\mathbf y$ |
| NumPy sample SD | `np.std(x, ddof=1)` |

## Quick check

$X$ and $Y$ are independent with variances 4 and 9.

What is the standard deviation of $2X - Y$?

**Answers:**

- $\text{Var} = 4 \times 4 + 1 \times 9 = 25$
- So SD $= 5$.

The minus sign doesn't reduce the variance.

## Where to go next

You have the whole course in outline.

Pick a chapter whose short course felt unfamiliar and work through its full lessons, or use the [formula sheet](../formula_sheet/00_febril/formula_sheet.pdf) as a reminder.
