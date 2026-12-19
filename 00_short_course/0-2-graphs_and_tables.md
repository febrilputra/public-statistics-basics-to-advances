# Short Course 2 - Graphs and Tables

> **Full chapter:** [Chapter 2 - Graphs and Tables](../02_graphs_and_tables/) (Lessons 2.1-2.9) · **Previous:** [Short course 1](0-1-introduction_to_statistics.md) · **Next:** [Short course 3](0-3-central_tendency.md)

## The one idea

Raw lists of numbers are hard to read.

- A frequency table counts how often each value (or class) occurs.
- From it come relative and cumulative frequencies and every standard graph: dot plots, line plots, stem-and-leaf plots, histograms and frequency polygons.
- Each shows the shape, center and spread at a glance.

![Histogram of the 17 test scores, with the three reading questions shaded below it](../02_graphs_and_tables/figures/histogram_test_scores.png)

---

## The fundamental concepts

**1. Frequency tables.**

- List each value and its frequency $f$.
- $n = \sum f$.
- The mean is $\sum(V \cdot f)/n$.
- The mode is the most frequent value.
- Running totals of $f$ locate the median.

*(Lesson 2.1)*

![Bar charts of the two frequency tables with the mode, median and mean marked](../02_graphs_and_tables/figures/frequency_bar_charts.png)

Each frequency table drawn as a bar chart.

- The tallest bar (orange) is the mode.
- The solid blue line is the median.
- The dashed red line is the mean.

**2. Relative and cumulative relative frequency.**

- $\text{RF} = f/n$, between 0 and 1 and summing to 1.
- The cumulative RF is the running sum, ending at 1.
- It answers "what fraction is at or below this value?" and gives percentiles.

*(Lessons 2.2-2.3)*

![Relative frequency bars with the cumulative relative frequency drawn as steps](../02_graphs_and_tables/figures/cumulative_relative_frequency.png)

**3. Dot plots and line plots.**

- One mark per data value, so nothing is lost.
- Column height is the frequency.
- "At least $k$" means $x \ge k$ and "at most $k$" means $x \le k$.

*(Lessons 2.4-2.5)*

![Dot plots of the two examples](../02_graphs_and_tables/figures/dot_plots.png)

The two dot plots from this lesson.

- The tallest stack (orange) is the mode.
- In Example 1 the 8th and 9th values are a 5 and a 6, so the median is 5.5 (dashed line).

**4. Stem-and-leaf plots.**

- Stem = leading digits, leaf = last digit, sorted, with a key.
- Side-by-side plots share one stem to compare two groups.

*(Lessons 2.6-2.7)*

![Stem-and-leaf plot of example 1 next to a histogram of the same data](../02_graphs_and_tables/figures/stem_and_leaf_as_histogram.png)

- Example 1 as a stem-and-leaf plot (each box is one leaf) next to a histogram of the same 16 values with classes 0-9, 10-19, ....
- Turn the stem-and-leaf plot 90 degrees counter-clockwise and the rows of leaves become the bars.

**5. Histograms and frequency polygons.**

- Build the frequency distribution first.
- Histogram bars touch (numeric classes); bar-graph bars don't (categories).
- A long tail on the right means skewed right.
- A frequency polygon plots frequencies at class midpoints, closed with a zero at each end.

*(Lessons 2.8-2.9)*

![Frequency polygon of the incomes drawn over the matching histogram](../02_graphs_and_tables/figures/frequency_polygon.png)

- Each point sits at a class **midpoint**, at the height of that class's bar.
- The two hollow points at 10k and 130k have frequency 0 and bring the polygon down to the axis at both ends.

---

## Formulas to remember

| Quantity | Formula |
|---|---|
| sample size | $n = \sum f$ |
| mean from a table | $\sum(V \cdot f)/n$ |
| relative frequency | $\text{RF} = f/n$, $\sum\text{RF} = 1$ |
| cumulative RF | running sum of RF, ends at 1 |
| class midpoint | (lower + upper)/2 |

## Quick check

Values 1, 2, 3 occur 4, 3 and 3 times.

Find $n$, the mean, the median, the mode and the cumulative relative frequencies.

**Answers:**

- $n = 10$
- Mean $(4 + 6 + 9)/10 = 1.9$
- Median (5th and 6th values) 2
- Mode 1
- CRF: 0.4, 0.7, 1.0

## Where it leads

Chapter 3 boils a data set down to single numbers for its center and its spread.
