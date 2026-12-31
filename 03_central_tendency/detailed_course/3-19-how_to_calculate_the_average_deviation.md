# Lesson 3.19 - How to Calculate the Average Deviation

> **Video:** [How To Calculate the Average Deviation](https://www.youtube.com/watch?v=VoZYDR8GFpk) by The Organic Chemistry Tutor
> **Chapter:** [3 - Central Tendency](https://www.video-tutor.net/central-tendency-and-variation.html)

## Formula

The **average deviation** (signed, with **no** absolute value) is

$$A = \frac{\sum (x - \bar x)}{n}$$

Compare it with the **mean absolute deviation** (Lesson 3.18), which uses $|x - \bar x|$.

---

## Example

Data: 8, 12, 15, 18, 19, 23, 31

**Mean:** $\bar x = \dfrac{\sum x}{n} = \dfrac{126}{7} = 18$

**Deviations:**

| $x$ | 8 | 12 | 15 | 18 | 19 | 23 | 31 |
|---|---:|---:|---:|---:|---:|---:|---:|
| $x - 18$ | −10 | −6 | −3 | 0 | 1 | 5 | 13 |

$$A = \frac{\sum (x - \bar x)}{n} = \frac{-10 - 6 - 3 + 0 + 1 + 5 + 13}{7} = \frac{0}{7} = 0$$

The positives and negatives cancel:

- $-6$ with $1 + 5$
- $-10 - 3 = -13$ with $+13$

---

## Why is it always zero?

$$\sum (x - \bar x) = \sum x - n\bar x = \sum x - \sum x = 0$$

**The same line, slowly.** We start from the sum of all the deviations:

$$\sum (x - \bar x) = (x_1 - \bar x) + (x_2 - \bar x) + \dots + (x_n - \bar x)$$

*Step 1. Sort the terms.* Put all the $x$ values together and all the $\bar x$ together:

$$\sum (x - \bar x) = (x_1 + x_2 + \dots + x_n) - (\bar x + \bar x + \dots + \bar x)$$

*Step 2. Count the $\bar x$.* There are $n$ of them, one for each value:

$$\sum (x - \bar x) = \sum x - n\,\bar x$$

*Step 3. Use the definition of the mean.* From $\bar x = \dfrac{\sum x}{n}$ we get $n\,\bar x = \sum x$:

$$\boxed{\sum (x - \bar x) = \sum x - \sum x = 0}$$

**Only the mean does this.** Measure from another number $c$, and the sum is $\sum x - n\,c = n(\bar x - c)$. In the example with $c = 15$: $126 - 7(15) = 21$, which is $7(18 - 15)$ and not 0 ✓

**With a rounded mean** the sum is not exactly 0. For 1, 2, 2 the mean is $\dfrac53 \approx 1.67$. The deviations $-0.67 + 0.33 + 0.33$ add to $-0.01$. That is rounding, not a mistake.

This holds for **every** data set: the mean is exactly the balance point of the data. So the signed average deviation **cannot** measure spread, which is why statistics uses:

- the **mean absolute deviation**, which uses absolute values, and
- the **variance / standard deviation**, which square the deviations.

![Signed deviations as arrows to the left and right of the mean, balancing on a beam](../figures/deviations_cancel.png)

- The leftward pulls (-10, -6, -3) add to -19 and the rightward pulls (+1, +5, +13) add to +19.
- So the signed deviations always total zero.
- The mean is the point where the data balance.

---

## Key takeaways

- Average (signed) deviation = $\sum (x - \bar x)/n$, and it is **always 0**.
- It is a useful check: if your deviations don't add to 0, the mean is wrong.
- To measure spread, use the MAD or the standard deviation instead.
