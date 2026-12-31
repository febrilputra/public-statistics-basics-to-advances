# Lesson 8.2 - Standard Normal Distribution with Calculus

> **Video:** [Normal Distribution & Probability Problems](https://www.youtube.com/watch?v=gHBL5Zau3NE) by The Organic Chemistry Tutor
> **Chapter:** [8 - Normal Probability Distributions](https://www.video-tutor.net/normal-probability-distributions.html)

## More precise empirical-rule percentages

The bell curve runs from $-\infty$ to $+\infty$ with total area 1 (100%).

Each half is 50%.

| Within | Percent |
|---|---:|
| $\mu \pm 1\sigma$ | 68.27% |
| $\mu \pm 2\sigma$ | 95.45% |
| $\mu \pm 3\sigma$ | 99.73% |

Per region, using symmetry:

```
 0.135% | 2.14% | 13.59% | 34.13% | 34.13% | 13.59% | 2.14% | 0.135%
     μ-3σ    μ-2σ     μ-σ        μ       μ+σ     μ+2σ    μ+3σ
```

- $68.27 / 2 \approx 34.13$
- $(95.45 - 68.27)/2 \approx 13.59$
- $(99.73 - 95.45)/2 = 2.14$
- $(100 - 99.73)/2 = 0.135$

---

## The exact method: integrate the PDF

$$P(a < X < b) = \int_a^b \frac{1}{\sigma\sqrt{2\pi}}\, e^{-\frac{(x - \mu)^2}{2\sigma^2}}\, dx$$

There is no simple antiderivative, so evaluate it with a **graphing calculator** or an online tool such as a definite-integral calculator (e.g. Wolfram|Alpha).

(The antiderivative is the function whose slope is the PDF. For $e^{-x^2/2}$ it exists, but it cannot be written with ordinary functions such as powers, $e^x$ or $\sin x$. So the area is always found with numbers. A calculation by hand is shown below.)

**Typing tips:**

- Put the whole exponent in parentheses.
- Include the negative sign.

For $\mu = 75$, $\sigma = 7$:

```
e^(-((x-75)^2)/(2*7^2)) / (7*sqrt(2*pi))
```

**For "greater than" questions, the upper limit is $+\infty$, not the maximum score.**

- Integrating up to 100 underestimates the answer.
- Use a very large number (1,000; 100,000), or ∞ if the tool accepts it.
- Check that the result has stopped changing.

---

## Where the formula comes from

**From any normal curve to the standard one.** We start from the integral above:

$$P(a < X < b) = \int_a^b \frac{1}{\sigma\sqrt{2\pi}}\, e^{-\frac{(x - \mu)^2}{2\sigma^2}}\, dx.$$

*Step 1. Substitute the z-score.* Give the bracket a new name:

$$z = \frac{x - \mu}{\sigma} \quad\Rightarrow\quad \frac{(x - \mu)^2}{2\sigma^2} = \frac{z^2}{2}.$$

*Step 2. Change $dx$.* The slope of $z$ with respect to $x$ is $1/\sigma$:

$$\frac{dz}{dx} = \frac{1}{\sigma} \quad\Rightarrow\quad dx = \sigma\,dz.$$

*Step 3. Change the limits.* When $x = a$, $z$ has the value $z_a$, and the same for $b$:

$$z_a = \frac{a - \mu}{\sigma}, \qquad z_b = \frac{b - \mu}{\sigma}.$$

*Step 4. Put everything in.* The $\sigma$ from $dx$ cancels the $\sigma$ in front:

$$\boxed{P(a < X < b) = \int_{z_a}^{z_b} \frac{1}{\sqrt{2\pi}}\, e^{-z^2/2}\, dz}$$

- There is no $\mu$ and no $\sigma$ left. The area depends only on the two z-scores.
- That is why the z-table of Lesson 8.1 works for every normal distribution.

**Why the total area is 1.** Call the area without the number in front $I$. We want its value:

$$I = \int_{-\infty}^{\infty} e^{-z^2/2}\, dz.$$

*Step 1. Multiply $I$ by itself.* Use the letter $y$ in the second copy. Exponents add:

$$I^2 = \int_{-\infty}^{\infty}\int_{-\infty}^{\infty} e^{-(z^2 + y^2)/2}\, dz\, dy.$$

*Step 2. Use polar coordinates.* A point in the plane has a distance $r$ from the centre and an angle $\theta$, with $z^2 + y^2 = r^2$. A small patch is $dr$ long and $r\,d\theta$ wide, so $dz\,dy$ becomes $r\,dr\,d\theta$:

$$I^2 = \int_0^{2\pi}\int_0^{\infty} e^{-r^2/2}\, r\, dr\, d\theta.$$

*Step 3. Do the inner integral.* Put $u = r^2/2$, so $du = r\,dr$. The extra $r$ is just what we need:

$$\int_0^{\infty} e^{-u}\, du = \big[-e^{-u}\big]_0^{\infty} = 0 - (-1) = 1.$$

*Step 4. Do the outer integral.*

$$I^2 = \int_0^{2\pi} 1\, d\theta = 2\pi.$$

*Step 5. Take the square root.*

$$\boxed{I = \sqrt{2\pi} \approx 2.5066}$$

So $\dfrac{1}{\sqrt{2\pi}}$ in front makes the total area 1. The extra $\dfrac1\sigma$ makes up for $dx = \sigma\,dz$.

**Why the standard deviation is 1.** The variance is the average squared distance from the mean. The mean of $Z$ is 0, because the curve is the same on both sides of 0. So we need

$$\text{Var}(Z) = \int_{-\infty}^{\infty} z^2\, \frac{1}{\sqrt{2\pi}}\, e^{-z^2/2}\, dz.$$

*Step 1. Choose the parts.* Integration by parts says $\int u\,dv = uv - \int v\,du$. Split $z^2$ into $z \cdot z$ and take

$$u = z, \qquad dv = z\,e^{-z^2/2}\,dz.$$

*Step 2. Find $du$ and $v$.* The slope of $-e^{-z^2/2}$ is $z\,e^{-z^2/2}$ (chain rule), so

$$du = dz, \qquad v = -e^{-z^2/2}.$$

*Step 3. Put them in.*

$$\int_{-\infty}^{\infty} z^2 e^{-z^2/2}\,dz = \big[-z\,e^{-z^2/2}\big]_{-\infty}^{\infty} + \int_{-\infty}^{\infty} e^{-z^2/2}\,dz.$$

*Step 4. Work out both parts.* Far out, $e^{-z^2/2}$ goes to 0 much faster than $z$ grows, so the bracket is 0. The last integral is $\sqrt{2\pi}$ from above:

$$\int_{-\infty}^{\infty} z^2 e^{-z^2/2}\,dz = 0 + \sqrt{2\pi}.$$

*Step 5. Divide by $\sqrt{2\pi}$.*

$$\boxed{\text{Var}(Z) = 1}$$

Then $X = \mu + \sigma Z$ has mean $\mu$ and standard deviation $\sigma$. So the two letters in the PDF really are the mean and the standard deviation.

**Where you can see $\sigma$ on the curve.** Write $\varphi(z)$ for the standard curve $\frac{1}{\sqrt{2\pi}}e^{-z^2/2}$ and take slopes with the chain rule and the product rule:

$$\varphi'(z) = -z\,\varphi(z), \qquad \varphi''(z) = (z^2 - 1)\,\varphi(z).$$

- The slope is 0 only at $z = 0$. That is the top, at the mean.
- The second slope is 0 at $z = \pm1$. There the curve changes from bending down to bending up (an **inflection point**).
- So $\mu - \sigma$ and $\mu + \sigma$ are the places where the bell is steepest.

**The 34.13% by hand.** We want the area from the mean to one standard deviation:

$$P(0 < Z < 1) = \frac{1}{\sqrt{2\pi}}\int_0^1 e^{-z^2/2}\,dz.$$

*Step 1. Replace the exponential by a series.* Use $e^u = 1 + u + \frac{u^2}{2} + \frac{u^3}{6} + \frac{u^4}{24} + \dots$ with $u = -z^2/2$:

$$e^{-z^2/2} \approx 1 - \frac{z^2}{2} + \frac{z^4}{8} - \frac{z^6}{48} + \frac{z^8}{384}.$$

*Step 2. Integrate each term from 0 to 1.* The integral of $z^n$ is $\frac{1}{n+1}$ here:

$$\int_0^1 e^{-z^2/2}\,dz \approx 1 - \frac16 + \frac1{40} - \frac1{336} + \frac1{3456} \approx 0.85565.$$

*Step 3. Multiply by $1/\sqrt{2\pi}$.*

$$P(0 < Z < 1) \approx 0.39894 \times 0.85565 \approx 0.3413.$$

*Step 4. Double it.* The left side is equal:

$$\boxed{P(-1 < Z < 1) \approx 0.6827}$$

This is the 68.27% of the table. A calculator does the same kind of work with more terms.

---

## Example - physics test scores

800 students; scores are normal with $\mu = 75$, $\sigma = 7$.

Before each integral, turn the limits into z-scores. For 68 and 82:

$$z = \frac{68 - 75}{7} = -1, \qquad z = \frac{82 - 75}{7} = 1.$$

In the same way 61 and 89 are $z = \pm2$, and 54 and 96 are $z = \pm3$. Whole z-scores mean that the percentages above can be used as a check.

Axis marks: 54, 61, 68, **75**, 82, 89, 96 (from $-3\sigma$ to $+3\sigma$).

**(a) What percentage scored between 68 and 82?** ($\pm 1\sigma$)

- Empirical rule: $34.134 + 34.134 = 68.27\%$
- Integral from 68 to 82: $0.682689 \to$ **68.27%** ✓

**(b) About how many students scored between 61 and 89?** ($\pm 2\sigma$)

- Empirical rule: $13.59 + 34.13 + 34.13 + 13.59 \approx 95.45\%$
- Integral from 61 to 89: $0.954500$
- Number of students: $0.9545 \times 800 \approx 763.6 \to$ **about 764 students**

**(c) P(score between 54 and 75)** ($-3\sigma$ to the mean)

- Empirical rule: $2.14 + 13.59 + 34.13 \approx 49.87\%$
- Integral from 54 to 75: $0.498650 \to$ **49.87%**

**(d) About how many students scored 96 or more?** (beyond $+3\sigma$)

- Empirical rule: **0.135%**
- Integral from 96 to 100: 0.00117. This is **too small**, because the curve continues past 100 (think of extra credit).
- Integral from 96 to 1,000 (effectively ∞): $0.0013499 \approx 0.135\%$ ✓
- Number of students: $0.0013499 \times 800 \approx 1.08 \to$ **about 1 student**

![Normal curve with precise empirical-rule percentages, the plus or minus 2 sigma area, and a zoom on the right tail](../figures/normal_precise_and_tail.png)

- Top: the more precise region percentages.
- Bottom right: integrating only up to 100 captures the orange part (0.00117) but misses the purple part beyond 100.
- Integrating to infinity gives the full 0.00135.

---

## Key takeaways

- More precise empirical-rule values: **68.27 / 95.45 / 99.73**, which split into 34.13 / 13.59 / 2.14 / 0.135 per region.
- The exact probability is the integral of the normal PDF between the limits. Use technology.
- For tails, integrate out to **infinity**, using a very large number if needed.
- To get a **count**, multiply the probability by the group size and round to a whole number.
