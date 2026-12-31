# Lesson 2.1 - How to Make a Simple Frequency Table

> **Video:** [How To Make a Simple Frequency Table](https://www.youtube.com/watch?v=lyRbCwDDnJo) by The Organic Chemistry Tutor
> **Chapter:** [2 - Graphs and Tables](https://www.video-tutor.net/graphs-and-tables.html)

## What is a frequency table?

A **frequency table** has two columns:

| V (value) | f (frequency) |
|---|---|
| each different value in the data | how many times that value occurs |

**How to build one:**

1. Find the **lowest** value and count how many times it appears.
2. Move to the **next** value up and count again.
3. Repeat until you reach the highest value. Skip values that do not appear.

**From raw data to a table.** The data comes unsorted, for example these 16 values:

5, 8, 3, 4, 8, 5, 7, 4, 8, 5, 3, 8, 5, 4, 8, 5

- The lowest value is 3. Go through the list and cross off every 3: there are 2, so $f = 2$.
- The next value is 4: there are 3. Then 5: there are 5. There is no 6, so skip it. Then 7: there is 1. Then 8: there are 5.
- Check: the frequencies must add up to the number of values, $2 + 3 + 5 + 1 + 5 = 16$ ✓. If not, you missed one.

This gives the table of Example 1 below.

---

## Using a frequency table to find the mean, median, mode, and range

| Measure | How to read it from the table |
|---|---|
| **Range** | highest value − lowest value |
| **Mode** | the value with the **largest frequency** (two tied → **bimodal**) |
| **Median** | the middle value; count in from both ends using the frequencies |
| **Mean** | $\bar x = \dfrac{\sum (V \cdot f)}{\sum f}$; multiply each value by its frequency, add, and divide by $n = \sum f$ |

**Why the mean formula works.** $\sum$ means "add up". The mean is the sum of all the values divided by how many there are. In the table, a value that occurs $f$ times is added $f$ times, and that is a multiplication:

$$4 + 4 + 4 = 3 \times 4 = f \cdot V$$

So $\sum (V \cdot f)$ is the sum of **all** the data, and $\sum f$ is the count of all the data.

---

## Example 1

The data contains these values and counts:

| V | f | V · f |
|---:|---:|---:|
| 3 | 2 | 6 |
| 4 | 3 | 12 |
| 5 | 5 | 25 |
| 7 | 1 | 7 |
| 8 | 5 | 40 |

- **Range:** $8 - 3 = 5$
- **Mode:** 5 and 8 both have the highest frequency (5) → **bimodal**, modes 5 and 8.

**Median and mean of this first table.** The table has $n = \sum f = 16$ values. We start with the position of the middle:

$$\text{position} = \frac{n + 1}{2} = \frac{16 + 1}{2} = 8.5$$

*Step 1. Read the position.* 8.5 lies between 8 and 9. For an even $n$ the median is the average of the two middle values, here the 8th and the 9th.

*Step 2. Count up with running totals.* Add the frequencies one by one:

$$2, \quad 2 + 3 = 5, \quad 5 + 5 = 10, \quad \dots$$

The 3s fill positions 1 to 2, the 4s fill 3 to 5, and the 5s fill 6 to 10. So the 8th and the 9th value are both 5.

*Step 3. Average the two values.*

$$\text{median} = \frac{5 + 5}{2} = 5$$

*Step 4. Find the mean.* Add the $V \cdot f$ column and divide by $n$:

$$\bar x = \frac{\sum (V \cdot f)}{\sum f} = \frac{6 + 12 + 25 + 7 + 40}{16} = \frac{90}{16} \approx 5.63$$

**Now add one more 5.** The frequency of 5 becomes **6**:

| V | f | V · f |
|---:|---:|---:|
| 3 | 2 | 6 |
| 4 | 3 | 12 |
| 5 | **6** | **30** |
| 7 | 1 | 7 |
| 8 | 5 | 40 |
| **Total** | **17** | **95** |

- **Range:** still $\text{max} - \text{min} = 8 - 3 = 5$.
- **Mode:** now only **5** has the highest frequency → **unimodal**, mode = 5.
- **Median:** $n = 17$, so the median is the 9th value.
  - The position is $\dfrac{n+1}{2} = \dfrac{18}{2} = 9$. There are 8 values before it and 8 after it (Lesson 3.3).
  - Counting up: positions 1-2 are 3s, 3-5 are 4s, 6-11 are 5s.
  - The 9th value is **5**.
  - Check by writing it out: 3 3 4 4 4 5 5 5 **5** 5 5 7 8 8 8 8 8
- **Mean:** $\bar x = \dfrac{\sum x f}{\sum f} = \dfrac{95}{17} \approx 5.59$

![Bar charts of the two frequency tables with the mode, median and mean marked](../figures/frequency_bar_charts.png)

Each frequency table drawn as a bar chart.

- The tallest bar (orange) is the mode.
- The solid blue line is the median.
- The dashed red line is the mean.

In Example 1 the mode and the median are both 5.

In Example 2 the mode is 9 while the median is 6, which shows that the three measures of center can disagree.

---

## Example 2 (practice)

| V | f | V · f |
|---:|---:|---:|
| 2 | 4 | 8 |
| 4 | 3 | 12 |
| 5 | 2 | 10 |
| 6 | 1 | 6 |
| 8 | 4 | 32 |
| 9 | 5 | 45 |
| **Total** | **19** | **113** |

- **Range:** $\text{max} - \text{min} = 9 - 2 = 7$
- **Mode:** 9 (frequency 5, the largest)
- **Median:** $n = 19$, so the median is the 10th value.
  - The position is $\dfrac{n+1}{2} = \dfrac{20}{2} = 10$.
  - Running counts: 4 (2s), 7 (4s), 9 (5s), **10** (6).
  - The 10th value is **6**.
  - Written out: 2 2 2 2 4 4 4 5 5 **6** 8 8 8 8 9 9 9 9 9
- **Mean:** $\bar x = \dfrac{\sum x f}{\sum f} = \dfrac{113}{19} \approx 5.95$

---

## Key takeaways

- A frequency table lists each **value** and its **frequency**.
- $n$ = the **sum of the frequency column**.
- Total of all data = $\sum (V \cdot f)$, so **mean** = $\sum (V \cdot f) / n$.
- **Mode** = value with the highest frequency. **Range** = highest − lowest.
- **Median** = the value at position $(n+1)/2$ when $n$ is odd, or the average of the two middle values when $n$ is even. Use running totals of $f$ to find it.
