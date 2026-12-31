# Lesson 3.3 - How to Calculate the Median Using a Formula

> **Video:** [How To Calculate The Median Using a Formula](https://www.youtube.com/watch?v=xkDrB6LQFP0) by The Organic Chemistry Tutor
> **Chapter:** [3 - Central Tendency](https://www.video-tutor.net/central-tendency-and-variation.html)

## The formulas

First **sort the data** in ascending order.

Let $a_k$ be the $k$-th value in the sorted list.

**When $n$ is odd:**

$$\text{median} = a_{\frac{n+1}{2}}$$

**When $n$ is even:**

$$\text{median} = \frac{a_{\frac{n}{2}} + a_{\frac{n}{2}+1}}{2}$$

This is the average of the two middle terms.

The formula tells you **which position** holds the median, which is handy when $n$ is large.

**Where the odd formula comes from.** The median must have the same number of values on each side. Call its position $p$ and write down that both sides are equal:

$$\text{values before} = \text{values after}$$

*Step 1. Count both sides.* Before position $p$ there are $p - 1$ values. After it there are $n - p$ values:

$$p - 1 = n - p$$

*Step 2. Collect $p$ on the left.* Add $p$ and add 1 on both sides:

$$2p = n + 1$$

*Step 3. Divide by 2.*

$$\boxed{p = \frac{n + 1}{2}}$$

Check with $n = 7$: $p = 4$. There are 3 values before it and $7 - 4 = 3$ after it ✓

**Where the even formula comes from.** For $n = 8$ the same formula gives $p = 4.5$. No value sits there, so no single value can be the middle.

- Cut the sorted list into two equal halves with $\dfrac n2$ values each.
- The last value of the lower half is $a_{\frac n2}$. The first value of the upper half is $a_{\frac n2 + 1}$.
- Any number between these two splits the data in half. By agreement we take the point halfway between them, which is their average.

**With a large $n$:**

- $n = 101$ (odd): $\dfrac{101 + 1}{2} = 51$, so the median is $a_{51}$. There are 50 values on each side.
- $n = 100$ (even): $\dfrac{100}{2} = 50$, so the median is $\dfrac{a_{50} + a_{51}}{2}$.

In a frequency table you find $a_{51}$ with running totals (Lesson 2.1).

---

## Example 1 - odd $n$

Data: 7, 14, 5, 19, 26, 42, 13

Sorted: 5, 7, 13, **14**, 19, 26, 42 ($n = 7$)

$$\frac{n+1}{2} = \frac{8}{2} = 4 \;\Rightarrow\; \text{median} = a_4 = 14$$

![Sorted values in numbered boxes with the median position highlighted](../figures/median_position.png)

The formula only tells you a position in the sorted list.

- With 7 values the 4th box is the median.
- With 8 values there is no single middle box, so the 4th and 5th are averaged.

## Example 2 - even $n$

Data: 8, 21, 14, 36, 17, 2, 56, 41

Sorted: 2, 8, 14, **17, 21**, 36, 41, 56 ($n = 8$)

$$\frac{n}{2} = 4, \quad \frac{n}{2} + 1 = 5 \;\Rightarrow\; \text{median} = \frac{a_4 + a_5}{2} = \frac{17 + 21}{2} = 19$$

---

## Key takeaways

- Always sort first. The formula gives a **position**, not a value.
- Odd $n$: one middle term at position $(n+1)/2$.
- Even $n$: average the terms at positions $n/2$ and $n/2 + 1$.
