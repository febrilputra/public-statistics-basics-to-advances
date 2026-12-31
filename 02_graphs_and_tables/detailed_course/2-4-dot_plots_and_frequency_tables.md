# Lesson 2.4 - Dot Plots and Frequency Tables

> **Video:** [Dot Plots and Frequency Tables](https://www.youtube.com/watch?v=Iu17mY1VfZU) by The Organic Chemistry Tutor
> **Chapter:** [2 - Graphs and Tables](https://www.video-tutor.net/graphs-and-tables.html)

## Idea

A **dot plot** is a picture of a frequency table.

- Draw a number line from the lowest to the highest value.
- Then stack **one dot per data value** above it.
- The height of each stack equals the frequency.

---

## Example 1

Data (16 values): 5, 8, 3, 6, 8, 5, 8, 2, 3, 8, 5, 8, 3, 5, 7, 6

**Step 1 - frequency table**

| Value | Frequency |
|---:|---:|
| 2 | 1 |
| 3 | 3 |
| 5 | 4 |
| 6 | 2 |
| 7 | 1 |
| 8 | 5 |
| **Total** | **16** |

(There is no 4.)

**Step 2 - dot plot**

```
                      •
             •        •
       •     •        •
       •     •  •     •
    •  •     •  •  •  •
----+--+--+--+--+--+--+----
    2  3  4  5  6  7  8
```

**Reading the plot:**

- **Mode** = the tallest stack = **8**.
- **Median:** with $n = 16$, the median is the average of the 8th and 9th values. Removing dots from both ends leaves a 5 and a 6, so
  $$\text{median} = \frac{5 + 6}{2} = 5.5$$

![Dot plots of the two examples](../figures/dot_plots.png)

The two dot plots from this lesson.

- The tallest stack (orange) is the mode.
- In Example 1 the 8th and 9th values are a 5 and a 6, so the median is 5.5 (dashed line).

**How to find the 8th and 9th dot without crossing off.** Count the dots from the left, stack by stack:

- The stack at 2 is dot 1. The stack at 3 is dots 2 to 4. The stack at 5 is dots 5 to **8**. The stack at 6 is dots **9** to 10.
- So the 8th value is 5 and the 9th value is 6.
- Why these two: 16 dots split into 8 and 8. The middle lies between the last dot of the first half and the first dot of the second half.

**The mean** needs the dots as numbers. Each stack gives value × height:

$$\bar x = \frac{\sum x f}{\sum f} = \frac{2(1) + 3(3) + 5(4) + 6(2) + 7(1) + 8(5)}{16} = \frac{2 + 9 + 20 + 12 + 7 + 40}{16} = \frac{90}{16} \approx 5.63$$

---

## Example 2 (practice)

Data (14 values): 7, 4, 9, 3, 9, 5, 9, 7, 3, 9, 3, 9, 5, 8

Counts: 3 → 3, 4 → 1, 5 → 2, 7 → 2, 8 → 1, 9 → 5 (no 6)

```
                      •
                      •
    •                 •
    •     •     •     •
    •  •  •     •  •  •
----+--+--+--+--+--+--+----
    3  4  5  6  7  8  9
```

**Mode = 9** (tallest stack).

**Median of Example 2.** With $n = 14$ the middle position is

$$\frac{n + 1}{2} = \frac{14 + 1}{2} = 7.5.$$

*Step 1. Read the position.* 7.5 means: average the 7th and the 8th value.

*Step 2. Count the dots from the left.* The 3s are dots 1 to 3, the 4 is dot 4, the 5s are dots 5 to 6, and the 7s are dots 7 to 8. So both middle values are 7.

*Step 3. Average them.*

$$\text{median} = \frac{7 + 7}{2} = 7$$

**Mean:** $\bar x = \dfrac{\sum x f}{\sum f} = \dfrac{3(3) + 4(1) + 5(2) + 7(2) + 8(1) + 9(5)}{14} = \dfrac{90}{14} \approx 6.43$. **Range:** $9 - 3 = 6$.

---

## Key takeaways

- A dot plot shows **every** data value, so no information is lost.
- Number of dots above a value = its **frequency**.
- **Mode** = tallest column. For the **median**, cross off dots from both ends until the middle is left.
