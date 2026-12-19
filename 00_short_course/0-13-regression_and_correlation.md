# Short Course 13 - Regression and Correlation

> **Full chapter:** [Chapter 13 - Regression & Correlation](../13_regression_and_correlation/) (Lessons 13.1-13.4) · **Previous:** [Short course 12](0-12-the_chi_square_distribution.md) · **Next:** [Short course 14](0-14-multiple_regression.md)

## The one idea

- For two numerical variables, the least-squares line is the straight line with the smallest sum of squared vertical misses.
- Covariance says whether the variables move together.
- Correlation rescales it to a number between −1 and +1 that measures how tightly the points hug a line.

![Scatter plot of the seven points with the least squares line and a table of residuals](../13_regression_and_correlation/figures/least_squares_line.png)

---

## The fundamental concepts

**1. The least-squares line.** $\hat y = mx + b$ minimizes $\sum(y - \hat y)^2$ and passes through $(\bar x, \bar y)$:

$$m = \frac{n\sum xy - \sum x\sum y}{n\sum x^2 - (\sum x)^2}, \qquad b = \frac{\sum y - m\sum x}{n}$$

Don't round $m$ before computing $b$. *(Lesson 13.1)*

**2. Covariance.**

- $\text{cov}(x, y) = \sum(x - \bar x)(y - \bar y)/(n - 1)$: each point adds a signed rectangle.
- The sign gives the direction.
- The size depends on the units.

*(Lesson 13.2)*

**3. The correlation coefficient.**

- $r$ runs from −1 to +1: the sign gives direction, the size the strength of the **linear** relationship.
- $r^2$ is the share of the variation in $y$ explained by the line.
- $r \approx 0$ doesn't rule out a curve.
- Correlation is not causation.

*(Lesson 13.3)*

![Three panels. 1: a steep but scattered set of points has r = 0.91, while a flat but tight set has r = 0.99, so steep does not mean strong. 2: points on a perfect U-shaped curve have r = 0.00, so r near 0 does not mean no relationship. 3: eight points on a near-perfect line have r = 0.995, and adding one outlier drops r to 0.40. A box explains r² and that correlation is not causation](../13_regression_and_correlation/figures/what_r_does_and_doesnt_say.png)

**4. Correlation from covariance.**

$$r = \frac{\text{cov}(x, y)}{s_xs_y}, \qquad m = r\,\frac{s_y}{s_x}$$

Changing units never changes $r$. *(Lesson 13.4)*

---

## Formulas to remember

| Quantity | Formula |
|---|---|
| slope | $m = \dfrac{n\sum xy - \sum x\sum y}{n\sum x^2 - (\sum x)^2}$ |
| intercept | $b = \bar y - m\bar x$ |
| covariance | $\sum(x - \bar x)(y - \bar y)/(n - 1)$ |
| correlation | $r = \text{cov}/(s_xs_y)$ |
| slope from $r$ | $m = rs_y/s_x$ |
| explained share | $r^2$ |

## Quick check

For $x = 1, 2, 3, 4, 5$ and $y = 2, 4, 5, 4, 5$: find the least-squares line and $r$.

**Answers:**

- $\sum x = 15$, $\sum y = 20$, $\sum xy = 66$, $\sum x^2 = 55$, $\sum y^2 = 86$.
- $m = 30/50 = 0.6$
- $b = (20 - 9)/5 = 2.2$
- So $\hat y = 0.6x + 2.2$.
- $r = 30/\sqrt{50 \times 30} = 0.775$ ($r^2 = 0.6$).

## Where it leads

Chapter 14 adds more predictors: multiple regression.
