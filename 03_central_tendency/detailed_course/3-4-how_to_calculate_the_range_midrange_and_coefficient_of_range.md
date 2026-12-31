# Lesson 3.4 - How to Calculate the Range, Midrange, and Coefficient of Range

> **Video:** [How To Calculate the Range, MidRange, and Coefficient of Range](https://www.youtube.com/watch?v=Ajg0Z7wXZRI) by The Organic Chemistry Tutor
> **Chapter:** [3 - Central Tendency](https://www.video-tutor.net/central-tendency-and-variation.html)

## Formulas

Let $H$ = highest value and $L$ = lowest value.

| Quantity | Formula | Meaning |
|---|---|---|
| **Range** | $H - L$ | Total spread of the data |
| **Midrange** | $\dfrac{H + L}{2}$ | Halfway point between the extremes |
| **Coefficient of range** (CR) | $\dfrac{H - L}{H + L}$ | Range relative to the size of the values (no units) |

**Why the midrange has this formula.** Start at $L$ and walk half of the range upwards:

$$L + \frac{H - L}{2} = \frac{2L}{2} + \frac{H - L}{2} = \frac{2L + H - L}{2} = \frac{H + L}{2}$$

**Where the coefficient of range comes from.** It compares half of the range with the midrange:

$$\text{CR} = \frac{\text{half of the range}}{\text{midrange}} = \frac{\frac{H - L}{2}}{\frac{H + L}{2}} = \frac{H - L}{H + L}$$

The two halves cancel. So CR says how far the extremes lie from the middle point, as a fraction of that middle point.

---

## Example

In the given data set, the lowest value is $L = 5$ and the highest is $H = 45$.

**(a) Range**
$$\text{range} = H - L = 45 - 5 = 40$$

**(b) Midrange**
$$\text{midrange} = \frac{H + L}{2} = \frac{45 + 5}{2} = \frac{50}{2} = 25$$

**(c) Coefficient of range**
$$\text{CR} = \frac{H - L}{H + L} = \frac{45 - 5}{45 + 5} = \frac{40}{50} = \frac{4}{5} = 0.8$$

![Number line showing the lowest and highest values, the range and the midrange](../figures/range_midrange.png)

All three measures come from just the two extreme values: the range is the distance between them, the midrange is the point halfway between them, and the coefficient of range compares the range with their sum.

**What $\text{CR} = 0.8$ tells you.** The extremes lie 80% of the midrange away from it: $0.8 \times 25 = 20$, and $25 - 20 = 5$ and $25 + 20 = 45$ ✓

- For positive data, CR lies between 0 and 1. It is 0 when all values are equal ($H = L$). It comes close to 1 when $L$ is very small next to $H$.
- **No units:** if you measure in other units, every value is multiplied by the same number $k$, and $k$ cancels: $\dfrac{kH - kL}{kH + kL} = \dfrac{k(H - L)}{k(H + L)} = \dfrac{H - L}{H + L}$.
- **Comparing two data sets:** weights from 5 to 45 kg have $\text{CR} = 0.8$. Weights from 505 to 545 kg have the same range, 40, but $\text{CR} = \dfrac{40}{1050} \approx 0.04$. A spread of 40 kg is large for light things and small for heavy things.
- Use CR only for data with a true zero (Lesson 1.5) and no negative values. With $L = -45$ and $H = 45$ you would divide by 0.

---

## Key takeaways

- All three use only the **highest** and **lowest** values, so they are sensitive to outliers.
- The midrange is a measure of center. The range and coefficient of range are measures of spread.
- The coefficient of range has no units, so it can compare the spread of data sets measured on different scales.
