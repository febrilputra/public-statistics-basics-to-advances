# Lesson 18.3 - Expectation, Variance, and Covariance

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Appendices A–F (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 18 - Mathematical and Python Prerequisites

## The big picture: the rules behind every standard error

**1. Expectation is a probability-weighted average** (Lesson 5.9):

$$E(X) = \sum x\,P(X = x) \quad \text{(discrete)}, \qquad E(X) = \int x f(x)\,dx \quad \text{(continuous)}$$

- It is the long-run average, not necessarily a value $X$ can take.
- The expected value of a die roll, 3.5, never comes up.

**One example of each.**

- A die: every face has chance $\frac16$, so $E(X) = \frac16(1 + 2 + 3 + 4 + 5 + 6) = \frac{21}{6} = 3.5$.
- A waiting time that is uniform between 0 and 2 minutes: the density is $f(x) = \frac12$ there. The integral does the job of the sum:

$$E(X) = \int_0^2 x \cdot \tfrac12\,dx = \left[\frac{x^2}{4}\right]_0^2 = \frac44 - 0 = 1.$$

The mean is 1 minute, the middle of the interval.

**2. Variance and covariance:**

$$\text{Var}(X) = E\big((X - E(X))^2\big) = E(X^2) - (E(X))^2$$

$$\text{Cov}(X, Y) = E\big((X - E(X))(Y - E(Y))\big)$$

Covariance is positive when $X$ and $Y$ tend to be above (or below) their means together (Lesson 13.2).

**The short form of the variance.** Write $\mu = E(X)$, which is a fixed number. Start from the definition:

$$\text{Var}(X) = E\big((X - \mu)^2\big).$$

*Step 1. Expand the square.*

$$\text{Var}(X) = E\big(X^2 - 2\mu X + \mu^2\big).$$

*Step 2. Take the average of each term.* Fixed numbers come out (point 3 below):

$$\text{Var}(X) = E(X^2) - 2\mu E(X) + \mu^2.$$

*Step 3. Use $E(X) = \mu$.* Then $-2\mu^2 + \mu^2 = -\mu^2$:

$$\boxed{\text{Var}(X) = E(X^2) - \mu^2}$$

- Check with the die: $E(X^2) = \frac16(1 + 4 + 9 + 16 + 25 + 36) = \frac{91}{6} = 15.17$, so $\text{Var}(X) = 15.17 - 3.5^2 = 2.92$.
- The same steps with $(X - \mu_X)(Y - \mu_Y)$ give $\text{Cov}(X, Y) = E(XY) - E(X)E(Y)$.

**3. Expectation is always simple.** For any constants $a, b, c$, **whether or not $X$ and $Y$ are related**:

$$E(aX + bY + c) = aE(X) + bE(Y) + c$$

**Why.** An expectation is a sum of value times probability.

- The constants $a$ and $b$ are in every term of their sum, so they come out in front.
- The average of a sum is the sum of the averages, because only the order of adding changes.
- $c$ is multiplied by probabilities that add to 1, so it stays $c$.
- Example with two dice: $E(2X + Y + 1) = 2(3.5) + 3.5 + 1 = 11.5$.

**4. Variance needs the covariance.**

$$\text{Var}(aX + bY) = a^2\,\text{Var}(X) + b^2\,\text{Var}(Y) + 2ab\,\text{Cov}(X, Y)$$

- Constants come out **squared**.
- Adding a constant doesn't change the variance.
- Dropping the covariance term is only allowed when $\text{Cov}(X, Y) = 0$.

**Where the rule comes from.** Write $U = X - \mu_X$ and $V = Y - \mu_Y$ for the deviations from the means. The mean of $aX + bY$ is $a\mu_X + b\mu_Y$, so its deviation is $aU + bV$:

$$\text{Var}(aX + bY) = E\big((aU + bV)^2\big).$$

*Step 1. Expand the square.*

$$(aU + bV)^2 = a^2U^2 + b^2V^2 + 2ab\,UV.$$

*Step 2. Take the average of each term.*

$$\text{Var}(aX + bY) = a^2E(U^2) + b^2E(V^2) + 2ab\,E(UV).$$

*Step 3. Recognise the three averages.* They are the two variances and the covariance:

$$\boxed{\text{Var}(aX + bY) = a^2\,\text{Var}(X) + b^2\,\text{Var}(Y) + 2ab\,\text{Cov}(X, Y)}$$

- With $b = 0$ this gives $\text{Var}(aX) = a^2\,\text{Var}(X)$.
- A constant $c$ moves $X$ and its mean by the same amount. The deviation is unchanged, so the variance is too.
- For more than two variables: add all variances, and add the covariance of every ordered pair. Each unordered pair counts twice, like the 2 above.

**Independent variables have covariance 0.** If $X$ and $Y$ are independent, $P(X = x \text{ and } Y = y) = P(X = x)\,P(Y = y)$. Then the average of the product splits into two factors:

$$E(XY) = \sum_x\sum_y x\,y\,P(X = x)\,P(Y = y) = \sum_x x\,P(X = x)\ \sum_y y\,P(Y = y) = E(X)\,E(Y).$$

So $\text{Cov}(X, Y) = E(XY) - E(X)E(Y) = 0$.

![Three panels. A: a scatter of 600 (X, Y) pairs with positive covariance, correlation 0.5. B: a histogram of X − Y with the correct normal curve of variance 4 + 9 − 2·3 = 7 and a wider dashed curve of variance 13 that ignores the covariance; the simulated variance is 7.03. C: points on the parabola Y = X² for X from −1 to 1, labelled Cov(X, Y) = 0 but Y is completely determined by X](../figures/variance_rules.png)

- A: $X$ and $Y$ move together.
- B: because of that, $X - Y$ varies **less** than you'd guess by adding the variances (7, not 13).
- C: zero covariance does **not** mean independence. $Y = X^2$ is fully determined by $X$, but the left and right halves cancel, so the covariance is 0.

**Panel C on three points.** Let $X$ be $-1$, $0$ or $1$, each with chance $\frac13$, and $Y = X^2$. We want

$$\text{Cov}(X, Y) = E(XY) - E(X)E(Y).$$

*Step 1. Find the averages.*

$$E(X) = \frac{-1 + 0 + 1}{3} = 0, \qquad E(XY) = E(X^3) = \frac{-1 + 0 + 1}{3} = 0.$$

*Step 2. Put them in.*

$$\text{Cov}(X, Y) = 0 - 0 \times E(Y) = 0.$$

*Step 3. Test independence.* $Y = 1$ whenever $X = 1$, but not always:

$$P(Y = 1 \mid X = 1) = 1 \ne P(Y = 1) = \frac23.$$

So the covariance is 0, and yet the two are not independent.

**5. The most important consequence: the standard error of a mean.** For $n$ **independent** observations, each with variance $\sigma^2$:

$$\text{Var}(\bar X) = \text{Var}\!\left(\frac1n\sum X_i\right) = \frac{1}{n^2}\sum \text{Var}(X_i) = \frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n}, \qquad \text{SE}(\bar X) = \frac{\sigma}{\sqrt n}$$

