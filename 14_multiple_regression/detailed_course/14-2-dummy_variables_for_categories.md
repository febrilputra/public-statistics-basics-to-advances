# Lesson 14.2 - Dummy Variables for Categories

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Chapter 7 (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 14 - Multiple Regression

## The big picture: turning a category into a number

Regression needs numbers, but many useful predictors are **categories**: coated or uncoated, method A or B, morning or evening shift.

The trick is a **dummy variable** (also called an *indicator*): a column that is 1 if the row is in the category and 0 if it isn't.

**1. One dummy shifts the line up or down.** With $z = 1$ for coated and $z = 0$ for uncoated, the model $\hat y = b_0 + b_1x + b_2z$ is really **two lines**:

- uncoated ($z = 0$): $\hat y = b_0 + b_1x$
- coated ($z = 1$): $\hat y = (b_0 + b_2) + b_1x$

The second line comes from $b_0 + b_1x + b_2 \cdot 1$, with the two fixed numbers put together. In the first line $b_2 \cdot 0 = 0$, so $b_2$ disappears.

Same slope $b_1$, different heights.

$b_2$ is the vertical gap between them: the coated-minus-uncoated difference **at the same batch size**.

**2. The 0 group is the reference.**

- Every dummy coefficient is a comparison with the group that gets 0, called the **reference group**.
- Switching which group is 0 flips the sign and changes the intercept, but all the predictions stay exactly the same.

**3. $g$ categories need $g - 1$ dummies.**

- A finish with three levels (none, matte, gloss) needs two dummies, `d_matte` and `d_gloss`.
- "None" is the row where both are 0.

**Example with three finishes.** The model $\hat y = 10 + 2x + 1.5\,d_\text{matte} + 4\,d_\text{gloss}$ is three parallel lines:

| Finish | $d_\text{matte}$ | $d_\text{gloss}$ | Line |
|---|---:|---:|---|
| none | 0 | 0 | $\hat y = 10 + 2x$ |
| matte | 1 | 0 | $\hat y = 11.5 + 2x$ |
| gloss | 0 | 1 | $\hat y = 14 + 2x$ |

- 1.5 is matte minus none, and 4 is gloss minus none. Gloss minus matte is the difference of the two, $4 - 1.5 = 2.5$.
- Do **not** use one column with the codes 0, 1, 2. That would force matte to lie exactly halfway between none and gloss.

- A third dummy for "none" would equal $1 - d_\text{matte} - d_\text{gloss}$.
- It repeats the intercept column, so the software can't separate the coefficients.
- This is the **dummy variable trap**.
- In every row, exactly one of the three dummies is 1, so $d_\text{none} + d_\text{matte} + d_\text{gloss} = 1$. That is the intercept column. You could add 5 to $b_0$ and take 5 from each dummy coefficient, and no prediction would change.

![Left: eight batches plotted as preparation time against batch size, blue circles uncoated and orange squares coated, with two parallel fitted lines. A black arrow shows the 3-minute gap, a green step shows +1 item gives +2 minutes, and dotted red residuals are all 1 minute. Right: a table coding uncoated as z = 0 and coated as z = 1, and a second table coding three finishes with two dummies, with a warning about the dummy variable trap](../figures/dummy_variable_parallel_lines.png)

- The two fitted lines are parallel because the model gives both groups the same slope.
- The gap between them is $b_2 = 3$ minutes everywhere.
- Every data point misses its line by exactly 1 minute.

**4. Where the numbers come from.**

- For one predictor we had formulas (Lesson 13.1).
- With several, software solves the least squares problem.
- This data set is **balanced** (every size has the same number of coated and uncoated batches), so here the coefficients can also be found from simple averages, as the example shows.

---

## Goal

Code a category as 0/1, fit and read a model with one numerical predictor and one dummy, and compute its residuals, SSE and $s^2$.

## Formulas

$$\hat y = b_0 + b_1x + b_2z, \qquad z = \begin{cases}1 & \text{in the category}\\ 0 & \text{reference group}\end{cases}$$

$$\text{SSE} = \sum (y - \hat y)^2, \qquad s^2 = \frac{\text{SSE}}{n - K}$$

For $g$ categories, use $g - 1$ dummies.

---

## Example

A workshop times 8 batches.

- $x$ = batch size − 5.
- $z$ = 1 for coated.

| Batch size | $x$ | Coated $z$ | Times (minutes) |
|---:|---:|---:|---|
| 4 | −1 | 0 | 7, 9 |
| 4 | −1 | 1 | 10, 12 |
| 6 | +1 | 0 | 11, 13 |
| 6 | +1 | 1 | 14, 16 |

**Step 1: the size slope $b_1$.**

- Average time at 6 items: $(11 + 13 + 14 + 16)/4 = 13.5$.
- At 4 items: $(7 + 9 + 10 + 12)/4 = 9.5$.
- Two extra items add $13.5 - 9.5 = 4$ minutes, so

$$b_1 = \frac{4}{2} = 2 \text{ minutes per item}$$

**Step 2: the coating gap $b_2$.**

- Average coated time: $(10 + 12 + 14 + 16)/4 = 13$.
- Average uncoated time: $(7 + 9 + 11 + 13)/4 = 10$.
- Both groups have the same mix of sizes, so

$$b_2 = 13 - 10 = 3 \text{ minutes}$$

**Step 3: the intercept $b_0$.**

- The overall mean is $\bar y = 92/8 = 11.5$, at $\bar x = 0$ and $\bar z = 0.5$.
- Here 92 is the sum of all 8 times. $\bar x = 0$ because four batches have $x = -1$ and four have $x = +1$. $\bar z = 4/8$ because four of the eight are coated.
- The fitted plane passes through the point of means (like Lesson 13.1's line), so

$$b_0 = \bar y - b_1\bar x - b_2\bar z = 11.5 - 2(0) - 3(0.5) = 10$$

**Fitted model:**
$$\boxed{\hat y = 10 + 2x + 3z}$$

**Step 4: residuals.**

| $x$ | $z$ | $\hat y$ | Actual $y$ | Residuals $y - \hat y$ |
|---:|---:|---:|---|---|
| −1 | 0 | 8 | 7, 9 | −1, +1 |
| −1 | 1 | 11 | 10, 12 | −1, +1 |
| +1 | 0 | 12 | 11, 13 | −1, +1 |
| +1 | 1 | 15 | 14, 16 | −1, +1 |

$$\text{SSE} = 8 \times 1^2 = 8$$

$$s^2 = \frac{8}{8 - 3} = 1.6$$

$$s = \sqrt{1.6} \approx 1.26 \text{ minutes}$$

$n = 8$ batches and $K = 3$ coefficients, so 5 degrees of freedom are left for the noise.

**The numbers without the balance trick.** For data that are not balanced, the averages above do not work, but the normal equations always do. We start from

$$\text{SSE} = \sum (y - b_0 - b_1x - b_2z)^2.$$

*Step 1. Set the slope to 0 in each direction.* This goes as in Lesson 13.1. The residuals must add up to 0 by themselves, after multiplying by $x$, and after multiplying by $z$:

$$\sum (y - b_0 - b_1x - b_2z) = 0$$

$$\sum x(y - b_0 - b_1x - b_2z) = 0$$

$$\sum z(y - b_0 - b_1x - b_2z) = 0$$

*Step 2. Split the sums.* Remember $z^2 = z$, because $z$ is 0 or 1:

$$\sum y = nb_0 + b_1\sum x + b_2\sum z$$

$$\sum xy = b_0\sum x + b_1\sum x^2 + b_2\sum xz$$

$$\sum zy = b_0\sum z + b_1\sum xz + b_2\sum z$$

*Step 3. Calculate the sums from the 8 batches.* For example $\sum xy = -(7 + 9 + 10 + 12) + (11 + 13 + 14 + 16) = -38 + 54 = 16$, and $\sum zy = 10 + 12 + 14 + 16 = 52$:

$$\sum x = 0, \quad \sum x^2 = 8, \quad \sum z = 4, \quad \sum xz = 0$$

$$\sum y = 92, \quad \sum xy = 16, \quad \sum zy = 52$$

*Step 4. Put them in.*

$$92 = 8b_0 + 4b_2, \qquad 16 = 8b_1, \qquad 52 = 4b_0 + 4b_2.$$

*Step 5. Solve.* The middle equation gives $b_1 = 2$. Subtract the third from the first: $40 = 4b_0$, so $b_0 = 10$. Then $4b_2 = 52 - 40 = 12$, so $b_2 = 3$:

$$\boxed{b_0 = 10, \qquad b_1 = 2, \qquad b_2 = 3}$$

**Why the plane goes through the means.** Divide the first equation of Step 2 by $n$: $\bar y = b_0 + b_1\bar x + b_2\bar z$. That is what Step 3 of the example used.

**Changing the reference group.** Let $w = 1 - z$ (1 = uncoated). Substitute $z = 1 - w$:

$$\hat y = 10 + 2x + 3(1 - w) = 13 + 2x - 3w$$

- Now the intercept describes a coated batch of 5, and the dummy coefficient is −3 (uncoated minus coated).
- Multiply out to see it: $3(1 - w) = 3 - 3w$, and $10 + 3 = 13$.
- The predictions haven't changed.

---

## Doing it in Excel

Type the dummy column yourself (`=IF(B2="coated",1,0)`), then use `=LINEST(y_range, x_and_z_range)` or *Data Analysis → Regression*. Excel doesn't create dummies automatically.

---

## Your turn

A three-level predictor "shift" (morning, afternoon, night) goes into a regression with an intercept.

How many dummy columns do you need, and what does each coefficient compare?

**Answer:**

- Two.
- If morning is the reference, the coefficients are afternoon − morning and night − morning, each at the same values of the other predictors.
- As an equation: $\hat y = b_0 + b_1x + b_2\,d_\text{afternoon} + b_3\,d_\text{night}$. Morning has both dummies 0, so its height is $b_0$. Afternoon has $b_0 + b_2$ and night has $b_0 + b_3$. Subtract $b_0$, and $b_2$ and $b_3$ are left.

---

## Key takeaways

- A dummy variable is 1 for "in the category" and 0 for the reference group.
- One dummy in an additive model gives **parallel lines**. Its coefficient is the gap between them, at equal values of the other predictors.
- $g$ categories → $g - 1$ dummies. Using $g$ dummies plus an intercept is the dummy variable trap.
- Changing the reference group changes the labels and signs, not the predictions.
- $s^2 = \text{SSE}/(n - K)$ estimates the noise variance.
