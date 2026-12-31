# Lesson 14.6 - Multicollinearity and the VIF

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Chapter 7 (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 14 - Multiple Regression

## The big picture: two predictors telling the same story

**1. Separate slopes need separate information.**

- To estimate the slope of $x_1$ "with $x_2$ held fixed", the data must contain cases where $x_1$ changes **while $x_2$ doesn't**.
- If two predictors almost always move together, there are very few such cases.
- This is called **multicollinearity**.

**2. The total is stable, the split is not.**

- With two nearly identical predictors the model can still predict $y$ well, because their **combined** effect is clear.
- But it can't tell how to divide that effect between them.
- Why: if $x_2 \approx x_1$, then $b_1x_1 + b_2x_2 \approx (b_1 + b_2)\,x_1$. The data see only the sum $b_1 + b_2$.
- One sample might give $b_1 = 3$, $b_2 = -1$ and the next $b_1 = -1$, $b_2 = 3$. Both add up to about 2.

**The sum is easy, the difference is hard.** Take two centred predictors with the same spread, $\sum x_1^2 = \sum x_2^2 = S$, and correlation $r$, so $\sum x_1x_2 = rS$. We start from the two normal equations (Lesson 14.2), with $A_1 = \sum x_1y$ and $A_2 = \sum x_2y$:

$$S\,b_1 + rS\,b_2 = A_1, \qquad rS\,b_1 + S\,b_2 = A_2.$$

*Step 1. Add the two equations.*

$$(1 + r)\,S\,(b_1 + b_2) = A_1 + A_2.$$

*Step 2. Subtract the second from the first.*

$$(1 - r)\,S\,(b_1 - b_2) = A_1 - A_2.$$

*Step 3. Solve both.*

$$\boxed{b_1 + b_2 = \frac{A_1 + A_2}{(1 + r)\,S}, \qquad b_1 - b_2 = \frac{A_1 - A_2}{(1 - r)\,S}}$$

**Put in $r = 0.98$.** The sum is divided by $1.98\,S$, a normal size. The difference is divided by $0.02\,S$. Dividing by 0.02 is multiplying by 50, so a small random error in $A_1 - A_2$ becomes 50 times bigger. That is the instability. With $r = 1$ we would divide by 0, and there is no answer at all.

**3. Perfect collinearity is the extreme case.**

- One column may be an exact combination of the others (Celsius and Fahrenheit, kilograms and grams, all $g$ dummies plus an intercept).
- Then the coefficients can't be found at all (Lessons 14.1 and 14.2).

![Three panels. A: a scatter of x1 against x2 with r = 0.98. B: estimated slopes b1 and b2 from 400 repeated samples; with unrelated predictors the estimates form a tight green cluster around the true values (1, 1), but with r = 0.98 they form a long red streak along b1 + b2 ≈ 2. C: the VIF curve 1/(1 − R²j) rising steeply, with points at R²j = 0.5, 0.8, 0.9 giving VIF = 2, 5, 10](../figures/multicollinearity_vif.png)

- A: two predictors with correlation 0.98.
- B: when the same experiment is repeated 400 times, unrelated predictors give slope estimates that cluster tightly around the truth (green). Nearly duplicate predictors give estimates that swing wildly, though always along the line $b_1 + b_2 \approx 2$ (red).
- C: the variance inflation factor rises steeply as $R^2_j$ approaches 1.

**4. Measuring it: the VIF.** For each predictor $x_j$, regress it on **all the other predictors** and take that regression's $R^2_j$. Then

$$\text{VIF}_j = \frac{1}{1 - R^2_j}$$

- The variance of $b_j$ is multiplied by $\text{VIF}_j$ compared with predictors that are unrelated to each other.
- Its **standard error** is multiplied by $\sqrt{\text{VIF}_j}$.
- The root appears because the standard error is the root of the variance.
- A common habit: a VIF above 5 deserves a look, and above 10 is a warning. These borders are only a rule of thumb.

**Where the VIF comes from.** First the case of one predictor. We start from the slope formula (Lesson 13.1):

$$b = \frac{\sum (x - \bar x)(y - \bar y)}{S_{xx}} = \sum c\,y, \qquad c = \frac{x - \bar x}{S_{xx}}, \qquad S_{xx} = \sum (x - \bar x)^2.$$

*Step 1. See why $\bar y$ may go.* The deviations $x - \bar x$ add up to 0, so $\bar y\sum (x - \bar x) = 0$. The slope is a sum of the $y$ values, each times a fixed number $c$.

*Step 2. Take the variance.* Each $y$ has its own independent noise with variance $\sigma^2$. Constants come out squared, and variances add (Lesson 11.1):

$$\text{Var}(b) = \sigma^2\sum c^2 = \sigma^2\,\frac{\sum (x - \bar x)^2}{S_{xx}^2} = \frac{\sigma^2}{S_{xx}}.$$

*Step 3. Now add other predictors.* The slope of $x_j$ can use only the part of $x_j$ that the others cannot explain. This leftover part, $e$, is the residual when you regress $x_j$ on the others. Why only $e$: write $y = b_0 + b_jx_j + \dots + \text{residual}$, multiply by $e$ and add up over the rows. The normal equations make $e$ times 1, $e$ times the other predictors, and $e$ times the residual all add up to 0. Only $\sum e\,y = b_j\sum e\,x_j = b_j\sum e^2$ is left, so $b_j = \sum e\,y/\sum e^2$. By the definition of $R^2_j$ (Lesson 14.5) its sum of squares is

$$\text{SSE}_j = (1 - R^2_j)\,S_{jj}, \qquad S_{jj} = \sum (x_j - \bar x_j)^2.$$

*Step 4. Use the leftover part in place of $x$.* Its sum of squares takes the place of $S_{xx}$:

$$\boxed{\text{Var}(b_j) = \frac{\sigma^2}{(1 - R^2_j)\,S_{jj}} = \frac{\sigma^2}{S_{jj}}\times\underbrace{\frac{1}{1 - R^2_j}}_{\text{VIF}_j}}$$

**What each part does.** Less noise ($\sigma^2$) and a wider spread of $x_j$ ($S_{jj}$) make the slope more precise. Overlap with the other predictors makes it less precise. Without overlap, $R^2_j = 0$ and the VIF is 1.

**The leftover idea on numbers.** Take the six batches of Lesson 14.3: $x = -2, -1, 0, 0, 1, 2$, with $z = 0$ for the first three and 1 for the last three, and $y = 6, 8, 10, 13, 15, 17$. We start from the question: which slope does the leftover part of $x$ give?

$$b_1 = \frac{\sum e\,y}{\sum e^2}, \qquad e = \text{the part of } x \text{ that } z \text{ does not explain}.$$

*Step 1. Regress $x$ on $z$.* A dummy alone predicts the mean of each group, here $-1$ and $+1$. Subtract:

$$e = -1,\ 0,\ 1,\ -1,\ 0,\ 1.$$

*Step 2. Find the slope.*

$$b_1 = \frac{-6 + 0 + 10 - 13 + 0 + 17}{1 + 0 + 1 + 1 + 0 + 1} = \frac{8}{4} = 2 \;✓$$

*Step 3. Find the VIF.* Here $S_{jj} = \sum x^2 = 10$ and the leftover sum of squares is 4:

$$1 - R^2_j = \frac{4}{10} = 0.4 \quad\Rightarrow\quad \text{VIF} = \frac{1}{0.4} = 2.5.$$

**The result.** The leftover part gives 2, exactly the slope of the full model in Lesson 14.3. Size and coating overlap there, so the variance of the size slope is 2.5 times larger than without overlap.

**5. What to do about it.** A high VIF is a reason to think, not an automatic order to delete a predictor:

- If you only care about **prediction**, collinearity may not matter much.
- If two columns really measure the same thing, keep one or combine them (e.g. average them).
- If you need the separate effects, you need data where the predictors vary separately.
- Centring helps with interpretation, but it can't separate two predictors that carry the same information.

---

## Goal

Recognise multicollinearity, compute and interpret the VIF, and know what it does to coefficient estimates.

## Formulas

$$\text{VIF}_j = \frac{1}{1 - R^2_j}, \qquad \text{SE}(b_j) \text{ is inflated by } \sqrt{\text{VIF}_j}$$

$R^2_j$ = the $R^2$ from regressing $x_j$ on the other predictors (with an intercept).

---

## Example

How does the VIF grow as $x_j$ becomes more predictable from the other predictors?

| $R^2_j$ | $\text{VIF}_j = 1/(1 - R^2_j)$ | SE multiplied by $\sqrt{\text{VIF}}$ |
|---:|---:|---:|
| 0 | 1 | 1.00 (no inflation) |
| 0.5 | $1/0.5 = 2$ | 1.41 |
| 0.8 | $1/0.2 = 5$ | 2.24 |
| 0.9 | $1/0.1 = 10$ | 3.16 |
| 0.99 | $1/0.01 = 100$ | 10.0 |

Read the last row:

- If the other predictors explain 99% of $x_j$, its slope's standard error is **10 times** larger than it would be with unrelated predictors.
- Its confidence interval is 10 times wider.

**Two predictors only.** Then $R^2_j$ is just the squared correlation between them (Lesson 13.3). With $r = 0.98$:

$$R^2_j = 0.98^2 = 0.9604$$

$$\text{VIF} = \frac{1}{1 - 0.9604} = \frac{1}{0.0396} \approx 25.3$$

$$\sqrt{25.3} \approx 5.0$$

- Each slope's SE is about 5 times bigger than with unrelated predictors.
- That is why the red estimates in panel B are spread so widely.

---

## Doing it in Excel

For two predictors: `=1/(1-RSQ(B2:B31, C2:C31))`. For more, regress each predictor on the others with *Data Analysis → Regression* and use its "R Square".

---

## Your turn

A model of house price uses floor area in m² and floor area in ft² ($1\text{ m}^2 = 10.764\text{ ft}^2$) together with an intercept.

What will happen?

**Answer:**

- The ft² column equals 10.764 × the m² column exactly, so $R^2_j = 1$ and the VIF is infinite.
- The software can't separate the two slopes.
- It will either refuse, drop one column, or return arbitrary values.
- Keep only one area column.

---

## Key takeaways

- Multicollinearity: predictors that move together leave little information about their separate effects.
- The combined prediction can be fine while the individual slopes are unstable, with large SEs and sometimes surprising signs.
- $\text{VIF}_j = 1/(1 - R^2_j)$. The SE of $b_j$ is multiplied by $\sqrt{\text{VIF}_j}$.
- Exact duplicates (VIF = ∞) make the coefficients impossible to estimate.
- A high VIF calls for thought (combine, drop, or collect better data), not automatic deletion.
