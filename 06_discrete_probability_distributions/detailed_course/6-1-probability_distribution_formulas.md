# Lesson 6.1 - Probability Distribution Formulas

> **Video:** [Probability Distribution Formulas](https://www.youtube.com/watch?v=KMLR_lOnVmI) by The Organic Chemistry Tutor
> **Chapter:** [6 - Discrete Probability Distributions](https://www.video-tutor.net/discrete-probability-distributions.html)

A reference sheet for the distributions in Chapters 6 and 7.

Throughout, $p$ = probability of success and $q = 1 - p$ = probability of failure.

![Example graphs of the binomial, geometric, Poisson, uniform and exponential distributions](../figures/distribution_shapes.png)

What each distribution looks like:

- The three discrete ones (top) give probability as the height of a bar at a whole number.
- The two continuous ones (bottom) give probability as the area under the curve, and the total area is always 1.
- The dashed lines mark each mean.

**Words used on this page:**

| Word | Meaning |
|---|---|
| **random variable** $X$ | a number that a random experiment gives, e.g. the number of heads. Capital $X$ is the quantity, small $x$ is one value it can take |
| **trial** | one try, e.g. one coin flip |
| **success** | the result that we count. It does not have to be good: a defective tire can be the "success" |
| **discrete** / **continuous** | only separate values (counted) / any value in a range (measured), see Lesson 6.5 |
| **PDF** $f(x)$ | the height of the curve of a continuous distribution, see Lesson 7.1 |

**Where are the formulas derived?** Binomial: Lesson 6.2. Geometric: Lesson 6.3. Poisson: Lesson 6.4. Uniform: Lesson 7.3. Exponential: Lesson 7.4.

---

## Mean and variance of a distribution

The mean $\mu$ is the expected value (Lesson 5.9). The variance $\sigma^2$ is the average squared distance from the mean. It is the same idea as in Lesson 3.13, but each value is weighted with its probability:

$$\mu = \sum x\,P(x), \qquad \sigma^2 = \sum (x - \mu)^2\,P(x)$$

The standard deviation is $\sigma = \sqrt{\sigma^2}$. It has the same unit as $X$ and says how far a typical result lies from the mean.

**A shorter formula for the variance.** We start from the definition:

$$\sigma^2 = \sum (x - \mu)^2\,P(x)$$

*Step 1. Multiply out the square.* Use $(a - b)^2 = a^2 - 2ab + b^2$:

$$\sigma^2 = \sum (x^2 - 2\mu x + \mu^2)\,P(x).$$

*Step 2. Split into three sums.* $\mu$ is a fixed number, so it can stand in front of a sum:

$$\sigma^2 = \sum x^2\,P(x) - 2\mu\sum x\,P(x) + \mu^2\sum P(x).$$

*Step 3. Use what we know.* The second sum is $\mu$, and all probabilities add up to 1:

$$\sigma^2 = \sum x^2\,P(x) - 2\mu \cdot \mu + \mu^2 \cdot 1.$$

*Step 4. Collect the terms with $\mu^2$.* Write $E(X^2)$ for $\sum x^2\,P(x)$, the mean of the squares:

$$\boxed{\sigma^2 = E(X^2) - \mu^2}$$

**Example - number of heads in two flips.** The table of the distribution:

| $x$ | 0 | 1 | 2 | Sum |
|---|---|---|---|---|
| $P(x)$ | $\tfrac14$ | $\tfrac24$ | $\tfrac14$ | 1 |
| $x\,P(x)$ | 0 | $\tfrac24$ | $\tfrac24$ | $\mu = 1$ |
| $x^2\,P(x)$ | 0 | $\tfrac24$ | $\tfrac44$ | $E(X^2) = 1.5$ |

$$\sigma^2 = E(X^2) - \mu^2 = 1.5 - 1^2 = 0.5, \qquad \sigma = \sqrt{0.5} \approx 0.71$$

The binomial formulas below give the same with $n = 2$ and $p = q = \tfrac12$: $np = 1$ and $npq = 0.5$ ✓.

For a continuous distribution the sum becomes an integral: $\mu = \int x f(x)\,dx$ and $\sigma^2 = \int x^2 f(x)\,dx - \mu^2$.

---

## 1. Binomial distribution

$X$ = number of successes in $n$ independent trials.

$$P(X = x) = {}_nC_x\, p^x q^{n-x}, \qquad {}_nC_x = \frac{n!}{(n-x)!\,x!}$$

| Mean | Standard deviation |
|---|---|
| $\mu = np$ | $\sigma = \sqrt{npq}$ |

---

## 2. Geometric distribution

$X$ = the trial on which the **first success** happens.

$$P(X = n) = q^{\,n-1}p$$

*Why:* for the first success to be on trial 4:

- trials 1-3 must fail ($q \cdot q \cdot q$);
- trial 4 must succeed ($p$);
- so $P(X = 4) = q^3p$.

| Probability | Formula |
|---|---|
| $P(X > n)$ | $q^n$ |
| $P(X \ge n)$ | $q^{n-1}$ |
| $P(X \le n)$ | $1 - q^n$ |
| $P(X < n)$ | $1 - q^{n-1}$ |

| Mean | Variance | Standard deviation |
|---|---|---|
| $\mu = \dfrac1p$ | $\sigma^2 = \dfrac1p\left(\dfrac1p - 1\right) = \mu(\mu - 1) = \dfrac{q}{p^2}$ | $\sigma = \dfrac{\sqrt{1-p}}{p}$ |

---

## 3. Poisson distribution

$X$ = number of events in a fixed interval, where the average number of events is $\mu = \lambda$.

$$P(X = n) = \frac{\mu^n e^{-\mu}}{n!} = \frac{\lambda^n e^{-\lambda}}{n!}$$

| Probability | Formula |
|---|---|
| $P(X \le n)$ | $e^{-\mu}\displaystyle\sum_{x=0}^{n} \frac{\mu^x}{x!}$ |
| $P(X > n)$ | $1 - e^{-\mu}\displaystyle\sum_{x=0}^{n} \frac{\mu^x}{x!}$ |

| Mean | Variance | Standard deviation |
|---|---|---|
| $\mu = \lambda$ ($= np$ when approximating a binomial) | $\sigma^2 = \lambda$ | $\sigma = \sqrt{\lambda}$ |

> In the video the Poisson denominator is spoken as "n squared". The correct denominator is **$n!$** ($n$ factorial), as in the other form written on screen.

---

## 4. Uniform distribution (continuous)

$X$ is equally likely to be anywhere between $a$ and $b$.

The graph is a **rectangle** of width $b - a$, and its total area must be 1:

$$\text{area} = \text{base} \times \text{height} = (b - a) \cdot f(x) = 1 \;\Rightarrow\; f(x) = \frac{1}{b - a}$$

**Probability = partial width ÷ total width:**

$$P(c \le X \le d) = \frac{d - c}{b - a}$$

For example, $P(a \le X \le c) = \dfrac{c - a}{b - a}$ and $P(c \le X \le b) = \dfrac{b - c}{b - a}$.

| Mean | Standard deviation |
|---|---|
| $\mu = \dfrac{a + b}{2}$ | $\sigma = \dfrac{b - a}{\sqrt{12}}$ |

---

## 5. Exponential distribution (continuous)

Waiting times.

- $\lambda$ = rate parameter.
- $\mu = 1/\lambda$.

$$f(x) = \lambda e^{-\lambda x}, \quad x \ge 0$$

| Probability | Formula | From calculus |
|---|---|---|
| $P(X \le n)$ (left area) | $1 - e^{-\lambda n}$ | $\displaystyle\int_0^n \lambda e^{-\lambda x}\,dx$ |
| $P(X \ge n)$ (right area) | $e^{-\lambda n}$ | $\displaystyle\int_n^\infty \lambda e^{-\lambda x}\,dx$ |

| Mean | Variance | Rate |
|---|---|---|
| $\mu = \dfrac1\lambda$ | $\sigma^2 = \dfrac{1}{\lambda^2}$ | $\lambda = \dfrac1\mu$ |

In general, a probability for a continuous distribution is the **area under** $f(x)$: $P(a \le X \le b) = \int_a^b f(x)\,dx$.

---

## Where each one is used

| Distribution | Typical question |
|---|---|
| Binomial | "Exactly / at least $x$ successes in $n$ trials" (Lesson 6.2) |
| Geometric | "First success on trial $n$" (Lesson 6.3) |
| Poisson | "Number of events in a time or space interval" (Lesson 6.4) |
| Uniform | "Equally likely anywhere between $a$ and $b$" (Lesson 7.3) |
| Exponential | "Waiting time until the next event" (Lesson 7.4) |
