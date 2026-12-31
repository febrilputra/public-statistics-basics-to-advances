# Lesson 7.3 - Probability of a Uniform Distribution

> **Video:** [Continuous Probability Uniform Distribution Problems](https://www.youtube.com/watch?v=KfunVw-0AH0) by The Organic Chemistry Tutor
> **Chapter:** [7 - Continuous Distributions](https://www.video-tutor.net/continuous-probability-distributions.html)

## Formulas (uniform on $[a, b]$)

The graph is a **rectangle** with total area 1:

$$\text{area} = \text{base} \times \text{height} = (b - a)\,f(x) = 1 \;\Rightarrow\; f(x) = \frac{1}{b - a}, \quad a \le x \le b$$

| Quantity | Formula |
|---|---|
| Probability of an interval | **base × height** $= \dfrac{\text{interval width}}{b - a}$ |
| Mean = median | $\dfrac{a + b}{2}$ |
| Variance | $\dfrac{(b - a)^2}{12}$ |
| Standard deviation | $\dfrac{b - a}{\sqrt{12}}$ |
| $k$-th percentile value $K$ | $\dfrac{k}{100} = \dfrac{K - a}{b - a} \;\Rightarrow\; K = a + \dfrac{k}{100}(b - a)$ |

**Special cases:**

- $P(X = c) = 0$ for any single value (a line has no width).
- $P(X > b) = P(X < a) = 0$ (the height is zero outside $[a, b]$).

---

## Where the formulas come from

**The mean, step by step.** The mean of a continuous variable is $\int x f(x)\,dx$ (Lesson 6.1). Here $f(x) = \dfrac{1}{b - a}$ is a constant, so it can stand in front:

$$\mu = \frac{1}{b - a}\int_a^b x\,dx$$

*Step 1. Integrate.* The antiderivative of $x$ is $\tfrac{x^2}{2}$, because the slope of $x^2$ is $2x$:

$$\mu = \frac{1}{b - a}\left[\frac{x^2}{2}\right]_a^b = \frac{1}{b - a} \cdot \frac{b^2 - a^2}{2}.$$

*Step 2. Split the difference of squares.* Use $b^2 - a^2 = (b - a)(b + a)$:

$$\mu = \frac{(b - a)(b + a)}{2(b - a)}.$$

*Step 3. Cancel $b - a$.*

$$\boxed{\mu = \frac{a + b}{2}}$$

**Why is it also the median?** The rectangle is the same on both sides of its middle. So half of the area lies to the left of $\tfrac{a + b}{2}$.

**The variance, step by step.** The variance is the average squared distance from the mean:

$$\sigma^2 = \frac{1}{b - a}\int_a^b (x - \mu)^2\,dx$$

*Step 1. Measure from the middle.* Put $u = x - \mu$, so $dx = du$. Call the width $w = b - a$. Then $u$ runs from $-\tfrac w2$ to $\tfrac w2$:

$$\sigma^2 = \frac1w\int_{-w/2}^{w/2} u^2\,du.$$

*Step 2. Integrate.* The antiderivative of $u^2$ is $\tfrac{u^3}{3}$:

$$\sigma^2 = \frac1w\left[\frac{u^3}{3}\right]_{-w/2}^{w/2}.$$

*Step 3. Put in the two ends.* $\left(\tfrac w2\right)^3 = \tfrac{w^3}{8}$, and divided by 3 this is $\tfrac{w^3}{24}$. The lower end has a minus sign, and minus a minus is plus:

$$\sigma^2 = \frac1w\left(\frac{w^3}{24} + \frac{w^3}{24}\right) = \frac1w \cdot \frac{w^3}{12}.$$

*Step 4. Cancel one $w$ and put $b - a$ back.*

$$\boxed{\sigma^2 = \frac{(b - a)^2}{12}}$$

*Step 5. Take the square root.* $\sqrt{12} \approx 3.464$:

$$\sigma = \frac{b - a}{\sqrt{12}} \approx 0.289\,(b - a).$$

So the standard deviation of a uniform distribution is always about 29% of its width.

**The percentile formula, step by step.** The area to the left of $K$ is $k$ percent, and this area is width × height:

$$\frac{k}{100} = (K - a) \cdot \frac{1}{b - a}$$

*Step 1. Multiply both sides by $b - a$.*

$$\frac{k}{100}(b - a) = K - a.$$

*Step 2. Add $a$ on both sides.*

$$\boxed{K = a + \frac{k}{100}(b - a)}$$

In words: start at $a$ and go $k$ percent of the width to the right.

---

## Example 1 - waiting for a train (0 to 40 minutes)

The wait time is uniformly distributed on $[0, 40]$.

**(a) PDF**
$$f(x) = \frac{1}{b - a} = \frac{1}{40 - 0} = \frac{1}{40}, \qquad 0 \le x \le 40$$

**(b) Graph:** a flat line at height $\tfrac{1}{40}$ from $x = 0$ to $x = 40$, which forms a rectangle.

**(c) Wait less than 8 minutes**
$$P(X < 8) = \text{width} \times \text{height} = (8 - 0) \times \frac{1}{40} = \frac{8}{40} = \frac15 = 0.20 = 20\%$$

**(d) Wait more than 30 minutes**
$$P(X > 30) = \text{width} \times \text{height} = (40 - 30) \times \frac{1}{40} = \frac{10}{40} = 0.25 = 25\%$$

**(e) Assorted probabilities**

- Wait between 10 and 26 minutes:
  $$P(10 < X < 26) = \frac{26 - 10}{40} = \frac{16}{40} = \frac25 = 0.40 = 40\%$$
- $P(X = 20) = 0$, a single value.
- $P(X > 45) = 0$, outside the range.

**(f) Mean and standard deviation**
$$\mu = \frac{a + b}{2} = \frac{0 + 40}{2} = 20$$

$$\sigma = \frac{b - a}{\sqrt{12}} = \frac{40}{\sqrt{12}} \approx 11.55$$

**What this says:** a typical wait is about 11.55 minutes away from 20. One standard deviation around the mean runs from 8.45 to 31.55 minutes. The width is 23.1 of 40 minutes, so it holds $\tfrac{23.1}{40} \approx 58\%$ of the waits.

**(g) 85th percentile**

The area to the left of $K$ must be 0.85:
$$0.85 = (K - 0) \cdot \frac{1}{40} \;\Rightarrow\; K = 0.85 \times 40 = 34 \text{ minutes}$$

This is reasonable: the 75th percentile is 30, so the 85th must lie between 30 and 40.

(The 75th percentile from the same formula: $K = 0.75 \times 40 = 30$.)

![Uniform rectangles for the train and test examples with shaded probability regions](../figures/uniform_probabilities.png)

- Each probability is the width of the shaded strip divided by the total width.
- Strips of equal width (26 to 35 and 36 to 45) have equal probability.
- For the conditional question, the given part (X > 30) becomes the new total width.

---

## Example 2 - time to finish a chemistry test (20 to 45 minutes)

**(a) PDF**
$$f(x) = \frac{1}{b - a} = \frac{1}{45 - 20} = \frac{1}{25}, \qquad 20 \le x \le 45$$

**(b) Graph:** a rectangle of height $\tfrac{1}{25}$ from 20 to 45.

**(c) More than 36 minutes**
$$P(X > 36) = \frac{b - 36}{b - a} = \frac{45 - 36}{25} = \frac{9}{25} = 0.36 = 36\%$$

**(d) Between 26 and 35 minutes**
$$P(26 < X < 35) = \frac{\text{width}}{b - a} = \frac{35 - 26}{25} = \frac{9}{25} = 0.36$$
The width is the same as in (c), so the probability is the same.

**(e) Mean (= median), variance, standard deviation**
$$\mu = \frac{a + b}{2} = \frac{20 + 45}{2} = 32.5$$

$$\sigma^2 = \frac{(b - a)^2}{12} = \frac{25^2}{12} = \frac{625}{12} \approx 52.08$$

$$\sigma = \sqrt{\sigma^2} \approx 7.217$$

**(f) Third quartile ($Q_3$ = 75th percentile)**
$$0.75 = (K - 20)\cdot\frac{1}{25} \;\Rightarrow\; K - 20 = 18.75 \;\Rightarrow\; K = 38.75 \text{ minutes}$$
Check: halfway between the median 32.5 and the maximum 45 is $(32.5 + 45)/2 = 38.75$ ✓

**(g) Conditional: more than 40 minutes, given more than 30 minutes**

$$P(X > 40 \mid X > 30) = \frac{P(X > 40 \text{ and } X > 30)}{P(X > 30)} = \frac{P(X > 40)}{P(X > 30)}$$

If $X > 40$, then $X > 30$ is automatically true, so the intersection is just $X > 40$.

$$= \frac{(45 - 40)\cdot\frac{1}{25}}{(45 - 30)\cdot\frac{1}{25}} = \frac{5}{15} = \frac13 \approx 33.3\%$$

The heights cancel, so a conditional uniform probability is just a **ratio of widths**.

- The first line is the definition of conditional probability (Lesson 5.4).
- The news "more than 30" cuts off the part from 20 to 30. What is left is again a uniform distribution, now from 30 to 45, with width 15.
- The news matters: without it, $P(X > 40) = \tfrac{5}{25} = 0.20$. With it, the probability is $\tfrac{5}{15} \approx 0.33$.

---

## Key takeaways

- Uniform probability = **width of the interval ÷ total width**.
- A single point, or anything outside $[a, b]$, has probability 0.
- Percentile: solve $\dfrac{k}{100} = \dfrac{K - a}{b - a}$ for $K$.
- Mean = median = $(a + b)/2$, and $\sigma = (b - a)/\sqrt{12}$.
