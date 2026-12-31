# Lesson 3.8 - Formulas of Statistics in Excel

> **Video:** [Statistics - Excel](https://www.youtube.com/watch?v=aRR86imVsxM) by The Organic Chemistry Tutor
> **Chapter:** [3 - Central Tendency](https://www.video-tutor.net/central-tendency-and-variation.html)

The video applies Excel's built-in functions to a column of **19 test scores** in cells `A2:A20`, ranging from 52 to 99.

Every function has the same pattern: type `=`, the function name, then select the data range.

---

## Basic summary functions

| What you want | Excel formula | Result in the video |
|---|---|---|
| Sum | `=SUM(A2:A20)` | — |
| Number of values $n$ | `=COUNT(A2:A20)` | 19 |
| Mean | `=AVERAGE(A2:A20)`, or `=SUM(...)/COUNT(...)` | — |
| Median | `=MEDIAN(A2:A20)` | 84 |
| Mode | `=MODE(A2:A20)` (or `=MODE.SNGL`) | 86 (the only score that appears twice) |
| Minimum | `=MIN(A2:A20)` | 52 |
| Maximum | `=MAX(A2:A20)` | 99 |
| Range | `=MAX(A2:A20)-MIN(A2:A20)` | 47 |

`MIN` and `MAX` are especially useful with large data sets (thousands of rows) where you can't spot the extremes by eye.
- `A2:A20` means "all cells from A2 down to A20". That is $20 - 2 + 1 = 19$ cells.
- If two values are tied for the mode, `MODE` shows only one of them. `MODE.MULT` lists all of them.
- What each number means is explained in Lesson 3.2.

---

## Spread: standard deviation and variance

| What you want | Sample (usual choice) | Population |
|---|---|---|
| Standard deviation | `=STDEV.S(A2:A20)` → 12.46 | `=STDEV.P(A2:A20)` |
| Variance | `=VAR.S(A2:A20)` | `=VAR.P(A2:A20)` |

Variance = SD², so if the SD is in cell `E10`, then `=E10^2` gives the same value as `VAR.S`.

- With the result above: $12.46^2 \approx 155.3$, so the sample variance is about 155.
- `.S` divides by $n - 1 = 18$ and `.P` divides by $n = 19$. So `.P` is always a little smaller: $12.46 \times \sqrt{\dfrac{18}{19}} \approx 12.13$. Lesson 3.11 explains the difference.

---

## Quartiles

`=QUARTILE(A2:A20, k)`, where `k` is 0-4.

Newer versions also have `QUARTILE.INC` (same as `QUARTILE`) and `QUARTILE.EXC`, which give slightly different answers.

| `k` | Meaning | Equivalent | Video result |
|---:|---|---|---|
| 0 | 0th percentile | minimum | 52 |
| 1 | $Q_1$, 25th percentile | | 75 |
| 2 | $Q_2$, 50th percentile | median | 84 |
| 3 | $Q_3$, 75th percentile | | 88.5 |
| 4 | 100th percentile | maximum | 99 |

**How Excel finds a quartile.** `QUARTILE` and `PERCENTILE` sort the data, go to one position in the list, and read the value there. For the decimal $p$ (0.25 for $Q_1$) the position is

$$\text{position} = 1 + (n - 1)\,p.$$

Why: $p = 0$ must give position 1 (the minimum) and $p = 1$ must give position $n$ (the maximum). There are $n - 1$ steps between them, and you walk the part $p$ of these steps.

*Step 1. Use it on a small list.* Take 2, 3, 5, 5, 7, 8, 9, 10, 12 from Lesson 3.1, with $n = 9$, and look for $Q_1$:

$$\text{position} = 1 + (9 - 1)(0.25) = 1 + 2 = 3$$

The 3rd value is 5, so $Q_1 = 5$.

*Step 2. A position between two values.* Now look for the 90th percentile:

$$\text{position} = 1 + (9 - 1)(0.9) = 1 + 7.2 = 8.2$$

*Step 3. Go 0.2 of the way.* The 8th value is 10 and the 9th value is 12:

$$\boxed{10 + 0.2 \times (12 - 10) = 10.4}$$

- `QUARTILE.EXC` uses the position $(n + 1)\,p$ instead. For $Q_1$ this is $10 \times 0.25 = 2.5$, halfway between 3 and 5, so $Q_1 = 4$.
- For this list, the two answers 5 and 4 are the two conventions of Lesson 3.1: the median 7 counted in both halves, or left out of both.
- In the video, $n = 19$. $Q_3$ is at position $1 + 18(0.75) = 14.5$, halfway between the 14th and the 15th score. That is why it can be 88.5 although all the scores are whole numbers.

---

## Percentiles

`=PERCENTILE(A2:A20, p)` (or `PERCENTILE.INC`).

Enter $p$ as a **decimal**: the 25th percentile is `0.25`, **not** `25`.

| Percentile | Formula | Same as |
|---|---|---|
| 0th | `=PERCENTILE(A2:A20, 0)` | minimum, `QUARTILE(...,0)` |
| 25th | `=PERCENTILE(A2:A20, 0.25)` | $Q_1$ |
| 40th | `=PERCENTILE(A2:A20, 0.40)` | |
| 50th | `=PERCENTILE(A2:A20, 0.5)` | median, $Q_2$ |
| 75th | `=PERCENTILE(A2:A20, 0.75)` | $Q_3$ |
| 90th | `=PERCENTILE(A2:A20, 0.9)` | (94.4 in the video) |
| 100th | `=PERCENTILE(A2:A20, 1)` | maximum |

---

## Deciles

**Deciles** split the data into **10** equal parts ("deci" = one tenth), just as quartiles split it into 4. Excel has no decile function, so use `PERCENTILE`:

| Decile | Formula |
|---|---|
| $D_0$ | `=PERCENTILE(A2:A20, 0)` (minimum) |
| $D_1$ | `=PERCENTILE(A2:A20, 0.1)` |
| $D_5$ | `=PERCENTILE(A2:A20, 0.5)` (median) |
| $D_7$ | `=PERCENTILE(A2:A20, 0.7)` |
| $D_{10}$ | `=PERCENTILE(A2:A20, 1)` (maximum) |

In general, decile $k$ is `PERCENTILE(range, k/10)`.

---

## Key takeaways

- `SUM`, `COUNT`, `AVERAGE`, `MEDIAN`, `MODE`, `MIN`, `MAX` cover the basics.
- Use `STDEV.S` / `VAR.S` for **samples** and `STDEV.P` / `VAR.P` for **populations**.
- `QUARTILE(range, 0…4)`, `PERCENTILE(range, decimal)`. Deciles = `PERCENTILE(range, k/10)`.
- Excel's quartile and percentile rules can differ slightly from hand methods, because there are several conventions.
