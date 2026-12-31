# Lesson 3.17 - How to Calculate the Mode of Grouped Data

> **Video:** [How To Calculate the Mode of Grouped Data](https://www.youtube.com/watch?v=Sqkhzdn1eOU) by The Organic Chemistry Tutor
> **Chapter:** [3 - Central Tendency](https://www.video-tutor.net/central-tendency-and-variation.html)

## Formula

$$\text{mode} = L + h\left(\frac{f_m - f_1}{2f_m - f_1 - f_2}\right)$$

| Symbol | Meaning |
|---|---|
| $L$ | **Lower boundary** of the modal class |
| $h$ | Class width (upper boundary − lower boundary) |
| $f_m$ | Frequency of the **modal class** (the highest frequency) |
| $f_1$ | Frequency of the class **before** the modal class |
| $f_2$ | Frequency of the class **after** the modal class |

### Where the formula comes from

The formula is a rule for a good guess, not a law. The idea: the mode lies in the tallest class, and nearer to the taller neighbour. The figure below draws two straight lines inside the modal bar. The mode is where they cross.

**Deriving the grouped mode.** Let $t$ be the distance from the left edge $L$, so $t$ runs from 0 to $h$. The two lines have the heights

$$y_1 = f_1 + (f_m - f_1)\frac{t}{h}, \qquad y_2 = f_m - (f_m - f_2)\frac{t}{h}.$$

*Step 1. Check the two lines at the edges.* Line 1 starts at the height of the left neighbour and ends at the top of the bar. Line 2 starts at the top and ends at the height of the right neighbour:

$$t = 0:\ y_1 = f_1,\ y_2 = f_m, \qquad t = h:\ y_1 = f_m,\ y_2 = f_2$$

*Step 2. Set the heights equal.* That is where the lines cross:

$$f_1 + (f_m - f_1)\frac th = f_m - (f_m - f_2)\frac th$$

*Step 3. Bring the terms with $t$ to the left and the rest to the right.*

$$\big[(f_m - f_1) + (f_m - f_2)\big]\frac th = f_m - f_1$$

*Step 4. Add up the bracket.*

$$(2f_m - f_1 - f_2)\,\frac th = f_m - f_1$$

*Step 5. Solve for $t$.* Multiply by $h$ and divide by the bracket:

$$t = h\left(\frac{f_m - f_1}{2f_m - f_1 - f_2}\right)$$

*Step 6. Add the starting point.* The mode is at $L + t$:

$$\boxed{\text{mode} = L + h\left(\frac{f_m - f_1}{2f_m - f_1 - f_2}\right)}$$

**What the fraction says:**

- The top, $f_m - f_1$, is the step up from the left neighbour. The bottom is this step plus the step down to the right neighbour, $f_m - f_2$.
- Equal neighbours, $f_1 = f_2$: the fraction is $\frac12$, and the mode is the middle of the class.
- If the left neighbour is almost as tall as the modal bar, the fraction is near 0, and the mode is near the left edge.
- If the modal class is the first or the last one, the missing neighbour has frequency 0.

---

## Example

| Grade | $f$ |
|---|---:|
| 40-49 | 3 |
| 50-59 | 5 |
| 60-69 | 6 ← $f_1$ |
| **70-79** | **9** ← $f_m$ (modal class) |
| 80-89 | 8 ← $f_2$ |
| 90-100 | 7 |

**Values.**

- $L = 69.5$ (halfway between 69 and 70)
- $h = 79.5 - 69.5 = 10$
- $f_m = 9$
- $f_1 = 6$
- $f_2 = 8$

$$\text{mode} = L + h\left(\frac{f_m - f_1}{2f_m - f_1 - f_2}\right) = 69.5 + 10\left(\frac{9 - 6}{2(9) - 6 - 8}\right) = 69.5 + 10\left(\frac{3}{4}\right) = 69.5 + 7.5 = 77$$

**Does it make sense?**

- 77 lies in the modal class 70-79, and it is nearer 79 than 70.
- The class after the modal class has a higher frequency (8) than the class before it (6), so the mode is pulled toward the upper end.

![Histogram with the crossing-lines construction for the grouped mode](../figures/grouped_mode_construction.png)

A graphical version of the formula.

- The two lines joining the modal bar to its neighbours cross at grade 77.
- The mode leans toward 79.5 because the next class (8) is taller than the previous one (6).

---

## Example 2 - student weights

The frequencies of Lesson 3.14, Example 2: 6, **8**, **12**, **7**, 3 for the classes 120-139, 140-159, 160-179, 180-199, 200-220.

**Mode of the weights.** We start from the formula:

$$\text{mode} = L + h\left(\frac{f_m - f_1}{2f_m - f_1 - f_2}\right)$$

*Step 1. Find the modal class.* The highest frequency is 12, in the class 160-179. So $f_m = 12$, and the neighbours are $f_1 = 8$ and $f_2 = 7$.

*Step 2. Find the lower boundary and the width.*

$$L = \frac{159 + 160}{2} = 159.5, \qquad h = 179.5 - 159.5 = 20$$

*Step 3. Put in the numbers.*

$$\text{mode} = 159.5 + 20\left(\frac{12 - 8}{2(12) - 8 - 7}\right)$$

*Step 4. Calculate.*

$$\boxed{\text{mode} = 159.5 + 20 \times \frac49 \approx 159.5 + 8.89 = 168.4 \text{ lb}}$$

The left neighbour (8) is a little taller than the right one (7), so the mode lies a little left of the middle, 169.5 ✓

---

## Key takeaways

- The modal class is the one with the **highest frequency**.
- Use **boundaries** for $L$ and $h$: 69.5 and a width of 10, not 70 and 9.
- The formula shifts the mode toward whichever neighboring class has the larger frequency.
