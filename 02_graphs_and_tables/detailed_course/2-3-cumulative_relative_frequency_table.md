# Lesson 2.3 - Cumulative Relative Frequency Table

> **Video:** [How To Make a Cumulative Relative Frequency Table](https://www.youtube.com/watch?v=6hJGa4Zp62M) by The Organic Chemistry Tutor
> **Chapter:** [2 - Graphs and Tables](https://www.video-tutor.net/graphs-and-tables.html)

## Idea

- **Cumulative relative frequency (CRF)** is a **running total** of the relative frequencies.
- For each value, it gives the fraction of the data that is **less than or equal to** that value.

$$\text{CRF}_k = \text{RF}_1 + \text{RF}_2 + \dots + \text{RF}_k$$

- The small number $k$ is the row of the table. $\text{CRF}_3$ is the CRF in the 3rd row, so it adds the first 3 relative frequencies.
- **Why "less than or equal to":** the values are sorted from low to high. So the rows above contain exactly the smaller values, and the row itself contains the "equal".
- **Why it ends at 1:** the last row adds all the relative frequencies, and all the data together is 1, or 100%.

## Steps

1. Columns: **V** (value), **f** (frequency), **RF** (relative frequency), **CRF** (cumulative relative frequency).
2. Fill in V and f, then find $n = \sum f$.
3. RF = $f / n$. Check that the RF column adds to 1.
4. CRF: start with the first RF, then keep adding the next RF.
5. **Check:** the last CRF must be **1.00**.

---

## Example

The data has 25 values with these counts (there are no 4s or 7s):

| V | f | RF = f / 25 | CRF |
|---:|---:|---:|---:|
| 2 | 5 | 0.20 | 0.20 |
| 3 | 8 | 0.32 | 0.20 + 0.32 = **0.52** |
| 5 | 4 | 0.16 | 0.52 + 0.16 = **0.68** |
| 6 | 3 | 0.12 | 0.68 + 0.12 = **0.80** |
| 8 | 2 | 0.08 | 0.80 + 0.08 = **0.88** |
| 9 | 3 | 0.12 | 0.88 + 0.12 = **1.00** |
| **Total** | **25** | **1.00** | |

**Reading the CRF column:**

- 0.52 at V = 3 → 52% of the values are 3 or less.
- 0.80 at V = 6 → 80% of the values are 6 or less.

**Other questions you can answer.** Start each time from a CRF:

- *What fraction is **more than** 3?* Everything that is not "3 or less": $1 - 0.52 = 0.48$, so 48%.
- *What fraction is more than 3 but at most 8?* "8 or less" minus "3 or less": $0.88 - 0.52 = 0.36$. Check with the RF column: $0.16 + 0.12 + 0.08 = 0.36$ ✓
- *What is the RF of one value?* Take its CRF minus the CRF of the row above. For V = 6: $0.80 - 0.68 = 0.12$ ✓
- *How many values are 6 or less?* Multiply by $n$: $0.80 \times 25 = 20$ values. Check: $5 + 8 + 4 + 3 = 20$ ✓
- *Where is the median?* It is the first value where the CRF goes above 0.50. (If a CRF is exactly 0.50, average that value and the next one, as in Lesson 1.1.) The CRF is 0.20 at 2 and 0.52 at 3, so the median is **3**. Check: with $n = 25$ the middle is the 13th value. The 2s fill positions 1 to 5 and the 3s fill 6 to 13 ✓

**A tip against rounding errors.** When the RF values are rounded, the small errors add up on the way down. You can avoid this: add the frequencies first and divide at the end. For V = 6 this is $\dfrac{5 + 8 + 4 + 3}{25} = \dfrac{20}{25} = 0.80$.

![Relative frequency bars with the cumulative relative frequency drawn as steps](../figures/cumulative_relative_frequency.png)

- The cumulative relative frequency only changes at data values, so it is drawn as steps: flat until the next value, then a jump equal to that value's relative frequency.
- It never goes down and it ends at 1.00.
- Read it as "the fraction of the data at or below this value" (e.g. 0.80 of the values are 6 or less).

---

## Key takeaways

- CRF = running sum of RF. It never decreases and always ends at **1**.
- CRF answers "what fraction of the data is **at or below** this value?"
- That makes the CRF column useful for **percentiles and quartiles** (see Lesson 1.1 and Chapter 4).
