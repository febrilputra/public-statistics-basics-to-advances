# Lesson 2.2 - Relative Frequency Distribution Table

> **Video:** [How To Make a Relative Frequency Distribution Table](https://www.youtube.com/watch?v=gq3FPpm2yvA) by The Organic Chemistry Tutor
> **Chapter:** [2 - Graphs and Tables](https://www.video-tutor.net/graphs-and-tables.html)

## Idea

**Relative frequency** is the **fraction** (or percentage) of the data taken up by each value:

$$\text{relative frequency} = \frac{f}{\sum f} = \frac{f}{n}$$

**Why not just use $f$?** A frequency has no meaning until you know $n$. "6 people said yes" is a lot if you asked 10 people, and little if you asked 600. The fraction $\dfrac{6}{10} = 0.60$ against $\dfrac{6}{600} = 0.01$ shows it at once. So relative frequencies let you compare groups of different sizes.

**Why the column adds up to 1.** All the fractions have the same bottom $n$, so you can add the tops:

$$\frac{f_1}{n} + \frac{f_2}{n} + \dots + \frac{f_k}{n} = \frac{f_1 + f_2 + \dots + f_k}{n} = \frac{n}{n} = 1$$

Here $f_1, \dots, f_k$ are the frequencies of the $k$ different values.

## Steps

1. Make a frequency table: **V** (value) and **f** (frequency).
2. Add the frequency column to get $n$.
3. Add a third column **RF** = $f / n$.
4. **Check:** the RF column must add up to **1** (or 100%).

---

## Example

Data (20 values): 2, 5, 3, 4, 7, 2, 5, 8, 3, 2, 2, 3, 2, 5, 5, 4, 8, 5, 2, 8

| V | f | RF = f / 20 |
|---:|---:|---:|
| 2 | 6 | 0.30 |
| 3 | 3 | 0.15 |
| 4 | 2 | 0.10 |
| 5 | 5 | 0.25 |
| 7 | 1 | 0.05 |
| 8 | 3 | 0.15 |
| **Total** | **20** | **1.00** |

There is no 6 in the data, so 6 is left out of the table.

How a row is filled in: the value 2 appears 6 times, so $\text{RF} = \dfrac{f}{n} = \dfrac{6}{20} = 0.30$. The value 3 appears 3 times, so $\text{RF} = \dfrac{3}{20} = 0.15$.

**Reading the table:**

- The relative frequency of the value **4** is **0.10**, so 10% of the data are 4s.
- The relative frequency of the value **8** is **0.15**, so 15% of the data are 8s.

**Check:** $0.30 + 0.15 + 0.10 + 0.25 + 0.05 + 0.15 = 1.00$ ✓

**When the check gives 0.99 or 1.01.** This can be rounding only. Take 3 values that occur once each, so $n = 3$. Each RF is $\dfrac13 \approx 0.33$, and $0.33 + 0.33 + 0.33 = 0.99$. Nothing is wrong. If the sum is further off, you counted wrong.

**Going back to the frequency.** Multiply by $n$, because $\text{RF} = \dfrac{f}{n}$ gives $f = \text{RF} \times n$. For the value 5: $0.25 \times 20 = 5$ values ✓

**The mean from the RF column.** Divide every term of $\sum V f$ by $n$ first, and then add:

$$\bar x = \frac{\sum V f}{n} = \sum V\,\frac{f}{n} = \sum V \cdot \text{RF}$$

$$\bar x = 2(0.30) + 3(0.15) + 4(0.10) + 5(0.25) + 7(0.05) + 8(0.15)$$

$$\bar x = 0.60 + 0.45 + 0.40 + 1.25 + 0.35 + 1.20 = 4.25$$

Check with the frequencies: $\bar x = \dfrac{\sum Vf}{n} = \dfrac{12 + 9 + 8 + 25 + 7 + 24}{20} = \dfrac{85}{20} = 4.25$ ✓

![Relative frequency bar chart](../figures/relative_frequency.png)

- The relative frequency chart has the same shape as a frequency chart; only the vertical scale changes.
- Every bar is a fraction of the 20 values, so the heights add up to exactly 1.00.

---

## Key takeaways

- RF = frequency ÷ total frequency.
- RF values are between 0 and 1 and always **sum to 1**. If they don't, recount.
- Multiply by 100 to read RF as a percentage.
- The next step is the **cumulative relative frequency** (Lesson 2.3).
