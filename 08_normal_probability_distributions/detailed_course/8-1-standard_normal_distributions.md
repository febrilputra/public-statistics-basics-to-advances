# Lesson 8.1 - Standard Normal Distributions

> **Video:** [Standard Normal Distribution Tables, Z Scores, Probability & Empirical Rule](https://www.youtube.com/watch?v=CjF_yQ2N638) by The Organic Chemistry Tutor
> **Chapter:** [8 - Normal Probability Distributions](https://www.video-tutor.net/normal-probability-distributions.html)

## The normal distribution

- A **bell-shaped**, symmetric curve, written $X \sim N(\mu, \sigma)$: the first number is the **mean**, the second the **standard deviation**.
- The mean sits at the center. Each standard deviation away from it is one unit of **z-score**.

![Normal bell curve showing z-scores from -3 to 3 and corresponding values from mu minus 3 sigma to mu plus 3 sigma](../figures/normal_distribution_z_scores.png)

## Key formulas

| Purpose | Formula |
|---|---|
| z-score of a value $x$ | $z = \dfrac{x - \mu}{\sigma}$ |
| Value $x$ from a z-score | $x = \mu + z\sigma$ |
| PDF (for reference) | $f(x) = \dfrac{1}{\sigma\sqrt{2\pi}}\, e^{-\frac12\left(\frac{x-\mu}{\sigma}\right)^2}$ |

You don't need the PDF to find probabilities in an intro course.

Use z-tables (or calculus, see Lesson 8.2).

- **Positive $z$** → the value is **above** the mean. **Negative $z$** → **below** the mean.

**Where the z formula comes from.** The z-score counts how many standard deviations $x$ lies from the mean. Written as an equation:

$$x = \mu + z\,\sigma.$$

*Step 1. Take the mean away.* What is left is the distance from the mean:

$$x - \mu = z\,\sigma.$$

*Step 2. Divide by the standard deviation.* This counts how many times $\sigma$ fits into the distance:

$$\boxed{z = \frac{x - \mu}{\sigma}}$$

- The units cancel. A z-score of 2 means "2 standard deviations above the mean" for grams, for years and for test points.

**What "standard normal" means.** Turn every value of $X$ into its z-score.

- Taking $\mu$ away moves the centre of the curve to 0. Dividing by $\sigma$ changes the spread from $\sigma$ to 1.
- The result is always the same curve, with mean 0 and standard deviation 1. It is called the **standard normal distribution**, $Z \sim N(0, 1)$.
- That is why one table is enough for every normal distribution. Lesson 8.2 shows with calculus that the areas do not change.

**How to read the PDF.** With $z = (x - \mu)/\sigma$ the formula is a fixed number times $e^{-z^2/2}$, where $e \approx 2.718$.

- At the mean $z = 0$ and $e^0 = 1$. This is the top of the curve.
- $z$ is squared, so $+z$ and $-z$ give the same height. The curve is symmetric.
- The height falls slowly at first and then fast: $e^{-1/2} \approx 0.607$ of the top at $z = \pm1$, $e^{-2} \approx 0.135$ at $z = \pm2$, and $e^{-9/2} \approx 0.011$ at $z = \pm3$.
- The number in front, $\dfrac{1}{\sigma\sqrt{2\pi}} \approx \dfrac{0.399}{\sigma}$, is the height of the top. It is chosen so that the total area is 1 (Lesson 8.2). A bigger $\sigma$ gives a lower and wider curve.

---

## The empirical rule (68-95-99.7)

| Within | Percent of the data |
|---|---:|
| $\mu \pm 1\sigma$ | 68% |
| $\mu \pm 2\sigma$ | 95% |
| $\mu \pm 3\sigma$ | 99.7% |

- $68/2 = 34\%$
- $(95 - 68)/2 = 13.5\%$
- $(99.7 - 95)/2 = 2.35\%$
- $(100 - 99.7)/2 = 0.15\%$

**What these four numbers are.** They are the shares of the four strips on **one** side of the mean. We halve because both sides are equal.

| Strip on one side | Share | How to get it |
|---|---:|---|
| from the mean to $1\sigma$ | 34% | half of the 68% |
| from $1\sigma$ to $2\sigma$ | 13.5% | take the inner 68% out of the 95%, then halve |
| from $2\sigma$ to $3\sigma$ | 2.35% | take the inner 95% out of the 99.7%, then halve |
| beyond $3\sigma$ | 0.15% | what is left of the 100%, then halve |

Check: $34 + 13.5 + 2.35 + 0.15 = 50\%$, which is one half of the curve.

The total area under the curve is 1 (100%).

---

## Example 1 - $X \sim N(50, 10)$

**(a)** $\mu = 50$, $\sigma = 10$.

**(b) Which $x$ has $z = 1.4$?**
$$x = \mu + z\sigma = 50 + 1.4(10) = 64$$

**(c) What is the z-score of $x = 30$?**
$$z = \frac{x - \mu}{\sigma} = \frac{30 - 50}{10} = -2$$

**(d)**

- Negative z-scores (like −2 for 30) are left of the mean.
- Positive ones (like 1.4 for 64) are right of it.

---

## Example 2 - empirical rule: test scores, $\mu = 74$, $\sigma = 8$, 2,000 students

Mark the axis: 50, 58, 66, **74**, 82, 90, 98 (from $-3\sigma$ to $+3\sigma$).

| Question | Regions | Answer |
|---|---|---|
| (a) % below 58 ($< \mu - 2\sigma$) | 0.15 + 2.35 | **2.5%** |
| (b) P(66 < X < 82) ($\mu \pm 1\sigma$) | 34 + 34 | **68%** |
| (c) **How many** scored at most 90? | everything below $+2\sigma$ = 100 − (2.35 + 0.15) = 97.5% | $0.975 \times 2000 =$ **1,950 students** |
| (d) % at least 66 | 34 + 34 + 13.5 + 2.35 + 0.15 | **84%** |
| (e) **How many** scored more than 98? | 0.15% | $0.0015 \times 2000 =$ **3 students** |

![Bell curve of test scores with the eight empirical-rule regions and the 68, 95 and 99.7 percent brackets](../figures/empirical_rule.png)

The empirical rule on the test-score example (μ = 74, σ = 8).

Each question in Example 2 adds up the regions it covers.

---

## Using z-tables

When $z$ is not a whole number, such as $z = 1.56$, the empirical rule can't be used.

Use a **standard normal (z) table** instead.

**A z-table gives the area to the LEFT of $z$.**

- Find the row for the first decimal (**1.5**) and the column for the second decimal (**0.06**): area = **0.94062**.
- For $z = -0.43$: row **−0.4**, column **0.03**, area = **0.33360** (33.36%).

| To find | Use |
|---|---|
| $P(X < x)$ | the table value directly |
| $P(X > x)$ | $1 - \text{table value}$ |
| $P(a < X < b)$ | table($z_b$) − table($z_a$) |

**Why these three rules work.**

- **Right area:** left area + right area = 1, because the total area is 1. So right = 1 − left.
- **Area between:** the area left of $b$ also contains everything left of $a$. Take that part away.
- **Negative $z$:** the curve is symmetric, so the area left of $-z$ equals the area right of $+z$. If your table has only positive values, use

$$P(Z < -z) = 1 - P(Z < z).$$

Check with $z = 0.43$: the table gives 0.66640, and $1 - 0.66640 = 0.33360$, the same as above.

**Where 68, 95 and 99.7 come from.** They are areas between two z-values, so the table gives them:

$$P(-1 < Z < 1) = 0.84134 - 0.15866 = 0.68268,$$

$$P(-2 < Z < 2) = 0.97725 - 0.02275 = 0.95450,$$

$$P(-3 < Z < 3) = 0.99865 - 0.00135 = 0.99730.$$

---

## Example 3 - IQ scores, $\mu = 100$, $\sigma = 15$

**(a) P(IQ < 80)**
$$z = \frac{x - \mu}{\sigma} = \frac{80 - 100}{15} = -1.33 \;\Rightarrow\; \text{area} = 0.09176 \approx 9.18\%$$

**(b) P(IQ > 136)**
$$z = \frac{x - \mu}{\sigma} = \frac{136 - 100}{15} = 2.40 \;\Rightarrow\; \text{left area} = 0.99180$$
$$P(X > 136) = 1 - P(X < 136) = 1 - 0.99180 = 0.0082 = 0.82\%$$
(The video says "eight point two" at one point; the correct value is 0.0082, which is **0.82%**.)

**(c) P(95 < IQ < 110)**
$$z = \frac{x - \mu}{\sigma}$$

$$z_{110} = \frac{110 - 100}{15} = \frac{10}{15} \approx 0.67 \to 0.74857$$

$$z_{95} = \frac{95 - 100}{15} = \frac{-5}{15} \approx -0.33 \to 0.37070$$

$$P(95 < X < 110) = P(z < 0.67) - P(z < -0.33) = 0.74857 - 0.37070 = 0.37787 \approx 37.8\%$$

**(d) IQ at the 90th percentile** (work backwards from the area)

- The left area is 0.90.
- In the table, $z = 1.28$ gives 0.89973 and $z = 1.29$ gives 0.90147.
- 0.89973 is closer to 0.90, so take $z = 1.28$.

$$x = \mu + z\sigma = 100 + 1.28(15) = 119.2$$

**(e) Between which two IQs are the middle 30%?**

The middle 30% leaves 15% on each side of the mean, so it runs from the **35th** to the **65th** percentile.

(The mean is the 50th percentile, so the ends are $50 - 15 = 35$ and $50 + 15 = 65$.)

- For an area of 0.65:
  - $z = 0.38$ gives 0.64803 and $z = 0.39$ gives 0.65173.
  - 0.65 is about halfway, so $z \approx 0.385$.
- By symmetry, the 35th percentile is $z \approx -0.385$.

$$x = \mu + z\sigma$$

$$x_2 = 100 + 0.385(15) \approx 105.8$$

$$x_1 = 100 - 0.385(15) \approx 94.2$$

The middle 30% of IQs lie between about **94.2 and 105.8**.

![Six normal curves shading the IQ questions and the tire approximation](../figures/normal_probability_examples.png)

Each IQ question as a shaded area.

- A left area comes straight from the z-table.
- A right area is 1 minus it.
- A middle area is the difference of two left areas.
- For percentiles, start from the area and work back to x.
- In (f) the normal curve closely follows the exact binomial bars.

---

## Example 4 - normal approximation to a binomial (defective tires)

2% of tires are defective, and a sample of $n = 500$ is checked.

So $p = 0.02$, $q = 0.98$.

**Why may we use the normal curve?** Each tire is defective or not, so the number of defective tires is binomial (Lesson 6.2). It is a sum of 500 small yes/no results, and sums of many independent results are close to a normal curve (Lesson 8.4).

- The usual check is that $np$ and $nq$ are both at least 10. Here $np = 10$ and $nq = 490$, so it is just good enough.
- The formulas $\mu = np$ and $\sigma = \sqrt{npq}$ are those of the binomial distribution (Lesson 6.2).

**(a) Mean and standard deviation**
$$\mu = np = 500(0.02) = 10$$

$$\sigma = \sqrt{npq} = \sqrt{500(0.02)(0.98)} = \sqrt{9.8} \approx 3.13$$

**(b) P(fewer than 8 defective)**
$$z = \frac{x - \mu}{\sigma} = \frac{8 - 10}{3.13} \approx -0.64 \;\Rightarrow\; P \approx 0.2611 = 26.1\%$$

**(c) P(more than 15 defective)**
$$z = \frac{x - \mu}{\sigma} = \frac{15 - 10}{3.13} \approx 1.60 \;\Rightarrow\; \text{left} = 0.9452$$

$$P = 1 - 0.9452 = 0.0548 = 5.48\%$$

**(d) P(between 7 and 14 defective)**
$$z = \frac{x - \mu}{\sigma}$$

$$z_{14} = \frac{14 - 10}{3.13} \approx 1.28 \to 0.89973$$

$$z_7 = \frac{7 - 10}{3.13} \approx -0.96 \to 0.16853$$

$$P(7 < X < 14) = P(z < 1.28) - P(z < -0.96) = 0.89973 - 0.16853 = 0.7312 = 73.1\%$$

> **Note:** the video uses the normal curve directly on the counts. Many textbooks add a **continuity correction** of ±0.5 (e.g. "fewer than 8" → $x < 7.5$) when approximating a discrete binomial with the continuous normal, which gives slightly different, more accurate answers.

**Where the 0.5 comes from.** In a histogram the count 7 is a bar of width 1, from 6.5 to 7.5. "Fewer than 8" means the bars 0, 1, ..., 7, and the last of them ends at 7.5. So the normal area must also end at 7.5.

**Part (b) with the correction.** We start from the z-score:

$$z = \frac{x - \mu}{\sigma}.$$

*Step 1. Find the edge.* The bars 0 to 7 count, so $x = 7.5$.

*Step 2. Put in the numbers.*

$$z = \frac{7.5 - 10}{3.13} \approx -0.80.$$

*Step 3. Look up the left area.*

$$\boxed{P(X < 8) \approx 0.2119}$$

The exact binomial answer is 0.2175. So 0.2119 is much closer than the 0.2611 without the correction. The same for all three parts:

| Question | Counts | Edges | $z$ | With correction | Exact | Without |
|---|---|---|---|---:|---:|---:|
| (b) fewer than 8 | 0 to 7 | below 7.5 | $-0.80$ | 0.2119 | 0.2175 | 0.2611 |
| (c) more than 15 | 16 and up | above 15.5 | 1.76 | 0.0392 | 0.0470 | 0.0548 |
| (d) between 7 and 14 | 8 to 13 | 7.5 to 13.5 | $-0.80$ and 1.12 | 0.6567 | 0.6492 | 0.7312 |

---

## Key takeaways

- $z = (x - \mu)/\sigma$ and $x = \mu + z\sigma$.
- Empirical rule: 68 / 95 / 99.7, which splits into 34 / 13.5 / 2.35 / 0.15 per region.
- A z-table gives the **left** area. Right area = 1 − left. Between = difference of two left areas.
- For percentiles, look up the **area** in the table to find $z$, then convert to $x$.
