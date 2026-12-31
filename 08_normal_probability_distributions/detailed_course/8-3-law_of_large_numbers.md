# Lesson 8.3 - Law of Large Numbers

> **Video:** [Law of Large Numbers](https://www.youtube.com/watch?v=ihTpK6dXSas) by The Organic Chemistry Tutor
> **Chapter:** [8 - Normal Probability Distributions](https://www.video-tutor.net/normal-probability-distributions.html)

## Statement

> If an experiment is repeated many times, the **observed average** (or observed proportion) gets **closer and closer to the true, theoretical value** as the number of trials increases.

In symbols, with $x_1, x_2, \dots, x_n$ for the results of $n$ independent trials and $\mu$ for the true mean:

$$\bar x_n = \frac{x_1 + x_2 + \dots + x_n}{n} \;\to\; \mu \quad \text{as } n \text{ grows}.$$

A proportion is an average too. Write 1 for heads and 0 for tails: the average of the 1s and 0s is the share of heads.

---

## Example 1 - flipping coins

The theoretical probability of heads is $P(H) = \tfrac12 = 0.5$.

A few trials can stray far from 0.5, but many trials land close to it:

| Number of flips | Heads observed (example) | Observed proportion |
|---:|---:|---:|
| 10 | 4 | 0.40 |
| 50 | 26 | 0.52 |
| 100 | 49 | 0.49 |
| 1,000 | 497 | 0.497 |

As the number of flips grows, the observed proportion **approaches 0.5**.

![Running proportion of heads over 1,000 flips, and sample mean weights by sample size](../figures/law_of_large_numbers.png)

- Left: three simulated runs of 1,000 coin flips. Each wanders early on, then all three close in on 0.5.
- Right: the sample mean weights from the lesson, which jump around for small samples and settle near 161-162 lb.

**Why does it happen?** One result can be far from $\mu$, but in an average high and low results partly cancel. Lesson 8.4 shows that the typical distance between $\bar x_n$ and $\mu$, the **standard error**, is

$$\text{SE} = \frac{\sigma}{\sqrt n}.$$

- $\sigma$ is the standard deviation of one result. It stays the same, but $\sqrt n$ grows, so the typical distance shrinks to 0.
- For a fair coin with 1 and 0, each result is 0.5 away from the mean 0.5, so $\sigma = 0.5$.

| Flips $n$ | Typical distance $0.5/\sqrt n$ | Distance in the table above |
|---:|---:|---:|
| 10 | 0.158 | $0.40 - 0.5 = -0.10$ |
| 50 | 0.071 | $0.52 - 0.5 = +0.02$ |
| 100 | 0.050 | $0.49 - 0.5 = -0.01$ |
| 1,000 | 0.016 | $0.497 - 0.5 = -0.003$ |

**A short proof.** Chebyshev's theorem (Lesson 9.6) holds for every distribution. It says that at most $1/k^2$ of the values lie $k$ or more standard deviations from the mean. For the average $\bar X$ of $n$ trials the standard deviation is the SE, so

$$P\big(\lvert\bar X - \mu\rvert \ge k\,\text{SE}\big) \le \frac{1}{k^2}, \qquad \text{SE} = \frac{\sigma}{\sqrt n}.$$

*Step 1. Choose a small distance.* Call it $d$, for example 0.05, and write it as $k$ standard errors:

$$d = k\,\frac{\sigma}{\sqrt n} \quad\Rightarrow\quad k = \frac{d\sqrt n}{\sigma}.$$

*Step 2. Put this $k$ in.* Squaring and turning the fraction over gives

$$P\big(\lvert\bar X - \mu\rvert \ge d\big) \le \frac{\sigma^2}{n\,d^2}.$$

*Step 3. Let $n$ grow.* $\sigma$ and $d$ are fixed, and $n$ is in the denominator:

$$\boxed{P\big(\lvert\bar X - \mu\rvert \ge d\big) \to 0}$$

- In words: name any small distance you like. With enough trials, the chance that the average is further away than that goes to 0.
- Fair coin, $d = 0.05$: the limit is $\dfrac{0.25}{n \times 0.0025} = \dfrac{100}{n}$. So for $n = 1{,}000$ the chance is at most 0.1, and for $n = 10{,}000$ at most 0.01. The true chances are even smaller.

**The share settles, the count does not.** After 10 flips the table is 1 head away from the expected 5. After 1,000 flips it is 3 heads away from the expected 500.

- The typical gap in the **count** is $\sigma\sqrt n$, which grows: about 1.6 heads for $n = 10$ and about 16 heads for $n = 1{,}000$.
- The gap in the **share** is that number divided by $n$, which shrinks.

**The coin does not pay back.** Suppose the first 10 flips are all heads. From then on the coin gives heads half of the time, as always:

| Flips in total | Heads | Share |
|---:|---:|---:|
| 10 | 10 | 1.000 |
| 100 | $10 + 45 = 55$ | 0.550 |
| 1,000 | $10 + 495 = 505$ | 0.505 |
| 10,000 | $10 + 4{,}995 = 5{,}005$ | 0.5005 |

The 10 extra heads are never taken back. They only matter less and less, because $n$ gets so big.

---

## Example 2 - estimating an average weight

A town has 20,000 residents.

Instead of weighing everyone, take samples of increasing size:

| Sample size $n$ | Sample mean weight (example) |
|---:|---:|
| 5 | 160 lb |
| 10 | 154 lb |
| 50 | 163 lb |
| 100 | 161 lb |
| 200 | 162 lb |
| 500 | 161.5 lb |
| 1,000 | 161.8 lb |

- **Small samples** jump around, because one unusually heavy (230 lb) or light (110 lb) person has a big effect.
- **Large samples** settle down. Here they converge to about **161-162 lb**, which estimates the population mean.

---

## Key takeaways

- More trials or a bigger sample → the observed average gets closer to the true average.
- This is why large samples give reliable estimates of population **parameters**.
- The law says nothing about any single trial. Even after many heads in a row, the next flip is still 50/50.
