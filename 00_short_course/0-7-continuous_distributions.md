# Short Course 7 - Continuous Distributions

> **Full chapter:** [Chapter 7 - Continuous Distributions](../07_continuous_distributions/) (Lessons 7.1-7.4) · **Previous:** [Short course 6](0-6-discrete_probability_distributions.md) · **Next:** [Short course 8](0-8-normal_probability_distributions.md)

## The one idea

- For a measured quantity, a single exact value has probability zero.
- Probability lives in intervals, as **area under a density curve**.
- The CDF accumulates that area from the left, so every question becomes a left area, a right area or the difference of two.

![One density curve shaded for a left area, an area between two values, a right area, and a single value](../07_continuous_distributions/figures/probability_is_area.png)

---

## The fundamental concepts

**1. Continuous probability distributions.**

- A PDF $f(x) \ge 0$ has total area 1.
- $P(a < X < b)$ is the area between $a$ and $b$.
- Since $P(X = c) = 0$, "<" and "≤" are interchangeable.

*(Lesson 7.1)*

**2. PDF and CDF.**

- The PDF gives the shape.
- The CDF $F(x) = P(X \le x)$ gives the area to the left.
- Right area $= 1 - F(x)$.
- Area between $= F(b) - F(a)$.

*(Lesson 7.2)*

![Uniform and exponential PDFs with shaded areas next to their CDF curves](../07_continuous_distributions/figures/pdf_vs_cdf.png)

**3. The uniform distribution.**

- A flat rectangle of height $1/(b - a)$ on $[a, b]$.
- Probability = interval width ÷ total width.
- Mean $(a + b)/2$ and $\sigma = (b - a)/\sqrt{12}$.

*(Lesson 7.3)*

![Uniform rectangles for the train and test examples with shaded probability regions](../07_continuous_distributions/figures/uniform_probabilities.png)

- Each probability is the width of the shaded strip divided by the total width.
- Strips of equal width (26 to 35 and 36 to 45) have equal probability.
- For the conditional question, the given part (X > 30) becomes the new total width.

**4. The exponential distribution.** Waiting times and lifetimes, with rate $\lambda = 1/\mu$:

$$P(X \le x) = 1 - e^{-\lambda x}, \qquad P(X > x) = e^{-\lambda x}$$

Short times are most likely. *(Lesson 7.4)*

![Exponential curve with λ = 0.2 shaded for less than 3, more than 10, and between 4 and 7 years](../07_continuous_distributions/figures/exponential_laptops.png)

- The three laptop questions as areas under f(x) = 0.2e^(−0.2x).
- The curve starts at λ = 0.2, and the mean lifetime is 5 years.

---

## Formulas to remember

| Quantity | Formula |
|---|---|
| probability | area under $f(x)$ |
| CDF | $F(x) = P(X \le x)$; between $= F(b) - F(a)$ |
| uniform | $f = 1/(b - a)$, mean $(a + b)/2$, $\sigma = (b - a)/\sqrt{12}$ |
| exponential | $\lambda = 1/\mu$, $F(x) = 1 - e^{-\lambda x}$ |

## Quick check

1. $X$ is uniform on $[0, 20]$. Find $P(5 < X < 12)$ and $\sigma$.
2. Laptops last 4 years on average (exponential). What is $P(\text{lasting more than 6 years})$?

**Answers:**

**(1)**

- $7/20 = 0.35$
- $\sigma = 20/\sqrt{12} = 5.77$

**(2)**

- $e^{-6/4} = e^{-1.5} = 0.223$

## Where it leads

Chapter 8 studies the most important continuous distribution: the normal.
