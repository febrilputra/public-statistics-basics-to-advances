# Lesson 13.3 - Correlation Coefficient

> **Video:** [Correlation Coefficient](https://www.youtube.com/watch?v=11c9cs6WpJU) by The Organic Chemistry Tutor
> **Chapter:** [13 - Regression & Correlation](https://www.video-tutor.net/linear-regression.html)

## The big picture: how well does a line describe the data?

Lesson 13.1 found the best straight line through a set of points.

- But a "best" line exists for **any** set of points, even a random cloud.
- We also need to know **how well** that line describes the data.
- Lesson 13.2's covariance shows the direction, but its size depends on the units, so it can't tell us that either.

That is the job of the **correlation coefficient** $r$.

**1. One number for direction and strength.** $r$ is always between −1 and +1.

- The **sign** gives the direction. It is the same as the sign of the slope: $+$ for an upward trend, $-$ for a downward one.
- The **size** gives the strength: how tightly the points hug the line. $|r| = 1$ means every point is exactly on the line, and $r \approx 0$ means no straight-line pattern.

**2. $r$ has no units.**

- Hours and points, or dollars and kilograms: $r$ comes out the same whatever units you measure in.
- That makes it easy to compare relationships across different studies.

**3. Where the formula comes from.** $r$ is the covariance (Lesson 13.2) divided by both standard deviations (Lesson 13.4):

$$r = \frac{\text{cov}(x, y)}{s_x\,s_y}$$

- Write out the covariance and both SDs in terms of sums and the $n - 1$ factors cancel.
- What's left is the computational formula in this lesson, which needs only the column sums.

(The steps are written out under "Where the formula comes from" below. Lesson 13.4 explains why $r$ cannot leave the range from −1 to +1.)

**4. $r^2$: how much the line explains.**

- Squaring $r$ gives the **coefficient of determination**: the share of the variation in $y$ that the line accounts for.
- In this lesson's example $r = 0.9984$, so $r^2 \approx 0.997$.
- The line explains about 99.7% of the ups and downs in $y$, and only 0.3% is left over as scatter.
- "Variation" here means the squared distances from the average, $\sum (y - \bar y)^2$. The proof that the share is exactly $r^2$ is at the end of the example.

**5. Three ways to misread $r$.**

![Three panels. 1: a steep but scattered set of points has r = 0.91, while a flat but tight set has r = 0.99, so steep does not mean strong. 2: points on a perfect U-shaped curve have r = 0.00, so r near 0 does not mean no relationship. 3: eight points on a near-perfect line have r = 0.995, and adding one outlier drops r to 0.40. A box explains r² and that correlation is not causation](../figures/what_r_does_and_doesnt_say.png)

1. **Steep ≠ strong.** $r$ measures how tightly the points hug the line, not how steep the line is. A flat, tight pattern can have a bigger $r$ than a steep, scattered one.
2. **$r \approx 0$ doesn't mean "no relationship".** It only means no **straight-line** relationship. Points on a perfect curve can have $r = 0$.

   - A small case: $x = -2, -1, 0, 1, 2$ and $y = x^2 = 4, 1, 0, 1, 4$. Here $\sum x = 0$ and $\sum xy = -8 - 1 + 0 + 1 + 8 = 0$. So the top of the formula is $5(0) - 0(10) = 0$ and $r = 0$, although $x$ fixes $y$ completely.

3. **Outliers matter.** One unusual point can change $r$ a lot. Always look at the scatter plot, not only the number.

And always: **correlation is not causation.**

- A strong $r$ says the variables move together.
- It doesn't say that one causes the other.

---

## What $r$ tells you

- The **correlation coefficient** $r$ (sometimes written $\rho$) measures the **strength and direction of the linear relationship** between two variables.
- $-1 \le r \le 1$.
- Many books keep $\rho$ (Greek "rho") for the true value in the population and $r$ for the value from a sample.

| $r$ | Picture | Relationship |
|---|---|---|
| $+1$ | All points exactly on a line going **up** | Perfect positive (direct): $y$ rises as $x$ rises |
| $-1$ | All points exactly on a line going **down** | Perfect negative (inverse): $y$ falls as $x$ rises |
| close to $\pm 1$ (e.g. 0.8) | Points close to a line | Strong linear relationship |
| smaller (e.g. 0.6-0.7) | Points more scattered around the line | Weaker linear relationship |
| ≈ 0 | Random cloud of points | No linear relationship |

- The **sign** of $r$ matches the sign of the slope.
- The **size** of $r$ shows how tightly the points hug the line.

![Six scatter plots with correlations from +1 to −1, plus the lesson data](../figures/correlation_examples.png)

- The closer r is to ±1, the more tightly the points line up.
- The sign follows the direction of the trend.
- The lesson's data (orange) is almost a perfect line, r = 0.998.

## Formula

$$r = \frac{n\sum xy - \sum x\sum y}{\sqrt{\left[n\sum x^2 - \left(\sum x\right)^2\right]\left[n\sum y^2 - \left(\sum y\right)^2\right]}}$$

$n$ = number of $(x, y)$ pairs.

**Where the formula comes from.** We start from the covariance divided by both standard deviations:

$$r = \frac{\text{cov}(x, y)}{s_x\,s_y}.$$

*Step 1. Write out all three.* Short names: $S_{xy} = \sum (x - \bar x)(y - \bar y)$, $S_{xx} = \sum (x - \bar x)^2$ and $S_{yy} = \sum (y - \bar y)^2$:

$$r = \frac{\dfrac{S_{xy}}{n - 1}}{\sqrt{\dfrac{S_{xx}}{n - 1}}\,\sqrt{\dfrac{S_{yy}}{n - 1}}}.$$

*Step 2. Join the two roots.* $\sqrt{n - 1}\cdot\sqrt{n - 1} = n - 1$:

$$r = \frac{S_{xy}/(n - 1)}{\sqrt{S_{xx}S_{yy}}/(n - 1)}.$$

*Step 3. Cancel $n - 1$.*

$$r = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}.$$

*Step 4. Multiply top and bottom by $n$.* Under the root, $n$ becomes $n^2 = n \cdot n$, one for each factor:

$$r = \frac{n\,S_{xy}}{\sqrt{\left[n\,S_{xx}\right]\left[n\,S_{yy}\right]}}.$$

*Step 5. Use the column sums.* From Lesson 13.1, $n S_{xy} = n\sum xy - \sum x\sum y$ and $n S_{xx} = n\sum x^2 - \left(\sum x\right)^2$. The same holds for $y$:

$$\boxed{r = \frac{n\sum xy - \sum x\sum y}{\sqrt{\left[n\sum x^2 - \left(\sum x\right)^2\right]\left[n\sum y^2 - \left(\sum y\right)^2\right]}}}$$

**Why points exactly on a line give $+1$ or $-1$.** We start from a perfect line with slope $m$:

$$y = mx + b.$$

*Step 1. Find the deviations of $y$.* The $b$ cancels:

$$y - \bar y = (mx + b) - (m\bar x + b) = m(x - \bar x).$$

*Step 2. Put this in the sums.*

$$S_{xy} = m\,S_{xx}, \qquad S_{yy} = m^2\,S_{xx}.$$

*Step 3. Put the sums in $r$.*

$$r = \frac{m\,S_{xx}}{\sqrt{S_{xx}\cdot m^2 S_{xx}}} = \frac{m\,S_{xx}}{\lvert m\rvert\,S_{xx}} = \frac{m}{\lvert m\rvert}.$$

*Step 4. Read it.*

$$\boxed{r = +1 \text{ if } m > 0, \qquad r = -1 \text{ if } m < 0}$$

**So steepness does not count.** The size of $m$ has cancelled. The lines $y = 0.1x$ and $y = 100x$ both have $r = 1$. For a flat line, $m = 0$, all $y$ values are equal, $S_{yy} = 0$, and $r$ does not exist (0 divided by 0).

---

## Example

| $x$ | $y$ | $xy$ | $x^2$ | $y^2$ |
|---:|---:|---:|---:|---:|
| 1 | 2 | 2 | 1 | 4 |
| 2 | 4 | 8 | 4 | 16 |
| 3 | 7 | 21 | 9 | 49 |
| 4 | 9 | 36 | 16 | 81 |
| 5 | 12 | 60 | 25 | 144 |
| 6 | 14 | 84 | 36 | 196 |
| **Sum** | **48** | **211** | **91** | **490** |

- $\sum x = 21$
- $\sum y = 48$
- $\sum xy = 211$
- $\sum x^2 = 91$
- $\sum y^2 = 490$
- $n = 6$

**Numerator:** $n\sum xy - \sum x\sum y = 6(211) - 21(48) = 1266 - 1008 = 258$

**Denominator:**

- $n\sum x^2 - \left(\sum x\right)^2 = 6(91) - 21^2 = 546 - 441 = 105$
- $n\sum y^2 - \left(\sum y\right)^2 = 6(490) - 48^2 = 2940 - 2304 = 636$
- $\sqrt{105 \times 636} = \sqrt{66{,}780} \approx 258.42$

$$r = \frac{n\sum xy - \sum x\sum y}{\sqrt{\left[n\sum x^2 - \left(\sum x\right)^2\right]\left[n\sum y^2 - \left(\sum y\right)^2\right]}} = \frac{258}{258.42} \approx 0.998$$

A **very strong positive** linear relationship: as $x$ increases, $y$ increases almost exactly along a straight line.

**In Excel:** `=CORREL(xs, ys)` gives 0.998 and `=RSQ(ys, xs)` gives $r^2 = 0.997$.

**Why $r^2$ is the explained share.** Before we use $x$, the best guess for every point is $\bar y$, and the total squared miss is $S_{yy}$. With the line it is SSE (Lesson 13.1). We start from

$$\text{SSE} = \sum (y - \hat y)^2, \qquad \hat y = mx + b, \quad b = \bar y - m\bar x, \quad m = \frac{S_{xy}}{S_{xx}}.$$

*Step 1. Write the residual with deviations.*

$$y - \hat y = y - mx - \bar y + m\bar x = (y - \bar y) - m(x - \bar x).$$

*Step 2. Square and add over all points.*

$$\text{SSE} = S_{yy} - 2m\,S_{xy} + m^2 S_{xx}.$$

*Step 3. Put in $m = S_{xy}/S_{xx}$.* Then $m\,S_{xy} = \dfrac{S_{xy}^2}{S_{xx}}$ and $m^2 S_{xx} = \dfrac{S_{xy}^2}{S_{xx}}$, the same number:

$$\text{SSE} = S_{yy} - \frac{S_{xy}^2}{S_{xx}}.$$

*Step 4. Divide by $S_{yy}$.* Use Step 3 of the derivation of $r$, squared: $r^2 = \dfrac{S_{xy}^2}{S_{xx}S_{yy}}$:

$$\frac{\text{SSE}}{S_{yy}} = 1 - r^2.$$

*Step 5. Solve for $r^2$.*

$$\boxed{r^2 = 1 - \frac{\text{SSE}}{S_{yy}}}$$

**Check on this example.** Divide the sums above by $n = 6$: $S_{xy} = 258/6 = 43$, $S_{xx} = 105/6 = 17.5$ and $S_{yy} = 636/6 = 106$.

- $\text{SSE} = 106 - \dfrac{43^2}{17.5} = 106 - 105.657 = 0.343$.
- $r^2 = 1 - \dfrac{0.343}{106} = 0.997$, and $0.9984^2 = 0.997$ ✓.
- Of the 106 units of squared variation in $y$, the line leaves only 0.343.

---

## Key takeaways

- $r$ ranges from −1 to +1. The sign gives the direction and the size gives the strength of the **linear** relationship.
- Build a table of $x$, $y$, $xy$, $x^2$, $y^2$, add each column, then use the formula.
- $r \approx 0$ means no *linear* relationship. There could still be a curved one.
- $r^2$ is the share of the variation in $y$ explained by the line. $r$ measures tightness, not steepness.
- Correlation is not causation.
