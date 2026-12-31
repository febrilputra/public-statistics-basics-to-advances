# Lesson 18.4 - The Law of Large Numbers and the Central Limit Theorem

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Appendices A–F (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 18 - Mathematical and Python Prerequisites

## The big picture: two different promises about the sample mean

- Lessons 8.3 and 8.4 introduced these two theorems.
- This lesson puts them side by side, because they are often mixed up.

**1. Law of large numbers (LLN): where the mean goes.**

- For independent observations from the same distribution with mean $\mu$, the sample mean $\bar x_n$ gets closer and closer to $\mu$ as $n$ grows.
- It is the reason a long-run average, a simulation estimate (Lesson 15.5) or a casino's profit is predictable.

**Why it is true.** The variance of the mean goes to 0. Chebyshev's theorem (Lesson 9.6) turns this into a chance. It says that at most $1/k^2$ of any distribution lies $k$ or more SDs away from its mean:

$$P(\lvert \bar x_n - \mu\rvert \ge k \times \text{SD}) \le \frac{1}{k^2}.$$

*Step 1. Put in the SD of the mean.* It is $\sigma/\sqrt n$ (Lesson 18.3). Call the distance $c$:

$$c = k\,\frac{\sigma}{\sqrt n} \quad\Rightarrow\quad k = \frac{c\sqrt n}{\sigma}.$$

*Step 2. Put this $k$ into the limit.*

$$\boxed{P(\lvert \bar x_n - \mu\rvert \ge c) \le \frac{\sigma^2}{n\,c^2}}$$

- The right side goes to 0 as $n$ grows, however small $c$ is. That is the law of large numbers.
- With $\sigma = 2$, $c = 0.2$ and $n = 1000$, the limit is $4/(1000 \times 0.04) = 0.10$. With $n = 10{,}000$ it is 0.01. The real chances are much smaller, because Chebyshev is a very careful limit.

**2. Central limit theorem (CLT): the shape of the error.** For independent observations with mean $\mu$ and a finite, non-zero SD $\sigma$:

$$\frac{\bar X - \mu}{\sigma/\sqrt n} \;\approx\; N(0, 1) \quad \text{for large } n$$

- The **distribution of the sample mean** becomes approximately normal, centred at $\mu$, with standard deviation $\sigma/\sqrt n$ (Lesson 18.3).
- This is what justifies z- and t-based intervals and tests for means even when the raw data aren't normal.

**Why a bell shape?** The full proof is beyond this course, but dice show the idea. There are more ways to get a middle total than an extreme one:

| Dice | Extreme total | Middle total |
|---:|---|---|
| 1 | 1: 1 way of 6 | 3: 1 way of 6 |
| 2 | 2: 1 way of 36 | 7: 6 ways of 36 |
| 3 | 3: 1 way of 216 | 10: 27 ways of 216 |

For an extreme total, every die must be extreme. For a middle total, high and low values cancel, and that can happen in many ways. One die is flat, two dice give a triangle, and three already look like a bell. The same cancelling happens with any distribution that has a finite SD.

![Four panels for exponential waiting times with mean 2. LLN: three running means that wander at first and then settle on the dashed line at 2. CLT n = 1: a histogram that is strongly right-skewed. CLT n = 5: the histogram of means is less skewed, with a normal curve of SD 0.89 overlaid. CLT n = 30: the histogram of means is close to the normal curve with SD 0.37](../figures/lln_and_clt.png)

- Left: three running means start far apart and settle on 2 (the LLN).
- Right three panels: averaging 1, 5 and 30 skewed waiting times.
- The distribution of the **mean** narrows like $2/\sqrt n$ and looks more normal as $n$ grows (the CLT).

**How fast the lopsided shape disappears.** Skewness measures how lopsided a distribution is. It is the average cubed deviation, in units of the SD:

$$\text{skew}(X) = \frac{E\big((X - \mu)^3\big)}{\sigma^3}.$$

*Step 1. Add $n$ independent values.* For independent values the average cubed deviations add, just like variances. The sum has $n$ times the top, and its SD is $\sqrt n\,\sigma$:

$$\text{skew}(\text{sum}) = \frac{n\,E\big((X - \mu)^3\big)}{(\sqrt n\,\sigma)^3}.$$

*Step 2. Simplify.* $(\sqrt n)^3 = n\sqrt n$, so one $n$ cancels:

$$\boxed{\text{skew}(\text{sum}) = \frac{\text{skew}(X)}{\sqrt n}}$$

Dividing the sum by $n$ to get the mean changes the units, not the shape, so the mean has the same skewness. The exponential distribution has skewness 2 (a known value we take without proof), which gives $2/\sqrt n$. A normal curve has skewness 0, and that is where it goes.

**3. What the theorems do NOT say.**

- They say nothing about the **raw data** becoming normal. Individual waiting times stay skewed forever.
- There is **no magic $n = 30$**. How large $n$ must be depends on how skewed or heavy-tailed the data are. Mild skew may need 10, extreme skew or outliers may need hundreds.
- They need **independence** (or limited dependence). Clustered or time-series data need more care.
- The simulation in the figure uses the **known** $\sigma = 2$. Replacing $\sigma$ with the sample SD $s$ is what leads to the t distribution (Lesson 9.3).

---

## Goal

State the LLN and the CLT, tell them apart, and compute the SD of a sample mean.

## Formulas

$$\bar X_n \to \mu \quad \text{(LLN)}, \qquad \bar X \approx N\!\left(\mu,\ \frac{\sigma}{\sqrt n}\right) \quad \text{(CLT, large } n)$$

---

## Example

- Waiting times follow an exponential distribution with mean $\mu = 2$ minutes and SD $\sigma = 2$ minutes.
- The distribution is strongly right-skewed (skewness 2).

**Step 1: the SD of the mean for several $n$.**

| $n$ | SD of $\bar x$ = $2/\sqrt n$ | Skewness of $\bar x$ = $2/\sqrt n$ |
|---:|---:|---:|
| 1 | 2.00 | 2.00 (very skewed) |
| 5 | 0.89 | 0.89 |
| 30 | 0.37 | 0.37 (mild) |
| 100 | 0.20 | 0.20 |

(For exponential data the skewness of the mean also shrinks like $2/\sqrt n$.)

**Step 2: a probability using the CLT.** For $n = 30$, what is $P(\bar x > 2.5)$?
$$z = \frac{2.5 - 2}{0.365} = 1.37$$

$$P(Z > 1.37) = 0.085$$

The 0.365 is the SD of the mean, $2/\sqrt{30} = 2/5.477$. The z-table gives 0.915 to the left of 1.37, and $1 - 0.915 = 0.085$.

- So about 8.5% of samples of 30 waiting times would average more than 2.5 minutes.
- Because a little skew remains at $n = 30$, the exact value is slightly different (about 0.09).
- That's the "approximately" in the CLT.

**Step 3: the LLN in action.**

- Each running mean in the left panel wanders a lot for the first 10–20 observations.
- It then stays within a few tenths of 2 after about 1,000.

---

## Doing it in Excel

`=2/SQRT(30)` → 0.365. `=1-NORM.DIST(2.5, 2, 2/SQRT(30), TRUE)` → 0.085. To see the CLT, fill 30 columns with `=-2*LN(RAND())` (exponential, mean 2), average each row, and make a histogram of the averages.

---

## Your turn

- For the same waiting times, what is the SD of the mean of $n = 100$ observations?
- Roughly what range covers the middle 95% of such means?

**Answer:**

- $2/\sqrt{100} = 0.2$
- By the CLT, about 95% of means fall within $2 \pm 1.96(0.2)$, i.e. between **1.61 and 2.39** minutes.

The 1.96 is the z-value with 95% of the normal curve between $-1.96$ and $+1.96$ (Lesson 9.2). $1.96 \times 0.2 = 0.392$, so the ends are $2 - 0.392 = 1.608$ and $2 + 0.392 = 2.392$.

---

## Key takeaways

- LLN: the sample mean settles at $\mu$ as $n$ grows.
- CLT: the sample mean's distribution is approximately normal with SD $\sigma/\sqrt n$.
- Neither makes the raw data normal, and there is no universal "$n = 30$" rule.
- Both need independent observations. Skewed or heavy-tailed data need larger $n$.
- Replacing the unknown $\sigma$ with $s$ leads to the t distribution.
