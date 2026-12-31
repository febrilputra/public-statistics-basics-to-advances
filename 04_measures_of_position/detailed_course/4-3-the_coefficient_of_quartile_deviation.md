# Lesson 4.3 - The Coefficient of Quartile Deviation

> **Video:** [How To Calculate the Coefficient of Quartile Deviation](https://www.youtube.com/watch?v=AUrzJeIEBA4) by The Organic Chemistry Tutor
> **Chapter:** [4 - Measures of Position](https://www.video-tutor.net/measures-of-position.html)

## Formulas

**Location of the $k$-th quartile** in the sorted data:

$$\text{position of } Q_k = \frac{k(n + 1)}{4}$$

The formula gives the **position**.

Read the **value** from the data.

| Quantity | Formula |
|---|---|
| Interquartile range | $\text{IQR} = Q_3 - Q_1$ |
| **Quartile deviation** (semi-interquartile range) | $\text{QD} = \dfrac{Q_3 - Q_1}{2}$ |
| **Coefficient of quartile deviation** | $\text{CQD} = \dfrac{Q_3 - Q_1}{Q_3 + Q_1}$ |

**Where the position formula comes from.** $Q_k$ is the percentile number $25k$: $Q_1 = P_{25}$, $Q_2 = P_{50}$, $Q_3 = P_{75}$. Put $25k$ into the location formula of Lesson 4.1:

$$\text{position of } Q_k = \frac{25k}{100}(n + 1) = \frac{k}{4}(n + 1) = \frac{k(n + 1)}{4}.$$

If the position is not a whole number, use the two neighbours. For $n = 12$ the position of $Q_1$ is $\dfrac{13}{4} = 3.25$, so $Q_1$ lies between the 3rd and the 4th value.

**Where the CQD comes from.** The CQD compares the quartile deviation with the middle of the box, $M$:

$$\text{CQD} = \frac{\text{QD}}{M}$$

*Step 1. Find the middle of the box.* It is the average of the two quartiles:

$$M = \frac{Q_1 + Q_3}{2}.$$

*Step 2. Find the distance from the middle to $Q_3$.* Write $Q_3$ as $\tfrac{2Q_3}{2}$ and subtract:

$$Q_3 - M = \frac{2Q_3 - Q_1 - Q_3}{2} = \frac{Q_3 - Q_1}{2} = \text{QD}.$$

The distance from $Q_1$ to the middle is the same. So the quartiles are $M - \text{QD}$ and $M + \text{QD}$. This is why the IQR is divided by 2.

*Step 3. Divide the two.*

$$\frac{\text{QD}}{M} = \frac{(Q_3 - Q_1)/2}{(Q_3 + Q_1)/2}.$$

*Step 4. Cancel the two halves.*

$$\boxed{\text{CQD} = \frac{Q_3 - Q_1}{Q_3 + Q_1}}$$

---

## Example

The data set has $n = 11$ values (already sorted). Its 3rd value is 14 and its 9th value is 35.

**Find the quartiles.**

- $Q_1$: position $\dfrac{k(n + 1)}{4} = \dfrac{1(11 + 1)}{4} = 3$ → 3rd value → $Q_1 = 14$
- $Q_3$: position $\dfrac{k(n + 1)}{4} = \dfrac{3(11 + 1)}{4} = 9$ → 9th value → $Q_3 = 35$

**(a) Interquartile range**
$$\text{IQR} = Q_3 - Q_1 = 35 - 14 = 21$$

**(b) Quartile deviation**
$$\text{QD} = \frac{Q_3 - Q_1}{2} = \frac{21}{2} = 10.5$$

**(c) Coefficient of quartile deviation**
$$\text{CQD} = \frac{Q_3 - Q_1}{Q_3 + Q_1} = \frac{35 - 14}{35 + 14} = \frac{21}{49} \approx 0.429$$

![Number line showing Q1, Q3, the IQR and the quartile deviation](../figures/quartile_deviation.png)

- The IQR is the width of the middle half of the data (35 - 14 = 21).
- The quartile deviation is half of that (10.5).
- The coefficient of quartile deviation divides the IQR by Q3 + Q1, which removes the units.

**What the three numbers say.** The middle of the box is $M = \dfrac{14 + 35}{2} = 24.5$.

- The middle half of the data lies in $24.5 \pm 10.5$, which is 14 to 35 ✓.
- $\dfrac{\text{QD}}{M} = \dfrac{10.5}{24.5} \approx 0.429$ ✓. The spread is about 43% of the middle value.

**Comparing two data sets.** Which varies more in a class, the heights or the weights? One is in centimetres and one is in kilograms, so the IQRs cannot be compared. The CQDs can:

| | $Q_1$ | $Q_3$ | IQR | CQD |
|---|---:|---:|---:|---|
| Height (cm) | 160 | 180 | 20 | $\dfrac{180 - 160}{180 + 160} = \dfrac{20}{340} \approx 0.059$ |
| Weight (kg) | 55 | 80 | 25 | $\dfrac{80 - 55}{80 + 55} = \dfrac{25}{135} \approx 0.185$ |

- The weights vary about three times as much, compared with their size.
- **Why the units vanish:** in metres, $\dfrac{1.80 - 1.60}{1.80 + 1.60} = \dfrac{0.20}{3.40} \approx 0.059$ again. The factor 100 is on the top and on the bottom, so it cancels.
- Use the CQD only for positive data. If $Q_1$ is negative, $Q_3 + Q_1$ can be near 0 and the ratio means nothing.

---

## Key takeaways

- QD = half the IQR. It is a spread measure that ignores the extreme 25% at each end.
- CQD = $(Q_3 - Q_1)/(Q_3 + Q_1)$ has **no units**, so it can compare spread across data sets, like the coefficient of range ($(H-L)/(H+L)$, Lesson 3.4).
