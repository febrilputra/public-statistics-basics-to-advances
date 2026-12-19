# Short Course 1 - Introduction to Statistics

> **Full chapter:** [Chapter 1 - Introduction to Statistics](../01_introduction_to_statistics/) (Lessons 1.1-1.5) · **Next:** [Short course 2](0-2-graphs_and_tables.md)

## The one idea

Statistics does two jobs:

- it **describes** the data you have (tables, graphs, averages, spread);
- it **infers** something about a larger population from a sample.

Before either, you need to know what kind of data you have, and whether a number describes a sample or a whole population.

![A population of dots, a sample of 100 with 20 blue, and boxes for descriptive and inferential statements](../01_introduction_to_statistics/figures/descriptive_vs_inferential.png)

---

## The fundamental concepts

**1. A first look at data.**

- Sort first, then read off the median, quartiles, mode and range.
- The mean is pulled by extreme values and toward the tail of a skewed distribution.
- The median and IQR resist them.

Outliers lie beyond the fences

$$Q_1 - 1.5\,\text{IQR} \quad\text{and}\quad Q_3 + 1.5\,\text{IQR}$$

*(Lesson 1.1)*

![Box plots for the four cases: no outliers, max is an outlier, min is an outlier, both are outliers](../01_introduction_to_statistics/figures/box_plot_outliers.png)

- The dots above each box are the data; outliers are orange, and the dashed lines are the fences.
- A whisker stops at the most extreme value inside the fences, not always at the min or max.

**2. Descriptive vs inferential statistics.**

- Descriptive: summarize what you observed.
- Inferential: generalize from a sample to the population, with a stated level of confidence.
- Bigger samples give more precise inferences.

*(Lesson 1.2)*

**3. Quantitative vs qualitative data.**

- Quantitative data are numbers, either **discrete** (counted) or **continuous** (measured).
- Qualitative data are words or categories.

*(Lesson 1.3)*

![Tree of data types: quantitative splits into discrete and continuous, plus qualitative](../01_introduction_to_statistics/figures/types_of_data.png)

**4. Statistic vs parameter.**

- A **parameter** describes a population ($\mu$, $\sigma$, $p$).
- A **statistic** describes a sample ($\bar x$, $s$, $\hat p$).
- In practice we compute statistics to estimate unknown parameters.

*(Lesson 1.4)*

![A sample ellipse inside a population ellipse, with parameter and statistic symbols](../01_introduction_to_statistics/figures/population_sample_symbols.png)

- The sample is part of the population.
- Numbers computed from the sample (x̄, s, p̂) are statistics.
- We use them to estimate the population's parameters (μ, σ, p).

**5. Scales of measurement.**

- Nominal (names only).
- Ordinal (order matters).
- Interval (equal steps, no true zero).
- Ratio (true zero, so ratios make sense).

The scale decides which summaries are meaningful.

*(Lesson 1.5)*

![Four panels: color counts, race places against times, a temperature line, and exam score bars](../01_introduction_to_statistics/figures/scales_of_measurement.png)

One example per scale, from the lesson.

Each panel shows the property that scale adds:

- nothing beyond labels (nominal);
- order (ordinal);
- equal differences (interval);
- a true zero (ratio).

---

## Formulas to remember

| Quantity | Formula |
|---|---|
| interquartile range | $\text{IQR} = Q_3 - Q_1$ |
| outlier fences | $Q_1 - 1.5\,\text{IQR}$, $Q_3 + 1.5\,\text{IQR}$ |
| relative frequency | $f/n$ |
| population vs sample | $\mu, \sigma, p$ vs $\bar x, s, \hat p$ |

## Quick check

For the data 2, 4, 4, 5, 7, 9, 30: find the median, $Q_1$, $Q_3$ and the IQR.

Is 30 an outlier, and which way is the data skewed?

**Answers:**

- Median 5, $Q_1 = 4$, $Q_3 = 9$, IQR 5.
- Upper fence $9 + 7.5 = 16.5$, so 30 is an outlier.
- The mean $61/7 = 8.71$ is above the median: skewed right.

## Where it leads

Chapter 2 organizes raw data into frequency tables and graphs.
