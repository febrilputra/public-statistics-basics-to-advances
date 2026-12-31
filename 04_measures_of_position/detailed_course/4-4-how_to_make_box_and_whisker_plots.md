# Lesson 4.4 - How to Make Box and Whisker Plots

> **Video:** [How To Make Box and Whisker Plots](https://www.youtube.com/watch?v=mhaGAaL6Abw) by The Organic Chemistry Tutor
> **Chapter:** [4 - Measures of Position](https://www.video-tutor.net/measures-of-position.html)

## The five-number summary

A box-and-whisker plot (box plot) is built from five values:

1. **Minimum** (smallest value that is not an outlier)
2. $Q_1$
3. $Q_2$ (median)
4. $Q_3$
5. **Maximum** (largest value that is not an outlier)

**What each part holds.** $Q_1$, $Q_2$ and $Q_3$ cut the sorted data into four parts with the same number of values. So the left whisker, the left part of the box, the right part of the box and the right whisker each stand for about 25% of the data.

- A **long** part does not hold more values. It holds the same 25%, spread over a wider distance.
- Outliers belong to the 25% on their side. They are only drawn separately.

## Steps

1. Sort the data.
2. Find $Q_2$, then $Q_1$ and $Q_3$.
3. Compute $\text{IQR} = Q_3 - Q_1$ and the fences $Q_1 - 1.5\,\text{IQR}$ and $Q_3 + 1.5\,\text{IQR}$.
4. Values outside the fences are **outliers**. They are plotted as **separate points**, not as part of the whiskers.
5. Draw a number line. Draw a **box** from $Q_1$ to $Q_3$ with a line at $Q_2$, and **whiskers** out to the minimum and maximum non-outliers.

---

## Example 1 - no outliers

Data: 11, 22, 20, 14, 29, 8, 35, 27, 13, 49, 10, 24, 17

Sorted ($n = 13$): 8, 10, 11, 13, 14, 17, **20**, 22, 24, 27, 29, 35, 49

- $Q_2 = 20$
- The median is at position $\dfrac{n + 1}{2} = \dfrac{14}{2} = 7$. It is a data value, so it is left out of both halves.
- Lower half 8, 10, 11, 13, 14, 17 → $Q_1 = \dfrac{11 + 13}{2} = 12$
- Upper half 22, 24, 27, 29, 35, 49 → $Q_3 = \dfrac{27 + 29}{2} = 28$
- $\text{IQR} = Q_3 - Q_1 = 28 - 12 = 16$
- One step to a fence is $1.5\,\text{IQR} = 1.5(16) = 24$.
- Lower fence: $Q_1 - 1.5\,\text{IQR} = 12 - 1.5(16) = -12$
- Upper fence: $Q_3 + 1.5\,\text{IQR} = 28 + 1.5(16) = 52$

Both 8 and 49 are inside $[-12, 52]$, so there are **no outliers**.

- Minimum = 8
- Maximum = 49

**Reading this plot.** The left whisker is $12 - 8 = 4$ long and the right one is $49 - 28 = 21$ long. Both stand for about a quarter of the values, so the large values are much more spread out than the small ones. This is called right skew (Lesson 4.5).

```
            +-------|-------+
        |---|       |       |--------------------|
            +-------|-------+
+---------+---------+---------+---------+---------+
0         10        20        30        40        50
         min=8  Q1=12  Q2=20  Q3=28              max=49
```

---

## Example 2 - with an outlier

Data: 18, 34, 76, 29, 15, 41, 46, 25, 54, 38, 20, 32, 43, 22

Sorted ($n = 14$): 15, 18, 20, **22**, 25, 29, 32 ‖ 34, 38, 41, **43**, 46, 54, 76

- $Q_2 = \dfrac{32 + 34}{2} = 33$
- $\dfrac{n + 1}{2} = \dfrac{15}{2} = 7.5$, so the median is the average of the 7th and the 8th value. No data value is left out: each half has 7 values.
- Lower half (7 values) → middle value $Q_1 = 22$
- Upper half (7 values) → middle value $Q_3 = 43$
- $\text{IQR} = Q_3 - Q_1 = 43 - 22 = 21$
- One step to a fence is $1.5\,\text{IQR} = 1.5(21) = 31.5$.
- Lower fence: $Q_1 - 1.5\,\text{IQR} = 22 - 1.5(21) = -9.5$
- Upper fence: $Q_3 + 1.5\,\text{IQR} = 43 + 1.5(21) = 74.5$

**76 > 74.5, so 76 is an outlier.**

- The right whisker stops at the largest non-outlier, **54**.
- 76 is drawn as a separate point (`*`).

**Why does the whisker stop at 54 and not at the fence?** The fence 74.5 is only a limit that we computed. It is not a data value. The whisker shows where the ordinary data end, and the last ordinary value is 54.

```
                      +----------|---------+
               |------|          |         |----------|                     *
                      +----------|---------+
+---------+---------+---------+---------+---------+---------+---------+---------+
0         10        20        30        40        50        60        70        80
             min=15  Q1=22    Q2=33    Q3=43     max=54              outlier=76
```

![Box plots of both worked examples with their data](../figures/box_plot_examples.png)

Both examples drawn to scale with the data above each box.

- In Example 2, 76 is beyond the upper fence of 74.5.
- So the right whisker stops at the largest non-outlier (54) and 76 is drawn as its own point.

---

## Key takeaways

- Box = $Q_1$ to $Q_3$ (the IQR), with a line at the median $Q_2$.
- Whiskers reach the most extreme values that are **not** outliers.
- Outliers (beyond $Q_1 - 1.5\,\text{IQR}$ or $Q_3 + 1.5\,\text{IQR}$) are shown as individual points.
