# Lesson 3.12 - Standard Deviation and Coefficient of Variation

> **Video:** [Standard Deviation and Coefficient of Variation](https://www.youtube.com/watch?v=PsJ_NgDUayI) by The Organic Chemistry Tutor
> **Chapter:** [3 - Central Tendency](https://www.video-tutor.net/central-tendency-and-variation.html)

## Formulas

**Coefficient of variation (CV):** the standard deviation as a percentage of the mean.

$$\text{CV}_{\text{sample}} = \frac{s}{\bar x} \times 100\%, \qquad \text{CV}_{\text{population}} = \frac{\sigma}{\mu} \times 100\%$$

**Standard deviation:**

$$s = \sqrt{\frac{\sum (x - \bar x)^2}{n - 1}}, \qquad \sigma = \sqrt{\frac{\sum (x - \mu)^2}{N}}$$

A CV of 20% means the standard deviation is 20% of the mean.

## Why use the CV?

- The standard deviation measures how spread out the data is around the mean.
- The CV does the same, but **relative to the mean**, and it has **no units**: in $s/\bar x$, feet divided by feet cancel.
- That makes the CV better for **comparing the variability of different data sets**, especially ones with different means or units.

**Why the CV does not depend on the unit.** Change the unit, for example from feet to inches. Every value is multiplied by the same number $k$ (here $k = 12$). We start from the definition:

$$\text{CV} = \frac{s}{\bar x} \times 100\%$$

*Step 1. The mean gets the factor $k$.* Take $k$ out of the sum:

$$\frac{\sum k x}{n} = k\,\frac{\sum x}{n} = k\,\bar x$$

*Step 2. The standard deviation gets the factor $k$ too.* Every deviation is multiplied by $k$, so every square is multiplied by $k^2$, and the root turns $k^2$ into $k$:

$$\sqrt{\frac{\sum (kx - k\bar x)^2}{n - 1}} = \sqrt{\frac{k^2 \sum (x - \bar x)^2}{n - 1}} = k\,s$$

*Step 3. Cancel $k$.*

$$\boxed{\frac{k\,s}{k\,\bar x} \times 100\% = \frac{s}{\bar x} \times 100\%}$$

**When you may not use the CV.** It divides by the mean, so the mean must have a real meaning:

- The data needs a **true zero** (ratio scale, Lesson 1.5). For the temperatures 0, 5, 10 °C we get $\bar x = 5$ and $s = 5$, so the CV is 100%. The same days in °F are 32, 41, 50, with $\bar x = 41$ and $s = 9$, so the CV is 22%. The answer depends on the unit, so it means nothing.
- The mean must not be near 0. Then you divide by almost nothing, and the CV becomes huge.

---

## Example - which test has more variation?

Ten students: five took test A and five took test B.

- **Test A:** 79, 84, 86, 81, 89
- **Test B:** 63, 72, 92, 84, 78

### Step 1 - means

$$\bar x = \frac{\sum x}{n}$$

$$\bar x_A = \frac{419}{5} = 83.8$$

$$\bar x_B = \frac{389}{5} = 77.8$$

### Step 2 - standard deviations

**Test A:**

| $x$ | $x - 83.8$ | squared |
|---:|---:|---:|
| 79 | −4.8 | 23.04 |
| 84 | 0.2 | 0.04 |
| 86 | 2.2 | 4.84 |
| 81 | −2.8 | 7.84 |
| 89 | 5.2 | 27.04 |
| **Sum** | | **62.80** |

$$s_A = \sqrt{\frac{\sum (x - \bar x_A)^2}{n - 1}} = \sqrt{\frac{62.8}{4}} = \sqrt{15.7} \approx 3.962$$

**Test B:**

| $x$ | $x - 77.8$ | squared |
|---:|---:|---:|
| 63 | −14.8 | 219.04 |
| 72 | −5.8 | 33.64 |
| 92 | 14.2 | 201.64 |
| 84 | 6.2 | 38.44 |
| 78 | 0.2 | 0.04 |
| **Sum** | | **492.80** |

$$s_B = \sqrt{\frac{\sum (x - \bar x_B)^2}{n - 1}} = \sqrt{\frac{492.8}{4}} = \sqrt{123.2} \approx 11.10$$

### Step 3 - coefficients of variation

$$\text{CV}_A = \frac{s_A}{\bar x_A} \times 100\% = \frac{3.962}{83.8} \times 100\% \approx 4.7\%$$

$$\text{CV}_B = \frac{s_B}{\bar x_B} \times 100\% = \frac{11.10}{77.8} \times 100\% \approx 14.3\%$$

**Conclusion:** test B's scores vary much more relative to their mean (14.3% vs 4.7%).

![Dot plots of test A and test B with mean plus-or-minus one standard deviation bands](../figures/coefficient_of_variation.png)

- Test B's scores are far more spread out.
- Its band (mean +- s) is almost three times as wide.
- Relative to its mean, its spread is 14.3% versus 4.7% for test A.

## Example 2 - two different units

Do people differ more in height or in weight? Five people:

- **Height (in):** 64, 66, 68, 70, 72
- **Weight (lb):** 130, 150, 160, 170, 190

You cannot compare inches with pounds, but you can compare two percentages.

**The two CVs, step by step.** For both data sets we use

$$\text{CV} = \frac{s}{\bar x} \times 100\%, \qquad s = \sqrt{\frac{\sum (x - \bar x)^2}{n - 1}}.$$

*Step 1. Find the means.*

$$\bar x_H = \frac{\sum x}{n} = \frac{340}{5} = 68 \text{ in}, \qquad \bar x_W = \frac{\sum x}{n} = \frac{800}{5} = 160 \text{ lb}$$

*Step 2. Find the standard deviation of the heights.* The deviations are $-4, -2, 0, 2, 4$:

$$s_H = \sqrt{\frac{16 + 4 + 0 + 4 + 16}{4}} = \sqrt{10} \approx 3.16 \text{ in}$$

*Step 3. Find the standard deviation of the weights.* The deviations are $-30, -10, 0, 10, 30$:

$$s_W = \sqrt{\frac{900 + 100 + 0 + 100 + 900}{4}} = \sqrt{500} \approx 22.36 \text{ lb}$$

*Step 4. Divide each by its own mean.*

$$\boxed{\text{CV}_H = \frac{3.16}{68} \times 100\% \approx 4.7\%, \qquad \text{CV}_W = \frac{22.36}{160} \times 100\% \approx 14.0\%}$$

These people differ about three times as much in weight as in height, relative to the mean.

---

## Key takeaways

- CV = SD ÷ mean × 100%.
- The CV is **unitless**, so it is the right tool for comparing the spread of data sets with different scales.
- Calculate the standard deviation first, then divide by the mean.
