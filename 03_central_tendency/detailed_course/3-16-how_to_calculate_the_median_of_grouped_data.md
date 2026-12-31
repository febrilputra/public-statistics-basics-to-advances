# Lesson 3.16 - How to Calculate the Median of Grouped Data

> **Video:** [How To Calculate the Median of Grouped Data](https://www.youtube.com/watch?v=8tPXYlvbRxA) by The Organic Chemistry Tutor
> **Chapter:** [3 - Central Tendency](https://www.video-tutor.net/central-tendency-and-variation.html)

## Formula

$$\text{median} = L + \left(\frac{\frac{n}{2} - C}{f}\right) h$$

| Symbol | Meaning |
|---|---|
| $L$ | **Lower boundary** of the median class |
| $n$ | Total frequency, $\sum f$ |
| $C$ | **Cumulative frequency of the class before** the median class |
| $f$ | Frequency of the median class |
| $h$ | Class width, **upper boundary − lower boundary** |

### Class boundaries vs class limits

If the classes are written 60-69, 70-79, ..., there is a gap between 69 and 70. The **boundaries** sit halfway across each gap:

- lower boundary of 70-79 = $\dfrac{69 + 70}{2} = 69.5$
- upper boundary of 70-79 = $\dfrac{79 + 80}{2} = 79.5$
- width $h = 79.5 - 69.5 = 10$, **not** $79 - 70 = 9$

The class 70-79 contains the **ten** scores 70, 71, ..., 79, so a width of 10 is right. If the classes already touch (20k to 40k, 40k to 60k), limits and boundaries are the same, and there is nothing to correct.

### Where the formula comes from

The table says that 9 scores lie in 70-79, but not where. We assume that they are spread evenly over the class. Then "part of the scores" is the same as "part of the width".

**Deriving the grouped median.** Call the median $M$. Going from $L$ to $M$ covers the same part of the width as it covers of the scores:

$$\frac{\text{distance walked}}{\text{class width}} = \frac{\text{values passed}}{\text{values in the class}}$$

*Step 1. Write the left side.* We walk from $L$ to $M$, and the class is $h$ wide:

$$\frac{M - L}{h} = \frac{\text{values passed}}{\text{values in the class}}$$

*Step 2. Write the right side.* The median has $\dfrac n2$ values below it. Before the class there are already $C$ values. So in the class we still pass $\dfrac n2 - C$ of its $f$ values:

$$\frac{M - L}{h} = \frac{\frac n2 - C}{f}$$

*Step 3. Multiply both sides by $h$.*

$$M - L = \left(\frac{\frac n2 - C}{f}\right) h$$

*Step 4. Add $L$ on both sides.*

$$\boxed{M = L + \left(\frac{\frac n2 - C}{f}\right) h}$$

- In words: start at the lower boundary and walk the missing part of the way through the class.
- This method, a straight line between two known points, is called **linear interpolation**.
- The answer is an estimate, because the scores are not really spread evenly.

---

## Example

| Grade | $f$ | Cumulative $f$ |
|---|---:|---:|
| 40-49 | 3 | 3 |
| 50-59 | 5 | 8 |
| 60-69 | 6 | **14** ← $C$ |
| **70-79** | **9** | 23 ← median class |
| 80-89 | 8 | 31 |
| 90-100 | 7 | 38 |

**Step 1 - find the median class.**

- $n = 38$ and $n/2 = 19$.
- The classes hold the scores in positions 1-3, 4-8, 9-14 and **15-23**, ...
- The 19th value is in the **70-79** class.

**Step 2 - collect the values.**

- $L = 69.5$
- $C = 14$
- $f = 9$
- $h = 10$

**Step 3 - substitute.**

$$\text{median} = L + \left(\frac{\frac{n}{2} - C}{f}\right) h = 69.5 + \left(\frac{19 - 14}{9}\right)(10) = 69.5 + \frac{50}{9} \approx 69.5 + 5.56 = 75.06$$

The median is about **75.1**, which is inside the median class 70-79 as it should be.

> **Correction to the video:** the video gives 75.5 (repeating) as the result. But $50/9 \approx 5.56$ and $69.5 + 5.56 \approx 75.06$, so the correct median is about **75.06**.

![Cumulative frequency curve with the median found at n/2 = 19](../figures/grouped_median_ogive.png)

The formula is the same as reading the cumulative frequency curve.

- Go across from n/2 = 19 to the curve, then straight down.
- The median lands about 5/9 of the way through the 69.5-79.5 class.

---

## Example 2 - student weights

The table of Lesson 3.14, Example 2:

| Weight (lb) | $f$ | Cumulative $f$ |
|---|---:|---:|
| 120-139 | 6 | 6 |
| 140-159 | 8 | **14** ← $C$ |
| **160-179** | **12** | 26 ← median class |
| 180-199 | 7 | 33 |
| 200-220 | 3 | 36 |

**Median weight.** We start from the formula:

$$\text{median} = L + \left(\frac{\frac n2 - C}{f}\right) h$$

*Step 1. Find the median class.* $\dfrac n2 = \dfrac{36}{2} = 18$. The class 160-179 holds positions 15 to 26, so it is this one.

*Step 2. Find the boundaries and the width.*

$$L = \frac{159 + 160}{2} = 159.5, \qquad \text{upper} = \frac{179 + 180}{2} = 179.5, \qquad h = 179.5 - 159.5 = 20$$

*Step 3. Put in the numbers.* $C = 14$ and $f = 12$:

$$\text{median} = 159.5 + \left(\frac{18 - 14}{12}\right)(20)$$

*Step 4. Calculate.*

$$\boxed{\text{median} = 159.5 + \frac{80}{12} \approx 159.5 + 6.67 = 166.2 \text{ lb}}$$

Check: we need 4 of the 12 values, one third of the class. One third of 20 lb is 6.67 lb ✓

---

## Key takeaways

- Find the **median class** first, using the cumulative frequency to locate position $n/2$.
- Use class **boundaries** (69.5, 79.5) for $L$ and $h$ when there are gaps between class limits.
- $C$ is the cumulative frequency **before** the median class, not including it.
- Check that the answer lies inside the median class.
