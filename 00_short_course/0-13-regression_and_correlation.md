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

![Three panels. Left: a guessed line ŷ = 2x + 1 with red squares on the residuals, SSE = 5.18. Middle: the least squares line ŷ = 2.41x − 0.83, where the squares almost vanish, SSE = 0.17. Right: SSE plotted against the slope is a U-shape with its lowest point at m = 2.414](../13_regression_and_correlation/figures/why_least_squares.png)

- Left: a guessed line leaves big misses, and their squares add up to 5.18.
- Middle: the least squares line leaves tiny misses, SSE = 0.17. No other straight line does better.
- Right: if you try every slope, the total squared error makes a U-shape, and its lowest point is exactly the least squares slope.

**2. Covariance.**

- $\text{cov}(x, y) = \sum(x - \bar x)(y - \bar y)/(n - 1)$: each point adds a signed rectangle.
- The sign gives the direction.
- The size depends on the units.

*(Lesson 13.2)*

![Two scatter plots. Left: Example 1, where every point makes a green (positive) rectangle with the point of means (6, 10.2); the products add up to 70, so cov = 70/4 = 17.5. Right: a set with no clear pattern, where green and red rectangles cancel; the products add up to −2, so cov = −0.5, about 0. A box notes that cov(x, x) = var(x) and that the size of the covariance depends on the units](../13_regression_and_correlation/figures/covariance_as_rectangles.png)

- Left: in Example 1 every rectangle is positive, so they add up to a big positive total.
- Right: when there's no pattern, positive and negative rectangles cancel and the covariance is near 0.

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

![Three scatter plots of the same five points. 1: original units, cov = 8.5, sx = 2.550, sy = 3.391, r = 0.983. 2: the same data with y multiplied by 10, cov = 85, sy = 33.912, r = 0.983 again. 3: the points as z-scores, where the covariance of the z-scores is 0.983, which is r directly. A box shows r = cov/(sx sy) = Σ zx zy/(n − 1)](../13_regression_and_correlation/figures/from_covariance_to_r.png)

- Multiplying $y$ by 10 multiplies the covariance by 10, from 8.5 to 85.
- But $s_y$ also grows by 10, so $r$ stays 0.983.
- In z-scores (right), the covariance **is** $r$.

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
