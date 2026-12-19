# Short Course 4 - Measures of Position

> **Full chapter:** [Chapter 4 - Measures of Position](../04_measures_of_position/) (Lessons 4.1-4.5) · **Previous:** [Short course 3](0-3-central_tendency.md) · **Next:** [Short course 5](0-5-introduction_to_probability.md)

## The one idea

- Quartiles, deciles and percentiles cut sorted data into equal parts, so they tell you where a value stands.
- The five numbers min, $Q_1$, median, $Q_3$, max make a box plot.
- The box plot shows center, spread, outliers and skew in one picture.

![Box plots of both worked examples with their data](../04_measures_of_position/figures/box_plot_examples.png)

---

## The fundamental concepts

**1. Quartiles, deciles and percentiles.**

- Quartiles split the data into 4 parts, deciles into 10, percentiles into 100.
- $Q_2 = D_5 = P_{50}$ = median.
- The location of $P_k$ is $\frac{k}{100}(n + 1)$.
- Software uses slightly different rules, so small differences are normal.

*(Lesson 4.1)*

![Cumulative relative frequency step graph with four deciles read off, and the sorted data split into tenths](../04_measures_of_position/figures/deciles_from_crf.png)

Reading deciles from the cumulative relative frequency:

- Where a decile level crosses a flat step, it lands strictly between two values, so take the higher one (D4 = 4, D7 = 9).
- Where it lands exactly on a step, average the two values on either side (D3 = 3.5, D6 = 8).
- The row of boxes below shows the same thing with the 20 sorted values.

**2. The interquartile range.**

- Find the median, then $Q_1$ and $Q_3$ as the medians of the two halves: $\text{IQR} = Q_3 - Q_1$.
- Values beyond $Q_1 - 1.5\,\text{IQR}$ or $Q_3 + 1.5\,\text{IQR}$ are outliers.

*(Lesson 4.2)*

![Box plots of both examples with the 1.5 IQR fences](../04_measures_of_position/figures/iqr_and_outliers.png)

- The box spans the IQR (the middle 50% of the data).
- The dashed fences sit 1.5 IQR beyond each end of it.
- In Example 1 every value, including 26, is inside the fences.
- In Example 2, 54 is past the upper fence of 52.5, so it is drawn as a separate outlier point.

**3. Quartile deviation.**

- QD $= \text{IQR}/2$ ignores the extreme quarter at each end.
- The coefficient of quartile deviation $(Q_3 - Q_1)/(Q_3 + Q_1)$ is unitless.

*(Lesson 4.3)*

![Number line showing Q1, Q3, the IQR and the quartile deviation](../04_measures_of_position/figures/quartile_deviation.png)

- The IQR is the width of the middle half of the data (35 - 14 = 21).
- The quartile deviation is half of that (10.5).
- The coefficient of quartile deviation divides the IQR by Q3 + Q1, which removes the units.

**4. Box-and-whisker plots.**

- The box runs from $Q_1$ to $Q_3$ with a line at the median.
- Whiskers reach the most extreme non-outliers.
- Outliers are plotted as points.

*(Lesson 4.4)*

**5. Skewness and modes.**

- Symmetric: mean = median = mode.
- Right skew: mean > median > mode, and the longer side of the box plot points right.
- Distributions can be unimodal, bimodal or multimodal.

*(Lesson 4.5)*

![Seven box plots showing symmetric, right-skewed and left-skewed shapes](../04_measures_of_position/figures/skewness_box_plots.png)

---

## Formulas to remember

| Quantity | Formula |
|---|---|
| location of $P_k$ | $\frac{k}{100}(n + 1)$ |
| percentile of a value | $\frac{x + 0.5y}{n} \times 100$ ($x$ below, $y$ equal) |
| IQR | $Q_3 - Q_1$ |
| quartile deviation | $(Q_3 - Q_1)/2$ |
| coefficient of QD | $(Q_3 - Q_1)/(Q_3 + Q_1)$ |

## Quick check

With $Q_1 = 4$ and $Q_3 = 9$, find the quartile deviation and its coefficient.

**Answers:**

- QD $= 5/2 = 2.5$
- CQD $= 5/13 = 0.385$

## Where it leads

Chapter 5 moves from describing data to probability: how likely an outcome is.
