# Short Course 3 - Central Tendency and Spread

> **Full chapter:** [Chapter 3 - Central Tendency](../03_central_tendency/) (Lessons 3.1-3.19) · **Previous:** [Short course 2](0-2-graphs_and_tables.md) · **Next:** [Short course 4](0-4-measures_of_position.md)

## The one idea

Two numbers summarize most data sets:

- where the values sit (the **center**: mean, median, mode);
- how far they scatter (the **spread**: range, variance, standard deviation).

The deviations from the mean always add to zero, so spread is measured with absolute values or squares.

![Dot plots of the four examples with mean, median, mode and range](../03_central_tendency/figures/mean_median_mode_examples.png)

---

## The fundamental concepts

**1. Mean, median, mode and range.**

- Sort first.
- The median is at position $(n + 1)/2$ (for even $n$, the average of the two middle values).
- A data set can have no mode or several.
- The range and midrange use only the extremes.

*(Lessons 3.2-3.4)*

![Sorted values in numbered boxes with the median position highlighted](../03_central_tendency/figures/median_position.png)

The formula only tells you a position in the sorted list.

- With 7 values the 4th box is the median.
- With 8 values there is no single middle box, so the 4th and 5th are averaged.

**2. Using the mean: missing values and weights.**

- Required total $= n \times$ target mean, so a missing value = required total − known sum.
- When values don't count equally, use the weighted mean $\sum wx/\sum w$.

*(Lessons 3.5-3.6)*

![Bar charts of known exam scores, the target average, and the score needed](../03_central_tendency/figures/missing_value.png)

The needed score (orange) has to make up for the scores below the target line and use up the room left by the scores above it, so that the bars balance at the target average.

**3. The four means.**

- Arithmetic.
- Geometric (multiply, take the $n$-th root).
- Harmonic (for rates over equal distances).
- RMS.

They are always ordered $H \le G \le A \le R$.

*(Lessons 3.1, 3.7)*

![The four means of 10 and 20 on a number line, and the speed-time chart for the car trip](../03_central_tendency/figures/four_means_and_average_speed.png)

- Left: for 10 and 20 the four means always come in the order H, G, A, R.
- Right: on the round trip the car spends 8 hours at 50 mph but only 5 hours at 80 mph, so the true average speed (61.5 mph, a harmonic mean) is below the plain average of 65.

**4. Variance and standard deviation.** The standard deviation is the typical distance from the mean:

$$s = \sqrt{\frac{\sum(x - \bar x)^2}{n - 1}} \qquad \sigma = \sqrt{\frac{\sum(x - \mu)^2}{N}}$$

- Variance is $s^2$, in squared units.
- The coefficient of variation CV $= s/\bar x \times 100\%$ is unitless, for comparing spreads on different scales.

*(Lessons 3.9-3.13)*

![Deviations from the mean drawn as arrows, with the mean plus-or-minus one standard deviation band](../03_central_tendency/figures/standard_deviation_deviations.png)

**5. Grouped data.**

Replace each class by its midpoint $m$:

- mean $\approx \sum fm/\sum f$;
- $s \approx \sqrt{\sum f(m - \bar x)^2/(n - 1)}$.

The median and mode inside a class come from interpolation formulas using class boundaries.

*(Lessons 3.14-3.17)*

![Histograms of the grouped examples with the estimated mean, modal class and median class marked](../03_central_tendency/figures/grouped_mean_median_mode.png)

- The estimated mean (red triangle) is computed from class midpoints.
- In both examples the class with the highest bar (the modal class) also contains the middle value (the median class).

**6. Deviations always sum to zero.**

- $\sum(x - \bar x) = 0$, which is a useful check.
- That is why spread uses the mean absolute deviation $\sum|x - \bar x|/n$ or squares.

*(Lessons 3.18-3.19)*

![Signed deviations as arrows to the left and right of the mean, balancing on a beam](../03_central_tendency/figures/deviations_cancel.png)

- The leftward pulls (-10, -6, -3) add to -19 and the rightward pulls (+1, +5, +13) add to +19.
- So the signed deviations always total zero.
- The mean is the point where the data balance.

---

## Formulas to remember

| Quantity | Formula |
|---|---|
| mean | $\bar x = \sum x/n$ |
| weighted mean | $\sum wx/\sum w$ |
| sample variance | $s^2 = \sum(x - \bar x)^2/(n - 1)$ |
| coefficient of variation | $\text{CV} = s/\bar x \times 100\%$ |
| mean absolute deviation | $\sum\lvert x - \bar x\rvert/n$ |
| grouped mean | $\sum fm/\sum f$ |
| order of means | $H \le G \le A \le \text{RMS}$ |

## Quick check

For 2, 4, 4, 4, 5, 5, 7, 9: find the mean, the sample standard deviation and the CV.

**Answers:**

- Mean 5.
- Squared deviations sum to 32.
- So $s^2 = 32/7 = 4.57$ and $s = 2.14$.
- CV $= 2.14/5 = 43\%$

## Where it leads

Chapter 4 describes where a single value sits within the data: quartiles, percentiles and box plots.
