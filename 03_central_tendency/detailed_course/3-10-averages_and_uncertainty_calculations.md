# Lesson 3.10 - Averages and Uncertainty Calculations

> **Video:** [Averages and Uncertainty Calculations](https://www.youtube.com/watch?v=CSJewgNUZKw) by The Organic Chemistry Tutor
> **Chapter:** [3 - Central Tendency](https://www.video-tutor.net/central-tendency-and-variation.html)

## Idea

Report a set of measurements as **mean ± uncertainty**, where the uncertainty here is **half the range**:

$$u = \frac{\text{max} - \text{min}}{2}, \qquad \text{result} = \bar x \pm u$$

- On a number line, the mean sits in the middle.
- Going up by $u$ reaches roughly the top of the data, and going down by $u$ reaches roughly the bottom.
- So $\bar x \pm u$ spans about the whole range.

**Why half of the range.** The data runs from min to max, so its length is $\text{max} - \text{min}$. An interval $\bar x \pm u$ reaches $u$ down and $u$ up, so its length is $2u$. Set the two lengths equal:

$$2u = \text{max} - \text{min} \quad\Rightarrow\quad u = \frac{\text{max} - \text{min}}{2}$$

- The fit is exact only when the mean lies exactly halfway between min and max. That point is the midrange (Lesson 3.4).
- When the mean lies a little higher or lower, the interval shifts, and one end of the data can stick out.

The uncertainty is usually **rounded to one significant figure**.

- **Significant figures** are the digits that carry information. You start counting at the first digit that is not 0.
- One significant figure: $9.5 \to 10$, $\ 4.5 \to 5$, $\ 0.237 \to 0.2$, $\ 1340 \to 1000$. A digit 5 or higher after the kept digit rounds up.
- Why only one: $u$ is a rough guess of the error. A second digit would pretend that you know the error better than you do.

> This "half the range" rule is a quick estimate common in lab courses. Later chapters use the standard deviation and the standard error as more formal measures of uncertainty.

---

## Example 1 - test scores

Scores: 79, 84, 91, 86, 95, 77, 88, 96

- Mean: $\bar x = \dfrac{\sum x}{n} = \dfrac{696}{8} = 87$
- Uncertainty: $u = \dfrac{\text{max} - \text{min}}{2} = \dfrac{96 - 77}{2} = \dfrac{19}{2} = 9.5 \approx 10$ (1 significant figure)

$$\text{score} = \bar x \pm u = 87 \pm 10$$

Check:

- $87 - 10 = 77$
- $87 + 10 = 97$
- So every score lies inside this interval.

Without rounding, the interval would be $87 \pm 9.5$, from 77.5 to 96.5. The lowest score, 77, would be just outside, because the mean 87 lies a little above the midrange $\dfrac{96 + 77}{2} = 86.5$. Here the rounding up helps.

![Data with the mean plus-or-minus uncertainty interval shaded](../figures/mean_plus_minus_uncertainty.png)

- The interval mean +- (half the range) covers nearly all of the data.
- For the velocities, rounding the uncertainty to 5 leaves the largest value, 55, just outside the interval.

---

## Example 2 - velocity measured once per second

Velocities: 46, 48, 47, 48, 51, 53, 55, 52, 50, 46

- Mean: $\bar x = \dfrac{\sum x}{n} = \dfrac{496}{10} = 49.6$
- Uncertainty: $u = \dfrac{\text{max} - \text{min}}{2} = \dfrac{55 - 46}{2} = 4.5 \approx 5$

$$v = \bar x \pm u = 49.6 \pm 5$$

- This gives the interval 44.6 to 54.6.
- The maximum 55 sits just outside it, so the summary is close but not perfect.

> **Significant-figure note:** many lab manuals also round the mean to the same decimal place as the uncertainty, giving $50 \pm 5$.

**How to round to the same place.** The uncertainty 5 has its last digit in the ones place. So the mean is rounded to the ones place too: $49.6 \to 50$. If $u$ were 0.2, the mean would keep one decimal. The reason: when the value is unsure by 5, the ".6" means nothing.

**When this method fails.** One extreme value makes $u$ very large. For 1, 1, 1, 1, 11 we get $\bar x = \dfrac{15}{5} = 3$ and $u = \dfrac{11 - 1}{2} = 5$. The interval $3 \pm 5$ goes from $-2$ to $8$. It includes negative values that never occurred and misses the 11. For such data use the standard deviation (Lesson 3.11) or the quartiles (Chapter 4).

---

## Key takeaways

- Mean = sum ÷ count. Uncertainty (quick method) = range ÷ 2.
- Round the uncertainty to **one significant figure**.
- Write the result as $\bar x \pm u$. The interval should cover nearly all the data.
