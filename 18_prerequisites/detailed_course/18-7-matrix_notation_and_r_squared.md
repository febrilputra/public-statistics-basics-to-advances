# Lesson 18.7 - Matrix Notation and R²

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Appendices A–F (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 18 - Mathematical and Python Prerequisites

## The big picture: one formula for every linear model

**1. Stack the data into matrices.** Any linear regression (one predictor, many predictors, dummies, interactions) can be written as

$$\mathbf y = X\boldsymbol\beta + \boldsymbol\varepsilon$$

- $\mathbf y$: the column of $n$ responses
- $X$: the **design matrix**, $n$ rows and $K$ columns. The first column is all 1s (for the intercept), then one column per predictor (Lesson 14.1).
- $\boldsymbol\beta$: the $K$ coefficients
- $\boldsymbol\varepsilon$: the $n$ errors

**How to multiply matrices.** Take a row of the left one and a column of the right one. Multiply entry by entry and add. That gives one number of the answer. For the row $(1, x_i)$ of $X$ and the column $(b, m)$:

$$\begin{bmatrix}1 & x_i\end{bmatrix}\begin{bmatrix}b\\ m\end{bmatrix} = 1 \times b + x_i \times m = b + mx_i.$$

That is the line at $x_i$. So $X\boldsymbol\beta$ is the whole column of predictions, one row for each observation. The 1s are there so that every row gets the intercept.

**2. The least squares solution.** The normal equations of Lesson 18.6, written for all coefficients at once, are

$$X^\top X\,\hat{\boldsymbol\beta} = X^\top\mathbf y \quad\Rightarrow\quad \hat{\boldsymbol\beta} = (X^\top X)^{-1}X^\top\mathbf y$$

- ($X^\top$ is the **transpose**: rows become columns.)
- The formula is great for understanding.
- In practice software uses a numerically stable least squares solver (e.g. `np.linalg.lstsq`) instead of computing the inverse.

**Where this equation comes from.** Lesson 18.6 found two facts about the residuals, $\sum e_i = 0$ and $\sum x_ie_i = 0$. We write them with matrices. The residuals are the column

$$\mathbf e = \mathbf y - X\hat{\boldsymbol\beta}.$$

*Step 1. Write the two facts as one product.* The rows of $X^\top$ are the columns of $X$: a row of 1s and a row of $x$ values:

$$X^\top\mathbf e = \begin{bmatrix}1 & 1 & \cdots & 1\\ x_1 & x_2 & \cdots & x_n\end{bmatrix}\mathbf e = \begin{bmatrix}\sum e_i\\ \sum x_ie_i\end{bmatrix} = \begin{bmatrix}0\\0\end{bmatrix}.$$

*Step 2. Put in $\mathbf e$ and multiply out.*

$$X^\top\mathbf y - X^\top X\hat{\boldsymbol\beta} = \mathbf 0 \quad\Rightarrow\quad X^\top X\hat{\boldsymbol\beta} = X^\top\mathbf y.$$

*Step 3. Multiply both sides from the left by the inverse.* The inverse $A^{-1}$ is the matrix that undoes $A$: $A^{-1}A = I$, where $I$ has 1s on the diagonal, 0s elsewhere, and changes nothing:

$$\boxed{\hat{\boldsymbol\beta} = (X^\top X)^{-1}X^\top\mathbf y}$$

- With more predictors, $X^\top$ has more rows. Each one says that the residuals are unrelated to that predictor. The formula stays the same.
- We cannot "divide by $X$", because $X$ is not square: it has more rows than columns.

**3. Identifiability: full rank.**

- Unique coefficients need $X$ to have **full column rank**: no column can be built from the others.
- Exact duplicates (kg and g, Celsius and Fahrenheit), or an intercept plus a dummy for **every** category (Lesson 14.2), break this.
- Estimating the noise variance also needs $n > K$.

**What goes wrong with a duplicate.** One column holds a weight in kg, $(1, 2)$. The other holds the same weight in g, $(1000, 2000)$. Then

$$X^\top X = \begin{bmatrix}5 & 5000\\ 5000 & 5\,000\,000\end{bmatrix}, \qquad \det = 5(5\,000\,000) - 5000(5000) = 0.$$

The inverse divides by this determinant, so there is no inverse. In plain words: "2 minutes per kg" and "0.002 minutes per g" give the same predictions, and the data cannot say which column deserves the credit.

![Left: the matrix equation for the four-point example: y = (1, 2, 2, 4) equals X with rows (1, 0), (1, 1), (1, 2), (1, 3) times β̂ = (0.9, 0.9) plus residuals e = (0.1, 0.2, −0.7, 0.4); a side note gives XᵀX = [4 6; 6 14], Xᵀy = [9; 18] and β̂ = (XᵀX)⁻¹Xᵀy. Right: two bars, R² = 1 − 0.7/4.75 = 0.853 and adjusted R² = 1 − (0.7/2)/(4.75/3) = 0.779](../figures/matrix_notation.png)

- Left: the whole regression of Lesson 18.6 in matrix form.
- Right: $R^2$ and adjusted $R^2$ differ only in what SSE and TSS are divided by.

**4. $R^2$ and the denominator trap.** With $\text{TSS} = \sum(y - \bar y)^2$:

$$R^2 = 1 - \frac{\text{SSE}}{\text{TSS}}$$

Dividing **both** SSE and TSS by the same $n$ (turning them into mean squared errors) leaves $R^2$ unchanged.

With the numbers of the example below: $\dfrac{0.7/4}{4.75/4} = \dfrac{0.7}{4.75}$, because the 4s cancel.

Dividing each by its own **degrees of freedom** turns them into variance estimates, and gives **adjusted** $R^2$ (Lesson 14.5):

$$\bar R^2 = 1 - \frac{\text{SSE}/(n - K)}{\text{TSS}/(n - 1)}$$

- $\text{SSE}/(n - K)$ estimates the noise variance. The fit used up $K$ coefficients, so $n - K$ degrees of freedom are left. With $n = K$ the model hits every point, SSE is 0, and nothing is left to measure the noise. That is why we need $n > K$.
- $\text{TSS}/(n - 1)$ is the sample variance of $y$ (Lesson 3.13).

So whenever you see "MSE", ask what it was divided by and why.

---

## Goal

Write a regression in matrix form, solve the normal equations for a small example, and compute $R^2$ and adjusted $R^2$.

## Formulas

$$\hat{\boldsymbol\beta} = (X^\top X)^{-1}X^\top\mathbf y, \qquad R^2 = 1 - \frac{\text{SSE}}{\text{TSS}}, \qquad \bar R^2 = 1 - \frac{\text{SSE}/(n - K)}{\text{TSS}/(n - 1)}$$

For a 2×2 matrix: $\begin{bmatrix}p & q\\ r & s\end{bmatrix}^{-1} = \dfrac{1}{ps - qr}\begin{bmatrix}s & -q\\ -r & p\end{bmatrix}$.

Check it by multiplying. The top left entry of the product is $\dfrac{sp - qr}{ps - qr} = 1$, and the top right entry is $\dfrac{sq - qs}{ps - qr} = 0$. The bottom row gives 0 and 1 in the same way, so the product is $I$. The number $ps - qr$ is the **determinant**, $\det$.

---

## Example

The four points of Lesson 18.6:

- $x = (0, 1, 2, 3)$, $y = (1, 2, 2, 4)$
- So $n = 4$, $K = 2$.

**Step 1: design matrix.**
$$X = \begin{bmatrix}1 & 0\\1 & 1\\1 & 2\\1 & 3\end{bmatrix}, \qquad \mathbf y = \begin{bmatrix}1\\2\\2\\4\end{bmatrix}$$

**Step 2: $X^\top X$ and $X^\top\mathbf y$.**
$$X^\top X = \begin{bmatrix} n & \sum x\\ \sum x & \sum x^2\end{bmatrix} = \begin{bmatrix}4 & 6\\6 & 14\end{bmatrix}$$

$$X^\top\mathbf y = \begin{bmatrix}\sum y\\ \sum xy\end{bmatrix} = \begin{bmatrix}9\\18\end{bmatrix}$$

Each entry is a row of $X^\top$ times a column:

- $(1, 1, 1, 1)$ times $(1, 1, 1, 1)$ gives $1 + 1 + 1 + 1 = 4$.
- $(1, 1, 1, 1)$ times $(0, 1, 2, 3)$ gives $0 + 1 + 2 + 3 = 6$.
- $(0, 1, 2, 3)$ times itself gives $0 + 1 + 4 + 9 = 14$.
- $(1, 1, 1, 1)$ times $\mathbf y = (1, 2, 2, 4)$ gives $1 + 2 + 2 + 4 = 9$.
- $(0, 1, 2, 3)$ times $\mathbf y$ gives $0 + 2 + 4 + 12 = 18$.

**Step 3: invert and multiply.** $\det = 4(14) - 6(6) = 20$.
$$\hat{\boldsymbol\beta} = \frac{1}{20}\begin{bmatrix}14 & -6\\-6 & 4\end{bmatrix}\begin{bmatrix}9\\18\end{bmatrix} = \frac{1}{20}\begin{bmatrix}126 - 108\\-54 + 72\end{bmatrix} = \begin{bmatrix}0.9\\0.9\end{bmatrix}$$

The same line as Lesson 18.6: $\hat y = 0.9 + 0.9x$.

The products: $14 \times 9 - 6 \times 18 = 126 - 108 = 18$ and $-6 \times 9 + 4 \times 18 = -54 + 72 = 18$. Then $18/20 = 0.9$ twice.

**Step 4: $R^2$.**

- $\text{SSE} = 0.7$
- $\bar y = 2.25$, so

$$\text{TSS} = 1.5625 + 0.0625 + 0.0625 + 3.0625 = 4.75$$
$$R^2 = 1 - \frac{0.7}{4.75} = 0.853$$

The deviations of $y$ from 2.25 are $-1.25, -0.25, -0.25, 1.75$. Their squares are the four numbers in TSS.

**Step 5: adjusted $R^2$.**
$$\bar R^2 = 1 - \frac{0.7/2}{4.75/3} = 1 - \frac{0.35}{1.583} = 0.779$$

---

## Doing it in Excel

`=MMULT(MINVERSE(MMULT(TRANSPOSE(X),X)), MMULT(TRANSPOSE(X),y))` with X = the two columns (1s and x) returns $\hat{\boldsymbol\beta}$. `=LINEST(y, x)` gives the same coefficients directly.

---

## Your turn

A model has an intercept and dummies for **all three** colours (red, green, blue).

Why does $X^\top X$ have no inverse?

**Answer:**

- In every row the three dummies add up to 1, which is exactly the intercept column.
- The columns are linearly dependent, so $X$ doesn't have full rank, $\det(X^\top X) = 0$, and the coefficients aren't unique.
- Drop one dummy (use a reference colour).

**See it on three rows.** One red, one green and one blue item, with columns (intercept, red, green, blue):

$$X = \begin{bmatrix}1 & 1 & 0 & 0\\ 1 & 0 & 1 & 0\\ 1 & 0 & 0 & 1\end{bmatrix}.$$

- With $\boldsymbol\beta = (5, 1, 2, 3)$ the predictions are $5 + 1 = 6$, $5 + 2 = 7$ and $5 + 3 = 8$.
- With $\boldsymbol\beta = (0, 6, 7, 8)$ they are 6, 7 and 8 again.
- Different coefficients, the same predictions. No data can choose between them. Without the red column, only $(6, 1, 2)$ works: red is 6, green is 1 more, blue is 2 more.

---

## Key takeaways

- Every linear model is $\mathbf y = X\boldsymbol\beta + \boldsymbol\varepsilon$, with a column of 1s for the intercept.
- $\hat{\boldsymbol\beta} = (X^\top X)^{-1}X^\top\mathbf y$ solves the normal equations. Software uses a stable solver.
- Unique coefficients need full column rank (no redundant columns), and variance estimation needs $n > K$.
- $R^2 = 1 - \text{SSE}/\text{TSS}$. Dividing by degrees of freedom instead gives adjusted $R^2$.
