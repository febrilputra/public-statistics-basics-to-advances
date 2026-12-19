# Short Course 6 - Discrete Probability Distributions

> **Full chapter:** [Chapter 6 - Discrete Probability Distributions](../06_discrete_probability_distributions/) (Lessons 6.1-6.5) · **Previous:** [Short course 5](0-5-introduction_to_probability.md) · **Next:** [Short course 7](0-7-continuous_distributions.md)

## The one idea

Some random counts appear again and again:

- the number of successes in $n$ tries (binomial);
- the number of tries until the first success (geometric);
- the number of events in an interval (Poisson).

Each has a formula for its probabilities and simple formulas for its mean and spread.

![Binomial probability bar charts for all three examples](../06_discrete_probability_distributions/figures/binomial_distributions.png)

---

## The fundamental concepts

**1. Probability distributions.**

- A discrete distribution lists each value with its probability.
- The probabilities sum to 1.
- Mean $\mu = \sum xP(x)$ and variance $\sigma^2 = \sum(x - \mu)^2P(x)$.

*(Lesson 6.1)*

**2. The binomial distribution.** $n$ independent trials, each a success with probability $p$:

$$P(X = x) = {}_nC_x\,p^xq^{n-x}, \qquad \mu = np, \quad \sigma = \sqrt{npq}$$

"At most" or "at least" means adding several terms. *(Lesson 6.2)*

**3. The geometric distribution.**

Waiting for the first success:

- $P(X = x) = q^{x-1}p$
- $P(X > x) = q^x$
- mean $1/p$

*(Lesson 6.3)*

**4. The Poisson distribution.** Events in a fixed interval at average rate $\mu$:

$$P(X = x) = \frac{\mu^xe^{-\mu}}{x!}$$

- Mean = variance = $\mu$.
- Rescale $\mu$ when the interval changes.

*(Lesson 6.4)*

![Poisson probability bars for the phone call and text message examples](../06_discrete_probability_distributions/figures/poisson_distributions.png)

**5. Discrete vs continuous.**

- Counted data are discrete (binomial, geometric, Poisson).
- Measured data are continuous (uniform, exponential, normal, next chapters).

*(Lesson 6.5)*

---

## Formulas to remember

| Distribution | $P(X = x)$ | Mean | SD |
|---|---|---|---|
| binomial | ${}_nC_xp^xq^{n-x}$ | $np$ | $\sqrt{npq}$ |
| geometric | $q^{x-1}p$ | $1/p$ | $\sqrt q/p$ |
| Poisson | $\mu^xe^{-\mu}/x!$ | $\mu$ | $\sqrt\mu$ |

## Quick check

1. A fair coin is tossed 5 times. Find $P(\text{exactly 2 heads})$, the mean and the SD.
2. Calls arrive at 2 per minute on average. What is $P(\text{no calls in a minute})$?

**Answers:**

**(1)**

- $10/32 = 0.3125$
- Mean 2.5
- SD $\sqrt{1.25} = 1.12$

**(2)**

- $e^{-2} = 0.135$

## Where it leads

Chapter 7 moves to continuous variables, where probability becomes area under a curve.
