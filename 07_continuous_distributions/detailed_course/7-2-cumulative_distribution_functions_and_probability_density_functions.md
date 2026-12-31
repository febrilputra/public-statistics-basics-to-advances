# Lesson 7.2 - Cumulative Distribution Functions and Probability Density Functions

> **Video:** [Cumulative Distribution Functions and Probability Density Functions](https://www.youtube.com/watch?v=3xAIWiTJCvE) by The Organic Chemistry Tutor
> **Chapter:** [7 - Continuous Distributions](https://www.video-tutor.net/continuous-probability-distributions.html)

## PDF vs CDF

| | **PDF**, probability density function | **CDF**, cumulative distribution function |
|---|---|---|
| Notation | $f(x)$ | $F(x) = P(X \le x)$ |
| Tells you | The **shape** of the distribution and the curve's **height** at $x$ | The **area to the left** of $x$, the probability accumulated up to $x$ |
| Range | $f(x) \ge 0$ | $0 \le F(x) \le 1$ |

The total area under any PDF is 1.

**How the two are connected.** The CDF is the area under the PDF from far left up to $x$:

$$F(x) = \int_{-\infty}^{x} f(t)\,dt$$

- Inside the integral the variable is called $t$, because $x$ is already the name of the right end.
- The other way round, the PDF is the **slope** of the CDF, $f(x) = F'(x)$. Why: move $x$ to the right by a small step $w$. The area grows by a thin strip of height $f(x)$ and width $w$. So $F$ rises by $f(x)\,w$ over a step $w$, which is the slope $f(x)$.
- So $F$ never goes down. It climbs from 0 to 1, fast where the PDF is high.

---

## Uniform distribution on $[a, b]$

**PDF** (a constant height; no $x$ in it):
$$f(x) = \frac{1}{b - a}$$

**CDF** (the area of the rectangle from $a$ to $x$ = base × height):
$$F(x) = P(X \le x) = (x - a) \cdot \frac{1}{b - a} = \frac{x - a}{b - a}$$

This holds for $a \le x \le b$. Left of $a$ there is no area yet, so $F(x) = 0$. Right of $b$ the whole rectangle is included, so $F(x) = 1$.

**Example** with $a = 2$ and $b = 6$:

- $F(3) = \dfrac{3 - 2}{6 - 2} = \dfrac14 = 0.25$ and $F(5) = \dfrac{5 - 2}{6 - 2} = \dfrac34 = 0.75$.
- $P(3 \le X \le 5) = F(5) - F(3) = 0.75 - 0.25 = 0.50$. Check: base × height $= 2 \times \tfrac14 = 0.50$ ✓.
- Going from 3 to 5, $F$ rises by 0.50 over a step of 2. The slope is $\tfrac{0.50}{2} = \tfrac14$, which is the height of the PDF ✓.

---

## Exponential distribution

**PDF** (it starts at height $\lambda$ and decays, with $\lambda = 1/\mu$):
$$f(x) = \lambda e^{-\lambda x}$$

**CDF** (area to the left):
$$F(x) = P(X \le x) = 1 - e^{-\lambda x}$$

**The exponential CDF, step by step.** The curve starts at 0, so add up the area from 0 to $x$:

$$F(x) = \int_0^x \lambda e^{-\lambda t}\,dt$$

*Step 1. Find the antiderivative.* It is a function whose slope is $\lambda e^{-\lambda t}$. The slope of $e^{-\lambda t}$ is $-\lambda e^{-\lambda t}$ (chain rule, Lesson 18.5), so only the sign is wrong. Put a minus in front:

$$\frac{d}{dt}\left(-e^{-\lambda t}\right) = \lambda e^{-\lambda t}.$$

*Step 2. Put in the two ends.* An integral is the antiderivative at the upper end minus the antiderivative at the lower end:

$$F(x) = \left[-e^{-\lambda t}\right]_0^x = -e^{-\lambda x} - \left(-e^{0}\right).$$

*Step 3. Use $e^0 = 1$.*

$$\boxed{F(x) = 1 - e^{-\lambda x}, \qquad x \ge 0}$$

**Check both ends.** $F(0) = 1 - 1 = 0$: no area yet. For very large $x$, $e^{-\lambda x}$ goes to 0, so $F(x)$ goes to 1: the total area is 1 ✓.

**Area to the right** (not a CDF, because the CDF is always the left area):
$$P(X \ge x) = 1 - F(x) = 1 - (1 - e^{-\lambda x}) = e^{-\lambda x}$$

**Area between $a$ and $b$:** subtract two left areas.
$$P(a \le X \le b) = F(b) - F(a) = (1 - e^{-\lambda b}) - (1 - e^{-\lambda a}) = e^{-\lambda a} - e^{-\lambda b}$$

Picture: the region left of $b$ minus the region left of $a$ leaves the region between $a$ and $b$.

**Example** with $\lambda = 0.2$, $a = 4$ and $b = 7$:

- $F(4) = 1 - e^{-0.2(4)} = 1 - e^{-0.8} \approx 1 - 0.4493 = 0.5507$
- $F(7) = 1 - e^{-0.2(7)} = 1 - e^{-1.4} \approx 1 - 0.2466 = 0.7534$
- $P(4 \le X \le 7) = F(7) - F(4) \approx 0.7534 - 0.5507 = 0.2027$

![Uniform and exponential PDFs with shaded areas next to their CDF curves](../figures/pdf_vs_cdf.png)

- Left column: the PDF, whose shaded area is a probability.
- Right column: the CDF, whose height at x is the area to the left of x.
- The area between 4 and 7 under the exponential PDF (0.2027) equals the jump F(7) − F(4) on its CDF.

---

## Reminders for continuous distributions

- $P(a \le X \le b) = P(a < X < b)$, because the endpoints don't change the area.
- $P(X = a) = 0$: a single line has height but no width.

---

## Key takeaways

- **PDF $f(x)$** gives the **shape and height**. **CDF $F(x)$** gives the **area to the left** (cumulative probability).
- Right area = $1 - F(x)$. Area between = $F(b) - F(a)$.
- Uniform: $F(x) = \dfrac{x-a}{b-a}$. Exponential: $F(x) = 1 - e^{-\lambda x}$.
