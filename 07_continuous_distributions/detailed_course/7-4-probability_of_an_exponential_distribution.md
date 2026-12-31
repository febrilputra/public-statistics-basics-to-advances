# Lesson 7.4 - Probability of an Exponential Distribution

> **Video:** [Probability Exponential Distribution Problems](https://www.youtube.com/watch?v=J3KSjZFVbis) by The Organic Chemistry Tutor
> **Chapter:** [7 - Continuous Distributions](https://www.video-tutor.net/continuous-probability-distributions.html)

## Formulas

| Quantity | Formula |
|---|---|
| Rate parameter | $\lambda = \dfrac{1}{\mu}$ |
| PDF | $f(x) = \lambda e^{-\lambda x}$, $\;x \ge 0$ |
| Area to the **left** | $P(X < x) = 1 - e^{-\lambda x}$ |
| Area to the **right** | $P(X > x) = e^{-\lambda x}$ |
| Area **between** $a$ and $b$ | $P(a < X < b) = P(X < b) - P(X < a) = e^{-\lambda a} - e^{-\lambda b}$ |
| Mean, standard deviation | $\mu = \dfrac1\lambda$, $\;\sigma = \dfrac1\lambda$ |
| Median | $\dfrac{\ln 2}{\lambda}$ |
| $k$-th percentile value $K$ | $K = -\dfrac{1}{\lambda}\ln\left(1 - \dfrac{k}{100}\right)$ |
| No memory | $P(X > s + t \mid X > s) = P(X > t)$ |

($e \approx 2.71828$.)

(The video once says "rate parameter = 1/λ"; it means $\lambda = 1/\mu$.)

---

## Where the formulas come from

**From Poisson to the waiting time.** Events happen at a constant rate of $\lambda$ per unit of time, as in Lesson 6.4. $X$ is the time until the next event. You wait longer than $x$ exactly when **no** event happens during the time $x$:

$$P(X > x) = P(\text{0 events in the time } x)$$

*Step 1. Use the Poisson formula with 0 events.* In the time $x$ the mean number of events is $\lambda x$:

$$P(X > x) = \frac{(\lambda x)^0\,e^{-\lambda x}}{0!}.$$

*Step 2. Simplify.* A number to the power 0 is 1, and $0! = 1$. This is the right area:

$$\boxed{P(X > x) = e^{-\lambda x}}$$

*Step 3. Take the complement.* This is the left area, the CDF of Lesson 7.2:

$$P(X < x) = 1 - e^{-\lambda x}.$$

*Step 4. Take the slope to get the PDF.* The slope of 1 is 0, and the slope of $-e^{-\lambda x}$ is $+\lambda e^{-\lambda x}$:

$$f(x) = \lambda e^{-\lambda x}.$$

**The mean, step by step.** We want to see that the average waiting time is $\dfrac1\lambda$. Start from the definition of the mean:

$$\mu = \int_0^\infty x\,\lambda e^{-\lambda x}\,dx$$

*Step 1. Choose the two parts for integration by parts.* The rule is $\int u\,dv = uv - \int v\,du$. Take $u = x$, because its slope is only 1, and let $dv$ be the rest:

$$u = x, \quad du = dx, \qquad dv = \lambda e^{-\lambda x}\,dx, \quad v = -e^{-\lambda x}.$$

*Step 2. Put them into the rule.* The two minus signs in front of the last integral make a plus:

$$\mu = \left[-x\,e^{-\lambda x}\right]_0^\infty + \int_0^\infty e^{-\lambda x}\,dx.$$

*Step 3. The bracket is zero.* At $x = 0$ the factor $x$ is 0. For large $x$ the exponential falls much faster than $x$ grows, for example $10\,e^{-10} \approx 0.0005$:

$$\mu = 0 + \int_0^\infty e^{-\lambda x}\,dx.$$

*Step 4. Do the last integral.* The antiderivative of $e^{-\lambda x}$ is $-\tfrac1\lambda e^{-\lambda x}$:

$$\mu = \left[-\frac1\lambda e^{-\lambda x}\right]_0^\infty = 0 - \left(-\frac1\lambda\right) = \boxed{\frac1\lambda}$$

Turned around, this is $\lambda = \dfrac1\mu$. With 0.2 failures per year, the average wait for a failure is 5 years.

**The standard deviation, step by step.** Use the short formula of Lesson 6.1:

$$\sigma^2 = \int_0^\infty x^2\,\lambda e^{-\lambda x}\,dx - \mu^2$$

*Step 1. Integrate by parts once.* Now $u = x^2$, so $du = 2x\,dx$, and $v = -e^{-\lambda x}$ again. The bracket is zero for the same reason as before:

$$\int_0^\infty x^2\,\lambda e^{-\lambda x}\,dx = \int_0^\infty 2x\,e^{-\lambda x}\,dx.$$

*Step 2. Find the mean inside it.* Multiply and divide by $\lambda$. The integral that appears is $\mu = \tfrac1\lambda$:

$$\int_0^\infty 2x\,e^{-\lambda x}\,dx = \frac2\lambda\int_0^\infty x\,\lambda e^{-\lambda x}\,dx = \frac2\lambda \cdot \frac1\lambda = \frac{2}{\lambda^2}.$$

*Step 3. Subtract $\mu^2$.*

$$\sigma^2 = \frac{2}{\lambda^2} - \frac{1}{\lambda^2} = \frac{1}{\lambda^2}.$$

*Step 4. Take the square root.*

$$\boxed{\sigma = \frac1\lambda = \mu}$$

The standard deviation is as large as the mean, so waiting times vary a lot.

---

## Example - laptop lifespan

Laptops from company XYZ last **5 years** on average, and the lifespan follows an exponential distribution.

**(a) Rate parameter**
$$\lambda = \frac{1}{\mu} = \frac{1}{5} = 0.20 \text{ per year}$$

**(b) PDF and graph**
$$f(x) = \lambda e^{-\lambda x} = 0.20\,e^{-0.20x}$$

The graph starts at the **y-intercept $f(0) = 0.20 = \lambda$** (since $e^0 = 1$) and decays toward 0 as $x$ grows.

**(c) Lasts less than 3 years** (left area)
$$P(X < 3) = 1 - e^{-\lambda x} = 1 - e^{-0.20(3)} = 1 - e^{-0.6} \approx 0.4512 = 45.12\%$$

**(d) Lasts more than 10 years** (right area)
$$P(X > 10) = e^{-\lambda x} = e^{-0.20(10)} = e^{-2} \approx 0.1353 = 13.53\%$$

**(e) Lasts between 4 and 7 years**

The area left of 7 minus the area left of 4 leaves the region between them:

$$P(4 < X < 7) = P(X < 7) - P(X < 4) = \left(1 - e^{-1.4}\right) - \left(1 - e^{-0.8}\right)$$

$$P(4 < X < 7) \approx 0.75340 - 0.55067 = 0.20273 \approx 20.3\%$$

(Equivalently, $e^{-0.8} - e^{-1.4} \approx 0.4493 - 0.2466 = 0.2027$.)

**(f) The median lifespan $K$.** After how many years have half of the laptops failed?

The left area must be 0.5:

$$1 - e^{-\lambda K} = 0.5$$

*Step 1. Leave only the exponential on the left.* Subtract 1 and change all signs:

$$e^{-0.20K} = 0.5.$$

*Step 2. Take the natural logarithm on both sides.* It undoes $e$ to a power: $\ln(e^{y}) = y$.

$$-0.20K = \ln 0.5 \approx -0.6931.$$

*Step 3. Divide by $-0.20$.*

$$K = \frac{0.6931}{0.20} \approx \boxed{3.47 \text{ years}}$$

- The median (3.47) is smaller than the mean (5). A few laptops that last very long pull the mean up (Lesson 4.5).
- In general $\ln 0.5 = -\ln 2$, so the median is $\dfrac{\ln 2}{\lambda}$. For another percentile, put $1 - \dfrac{k}{100}$ in the place of 0.5.
- Less than the mean: $P(X < 5) = 1 - e^{-0.20(5)} = 1 - e^{-1} \approx 0.632$. So 63% of the laptops fail before the average age.

**(g) Three more years for an old laptop.** A laptop is already 5 years old. What is the chance that it lasts 3 more years?

It must last more than 8 years, and we know that it lasted more than 5:

$$P(X > 8 \mid X > 5) = \frac{P(X > 8 \text{ and } X > 5)}{P(X > 5)}$$

*Step 1. Simplify the top.* More than 8 years is automatically more than 5 years:

$$P(X > 8 \mid X > 5) = \frac{P(X > 8)}{P(X > 5)}.$$

*Step 2. Put in the right areas.*

$$\frac{P(X > 8)}{P(X > 5)} = \frac{e^{-0.20(8)}}{e^{-0.20(5)}} = \frac{e^{-1.6}}{e^{-1.0}}.$$

*Step 3. Subtract the exponents.* Dividing powers of $e$ means subtracting the exponents, $-1.6 - (-1.0) = -0.6$:

$$P(X > 8 \mid X > 5) = e^{-0.6} \approx \boxed{0.549}$$

- A new laptop lasts more than 3 years with the same probability, $e^{-0.20(3)} = e^{-0.6}$. The age does not matter. This is called **memoryless**.
- It follows from the constant rate. Real laptops wear out, so for old ones the model is too kind.

![Exponential curve with λ = 0.2 shaded for less than 3, more than 10, and between 4 and 7 years](../figures/exponential_laptops.png)

- The three laptop questions as areas under f(x) = 0.2e^(−0.2x).
- The curve starts at λ = 0.2, and the mean lifetime is 5 years.

---

## Key takeaways

- Find $\lambda = 1/\mu$ first. The PDF's y-intercept equals $\lambda$.
- Left area $1 - e^{-\lambda x}$; right area $e^{-\lambda x}$; between = difference of the left areas.
- The exponential distribution models **waiting times and lifetimes**. Short times are most likely, and long times become less and less likely.
