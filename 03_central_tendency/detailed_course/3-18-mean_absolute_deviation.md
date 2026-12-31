# Lesson 3.18 - Mean Absolute Deviation

> **Video:** [Mean Absolute Deviation](https://www.youtube.com/watch?v=K4heM9mSrw0) by The Organic Chemistry Tutor
> **Chapter:** [3 - Central Tendency](https://www.video-tutor.net/central-tendency-and-variation.html)

## Idea

The **mean absolute deviation (MAD)** is the **average distance** of the data values from the mean.

$$\text{MAD} = \frac{\sum |x - \bar x|}{n}$$

## Steps

1. Find the mean $\bar x$.
2. Find each deviation $x - \bar x$.
3. Take **absolute values**, so all distances are positive.
4. Add them and divide by $n$.

**Reminder:** the absolute value $|\ |$ is the size of a number without its sign. $|-10| = 10$ and $|12| = 12$. On the number line, $|x - \bar x|$ is the distance between $x$ and $\bar x$.

---

## Example 1 - with a table

Data: 7, 11, 14, 19, 22, 29

**Mean:** $\bar x = \dfrac{\sum x}{n} = \dfrac{102}{6} = 17$

| $x$ | $x - \bar x$ | $\lvert x - \bar x \rvert$ |
|---:|---:|---:|
| 7 | −10 | 10 |
| 11 | −6 | 6 |
| 14 | −3 | 3 |
| 19 | 2 | 2 |
| 22 | 5 | 5 |
| 29 | 12 | 12 |
| **Sum** | 0 | **38** |

$$\text{MAD} = \frac{\sum |x - \bar x|}{n} = \frac{38}{6} = 6\tfrac{1}{3} \approx 6.33$$

---

## Example 2 - directly with the formula

Data: 5, 9, 12, 16, 18

**Mean:** $\bar x = \dfrac{\sum x}{n} = \dfrac{60}{5} = 12$

$$\text{MAD} = \frac{\sum |x - \bar x|}{n} = \frac{|5-12| + |9-12| + |12-12| + |16-12| + |18-12|}{5}$$

$$\text{MAD} = \frac{7 + 3 + 0 + 4 + 6}{5} = \frac{20}{5} = 4$$

![Distances of each value from the mean drawn as bars](../figures/mean_absolute_deviation.png)

- Each bar is the distance of one value from the mean of 12.
- The mean absolute deviation is the average bar length, (7 + 3 + 0 + 4 + 6)/5 = 4.

### What it means

Each absolute deviation is a distance from the mean 12 on the number line:

| Value | 5 | 9 | 12 | 16 | 18 |
|---|---:|---:|---:|---:|---:|
| Distance from 12 | 7 | 3 | 0 | 4 | 6 |

- The MAD is the average of these five distances: $(7 + 3 + 0 + 4 + 6)/5 = 4$.
- On average, each value is **4 units** from the mean.

---

## MAD and standard deviation side by side

Both measure a typical distance from the mean. For the data of Example 2 the distances are 7, 3, 0, 4, 6. The MAD takes their ordinary average. The standard deviation squares first and takes the root at the end:

$$\text{MAD} = \frac{7 + 3 + 0 + 4 + 6}{5} = \frac{20}{5} = 4$$

$$\text{SD} = \sqrt{\frac{\sum (x - \bar x)^2}{n}} = \sqrt{\frac{49 + 9 + 0 + 16 + 36}{5}} = \sqrt{\frac{110}{5}} = \sqrt{22} \approx 4.69$$

- We divide by $n$ in both, so that the comparison is fair. As a sample, $s = \sqrt{\dfrac{110}{4}} \approx 5.24$ (Lesson 3.11).
- The standard deviation is never smaller than the MAD. Reason: it is the root mean square of the distances and the MAD is their arithmetic mean, and $A \le R$ for all lists of numbers (Lesson 3.7).
- Squaring gives the large distances, 7 and 6, more weight. So one extreme value raises the standard deviation more than the MAD.

---

## Key takeaways

- MAD = average of the **absolute** deviations from the mean.
- Absolute values are needed because the plain deviations always add up to **zero** (see Lesson 3.19).
- MAD is easier to interpret than the standard deviation (no squaring), but the SD is used more often in later statistics.
