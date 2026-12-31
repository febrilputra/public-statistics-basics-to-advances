# Lesson 8.5 - The Standard Error of the Mean

> **Video:** [Standard Error of the Mean](https://www.youtube.com/watch?v=UuHqq09nTAk) by The Organic Chemistry Tutor
> **Chapter:** [8 - Normal Probability Distributions](https://www.video-tutor.net/normal-probability-distributions.html)

## Formula

The **standard error of the mean (SE)** is the standard deviation of the sampling distribution of $\bar x$.

It measures how much sample means vary from sample to sample.

| You know | Standard error |
|---|---|
| The **sample** SD $s$ | $\text{SE} = \dfrac{s}{\sqrt n}$ |
| The **population** SD $\sigma$ | $\sigma_{\bar x} = \dfrac{\sigma}{\sqrt n}$ |

- Lesson 8.4 derives $\sigma/\sqrt n$: the variance of a mean of $n$ independent values is $\sigma^2/n$, and the standard deviation is the square root of that.
- In practice $\sigma$ is almost never known. The sample SD $s$ is our best estimate of it, so we put $s$ in its place. The result is an **estimated** standard error.

---

## Example 1 - from sample data

The ages of 5 randomly selected college students are 18, 21, 19, 20, 26.

**(a) Sample standard deviation**

Mean: $\bar x = \dfrac{\sum x}{n} = \dfrac{104}{5} = 20.8$

| $x$ | $x - 20.8$ | squared |
|---:|---:|---:|
| 18 | −2.8 | 7.84 |
| 21 | 0.2 | 0.04 |
| 19 | −1.8 | 3.24 |
| 20 | −0.8 | 0.64 |
| 26 | 5.2 | 27.04 |
| **Sum** | | **38.80** |

$$s = \sqrt{\frac{\sum (x - \bar x)^2}{n - 1}} = \sqrt{\frac{38.8}{5 - 1}} = \sqrt{9.7} \approx 3.114$$

**(b) Standard error**
$$\text{SE} = \frac{s}{\sqrt n} = \frac{3.114}{\sqrt5} \approx 1.393$$

**What it tells you:** if you asked 5 other students, and 5 others again, the mean age would typically move by about 1.4 years. One single age typically lies about 3.1 years from the mean.

---

## Example 2 - from the population SD

At a university, student ages have mean 20.5 and **population** SD $\sigma = 0.8$.

**(a) Samples of $n = 25$**
$$\sigma_{\bar x} = \frac{\sigma}{\sqrt n} = \frac{0.8}{\sqrt{25}} = \frac{0.8}{5} = 0.16$$

**(b) Samples of $n = 100$**
$$\sigma_{\bar x} = \frac{\sigma}{\sqrt n} = \frac{0.8}{\sqrt{100}} = \frac{0.8}{10} = 0.08$$

**Quadrupling $n$ halves the standard error**, because $\sqrt 4 = 2$.

For any $n$:

$$\frac{\sigma}{\sqrt{4n}} = \frac{\sigma}{\sqrt4\,\sqrt n} = \frac12 \cdot \frac{\sigma}{\sqrt n}.$$

---

## Check it on a tiny population

The formula is easy to test when the population is so small that we can list **every** sample. Take the population 2, 4, 6. Its mean is $\mu = 4$ and its variance is

$$\sigma^2 = \frac{(2 - 4)^2 + (4 - 4)^2 + (6 - 4)^2}{3} = \frac83 \approx 2.667, \qquad \sigma \approx 1.633.$$

Draw $n = 2$ values, one after the other, and put the first one back before the second draw. There are $3 \times 3 = 9$ equally likely samples. Their means are

| | second 2 | second 4 | second 6 |
|---|---:|---:|---:|
| **first 2** | 2 | 3 | 4 |
| **first 4** | 3 | 4 | 5 |
| **first 6** | 4 | 5 | 6 |

**Nine samples from 2, 4, 6.** The formula predicts the spread of these nine means:

$$\sigma_{\bar x} = \frac{\sigma}{\sqrt n} = \frac{1.633}{\sqrt2} \approx 1.155.$$

*Step 1. Find the mean of the nine means.* It equals $\mu$:

$$\mu_{\bar x} = \frac{2 + 3 + 4 + 3 + 4 + 5 + 4 + 5 + 6}{9} = \frac{36}{9} = 4.$$

*Step 2. Add the squared distances from 4.* The mean 2 and the mean 6 give 4 each, the two 3s and the two 5s give 1 each, the three 4s give 0:

$$4 + 4 + 1 + 1 + 1 + 1 + 0 + 0 + 0 = 12.$$

*Step 3. Divide by 9 and take the square root.*

$$\boxed{\sigma_{\bar x} = \sqrt{\frac{12}{9}} \approx 1.155}$$

This is exactly what the formula predicts.

**Why $s$ divides by $n - 1$.** The same nine samples show it. For a sample of two values $a$ and $b$, dividing by $n - 1 = 1$ gives $s^2 = \dfrac{(a - b)^2}{2}$ (each value lies $\frac{a - b}{2}$ from the mean, and two such squares add up to this).

| Sample | $s^2$ with $n - 1$ | how many samples |
|---|---:|---:|
| both values equal | 0 | 3 |
| values 2 apart | 2 | 4 |
| values 4 apart | 8 | 2 |

- The average is $\dfrac{3(0) + 4(2) + 2(8)}{9} = \dfrac{24}{9} = 2.667$, exactly the true $\sigma^2$.
- Dividing by $n = 2$ would give half of that, 1.333, which is too small.
- Reason: $\bar x$ is computed from the same sample, so it always sits in the middle of the sample. The distances to $\bar x$ are a little smaller than the distances to the true $\mu$. Dividing by $n - 1$ corrects for this.

---

## What it looks like

Plot the means of many samples to get the **sampling distribution of the mean**, a bell curve centered at $\mu$.

- With $n = 25$ it is wider and shorter.
- With $n = 50$ (or 100) it is **narrower and taller**.

- A smaller SE means the sample means cluster more tightly around $\mu$.
- So any one sample mean is a **more accurate** estimate.

![Five ages with s and SE bars, and sampling distributions for n = 25 and n = 100](../figures/standard_error.png)

- Left: the SD describes how spread out the five ages are, while the SE describes how much the mean of five ages would vary.
- Right: going from n = 25 to n = 100 halves the SE, so the curve of sample means gets twice as narrow.

---

## Key takeaways

- SE = SD ÷ $\sqrt n$. Use $s$ from a sample or $\sigma$ from the population.
- The SD describes spread among **individual values**. The SE describes spread among **sample means**.
- SE ∝ $1/\sqrt n$: a larger sample gives a smaller SE and a more precise estimate.
- (The sign ∝ means "is proportional to": the SE is a fixed number times $1/\sqrt n$.)
