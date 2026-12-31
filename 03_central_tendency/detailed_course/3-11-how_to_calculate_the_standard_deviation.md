# Lesson 3.11 - How to Calculate the Standard Deviation

> **Video:** [How To Calculate The Standard Deviation](https://www.youtube.com/watch?v=IaTFpp-uzp0) by The Organic Chemistry Tutor
> **Chapter:** [3 - Central Tendency](https://www.video-tutor.net/central-tendency-and-variation.html)

## Formula (sample standard deviation)

$$s = \sqrt{\frac{\sum (x - \bar x)^2}{n - 1}}$$

## Steps

1. Find the **mean** $\bar x$.
2. For each value, find the **deviation** $x - \bar x$.
3. **Square** each deviation. The sign stops mattering, so you can use the distance from the mean.
4. **Add** the squared deviations.
5. **Divide** by $n - 1$.
6. Take the **square root**.

**Why square, and why the root at the end?**

- The deviations have signs, and they always add up to 0 (Lesson 3.19). So their plain average tells you nothing.
- Squaring removes the signs. It also gives large deviations more weight: a distance of 4 counts 16, a distance of 2 counts only 4.
- Squaring also changes the unit. Points become "points squared". The square root brings the unit back to points.

The step "divide by $n - 1$" is explained at the end of this lesson.

---

## Example 1 - five values

Data: 82, 93, 98, 89, 88

**Mean:** $\bar x = \dfrac{\sum x}{n} = \dfrac{450}{5} = 90$

| $x$ | $x - \bar x$ | $(x - \bar x)^2$ |
|---:|---:|---:|
| 82 | −8 | 64 |
| 93 | 3 | 9 |
| 98 | 8 | 64 |
| 89 | −1 | 1 |
| 88 | −2 | 4 |
| **Sum** | 0 | **142** |

$$s = \sqrt{\frac{\sum (x - \bar x)^2}{n - 1}} = \sqrt{\frac{142}{5 - 1}} = \sqrt{35.5} \approx 5.958$$

![Deviations from the mean drawn as arrows, with the mean plus-or-minus one standard deviation band](../figures/standard_deviation_deviations.png)

- Each arrow is one deviation from the mean of 90.
- Squaring them (64, 9, 64, 1, 4) and adding gives 142.
- Dividing by n - 1 = 4 and taking the square root gives s = 5.96.
- The green band shows mean +- s.

**The same steps, line by line.** We start from the formula:

$$s = \sqrt{\frac{\sum (x - \bar x)^2}{n - 1}}$$

*Step 1. Put in the deviations.*

$$s = \sqrt{\frac{(-8)^2 + 3^2 + 8^2 + (-1)^2 + (-2)^2}{5 - 1}}$$

*Step 2. Square them.* A negative number squared is positive, $(-8)^2 = 64$:

$$s = \sqrt{\frac{64 + 9 + 64 + 1 + 4}{4}}$$

*Step 3. Add and divide.* This number is the variance (Lesson 3.13):

$$s = \sqrt{\frac{142}{4}} = \sqrt{35.5}$$

*Step 4. Take the root.*

$$\boxed{s \approx 5.96}$$

**What 5.96 means.** A typical score lies about 6 points away from the mean of 90. The band $90 \pm 5.96$ runs from 84.0 to 96.0. It contains 93, 89 and 88, but not 82 and 98.

---

## Example 2 - ten values

Data: 76, 84, 69, 92, 58, 89, 73, 97, 85, 77

**Mean:** $\bar x = \dfrac{\sum x}{n} = \dfrac{800}{10} = 80$

**Shortcut:** squaring removes the sign, so just write how far each value is from 80.

| $x$ | Distance from 80 | Squared |
|---:|---:|---:|
| 76 | 4 | 16 |
| 84 | 4 | 16 |
| 69 | 11 | 121 |
| 92 | 12 | 144 |
| 58 | 22 | 484 |
| 89 | 9 | 81 |
| 73 | 7 | 49 |
| 97 | 17 | 289 |
| 85 | 5 | 25 |
| 77 | 3 | 9 |
| **Sum** | | **1234** |

$$s = \sqrt{\frac{\sum (x - \bar x)^2}{n - 1}} = \sqrt{\frac{1234}{10 - 1}} = \sqrt{137.11} \approx 11.709$$

---

## Why a sample divides by $n - 1$

**The problem.** We want the spread around the true mean $\mu$ of the population. But we do not know $\mu$, so we measure the distances from $\bar x$ instead. And $\bar x$ always lies in the middle of **our** values. So these distances are a little too small.

See it in Example 1. Around its own mean 90, the sum of squares is 142. Around any other number it is larger. Take 91:

$$(82 - 91)^2 + (93 - 91)^2 + (98 - 91)^2 + (89 - 91)^2 + (88 - 91)^2 = 81 + 4 + 49 + 4 + 9 = 147$$

If the true mean is 91, the correct sum is 147, and we only found 142. To repair the sum that is too small, we divide by a smaller number: $n - 1$ instead of $n$.

**Is $n - 1$ exactly right?** We test it on a population that we know completely: 2, 4, 6. Its mean is $\mu = 4$ and its variance is

$$\sigma^2 = \frac{\sum (x - \mu)^2}{N} = \frac{4 + 0 + 4}{3} = \frac83 \approx 2.67.$$

Draw two values, putting the first one back before you draw again. There are $3 \times 3 = 9$ possible samples:

| Samples | $\bar x$ | $\sum (x - \bar x)^2$ | divided by $n = 2$ | divided by $n - 1 = 1$ |
|---|---|---:|---:|---:|
| (2, 2), (4, 4), (6, 6) | 2, 4, 6 | 0 | 0 | 0 |
| (2, 4), (4, 2), (4, 6), (6, 4) | 3, 3, 5, 5 | $1 + 1 = 2$ | 1 | 2 |
| (2, 6), (6, 2) | 4, 4 | $4 + 4 = 8$ | 4 | 8 |

Now take the average over all nine samples:

- Dividing by $n$: $\dfrac{3(0) + 4(1) + 2(4)}{9} = \dfrac{12}{9} \approx 1.33$. That is only half of the true 2.67.
- Dividing by $n - 1$: $\dfrac{3(0) + 4(2) + 2(8)}{9} = \dfrac{24}{9} = \dfrac83 \approx 2.67$. That is exactly the true variance ✓

Lesson 3.13 shows that this works for every population.

**Another way to say it.** The deviations add up to 0. If you know $n - 1$ of them, the last one is fixed. So only $n - 1$ deviations are free to vary. This number is called the **degrees of freedom**.

**When do you divide by $N$?** When your data is the **whole** population. Then the mean you compute is the true $\mu$, and there is nothing to repair. If the five scores of Example 1 are the complete class:

$$\sigma = \sqrt{\frac{\sum (x - \mu)^2}{N}} = \sqrt{\frac{142}{5}} = \sqrt{28.4} \approx 5.33$$

For large $n$ the difference is tiny: dividing by 999 or by 1,000 gives nearly the same result.

---

## Key takeaways

- Standard deviation measures the **typical distance of the data from the mean**.
- The sample version divides by **$n - 1$**. The population version ($\sigma$) divides by $N$ and uses $\mu$.
- Check: the deviations $x - \bar x$ always add up to **0**.
