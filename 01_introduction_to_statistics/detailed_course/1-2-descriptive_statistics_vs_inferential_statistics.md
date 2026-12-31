# Lesson 1.2 - Descriptive Statistics vs Inferential Statistics

> **Video:** [Descriptive Statistics vs Inferential Statistics](https://www.youtube.com/watch?v=VHYOuWu9jQI) by The Organic Chemistry Tutor
> **Chapter:** [1 - Introduction to Statistics](https://www.video-tutor.net/introduction-to-statistics.html)

## What is statistics?

**Statistics** is the science of **collecting, analyzing, interpreting and presenting data**.

It has two main branches:

| | Descriptive statistics | Inferential statistics |
|---|---|---|
| Goal | **Organize and summarize** the data you have | **Draw conclusions about a population** from a sample |
| Tools | Graphs, tables, summary numbers | Probability, estimates, confidence intervals, hypothesis tests |
| Typical statement | "20 of the 100 people surveyed said yes." | "About 20% of the whole city would say yes, ± 2%." |

You usually learn descriptive statistics first, because inference is built on top of it.

**The words in the right column, in one line each:**

- **Population:** the whole group you want to know about. **Sample:** the part of it that you really ask or measure (Lesson 1.4).
- **Estimate:** a best guess for a number of the population, made from the sample.
- **Margin of error:** the "± 2%". It says how far the estimate may be off.
- **Confidence interval:** the estimate minus and plus the margin of error (Chapter 9).
- **Hypothesis test:** a check whether the sample speaks against a claim about the population (Chapter 10).

---

## Descriptive statistics

Descriptive statistics describes data in two ways.

**1. With graphs and tables**

- **Bar graph:** separate bars, one per category.
- **Histogram:** like a bar graph, but the bars **touch** because they cover consecutive numeric ranges.
- **Pie chart:** shows how a whole is split into percentages.
- **Line graph:** shows change, often over time.
- **Frequency table / frequency distribution table:** counts how often each value or class occurs.
- **Shape of the data:** symmetric, skewed right, or skewed left.

**2. With numbers**

- **Measures of central tendency:**
  - **Mean** (average) = sum of values ÷ number of values.
    - *Sample mean* $\bar x$: averages the values in a sample.
    - *Population mean* $\mu$: averages every value in the population.
  - **Median**: the middle value of the sorted data.
  - **Mode**: the most frequent value.
- **Measures of spread:** range, variance, standard deviation.
  - **Range**: highest value minus lowest value (Lesson 3.4).
  - **Variance**: about the average *squared* distance from the mean (Lesson 3.13).
  - **Standard deviation**: the square root of the variance. It is a typical distance from the mean (Lesson 3.11).

---

## Inferential statistics

- Inferential statistics uses **sample data** to make an **inference**, or draw a conclusion, about a **population**.
- It also uses probability to say **how confident** we can be in that conclusion.

### Example - who likes blue cars?

City XYZ has **100,000** residents.

We want to know what share of them prefer blue cars.

1. Asking all 100,000 people is not practical, so we survey a **sample of 100** people.
2. **20 out of 100** say they prefer blue cars, so **20%** of the sample.
   → This is a fact about the data we collected: **descriptive statistics**.
3. We then say: "About 20% of *all* residents prefer blue cars, within a 2% margin of error."
   → This is a conclusion about people we did not ask: **inferential statistics**.
4. A **confidence interval** is also inferential: "We are 95% confident that 20% ± 2% of residents prefer blue cars."

![A population of dots, a sample of 100 with 20 blue, and boxes for descriptive and inferential statements](../figures/descriptive_vs_inferential.png)

- Describing the 100 people we surveyed is descriptive statistics.
- Using them to say something about all 100,000 residents is inferential statistics.

**How to read "95% confident that 20% ± 2%":**

- The interval runs from $20\% - 2\% = 18\%$ to $20\% + 2\% = 22\%$.
- Another sample of 100 people would give another percentage, so the interval would move a little each time.
- "95%" describes the method. If you repeated the survey many times, about 95 of every 100 intervals would contain the true percentage of the city.

### A bigger sample gives a better estimate

- Suppose we survey **1,000** people instead and **21%** say yes.
- The margin of error shrinks to about **±1%**.
- A larger sample gives a more precise picture of the population.

| Sample size | Sample result | Margin of error |
|---:|---:|---:|
| 100 | 20% | ± 2% (as stated in the video) |
| 1,000 | 21% | ± 1% (as stated in the video) |

> **Note:** the margins of error here are illustrative numbers from the video. [Chapter 9](../../09_confidence_intervals/detailed_course) shows how to actually calculate a margin of error for a proportion. With the standard formula, a sample of 100 at 95% confidence gives a margin of about ±8%. The idea is still the same: **more data → smaller margin of error**.

**The real margin of error for 100 people.** This is a preview. Lesson 9.4 explains the formula, so here you only need to see where the ±8% comes from. The formula is

$$E = 1.96\sqrt{\frac{p\,(1 - p)}{n}}.$$

Here $p$ is the share who said yes, written as a decimal, and $n$ is the sample size. The 1.96 belongs to 95% confidence.

*Step 1. Put in the numbers.* 20 of 100 said yes, so $p = 0.20$ and $1 - p = 0.80$:

$$E = 1.96\sqrt{\frac{0.20 \times 0.80}{100}}$$

*Step 2. Work out the part under the root.*

$$\frac{0.20 \times 0.80}{100} = \frac{0.16}{100} = 0.0016$$

*Step 3. Take the root.*

$$\sqrt{0.0016} = 0.04$$

*Step 4. Multiply by 1.96.*

$$\boxed{E = 1.96 \times 0.04 = 0.0784 \approx 8\%}$$

For the 1,000 people with $p = 0.21$, the same steps give $E = 1.96\sqrt{0.21 \times 0.79/1000} \approx 0.025 = 2.5\%$.

- Ten times more people did **not** make the margin ten times smaller. The $n$ is under a square root, so the margin shrinks by $\sqrt{10} \approx 3.2$.
- To halve the margin you need **four** times as many people, because $\sqrt 4 = 2$.

---

## Key takeaways

- **Descriptive** = summarize what you observed (graphs, tables, mean, median, mode, range, SD).
- **Inferential** = generalize from a **sample** to the **population**, with a stated level of confidence.
- Reporting "20 of 100 people said yes" is descriptive. Saying "20% of the city agrees" is inferential.
- Bigger samples give more precise inferences (smaller margin of error).
