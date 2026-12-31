# Lesson 2.9 - How to Make a Frequency Polygon

> **Video:** [How To Make a Frequency Polygon](https://www.youtube.com/watch?v=y7Wb9AjbRjo) by The Organic Chemistry Tutor
> **Chapter:** [2 - Graphs and Tables](https://www.video-tutor.net/graphs-and-tables.html)

## Idea

A **frequency polygon** is a line graph of a frequency distribution.

- Plot the frequency of each class at the class's **midpoint**, then connect the points with straight lines.
- Add one extra point **at frequency 0** at each end, so the shape closes onto the x-axis.

## Steps

1. Make a **frequency distribution table** with equal-width classes.
2. Find each class **midpoint**: $\text{midpoint} = \dfrac{\text{lower bound} + \text{upper bound}}{2}$
3. Add one **extra midpoint below** the first (first − class width) and one **above** the last (last + class width), each with frequency **0**.
4. Plot (midpoint, frequency) and connect the dots with straight lines.

**Why the midpoint?** The table only tells you that a value lies somewhere in the class. The middle is the fairest single number for the class, because no value can be further away from it than half a class width. It is the average of the two ends.

**Why the next midpoint is one class width away.** Moving to the next class adds the width $h$ to both ends:

$$\frac{(\text{lower} + h) + (\text{upper} + h)}{2} = \frac{\text{lower} + \text{upper}}{2} + \frac{2h}{2} = \text{midpoint} + h$$

So you compute only the first midpoint, and then keep adding $h$. In the example: 30, 50, 70, 90, 110.

---

## Example - incomes in a town (class width \$20k)

**Class boundaries.** Each class includes its lower bound but **not** its upper bound, so an income of exactly \$40k goes in the 40k-60k class:

$$20 \le I < 40, \quad 40 \le I < 60, \quad \dots$$

No income is below \$20k, and the highest is \$115k, so the classes run from 20k to 120k.

| Income range (k = \$1,000) | Frequency | Midpoint |
|---|---:|---:|
| 20k - < 40k | 5 | 30k |
| 40k - < 60k | 4 | 50k |
| 60k - < 80k | 4 | 70k |
| 80k - < 100k | 5 | 90k |
| 100k - < 120k | 2 | 110k |
| **Total** | **20** | |

For example, the 20k-40k class:

- It contains 32k, 25k, 39k, 26k and 25k, so its frequency is 5.
- Its midpoint is $(20 + 40)/2 = 30$k.

**Extra end points** (both with frequency 0):

- $30 - 20 = 10$k
- $110 + 20 = 130$k

| Midpoint | 10k | 30k | 50k | 70k | 90k | 110k | 130k |
|---|---:|---:|---:|---:|---:|---:|---:|
| Frequency | 0 | 5 | 4 | 4 | 5 | 2 | 0 |

![Frequency polygon of the incomes drawn over the matching histogram](../figures/frequency_polygon.png)

- Each point sits at a class **midpoint**, at the height of that class's bar.
- The two hollow points at 10k and 130k have frequency 0 and bring the polygon down to the axis at both ends.

**Why add the two extra points?** With them, the area under the polygon is the same as the area of the histogram. Each line cuts a small triangle off one bar and adds an equal triangle next to it. We check it on the numbers.

- Histogram: every bar is 20 wide, so the area is $20(5 + 4 + 4 + 5 + 2) = 20 \times 20 = 400$.
- Polygon: between two neighbouring points the shape is a trapezium with area $20 \times \dfrac{\text{left height} + \text{right height}}{2}$. Adding all six:

$$20 \times \left(\frac{0 + 5}{2} + \frac{5 + 4}{2} + \frac{4 + 4}{2} + \frac{4 + 5}{2} + \frac{5 + 2}{2} + \frac{2 + 0}{2}\right)$$

$$= 20 \times (2.5 + 4.5 + 4 + 4.5 + 3.5 + 1) = 20 \times 20 = 400 \ ✓$$

Without the two extra points, 2.5 and 1 would be missing, and the polygon would show too little.

**When to use a polygon instead of a histogram:** when you compare two groups. Two lines on top of each other stay readable, two sets of bars do not. If the groups have different sizes, plot relative frequencies (Lesson 2.2) instead of frequencies.

---

## Key takeaways

- Plot frequencies at **class midpoints**, not at class edges.
- Add one point with **frequency 0** on each side (one class width beyond the first and last midpoints) so the polygon starts and ends on the x-axis.
- State clearly which class a boundary value such as 40k belongs to. A common convention is $[\text{lower}, \text{upper})$.
