# Lesson 18.1 - Sums, Products, and Logarithms

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Appendices A–F (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 18 - Mathematical and Python Prerequisites

## The big picture: the notation behind every formula

- This chapter is a toolbox.
- It collects the maths and Python ideas used in Chapters 13–17, so you can come back to it whenever a symbol or step looks unfamiliar.

| Tool | Used in | Lesson |
|---|---|---|
| $\sum$, $\prod$, factorials, logs | every formula, likelihood | 18.1 (this one) |
| conditional probability, Bayes | p-values, power, screening | 18.2 |
| expectation, variance, covariance | standard errors, paired data | 18.3 |
| law of large numbers, CLT | sampling distributions, simulation | 18.4 |
| derivatives, chain rule | least squares | 18.5 |
| deriving the least squares line | Lesson 13.1, Chapter 14 | 18.6 |
| matrix notation, $R^2$ | multiple regression | 18.7 |
| arrays and reproducible code | simulations | 18.8 |

**1. $\sum$ means "add up", $\prod$ means "multiply".** For observations $x_1, \dots, x_n$:

$$\sum_{i=1}^n x_i = x_1 + x_2 + \dots + x_n, \qquad \prod_{i=1}^n x_i = x_1 \times x_2 \times \dots \times x_n$$

The small $i$ is a counter. It starts at the number below the sign and stops at the number above it. For $x = (1, 2, 4)$: $\sum x_i = 1 + 2 + 4 = 7$ and $\prod x_i = 1 \times 2 \times 4 = 8$.

**Three rules for sums.** They are used in almost every derivation of this course:

| Rule | Why | With $x = (1, 2, 4)$ |
|---|---|---|
| $\sum c\,x_i = c\sum x_i$ | $c$ is in every term, so take it out | $3 + 6 + 12 = 21 = 3 \times 7$ |
| $\sum c = n\,c$ | the same number is added $n$ times | $5 + 5 + 5 = 15 = 3 \times 5$ |
| $\sum (x_i + y_i) = \sum x_i + \sum y_i$ | the order of adding does not matter | with $y = (1, 1, 2)$: $2 + 3 + 6 = 11 = 7 + 4$ |

There is no such rule for products or squares inside the sum: in general $\sum x_iy_i \ne \sum x_i \sum y_i$.

**2. Where the square goes matters.**

- $\sum x_i^2$ squares **each** value and then adds.
- $\left(\sum x_i\right)^2$ adds first and then squares.
- They are different numbers, and Lesson 13.1's formulas use both.

**3. Deviations from the mean always add to 0.**

- $\sum (x_i - \bar x) = 0$, because the positives and negatives cancel exactly.
- That's why variance **squares** the deviations before adding (Lesson 3.13).

**Why they add to 0.** Start from the sum of the deviations:

$$\sum (x_i - \bar x).$$

*Step 1. Split the sum.* The mean $\bar x$ is one fixed number, added $n$ times:

$$\sum (x_i - \bar x) = \sum x_i - n\bar x.$$

*Step 2. Put in $\bar x = \frac{1}{n}\sum x_i$.* The $n$ cancels:

$$\boxed{\sum (x_i - \bar x) = \sum x_i - \sum x_i = 0}$$

**The shortcut for squared deviations.** Computer formulas often use $\sum x_i^2$ and $\sum x_i$ only. We start from

$$S_{xx} = \sum (x_i - \bar x)^2.$$

*Step 1. Expand the square.* Use $(a - b)^2 = a^2 - 2ab + b^2$ in every term:

$$S_{xx} = \sum \left(x_i^2 - 2\bar x\,x_i + \bar x^2\right).$$

*Step 2. Split the sum.* $\bar x$ is a fixed number, so it comes out:

$$S_{xx} = \sum x_i^2 - 2\bar x\sum x_i + n\bar x^2.$$

*Step 3. Use $\sum x_i = n\bar x$.* The middle term becomes $-2n\bar x^2$:

$$S_{xx} = \sum x_i^2 - 2n\bar x^2 + n\bar x^2 = \sum x_i^2 - n\bar x^2.$$

*Step 4. Write $n\bar x^2$ with the sum.* Because $\bar x = \frac1n\sum x_i$:

$$\boxed{S_{xx} = \sum x_i^2 - \frac{\left(\sum x_i\right)^2}{n}}$$

Check with $x = (1, 2, 4)$: $21 - \frac{49}{3} = 4.667$, the same as in the figure below.

![Three panels. Left: three small squares of areas 1, 4 and 16 adding to Σx² = 21, next to one big 7-by-7 square for (Σx)² = 49. Middle: bars of the deviations of 1, 2, 4 from their mean 2.33: −1.33, −0.33 and +1.67, which add to 0; their squares add to 4.67. Right: a bar split into log 0.1 = −2.30, log 0.2 = −1.61 and log 0.5 = −0.69, which add to log 0.01 = −4.61](../figures/sums_squares_and_logs.png)

- Left: for $x = (1, 2, 4)$, squaring first gives 21, and adding first gives 49.
- Middle: the deviations add to exactly 0, so we square them.
- Right: the log of a product is the sum of the logs.

**4. Factorials and combinations.** $n! = n(n - 1)\cdots 1$, with $0! = 1$.

The number of ways to choose $k$ items from $n$, ignoring order, is

$$\binom{n}{k} = \frac{n!}{k!\,(n - k)!}$$

used in the binomial distribution (Lesson 6.2) and for counting pairs, $\binom{g}{2}$, in Lesson 17.3.

**Why this formula counts choices.** Choose 2 letters from A, B, C, D, E.

- First count **with** order: 5 choices for the first and 4 for the second, so $5 \times 4 = 20$. This is $\dfrac{5!}{3!}$, because the $3 \times 2 \times 1$ cancels.
- AB and BA are the same choice. Every choice of 2 letters was counted $2! = 2$ times.
- Divide: $20/2 = 10$. In general it is $\dfrac{n!}{(n - k)!}$ divided by $k!$.
- $0! = 1$ makes the formula right at the ends. There is one way to choose all 5: $\dfrac{5!}{5!\,0!} = 1$.

**5. Logarithms turn products into sums.** The natural log $\ln$ (written $\log$ in statistics) undoes $e^x$.

For positive $a$ and $b$:

$$\log(ab) = \log a + \log b, \qquad \log(a/b) = \log a - \log b, \qquad \log(a^k) = k\log a$$

**Where the rules come from.** $e \approx 2.718$ is a fixed number, and $\log a$ is the power that $e$ needs to become $a$. So we start from

$$e^{\log a} = a, \qquad e^{\log b} = b,$$

and look for $\log(ab)$.

*Step 1. Write both numbers as powers of $e$.*

$$ab = e^{\log a} \times e^{\log b}.$$

*Step 2. Add the powers.* It is the same as $10^2 \times 10^3 = 10^5$:

$$ab = e^{\log a + \log b}.$$

*Step 3. Read off the power.* It is the logarithm of $ab$:

$$\boxed{\log(ab) = \log a + \log b}$$

- Division subtracts the powers, so $\log(a/b) = \log a - \log b$.
- $a^k$ is $a$ multiplied $k$ times, so $\log a$ is added $k$ times: $\log(a^k) = k\log a$. For example $\log 8 = \log 2^3 = 3(0.693) = 2.079$.
- $e^0 = 1$, so $\log 1 = 0$. Numbers between 0 and 1 have a negative log.
- A sum has no such rule: $\log(1 + 1) = 0.693$, but $\log 1 + \log 1 = 0$.

But $\log(a + b) \ne \log a + \log b$.

**Why statisticians love logs:**

- The likelihood of independent data is a **product** of many small probabilities.
- That product can become too small for a computer to store.
- The **log-likelihood** is a **sum**, which is easy to handle.
- The value that maximises it is the same, because log only ever increases.

**Both points on numbers.**

- Too small: 400 probabilities of 0.1 multiply to $10^{-400}$. A computer cannot store numbers below about $10^{-324}$ and writes 0. The log is no problem: $400 \times (-2.303) = -921$.
- The same maximum: a coin gives heads, heads, tails. The likelihood of a heads chance $p$ is $p \cdot p \cdot (1 - p)$. Compare three values of $p$:

| $p$ | Likelihood $p^2(1 - p)$ | Log-likelihood $2\log p + \log(1 - p)$ |
|---:|---:|---:|
| 0.5 | 0.125 | −2.079 |
| $2/3$ | **0.148** | **−1.910** |
| 0.8 | 0.128 | −2.056 |

Both columns are largest in the same row, at $p = 2/3$, which is the share of heads in the data. The likelihood says how well a value of $p$ explains the data we saw.

---

## Goal

Read and evaluate sums, products, factorials, combinations and logarithms correctly.

## Formulas

$$\sum x_i^2 \ne \left(\sum x_i\right)^2, \qquad \sum (x_i - \bar x) = 0, \qquad \binom nk = \frac{n!}{k!(n - k)!}$$

$$\log(ab) = \log a + \log b, \qquad \log\prod p_i = \sum \log p_i$$

$$\sum (x_i - \bar x)^2 = \sum x_i^2 - \frac{\left(\sum x_i\right)^2}{n}$$

---

## Example

Let $x = (1, 2, 4)$.

**Step 1: $\sum x_i^2$.** $1 + 4 + 16 = 21$

**Step 2: $(\sum x_i)^2$.** $(1 + 2 + 4)^2 = 7^2 = 49$

**Step 3: deviations.**

- $\bar x = 7/3 = 2.333$
- Deviations: $-1.333$, $-0.333$, $+1.667$
- Sum: $0$
- Sum of squares:

$$1.778 + 0.111 + 2.778 = 4.667$$

**Step 4: a combination.** Choosing 2 of 5 objects: $\binom52 = \dfrac{5!}{2!\,3!} = \dfrac{120}{2 \times 6} = 10$.

**Step 5: a log-likelihood.** Three independent events with probabilities 0.5, 0.2, 0.1:

$$\text{likelihood} = 0.5 \times 0.2 \times 0.1 = 0.01$$
$$\text{log-likelihood} = \log 0.5 + \log 0.2 + \log 0.1 = -0.693 - 1.609 - 2.303 = -4.605 = \log 0.01 \checkmark$$

**In Python:**

- `x**2` squares (elementwise for arrays).
- `x^2` does **not**: in Python `^` is a bitwise operation.
- `x.sum()**2` squares the sum.

---

## Doing it in Excel

| Want | Formula |
|---|---|
| $\sum x^2$ | `=SUMSQ(A2:A4)` → 21 |
| $(\sum x)^2$ | `=SUM(A2:A4)^2` → 49 |
| $\binom52$ | `=COMBIN(5,2)` → 10 |
| natural log | `=LN(0.01)` → −4.605 |

---

## Your turn

For $x = (2, 3, 5)$, find $\sum x_i^2$, $(\sum x_i)^2$ and $\sum (x_i - \bar x)$.

**Answer:**

- $4 + 9 + 25 = 38$
- $(2 + 3 + 5)^2 = 100$
- $\sum(x_i - \bar x) = 0$, as always (in code it may show as a tiny number like $10^{-16}$ because of rounding).

- The mean is $\bar x = 10/3 = 3.333$. The deviations are $-1.333$, $-0.333$ and $+1.667$.

---

## Key takeaways

- $\sum$ adds, $\prod$ multiplies. Parentheses decide whether you square before or after adding.
- Deviations from the mean always add to 0, so variance squares them.
- $\binom nk$ counts unordered choices.
- $\log(ab) = \log a + \log b$, which turns likelihood products into sums. But $\log(a + b) \ne \log a + \log b$.
- Python: `**` is a power, `^` is not.
