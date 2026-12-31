# Lesson 3.5 - How to Find the Missing Value Given the Mean

> **Video:** [How To Find The Missing Value Given The Mean](https://www.youtube.com/watch?v=l8KrAo089_U) by The Organic Chemistry Tutor
> **Chapter:** [3 - Central Tendency](https://www.video-tutor.net/central-tendency-and-variation.html)

## Idea

If you know the **target mean** and all values except one, you can solve for the missing value.

$$\bar x = \frac{x_1 + x_2 + \dots + x_n}{n} \quad\Longrightarrow\quad x_n = n\,\bar x - (x_1 + x_2 + \dots + x_{n-1})$$

In words: **missing value = (number of values × desired mean) − (sum of the known values).**

- $n\bar x$ is the **total** the scores must add up to.
- Subtract what you already have, and the remainder is the value you need.

**How to get the second formula from the first.** We start from the definition of the mean:

$$\bar x = \frac{x_1 + x_2 + \dots + x_n}{n}$$

*Step 1. Multiply both sides by $n$.* This removes the fraction:

$$n\,\bar x = x_1 + x_2 + \dots + x_n$$

*Step 2. Separate the missing value.* Put it alone at the end:

$$n\,\bar x = (x_1 + x_2 + \dots + x_{n-1}) + x_n$$

*Step 3. Subtract the known values on both sides.*

$$\boxed{x_n = n\,\bar x - (x_1 + x_2 + \dots + x_{n-1})}$$

The missing value does not have to be the last one. The order of adding does not matter, so you can call any missing value $x_n$.

---

## Example 1 - what score is needed on exam 5?

Kristen scored **82, 89, 85, 96** on her first four chemistry exams.

What does she need on the fifth exam to average **90**?

$$90 = \frac{82 + 89 + 85 + 96 + x_5}{5}$$

Multiply both sides by 5:

$$450 = 352 + x_5 \quad\Rightarrow\quad x_5 = 450 - 352 = 98$$

She needs a **98**.

**Check:** $\dfrac{82 + 89 + 85 + 96 + 98}{5} = \dfrac{450}{5} = 90$ ✓

**A second way, without big numbers.** Look only at how far each score lies from the target 90:

$$82 - 90 = -8, \qquad 89 - 90 = -1, \qquad 85 - 90 = -5, \qquad 96 - 90 = +6$$

- Together: $-8 - 1 - 5 + 6 = -8$. So far she is 8 points short.
- Distances from the mean always add up to 0 (Lesson 3.19). So the last score must be 8 above the target: $90 + 8 = 98$ ✓

![Bar charts of known exam scores, the target average, and the score needed](../figures/missing_value.png)

The needed score (orange) has to make up for the scores below the target line and use up the room left by the scores above it, so that the bars balance at the target average.

---

## Example 2 - what score is needed on exam 7?

Jim's first six exam scores are **76, 83, 69, 78, 85, 84**.

What does he need on the seventh exam to average **80**?

$$x_n = n\,\bar x - (x_1 + \dots + x_{n-1}) \;\Rightarrow\; x_7 = 7(80) - (76 + 83 + 69 + 78 + 85 + 84) = 560 - 475 = 85$$

He needs an **85**.

**Check:** $\dfrac{475 + 85}{7} = \dfrac{560}{7} = 80$ ✓

**When the target is out of reach.** Jim now wants an average of 85 instead of 80:

$$x_7 = n\,\bar x - (x_1 + \dots + x_6) = 7(85) - 475 = 595 - 475 = 120$$

An exam gives at most 100 points, so this is not possible. The best average he can still get is with a 100: $\dfrac{475 + 100}{7} = \dfrac{575}{7} \approx 82.1$.

---

## Key takeaways

- Required total = $n \times$ target mean.
- Missing value = required total − sum of the known values.
- If the answer is above the maximum possible score (e.g. over 100), the target average cannot be reached.
