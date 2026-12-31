# Lesson 9.2 - How to Find the Z-score Given the Confidence Intervals

> **Video:** [How To Find The Z Score Given The Confidence Level of a Normal Distribution](https://www.youtube.com/watch?v=sJyZ9vRhP7o) by The Organic Chemistry Tutor
> **Chapter:** [9 - Confidence Intervals](https://www.video-tutor.net/confidence-intervals.html)

## Common values to memorize

| Confidence level | $z$ |
|---:|---:|
| 90% | 1.645 |
| 95% | 1.96 |
| 98% | 2.33 |
| 99% | 2.575 |

## Method for any confidence level

**Step 1 - area to the left of $+z$:**

$$\text{left area} = \frac{1 + \text{CL}}{2}$$

**Why:**

- The confidence level is the area between $-z$ and $+z$.
- The leftover $1 - \text{CL}$ is split evenly between the two tails.

For 95%:

```
  0.025  |          0.95           |  0.025
 ────────┼─────────────────────────┼────────
        -z           mean         +z
 left area up to +z = 0.95 + 0.025 = 0.975
```

**The same with letters.** Middle area plus one tail:

$$\text{CL} + \frac{1 - \text{CL}}{2} = \frac{2\,\text{CL}}{2} + \frac{1 - \text{CL}}{2} = \frac{1 + \text{CL}}{2}.$$

**Step 2 - find that area inside a positive z-table** (one that gives **left** areas).

Read the row (ones and tenths digits) and the column (hundredths digit), then add them.

*Example:* 0.975 sits in row **1.9**, column **0.06**, so $z = 1.9 + 0.06 = 1.96$.

![Four normal curves showing the middle area and critical z for 90, 95, 98 and 99 percent confidence](../figures/critical_z_values.png)

- The confidence level is the middle area, and each tail gets half of what is left.
- The left area up to +z is (1 + CL)/2, which is the number to look up in the z-table.

**All four common values, looked up:**

| Confidence level | Left area | What the table shows | $z$ |
|---:|---:|---|---:|
| 90% | 0.95 | 0.94950 at 1.64 and 0.95053 at 1.65, equally close, so take the average | 1.645 |
| 95% | 0.975 | 0.97500 at 1.96 | 1.96 |
| 98% | 0.99 | 0.98983 at 2.32 and 0.99010 at 2.33, the second is closer | 2.33 |
| 99% | 0.995 | 0.99492 at 2.57 and 0.99506 at 2.58, equally close, so take the average | 2.575 |

- A computer gives 2.326 for 98% and 2.576 for 99%. The small difference comes from the rounding in the table.

---

## Practice

**97% confidence**
$$\text{left area} = \frac{1 + \text{CL}}{2} = \frac{1 + 0.97}{2} = 0.985 \;\Rightarrow\; \text{row } 2.1,\ \text{column } 0.07 \;\Rightarrow\; z = 2.17$$

**92% confidence**
$$\text{left area} = \frac{1 + \text{CL}}{2} = \frac{1 + 0.92}{2} = 0.96$$
The closest table entry is 0.95994, in row **1.7**, column **0.05**, so $z = 1.75$.

**From z back to the confidence level.** Sometimes $z$ is given, for example $z = 1.5$, and we want CL. Start from the same equation:

$$\text{left area} = \frac{1 + \text{CL}}{2}.$$

*Step 1. Multiply by 2.*

$$2 \times \text{left area} = 1 + \text{CL}.$$

*Step 2. Take 1 away.*

$$\text{CL} = 2 \times \text{left area} - 1.$$

*Step 3. Put in the table value.* For $z = 1.5$ the left area is 0.93319:

$$\boxed{\text{CL} = 2(0.93319) - 1 = 0.86638 \approx 86.6\%}$$

Quick check with a known value: $z = 1.96$ gives $2(0.975) - 1 = 0.95$ ✓.

---

## Key takeaways

- Left area $= (1 + \text{CL})/2$. Look it up in the body of the z-table to read off $z$.
- If the exact area isn't in the table, use the closest entry, or average two entries that are equally close (e.g. 90% → 1.645).
- Know 1.645, 1.96, 2.33 and 2.575 by heart.
