# Lesson 3.6 - How to Find the Weighted Mean

> **Video:** [How To Find The Weighted Mean and Weighted Average In Statistics](https://www.youtube.com/watch?v=LdrBNhWw9AM) by The Organic Chemistry Tutor
> **Chapter:** [3 - Central Tendency](https://www.video-tutor.net/central-tendency-and-variation.html)

## Formula

$$\bar x_w = \frac{\sum w x}{\sum w} = \frac{w_1x_1 + w_2x_2 + \dots + w_nx_n}{w_1 + w_2 + \dots + w_n}$$

- $x$ = the values you want to average.
- $w$ = the **weight** of each value: a frequency, a count of people, a percentage, credit hours, a volume, ...
- If the weights are percentages that add to 100% (or decimals that add to 1), the denominator is 1 and you only need the numerator.

> **How to decide which is $x$ and which is $w$:** $x$ is the thing you want the *average of*. $w$ is *how much each one counts*.

**Where the formula comes from.** Start from the ordinary mean of 16, 16, 16, 16, 20, 20:

$$\bar x = \frac{16 + 16 + 16 + 16 + 20 + 20}{6} = \frac{4(16) + 2(20)}{4 + 2}$$

- The 16 counts 4 times and the 20 counts 2 times. These counts are the weights.
- The top adds "how often × value". The bottom counts how many values there are in total.
- Nothing in this needs whole numbers. So the weights can also be percentages, hours or litres.

**Why you divide by $\sum w$ and not by $n$.** Divide each weight by the total weight. Then you see the share of each value:

$$\bar x_w = \frac{w_1}{\sum w}\,x_1 + \frac{w_2}{\sum w}\,x_2 + \dots$$

- Here the shares are $\dfrac46$ and $\dfrac26$, and shares must add up to 1.
- Percentages are already shares: 20% means 0.20 of the whole. They add up to 100% = 1, and that is why there is nothing left to divide by.
- If all weights are equal, $w = 1$, you get the ordinary mean back: $\dfrac{\sum x}{n}$.

![Weighted values drawn as circles sized by weight, with the balance point marked](../figures/weighted_mean_balance.png)

Picture each value as a weight on a beam.

The weighted mean is where the beam balances, so it moves toward the heavier weights:

- 84.8 instead of 86 for the class averages;
- 40% instead of 35% for the antifreeze mixture.

**Why the beam balances there.** The pull of each value is its weight times its distance from the balance point. All the pulls together must be 0:

$$\sum w\,(x - \bar x_w) = \sum w x - \bar x_w \sum w = \sum w x - \frac{\sum w x}{\sum w}\sum w = 0$$

Check with the antifreeze of Example 6: $5(20 - 40) + 10(50 - 40) = -100 + 100 = 0$ ✓

---

## Example 1 - a weighted mean with frequencies as weights

Data (10 values): one 10, one 12, four 16s, three 20s, one 24.

Ordinary mean: $\dfrac{170}{10} = 17$

Weighted mean, using frequencies as weights:

$$\bar x_w = \frac{\sum w x}{\sum w} = \frac{1(10) + 1(12) + 4(16) + 3(20) + 1(24)}{1 + 1 + 4 + 3 + 1} = \frac{170}{10} = 17$$

The two give the same answer: a mean computed from a frequency table **is** a weighted mean.

---

## Example 2 - combining group averages

In a class of 20: 8 students averaged 86, 7 averaged 74, and 5 averaged 98.

What is the class average?

$$\bar x_w = \frac{\sum w x}{\sum w} = \frac{8(86) + 7(74) + 5(98)}{8 + 7 + 5} = \frac{688 + 518 + 490}{20} = \frac{1696}{20} = 84.8$$

> Averaging 86, 74 and 98 directly gives 86, which is wrong because the groups are different sizes.

**Why this is the true class average.** An average of 86 for 8 students means that their scores add up to $8 \times 86 = 688$ (mean = total ÷ count, so total = count × mean). In the same way the other groups have totals 518 and 490. So 1696 is the total of all 20 scores, and dividing by 20 gives the mean of the whole class.

---

## Example 3 - percentages as weights

At a college, 20% of students average 140 lb, 35% average 160 lb, 30% average 175 lb, and 15% average 195 lb.

$$\bar x_w = \sum w x \qquad (\text{the weights add up to } 1)$$

$$\bar x_w = 0.20(140) + 0.35(160) + 0.30(175) + 0.15(195)$$

$$\bar x_w = 28 + 56 + 52.5 + 29.25 = 165.75 \text{ lb}$$

(The weights add to $1$, so there is nothing to divide by.)

Check: $0.20 + 0.35 + 0.30 + 0.15 = 1.00$ ✓. To turn a percentage into a decimal, divide by 100: $35\% = \dfrac{35}{100} = 0.35$.

---

## Example 4 - final semester grade

| Category | Weight | John | Kelly |
|---|---:|---:|---:|
| Homework | 15% | 92 | 100 |
| Quizzes | 10% | 74 | 82 |
| Lab | 20% | 83 | 95 |
| Tests | 25% | 76 | 70 |
| Final exam | 30% | 88 | 76 |

**John:** $0.15(92) + 0.10(74) + 0.20(83) + 0.25(76) + 0.30(88) = 13.8 + 7.4 + 16.6 + 19 + 26.4 = \mathbf{83.2}$

**Kelly:** $0.15(100) + 0.10(82) + 0.20(95) + 0.25(70) + 0.30(76) = 15 + 8.2 + 19 + 17.5 + 22.8 = \mathbf{82.5}$

- Kelly did better on homework, quizzes and lab, but those are only **45%** of the grade.
- John did better on tests and the final, which are **55%**, so his weighted grade is slightly higher.

---

## Example 5 - grade point average (GPA)

- Points: A = 4, B = 3, C = 2.
- Weights = credit hours.

| Course | Credit hours $w$ | Grade | Points $x$ | $w \cdot x$ |
|---|---:|:---:|---:|---:|
| Chemistry | 3 | B | 3 | 9 |
| Physics | 3 | C | 2 | 6 |
| Lab | 1 | A | 4 | 4 |
| Calculus | 4 | A | 4 | 16 |
| English | 3 | B | 3 | 9 |
| **Total** | **14** | | | **44** |

$$\text{GPA} = \frac{\sum (\text{credits} \times \text{grade points})}{\sum \text{credits}} = \frac{44}{14} \approx 3.14$$

---

## Example 6 - mixing solutions

Rachel mixes **5 gal of 20%** antifreeze with **10 gal of 50%** antifreeze.

Is the mixture closer to 20% or 50%?

- An equal-weight average would be 35%.
- The 50% solution has more volume, so it carries more weight. The answer must be between 35% and 50%.

$$C = \frac{V_1 C_1 + V_2 C_2}{V_1 + V_2} = \frac{5(20\%) + 10(50\%)}{5 + 10} = \frac{100 + 500}{15} = \frac{600}{15} = 40\%$$

- The mixture is **40%**, closer to 50% as predicted.
- The gallons cancel, leaving a percentage.

**Check by counting the antifreeze itself.** The first liquid holds 20% of 5 gal, which is $0.20 \times 5 = 1$ gal of pure antifreeze. The second holds $0.50 \times 10 = 5$ gal. Together there are 6 gal of antifreeze in 15 gal of mixture:

$$C = \frac{\text{antifreeze}}{\text{mixture}} = \frac{1 + 5}{15} = \frac{6}{15} = 0.40 = 40\% \ ✓$$

---

## Key takeaways

- Weighted mean = $\sum wx / \sum w$.
- Use it whenever the values **don't count equally**: group averages, course grades, GPA, mixtures.
- The weighted mean is pulled toward the values with the **largest weights**.
