# Lesson 3.9 - Sample Mean and Population Mean

> **Video:** [Sample Mean and Population Mean](https://www.youtube.com/watch?v=cmtBUWCC-6A) by The Organic Chemistry Tutor
> **Chapter:** [3 - Central Tendency](https://www.video-tutor.net/central-tendency-and-variation.html)

## Population vs sample

- **Population** (size $N$): everyone of interest. Example: all **100,000** people in city XYZ.
- **Sample** (size $n$): the part we actually measure. Example: **100** people chosen from the city.

Weighing all 100,000 residents is impractical, so we weigh a sample of 100 and use its average to **estimate** the average weight of the whole city.

![A large population of dots with a small sample highlighted](../figures/population_and_sample.png)

- The population is everyone (grey dots); the sample is the small group actually measured (orange).
- The sample mean x-bar is used to estimate the population mean mu.

---

## Formulas

**Sample mean** (a **statistic**):

$$\bar x = \frac{\sum_{i=1}^{n} x_i}{n} = \frac{x_1 + x_2 + \dots + x_n}{n}$$

**Population mean** (a **parameter**):

$$\mu = \frac{\sum_{i=1}^{N} x_i}{N} = \frac{x_1 + x_2 + \dots + x_N}{N}$$

**How to read $\sum_{i=1}^{n} x_i$.** The letter $i$ is a counter. Start at $i = 1$ (below the sign), add $x_1$, go to $i = 2$, add $x_2$, and stop after $i = n$ (above the sign). For the three values $x_1 = 4$, $x_2 = 6$, $x_3 = 8$:

$$\bar x = \frac{\sum_{i=1}^{3} x_i}{3} = \frac{4 + 6 + 8}{3} = \frac{18}{3} = 6$$

When it is clear that all the values are added, we write only $\sum x$.

- The formulas look the same.
- The only difference is **lowercase $n$** (sample size) versus **capital $N$** (population size).

| | Symbol | Size | Called a |
|---|:---:|:---:|---|
| Sample mean | $\bar x$ | $n$ | **statistic** |
| Population mean | $\mu$ | $N$ | **parameter** |

---

## Bigger samples give better estimates

- We want $\bar x$ to be as close as possible to $\mu$.
- **Increasing the sample size** makes $\bar x$ a better estimate of $\mu$.
- Going from $n = 100$ to $n = 1{,}000$ gives a more accurate estimate, but it is ten times as much work.

**See it on a tiny population.** Take only $N = 4$ values, 2, 4, 6, 8. Here we know the true mean:

$$\mu = \frac{\sum x}{N} = \frac{2 + 4 + 6 + 8}{4} = \frac{20}{4} = 5$$

Now pretend that you can see only a sample. This table lists **every** possible sample of each size and its mean:

| $n$ | All possible sample means $\bar x$ | Distances from 5 | Average distance |
|---:|---|---|---:|
| 1 | 2, 4, 6, 8 | 3, 1, 1, 3 | 2 |
| 2 | 3, 4, 5, 5, 6, 7 | 2, 1, 0, 0, 1, 2 | 1 |
| 3 | 4, 4.67, 5.33, 6 | 1, 0.33, 0.33, 1 | 0.67 |
| 4 | 5 | 0 | 0 |

- For $n = 2$ the six samples are (2, 4), (2, 6), (2, 8), (4, 6), (4, 8), (6, 8). For example, (2, 8) gives $\dfrac{2 + 8}{2} = 5$.
- The larger the sample, the closer $\bar x$ is to $\mu$ on average. A single small sample can still be lucky, such as (2, 8).
- The average of all the sample means in each row is 5, exactly $\mu$. So $\bar x$ is not too high or too low on average.

**Why it happens.** In a large sample, some values are too high and others too low, and they cancel. In a small sample there is less to cancel. Lesson 18.3 proves the rule: the typical error of $\bar x$ is $\dfrac{\sigma}{\sqrt n}$, where $\sigma$ is the standard deviation of the population (Lesson 3.11).

- So going from $n = 100$ to $n = 1{,}000$ makes the error $\sqrt{10} \approx 3.2$ times smaller, not ten times.

**One warning.** Size does not repair a bad choice of people. If you weigh only basketball players, 1,000 of them still give a wrong mean for the city. The sample should be chosen at random.

> **Trade-off:** more accuracy requires more data, and more data requires more effort.

---

## Key takeaways

- $\bar x$ (sample, $n$) is a **statistic**. $\mu$ (population, $N$) is a **parameter**.
- Both are "sum ÷ count". Only the group being averaged differs.
- Larger samples make $\bar x$ a more reliable estimate of $\mu$.