Read the long line from left to right:

- The mean is $\frac1n$ times the sum. The constant $\frac1n$ comes out squared.
- The observations are independent, so there are no covariances and the variances add.
- The sum has $n$ equal terms $\sigma^2$. One $n$ cancels.

What to remember about it:

- This is the $\sigma/\sqrt n$ of Lesson 8.5.
- If the observations are **correlated** (repeated measurements of the same unit, clusters), the covariance terms don't vanish, and treating the rows as independent understates the uncertainty.
- That's why paired and clustered designs need their own methods.

**With correlation.** If every pair of observations has correlation $\rho$, each of the $n(n - 1)$ ordered pairs adds a covariance $\rho\sigma^2$:

$$\text{Var}(\bar X) = \frac{n\sigma^2 + n(n - 1)\rho\sigma^2}{n^2} = \frac{\sigma^2}{n}\,\big[1 + (n - 1)\rho\big].$$

With $n = 10$ and $\rho = 0.5$ the bracket is 5.5. The variance is 5.5 times as large as $\sigma^2/n$. This bracket is the design effect of Lesson 15.3.

---

## Goal

Use the rules for expectation and variance of combinations, and derive the standard error of a mean.

## Formulas

| Rule | Formula |
|---|---|
| linearity of expectation | $E(aX + bY + c) = aE(X) + bE(Y) + c$ |
| variance of a combination | $\text{Var}(aX + bY) = a^2\text{Var}X + b^2\text{Var}Y + 2ab\,\text{Cov}(X, Y)$ |
| independent ⇒ | $\text{Cov}(X, Y) = 0$ (not the other way round) |
| mean of $n$ independent | $\text{Var}(\bar X) = \sigma^2/n$ |

---

## Example

- $\text{Var}(X) = 4$
- $\text{Var}(Y) = 9$
- $\text{Cov}(X, Y) = 3$

**Step 1: variance of the difference.** $a = 1$, $b = -1$:
$$\text{Var}(X - Y) = 4 + 9 + 2(1)(-1)(3) = 13 - 6 = 7$$

**Step 2: what if we wrongly assume independence?** $4 + 9 = 13$, which is almost twice too big.

**Step 3: variance of the sum.**
$$\text{Var}(X + Y) = 4 + 9 + 2(3) = 19$$

**Step 4: scaling.**
$$\text{Var}(3X) = 9 \times 4 = 36$$

$$\text{Var}(X + 10) = 4$$

**Step 5: correlation.**
$$r = \frac{\text{Cov}}{\sigma_X\sigma_Y} = \frac{3}{2 \times 3} = 0.5$$

The SDs are the roots of the variances: $\sigma_X = \sqrt 4 = 2$ and $\sigma_Y = \sqrt 9 = 3$.

**Why this matters for paired data** (Lesson 11.4):

- Before/after measurements on the same unit are positively correlated.
- The variance of the difference is smaller than the sum of the variances.
- That is why a paired test can be much more powerful than an independent-groups test.

---

## Doing it in Excel

For data columns: `=VAR.S(A:A)`, `=COVARIANCE.S(A:A,B:B)`. Check the rule: `=VAR.S(C:C)` where `C = A − B` equals `VAR.S(A) + VAR.S(B) − 2*COVARIANCE.S(A,B)`.

---

## Your turn

- Two variables have variances 4 and 9 and covariance 3.
- Find the variance of their difference.
- What would an independence assumption change?

**Answer:**

- $4 + 9 - 2(3) = 7$
- Assuming independence removes the covariance term and gives 13, overstating the variance of the difference.
- Use the actual dependence structure.

---

## Key takeaways

- Expectation is linear, always: $E(aX + bY) = aE(X) + bE(Y)$.
- $\text{Var}(aX + bY) = a^2\text{Var}X + b^2\text{Var}Y + 2ab\,\text{Cov}(X, Y)$. Constants come out squared.
- Independence ⇒ zero covariance, but zero covariance does not imply independence.
- For $n$ independent observations, $\text{Var}(\bar X) = \sigma^2/n$, so $\text{SE} = \sigma/\sqrt n$.
- Correlated observations (pairs, clusters) need the covariance terms.
