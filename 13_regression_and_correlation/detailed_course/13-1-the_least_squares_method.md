# Lesson 13.1 - The Least Squares Method

> **Video:** [Linear Regression Using Least Squares Method - Line of Best Fit Equation](https://www.youtube.com/watch?v=P8hT5nDai6A) by The Organic Chemistry Tutor
> **Chapter:** [13 - Regression & Correlation](https://www.video-tutor.net/linear-regression.html)

## The big picture: from one variable to two

Until now every chapter looked at **one** variable at a time: one mean, one proportion, one table of counts.

- This chapter looks at **pairs** of measurements on the same thing, $(x, y)$.
- Examples: hours studied and exam score, advertising spend and sales, temperature and ice-cream sales.

Three questions come up:

| Question | Tool | Lesson |
|---|---|---|
| Can I **predict** $y$ from $x$? | the least squares line $\hat y = mx + b$ | 13.1 (this one) |
| Do $x$ and $y$ move **together**, and in which direction? | covariance | 13.2 |
| **How strong** is the straight-line pattern, on a −1 to +1 scale? | correlation coefficient $r$ | 13.3, 13.4 |

**1. Why a straight line?**

- It is the simplest summary of a trend.
- The slope $m$ says how much $y$ changes, on average, when $x$ goes up by 1.
- Here $m \approx 2.41$: each extra unit of $x$ adds about 2.41 to $y$.

**2. Residuals: how far each point misses.** For a point $(x, y)$ the line predicts $\hat y = mx + b$. The miss is the **residual**:

$$\text{residual} = y - \hat y = \text{actual} - \text{predicted}$$

Points above the line have positive residuals and points below have negative ones.

**3. Why "least squares"?**

- Many lines could be drawn through the points.
- To pick the best one we need **one number** that says how badly a line fits.
- Adding up the residuals doesn't work: for the best line they add up to exactly 0, because the positive and negative misses cancel (just like $O - E$ in Lesson 12.1).

So we **square** them first and add:

$$\text{SSE} = \sum (y - \hat y)^2 \qquad\text{(sum of squared errors)}$$

- The **least squares line** is the line with the **smallest SSE**.
- The formulas for $m$ and $b$ below are what you get when you use calculus to find that minimum.

(The full calculation is under "Where the formulas come from" below.)

![Three panels. Left: a guessed line ŷ = 2x + 1 with red squares on the residuals, SSE = 5.18. Middle: the least squares line ŷ = 2.41x − 0.83, where the squares almost vanish, SSE = 0.17. Right: SSE plotted against the slope is a U-shape with its lowest point at m = 2.414](../figures/why_least_squares.png)

- Left: a guessed line leaves big misses, and their squares add up to 5.18.
- Middle: the least squares line leaves tiny misses, SSE = 0.17. No other straight line does better.
- You can check the 5.18. The guess $2x + 1$ gives 3, 5, 7, 9, 11, 13, 15, so the misses are −1.5, −1.2, −0.3, 0, 0.2, 0.6, 1. Their squares are $2.25 + 1.44 + 0.09 + 0 + 0.04 + 0.36 + 1 = 5.18$.
- Right: if you try every slope, the total squared error makes a U-shape, and its lowest point is exactly the least squares slope.

**4. The line goes through the point of means.** The least squares line always passes through $(\bar x, \bar y)$. That's where the intercept formula comes from:

$$b = \frac{\sum y - m\sum x}{n} = \bar y - m\,\bar x$$

Here $\bar x = 4$ and $\bar y = 8.83$, so $b = 8.83 - 2.414(4) \approx -0.83$.

**5. Predict only inside the data.**

- The line is fitted for $x$ between 1 and 7.
- Using it far outside that range (**extrapolation**) assumes the straight-line pattern keeps going.
- The data can't show that.

---

## Goal

Find the straight line that **best fits** a set of points that don't lie exactly on a line.

- The **least squares method** chooses the line that makes the points as close to it as possible.
- It minimizes the sum of the squared vertical distances.

## The line

| Algebra | Statistics | Meaning |
|---|---|---|
| $y = mx + b$ | $\hat y = b_0 + b_1x$ | |
| $m$ | $b_1$ | slope |
| $b$ | $b_0$ | y-intercept |

## Formulas

$$m = \frac{n\sum xy - \sum x\sum y}{n\sum x^2 - \left(\sum x\right)^2}, \qquad b = \frac{\sum y - m\sum x}{n}$$

- $n$ = number of data points.
- Keep $m$ unrounded when you calculate $b$.

## Where the formulas come from

SSE depends on two numbers, $m$ and $b$. Think of it as a bowl: we look for the lowest point. At the lowest point the slope is 0 in every direction. (Lesson 18.5 repeats derivatives.)

**Two conditions for the best line.** We start from the quantity that must be as small as possible:

$$\text{SSE} = \sum (y - mx - b)^2.$$

*Step 1. Take the slope in the direction of $b$.* Hold $m$ fixed. The chain rule: 2 times the bracket, times the slope of the bracket, which is $-1$. Set it to 0:

$$\sum 2(y - mx - b)(-1) = 0 \quad\Rightarrow\quad \sum (y - mx - b) = 0.$$

*Step 2. Split the sum.* Adding $b$ for each of the $n$ points gives $nb$:

$$\sum y - m\sum x - nb = 0.$$

*Step 3. Take the slope in the direction of $m$.* Now hold $b$ fixed. The slope of the bracket is $-x$:

$$\sum 2(y - mx - b)(-x) = 0 \quad\Rightarrow\quad \sum x(y - mx - b) = 0.$$

*Step 4. Multiply out and split the sum.*

$$\sum xy - m\sum x^2 - b\sum x = 0.$$

**What they say.** These two equations are called the **normal equations**. In both, the bracket $y - mx - b$ is the residual. So the residuals of the best line add up to 0, and the residuals times $x$ also add up to 0. SSE is a sum of squares, so far away from the best line it grows without limit. The flat point is a lowest point, not a highest one.

**Solving for $b$ and $m$.** We start from the two normal equations:

$$\sum y = m\sum x + nb, \qquad \sum xy = m\sum x^2 + b\sum x.$$

*Step 1. Solve the first one for $b$.*

$$\boxed{b = \frac{\sum y - m\sum x}{n}} = \bar y - m\,\bar x$$

*Step 2. Put this $b$ into the second one.*

$$\sum xy = m\sum x^2 + \frac{\sum y - m\sum x}{n}\sum x.$$

*Step 3. Multiply by $n$ to remove the fraction.*

$$n\sum xy = mn\sum x^2 + \sum x\sum y - m\left(\sum x\right)^2.$$

*Step 4. Collect the terms with $m$ on one side.*

$$n\sum xy - \sum x\sum y = m\left[n\sum x^2 - \left(\sum x\right)^2\right].$$

*Step 5. Divide by the bracket.*

$$\boxed{m = \frac{n\sum xy - \sum x\sum y}{n\sum x^2 - \left(\sum x\right)^2}}$$

**Why the line goes through $(\bar x, \bar y)$.** Put $x = \bar x$ into the line and use $b = \bar y - m\bar x$: $\hat y = m\bar x + \bar y - m\bar x = \bar y$.

**The same slope from the deviations.** Many lessons write the slope as $m = S_{xy}/S_{xx}$, with two short names:

$$S_{xy} = \sum (x - \bar x)(y - \bar y), \qquad S_{xx} = \sum (x - \bar x)^2.$$

*Step 1. Multiply out $S_{xy}$.* $\bar x$ and $\bar y$ are fixed numbers, so they go in front of the sums:

$$S_{xy} = \sum xy - \bar y\sum x - \bar x\sum y + n\,\bar x\,\bar y.$$

*Step 2. Use $\sum x = n\bar x$ and $\sum y = n\bar y$.* The last three terms become $-n\bar x\bar y - n\bar x\bar y + n\bar x\bar y$:

$$S_{xy} = \sum xy - n\,\bar x\,\bar y = \sum xy - \frac{\sum x\sum y}{n}.$$

*Step 3. Multiply by $n$.*

$$n\,S_{xy} = n\sum xy - \sum x\sum y.$$

*Step 4. Do the same with $y$ replaced by $x$.*

$$n\,S_{xx} = n\sum x^2 - \left(\sum x\right)^2.$$

*Step 5. Divide.* The top and bottom of the slope formula both have the factor $n$, and it cancels:

$$\boxed{m = \frac{n\,S_{xy}}{n\,S_{xx}} = \frac{S_{xy}}{S_{xx}}}$$

**In words.** The slope is "how $x$ and $y$ move together" divided by "how much $x$ moves". If all $x$ values are equal, $S_{xx} = 0$ and there is no slope to find.

---

## Example

| $x$ | $y$ | $xy$ | $x^2$ |
|---:|---:|---:|---:|
| 1 | 1.5 | 1.5 | 1 |
| 2 | 3.8 | 7.6 | 4 |
| 3 | 6.7 | 20.1 | 9 |
| 4 | 9.0 | 36.0 | 16 |
| 5 | 11.2 | 56.0 | 25 |
| 6 | 13.6 | 81.6 | 36 |
| 7 | 16.0 | 112.0 | 49 |
| **Sum** | **61.8** | **314.8** | **140** |

- $\sum x = 28$
- $\sum y = 61.8$
- $\sum xy = 314.8$
- $\sum x^2 = 140$
- $n = 7$

**Slope:**
$$m = \frac{n\sum xy - \sum x\sum y}{n\sum x^2 - \left(\sum x\right)^2} = \frac{7(314.8) - 28(61.8)}{7(140) - 28^2} = \frac{2203.6 - 1730.4}{980 - 784} = \frac{473.2}{196} \approx 2.414286$$

**Intercept:**
$$b = \frac{\sum y - m\sum x}{n} = \frac{61.8 - 2.414286(28)}{7} = \frac{61.8 - 67.6}{7} = \frac{-5.8}{7} \approx -0.828571$$

**Line of best fit:**
$$\boxed{y \approx 2.41x - 0.83}$$

**Check with the normal equations.** Both must hold for the unrounded values:

- $m\sum x + nb = 2.414286(28) + 7(-0.828571) = 67.6 - 5.8 = 61.8 = \sum y$ ✓
- $m\sum x^2 + b\sum x = 2.414286(140) - 0.828571(28) = 338.0 - 23.2 = 314.8 = \sum xy$ ✓

**Reading the line.** Each extra unit of $x$ adds about 2.41 to $y$. At $x = 0$ the line gives $-0.83$, but $x = 0$ is outside the data, so do not read much into it.

### Checking the fit

| $x$ | Predicted $y = 2.41x - 0.83$ | Actual $y$ |
|---:|---:|---:|
| 2 | 3.99 | 3.8 |
| 5 | 11.22 | 11.2 |
| 7 | 16.04 | 16.0 |

The predictions are very close to the data, so the line fits well.

**All residuals and the SSE.** With the unrounded $m$ and $b$:

| $x$ | $y$ | $\hat y$ | $y - \hat y$ | $(y - \hat y)^2$ |
|---:|---:|---:|---:|---:|
| 1 | 1.5 | 1.586 | −0.086 | 0.0073 |
| 2 | 3.8 | 4.000 | −0.200 | 0.0400 |
| 3 | 6.7 | 6.414 | 0.286 | 0.0816 |
| 4 | 9.0 | 8.829 | 0.171 | 0.0294 |
| 5 | 11.2 | 11.243 | −0.043 | 0.0018 |
| 6 | 13.6 | 13.657 | −0.057 | 0.0033 |
| 7 | 16.0 | 16.071 | −0.071 | 0.0051 |
| **Sum** | | | **0** | **0.169** |

The residuals add up to 0, as the first normal equation says.

![Scatter plot of the seven points with the least squares line and a table of residuals](../figures/least_squares_line.png)

- The least squares line passes very close to every point.
- The residuals (actual minus predicted) are all small, and their squares add up to about 0.17.
- That is the smallest possible for any straight line.

---

## Doing it in Excel

With the $x$ values in `B2:B8` and the $y$ values in `C2:C8`:

| Want | Formula | Result |
|---|---|---|
| Slope $m$ | `=SLOPE(C2:C8, B2:B8)` (known **y**'s first, then known **x**'s) | 2.414 |
| Intercept $b$ | `=INTERCEPT(C2:C8, B2:B8)` | −0.8286 |

---

## Key takeaways

- The least squares line is the line with the smallest sum of squared residuals, $\sum (y - \hat y)^2$. It always passes through $(\bar x, \bar y)$.
- Build a table with columns $x$, $y$, $xy$, $x^2$ and add up each column.
- $m = \dfrac{n\sum xy - \sum x\sum y}{n\sum x^2 - (\sum x)^2}$ and $b = \dfrac{\sum y - m\sum x}{n}$.
- Don't round $m$ before calculating $b$.
- Excel's `SLOPE` and `INTERCEPT` give the same results in seconds.
