# Lesson 3.15 - Standard Deviation of Grouped Data

> **Video:** [How To Calculate The Standard Deviation of Grouped Data](https://www.youtube.com/watch?v=x6Pnf57wRAs) by The Organic Chemistry Tutor
> **Chapter:** [3 - Central Tendency](https://www.video-tutor.net/central-tendency-and-variation.html)

## Formulas

For grouped data, each class is represented by its **midpoint** $m$ and counted $f$ times:

$$\bar x \approx \frac{\sum f\,m}{\sum f}, \qquad s \approx \sqrt{\frac{\sum f\,(m - \bar x)^2}{n - 1}}, \qquad n = \sum f$$

This is the ordinary sample SD formula, with each midpoint repeated $f$ times.

**Why the $f$ is there.** Three students in the class 50-59 are all replaced by 54.5. In the ordinary formula you would add the same square three times:

$$(54.5 - \bar x)^2 + (54.5 - \bar x)^2 + (54.5 - \bar x)^2 = 3\,(54.5 - \bar x)^2 = f\,(m - \bar x)^2$$

- The $f$ stands **outside** the square. You square first and then multiply by $f$.
- $n$ is the number of **students**, $\sum f$, and not the number of classes. In the example below $n - 1 = 36$, not 4.
- Why $n - 1$ and not $n$: see Lesson 3.11.

## Steps

1. Midpoint of each class: $m = (\text{lower} + \text{upper})/2$.
2. Multiply $f \cdot m$, then compute $\bar x = \sum fm / \sum f$.
3. For each class: the deviation $m - \bar x$, its square, then $f \cdot (m - \bar x)^2$.
4. Add the last column, divide by $n - 1$, and take the square root.

---

## Example - exam scores (whole numbers)

The scores are whole numbers, so a value like 69.5 can't occur and the classes don't overlap.

| Score | $f$ | $m$ | $f\,m$ | $m - \bar x$ | $(m - \bar x)^2$ | $f\,(m - \bar x)^2$ |
|---|---:|---:|---:|---:|---:|---:|
| 50-59 (F) | 3 | 54.5 | 163.5 | −24.7 | 610.09 | 1830.27 |
| 60-69 (D) | 5 | 64.5 | 322.5 | −14.7 | 216.09 | 1080.45 |
| 70-79 (C) | 9 | 74.5 | 670.5 | −4.7 | 22.09 | 198.81 |
| 80-89 (B) | 12 | 84.5 | 1014.0 | 5.3 | 28.09 | 337.08 |
| 90-100 (A) | 8 | 95.0 | 760.0 | 15.8 | 249.64 | 1997.12 |
| **Total** | **37** | | **2930.5** | | | **5443.73** |

How the first row is filled in, from left to right:

- $m = \dfrac{50 + 59}{2} = 54.5$
- $f\,m = 3 \times 54.5 = 163.5$
- $m - \bar x = 54.5 - 79.2 = -24.7$. You need $\bar x$ for this, so finish the $f\,m$ column and the mean below first.
- $(m - \bar x)^2 = (-24.7)^2 = 610.09$
- $f\,(m - \bar x)^2 = 3 \times 610.09 = 1830.27$

**Mean:**
$$\bar x = \frac{\sum f m}{\sum f} = \frac{2930.5}{37} \approx 79.2$$

This makes sense, since most students scored between 70 and 89.

**Standard deviation:**
$$s = \sqrt{\frac{\sum f (m - \bar x)^2}{n - 1}} = \sqrt{\frac{5443.73}{37 - 1}} = \sqrt{151.21} \approx 12.3$$

(The deviations above use the rounded mean 79.2. Using the unrounded mean changes the answer only in later decimals.)

**What 12.3 means.** A typical score lies about 12 points away from the mean. The band $\bar x \pm s$ runs from $79.2 - 12.3 = 66.9$ to $79.2 + 12.3 = 91.5$. The variance is the number under the root, $s^2 \approx 151.2$.

![Histogram of grouped exam scores with the mean and a one-standard-deviation band](../figures/grouped_standard_deviation.png)

- Each class is represented by its midpoint (black dots) when computing the mean and standard deviation.
- The shaded band from 66.9 to 91.5 is the mean +- 1 standard deviation.

---

## Key takeaways

- Replace each class by its **midpoint**, weighted by its **frequency**.
- $s \approx \sqrt{\sum f(m - \bar x)^2 / (n - 1)}$ with $n = \sum f$.
- The result is an **estimate**, because the actual values inside each class are unknown.
- A spreadsheet or calculator makes the columns much faster to fill in.
