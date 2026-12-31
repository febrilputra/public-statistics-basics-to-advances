# Lesson 7.1 - Continuous Probability Distributions

> **Video:** [Continuous Probability Distributions - Basic Introduction](https://www.youtube.com/watch?v=QxqxdQ_g2uw) by The Organic Chemistry Tutor
> **Chapter:** [7 - Continuous Distributions](https://www.video-tutor.net/continuous-probability-distributions.html)

## Continuous random variables

- A **continuous** random variable $X$ can take **any** value in a range, such as 2, 3.5 or 4.68.
- A **discrete** one is restricted to specific values, such as 1, 2, 3, ...

The curve of a continuous distribution is its **probability density function (PDF)**, $f(x)$.

Its height above the x-axis at $x$ is $f(x)$.

**The height is not a probability.** It is a **density**: probability per unit of $x$.

- Take a strip of width $w$ that is so narrow that the curve is almost flat there. Its probability is about height × width, $f(x) \cdot w$.
- So a height can be larger than 1. A variable that is uniform between 0 and 0.5 has the height 2, because the area must be $0.5 \times 2 = 1$.

## The key rules

1. **$f(x) \ge 0$** everywhere: the curve never dips below the x-axis.
2. **Total area under the curve = 1.**
3. **Probability = area under the curve** over the interval you want:
   - $P(X < a)$ = area to the **left** of $a$
   - $P(b < X < c)$ = area **between** $b$ and $c$
   - $P(X > d)$ = area to the **right** of $d$
4. **A single value has zero probability:** $P(X = b) = 0$. A vertical line has height but no width, so its area is 0.
5. Therefore $<$ and $\le$ give the **same** probability:
   $$P(X < a) = P(X \le a), \qquad P(b < X < c) = P(b \le X \le c)$$

**The area as an integral.** Calculus writes the area under $f$ between $b$ and $c$ as

$$P(b < X < c) = \int_b^c f(x)\,dx.$$

Read it like this: cut the area into thin strips with height $f(x)$ and width $dx$, and add them all. The sign $\int$ is a long S for "sum". For a flat curve you do not need calculus: the area is a rectangle.

**Rule 4 with numbers.** Take the uniform distribution from 2 to 6 below, with height $\tfrac14$. How likely is a value between 3 and $3 + w$? The strip has the area $\tfrac14 w$:

| Width $w$ | 1 | 0.1 | 0.001 | 0 |
|---|---|---|---|---|
| $P(3 \le X \le 3 + w)$ | 0.25 | 0.025 | 0.00025 | 0 |

The thinner the strip, the smaller the probability. For exactly 3.000... nothing is left. This does not mean that 3 is impossible. It means that one exact point is only one of endlessly many.

The **normal distribution** (bell curve) is the most important example.

It is covered in Chapter 8.

![One density curve shaded for a left area, an area between two values, a right area, and a single value](../figures/probability_is_area.png)

- Every probability question about a continuous variable is a shaded area under the density curve.
- A single value is a vertical line with no width, so its probability is 0.

---

## Uniform distribution

$f(x)$ is **constant** between $a$ and $b$, so the graph is a rectangle with area 1.

**Example:** a uniform distribution from $a = 2$ to $b = 6$ has base $= 4$, so the height must be $\tfrac14$ for the area to equal $4 \times \tfrac14 = 1$.

| PDF | Mean | Standard deviation |
|---|---|---|
| $f(x) = \dfrac{1}{b - a}$ for $a \le x \le b$ | $\mu = \dfrac{a + b}{2}$ | $\sigma = \dfrac{b - a}{\sqrt{12}}$ |

**The example in numbers** ($a = 2$, $b = 6$):

- Between 3 and 4.5: $P(3 < X < 4.5) = \text{base} \times \text{height} = (4.5 - 3) \times \tfrac14 = \tfrac{1.5}{4} = 0.375$.
- Mean: $\mu = \dfrac{2 + 6}{2} = 4$, the middle of the rectangle.
- Standard deviation: $\sigma = \dfrac{6 - 2}{\sqrt{12}} = \dfrac{4}{3.464} \approx 1.15$.

Lesson 7.3 shows where the mean and the $\sqrt{12}$ come from.

---

## Exponential distribution

The curve starts at height $\lambda$ on the y-axis and **decays** as $x$ increases.

| PDF | Rate | Left area | Right area |
|---|---|---|---|
| $f(x) = \lambda e^{-\lambda x}$ | $\lambda = \dfrac1\mu$ | $P(X < x) = 1 - e^{-\lambda x}$ | $P(X > x) = e^{-\lambda x}$ |

- $\lambda$ (lambda) is the **rate**: the average number of events per unit of time. $\mu$ is the average waiting time for one event. With $\lambda = 0.5$ events per minute you wait $\mu = \dfrac{1}{0.5} = 2$ minutes on average.
- $e \approx 2.718$ is the base of the natural logarithm.
- The left area and the right area add up to 1, because together they are the whole area.

**An example in numbers.** The mean wait is $\mu = 2$ minutes, so $\lambda = \tfrac12 = 0.5$ per minute.

- Height at the start: $f(0) = 0.5\,e^0 = 0.5$.
- Less than 2 minutes: $P(X < 2) = 1 - e^{-0.5(2)} = 1 - e^{-1} \approx 1 - 0.368 = 0.632$.
- More than 2 minutes: $P(X > 2) = e^{-1} \approx 0.368$.

Lesson 7.2 derives the two areas with an integral. Lesson 7.4 shows why waiting times have this curve and why $\mu = \dfrac1\lambda$.

---

## Key takeaways

- Continuous distributions are described by a PDF $f(x) \ge 0$ with a total area of 1.
- **Probability = area under the curve.**
- $P(X = \text{one exact value}) = 0$, so "$<$" and "$\le$" are interchangeable.
- Uniform: a flat rectangle at height $1/(b-a)$. Exponential: a decaying curve with $\lambda = 1/\mu$.
