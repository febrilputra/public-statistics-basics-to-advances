# Lesson 4.5 - Skewness with Box Plots

> **Video:** [Skewness - Right, Left & Symmetric Distribution - Mean, Median, & Mode With Boxplots](https://www.youtube.com/watch?v=U0NZu6f5TMI) by The Organic Chemistry Tutor
> **Chapter:** [4 - Measures of Position](https://www.video-tutor.net/measures-of-position.html)

## Number of modes

The **mode** is the value with the highest frequency, which is the **peak** of the distribution.

| Shape | Peaks | Name |
|---|---:|---|
| One peak | 1 | **Unimodal** |
| Two peaks | 2 | **Bimodal** |
| Three peaks | 3 | **Trimodal** (or, in general, **multimodal**) |

![Unimodal, bimodal and trimodal curves](../figures/number_of_modes.png)

The number of peaks gives the number of modes.

---

## The three shapes (unimodal distributions)

| Shape | Tail | Order of mean, median, mode |
|---|---|---|
| **Symmetric** | Left and right sides mirror each other | mean = median = mode |
| **Skewed right** (positive skew) | Long tail to the **right** | mode < median < **mean** |
| **Skewed left** (negative skew) | Long tail to the **left** | **mean** < median < mode |

Reading left to right along the x-axis:

- **Skewed right:** peak (mode) → median → mean → long tail on the right
- **Skewed left:** long tail on the left → mean → median → peak (mode)

> **Memory aid:** the **mean is pulled toward the tail**. The mode stays at the peak, and the median sits between them.

![Left-skewed, symmetric and right-skewed curves with mean, median and mode, and their box plots](../figures/skewness.png)

Where the mean, median and mode fall for each shape, with the matching box plot underneath.

The mean is always pulled toward the tail.

**One small data set for each shape.** Nine sorted values each, so the median is the 5th value.

| Shape | Data | Sum | Mean = sum ÷ 9 | Median | Mode |
|---|---|---:|---:|---:|---:|
| Symmetric | 1, 2, 2, 3, **3**, 3, 4, 4, 5 | 27 | 3 | 3 | 3 |
| Skewed right | 1, 2, 2, 2, **3**, 4, 5, 7, 10 | 36 | 4 | 3 | 2 |
| Skewed left | 1, 4, 6, 7, **8**, 9, 9, 9, 10 | 63 | 7 | 8 | 9 |

- Skewed right: $2 < 3 < 4$, so mode < median < mean ✓.
- Skewed left: $7 < 8 < 9$, so mean < median < mode ✓.

**Why does the tail pull the mean?** The mean uses the size of every value. The median uses only the order. In the right-skewed data, move the largest value from 10 to 28:

- the sum grows by 18, so the mean goes from $\dfrac{36}{9} = 4$ to $\dfrac{54}{9} = 6$;
- the 5th value is still 3 and the most frequent value is still 2. The median and the mode do not move.

This order is a rule of thumb for smooth curves with one peak. A small or strange data set can break it, so always look at the graph too.

---

## Reading skewness from a box plot

Let the left part of the box be $Q_2 - Q_1$ and the right part be $Q_3 - Q_2$.

### Symmetric

```
|-------[=====|=====]-------|
```

- $Q_3 - Q_2 = Q_2 - Q_1$ (equal halves of the box)
- Whiskers of equal length

### Skewed right (positive)

Any of these indicates right skew:

```
(a) right half of box longer:       |----[==|=======]----|
(b) equal box halves, longer right
    whisker:                        |--[====|====]----------|
(c) both:                           |--[==|========]------------|
```

- $Q_3 - Q_2 > Q_2 - Q_1$, and/or the right whisker is longer.

### Skewed left (negative)

```
(a) left half of box longer:        |----[=======|==]----|
(b) equal box halves, longer left
    whisker:                        |----------[====|====]--|
(c) both:                           |------------[========|==]--|
```

- $Q_2 - Q_1 > Q_3 - Q_2$, and/or the left whisker is longer.

**The three small data sets as box plots.** The data are those of the table above, and the halves have 4 values each. None of the three has an outlier.

| Shape | Min | $Q_1$ | $Q_2$ | $Q_3$ | Max | Whiskers left, right | Box parts left, right |
|---|---:|---:|---:|---:|---:|---|---|
| Symmetric | 1 | 2 | 3 | 4 | 5 | 1, 1 | 1, 1 |
| Skewed right | 1 | 2 | 3 | 6 | 10 | 1, 4 | 1, 3 |
| Skewed left | 1 | 5 | 8 | 9 | 10 | 4, 1 | 3, 1 |

- For example, skewed right: the upper half is 4, 5, 7, 10, so $Q_3 = \dfrac{5 + 7}{2} = 6$. The right part of the box is $Q_3 - Q_2 = 6 - 3 = 3$, and the left part is $Q_2 - Q_1 = 3 - 2 = 1$.
- Each part holds about 25% of the values. The side with the tail needs more room for its 25%, so it is longer.
- If the box and the whiskers point to different sides, the box plot does not decide it. Draw a histogram (Lesson 2.8).

![Seven box plots showing symmetric, right-skewed and left-skewed shapes](../figures/skewness_box_plots.png)

The three ways a box plot can show skew:

- a longer box half;
- a longer whisker;
- or both.

The longer side always points toward the tail.

---

## Key takeaways

- Unimodal, bimodal, multimodal = one, two, many peaks.
- Symmetric: mean = median = mode.
- Right skew: mean > median > mode. Left skew: mean < median < mode.
- On a box plot, the **longer side** (box half and/or whisker) points in the direction of the skew.
