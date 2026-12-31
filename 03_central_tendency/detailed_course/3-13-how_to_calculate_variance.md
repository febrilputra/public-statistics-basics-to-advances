# Lesson 3.13 - How to Calculate Variance

> **Video:** [How To Calculate Variance](https://www.youtube.com/watch?v=deIQeQzPK08) by The Organic Chemistry Tutor
> **Chapter:** [3 - Central Tendency](https://www.video-tutor.net/central-tendency-and-variation.html)

## Formula (sample variance)

$$s^2 = \frac{\sum (x - \bar x)^2}{n - 1}$$

The variance is the **square of the standard deviation**, so it is the same calculation without the final square root.

- $x - \bar x$ is the **deviation**: how far a value lies from the mean, with its sign.
- We square because the plain deviations always add up to 0 (Lesson 3.19).
- For a whole **population** you use $\mu$ and divide by $N$: $\sigma^2 = \dfrac{\sum (x - \mu)^2}{N}$.

---

## Example 1

Data: 6, 9, 14, 10, 5, 8, 11 → sorted: 5, 6, 8, 9, 10, 11, 14 ($n = 7$)

**Mean:** $\bar x = \dfrac{\sum x}{n} = \dfrac{63}{7} = 9$

| $x$ | $x - \bar x$ | $(x - \bar x)^2$ |
|---:|---:|---:|
| 5 | −4 | 16 |
| 6 | −3 | 9 |
| 8 | −1 | 1 |
| 9 | 0 | 0 |
| 10 | 1 | 1 |
| 11 | 2 | 4 |
| 14 | 5 | 25 |
| **Sum** | 0 | **56** |

$$s^2 = \frac{\sum (x - \bar x)^2}{n - 1} = \frac{56}{7 - 1} = \frac{56}{6} \approx 9.33$$

- The standard deviation of the same data is the root: $s = \sqrt{9.33} \approx 3.06$.
- If the data is in cm, then $s^2 = 9.33\ \text{cm}^2$ and $s = 3.06\ \text{cm}$. That is why you usually **report** the standard deviation: it has the unit of the data. The variance is easier to **calculate** with, because it has no root.

---

## What variance tells you

- Variance measures **spread**: how far the data lies from the mean.
- A **larger variance means the data is more spread out**.

### Example 2 - same mean, different spread

| Data set 1 | Data set 2 |
|---|---|
| 6, 7, 8, 9, 10 | 4, 6, 8, 10, 12 |
| mean = 40/5 = **8** | mean = 40/5 = **8** |

- On a number line, both sets are centered at 8.
- Set 1 runs from 6 to 10, while set 2 is more spread out, from 4 to 12.

```
Set 1:          •  •  •  •  •
Set 2:    •     •     •     •     •
       ---+--+--+--+--+--+--+--+--+---
          4  5  6  7  8  9 10 11 12
```

**Set 1:**
$$s^2 = \frac{\sum (x - \bar x)^2}{n - 1} = \frac{2^2 + 1^2 + 0^2 + 1^2 + 2^2}{5 - 1} = \frac{10}{4} = 2.5$$

**Set 2:**
$$s^2 = \frac{\sum (x - \bar x)^2}{n - 1} = \frac{4^2 + 2^2 + 0^2 + 2^2 + 4^2}{5 - 1} = \frac{40}{4} = 10$$

Set 2's variance is four times larger, because its points sit farther from the mean.

![Squared deviations drawn as squares for two data sets with the same mean](../figures/variance_as_squares.png)

- Each squared deviation is drawn as an actual square with side |x - 8|.
- Doubling the distances in Set 2 makes every square four times bigger, so the variance rises from 2.5 to 10.

**The general rule.** Multiply every distance from the mean by a number $k$. Each square gets the factor $k^2$, because $(k\,d)^2 = k^2 d^2$. So the variance is multiplied by $k^2$ and the standard deviation by $k$. Here $k = 2$: the variance goes from 2.5 to $4 \times 2.5 = 10$ ✓, and the standard deviation doubles from 1.58 to 3.16.

---

## Where the $n - 1$ comes from

Lesson 3.11 shows the idea and tests it on a small example. Here is the reason in general. You can skip it at first reading. It uses two facts from Lesson 18.3:

- On average, $(x - \mu)^2$ is $\sigma^2$. That is the definition of the population variance.
- On average, $(\bar x - \mu)^2$ is $\dfrac{\sigma^2}{n}$, when the values are drawn independently.

**Why divide by n - 1.** Compare each value with $\mu$ by going through $\bar x$:

$$x - \mu = (x - \bar x) + (\bar x - \mu)$$

*Step 1. Square both sides.* Use $(p + q)^2 = p^2 + 2pq + q^2$:

$$(x - \mu)^2 = (x - \bar x)^2 + 2(x - \bar x)(\bar x - \mu) + (\bar x - \mu)^2$$

*Step 2. Add over all $n$ values.* The factor $(\bar x - \mu)$ is the same for every value, so it comes out of the sum:

$$\sum (x - \mu)^2 = \sum (x - \bar x)^2 + 2(\bar x - \mu)\sum (x - \bar x) + n(\bar x - \mu)^2$$

*Step 3. Drop the middle term.* The deviations add up to 0, $\sum (x - \bar x) = 0$:

$$\sum (x - \mu)^2 = \sum (x - \bar x)^2 + n(\bar x - \mu)^2$$

*Step 4. Leave the sum around $\bar x$ alone.* You see that it is always smaller than the sum around $\mu$, or equal to it:

$$\sum (x - \bar x)^2 = \sum (x - \mu)^2 - n(\bar x - \mu)^2$$

*Step 5. Take the average over many samples.* The first sum has $n$ terms that are $\sigma^2$ on average. The last term is $n \times \dfrac{\sigma^2}{n} = \sigma^2$ on average:

$$\text{average of } \sum (x - \bar x)^2 = n\sigma^2 - \sigma^2 = (n - 1)\,\sigma^2$$

*Step 6. Divide by $n - 1$.*

$$\boxed{\text{average of } \frac{\sum (x - \bar x)^2}{n - 1} = \sigma^2}$$

So with $n - 1$ the sample variance is right on average. With $n$ it would be too small by the factor $\dfrac{n - 1}{n}$, which is 0.8 for $n = 5$.

Check Step 3 with Example 2, Set 1 (6, 7, 8, 9, 10), and suppose $\mu = 9$. Left side: $9 + 4 + 1 + 0 + 1 = 15$. Right side: $10 + 5(8 - 9)^2 = 15$ ✓

---

## Key takeaways

- Sample variance: square each deviation, add them, divide by $n - 1$.
- Variance = SD². Its units are the **square** of the data's units.
- Two data sets can have the **same mean** but **very different variances**.
