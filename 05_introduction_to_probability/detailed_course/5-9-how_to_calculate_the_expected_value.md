# Lesson 5.9 - How to Calculate the Expected Value

> **Video:** [How To Calculate Expected Value](https://www.youtube.com/watch?v=b6VK2VPMXNI) by The Organic Chemistry Tutor
> **Chapter:** [5 - Introduction to Probability](https://www.video-tutor.net/introduction-to-probability.html)

## Formula

The **expected value** is the long-run **average** result per trial:

$$E(X) = \sum x\,P(x) = x_1p_1 + x_2p_2 + \dots + x_np_n$$

- $x$ = the value of each outcome (gains positive, losses **negative**)
- $p$ = its probability, as a **decimal**; all the $p$'s add up to 1
- $\sum$ means "add up over all outcomes" (Lesson 18.1).

**Where the formula comes from.** Play $N$ times, with $N$ very large. The average result per trial is

$$\text{average} = \frac{\text{total of all results}}{N}$$

*Step 1. Count how often each value appears.* A probability is the share of trials in the long run. So the value $x_1$ appears about $Np_1$ times, $x_2$ about $Np_2$ times, and so on.

*Step 2. Add up all results.* Each value counts as many times as it appears:

$$\text{total} \approx x_1(Np_1) + x_2(Np_2) + \dots + x_n(Np_n).$$

*Step 3. Divide by $N$.* Every term has the factor $N$, so it cancels:

$$\boxed{E(X) = x_1p_1 + x_2p_2 + \dots + x_np_n}$$

**Steps:**

- make a table of *outcome → value → probability*;
- multiply each value by its probability;
- add.

**Expected total over $n$ trials** = $n \times E(X)$.

This is the average per trial times the number of trials.

**A quick example with a die.** Each face has probability $\tfrac16$:

$$E(X) = 1\cdot\tfrac16 + 2\cdot\tfrac16 + 3\cdot\tfrac16 + 4\cdot\tfrac16 + 5\cdot\tfrac16 + 6\cdot\tfrac16 = \frac{21}{6} = 3.5$$

A die never shows 3.5. It is the average of many rolls, not a result of one roll.

---

## Example 1 - a casino game

Lisa wins **\$500** with probability 20%, and otherwise loses **\$100**.

| Outcome | Value $x$ | Probability $p$ | $x \cdot p$ |
|---|---:|---:|---:|
| Win | +500 | 0.20 | +100 |
| Lose | −100 | 0.80 | −80 |
| **Total** | | **1.00** | **+20** |

$$E(X) = \sum x\,P(x) = 500(0.20) + (-100)(0.80) = 100 - 80 = \$20 \text{ per game}$$

- Over 10 games: $10 \times 20 = \$200$ expected.
- Over 100 games: $100 \times 20 = \$2{,}000$ expected.

(The probability of losing comes from the complement: $1 - 0.20 = 0.80$.)

**Check with 100 games.** About 20 wins bring $20 \times 500 = 10{,}000$ dollars. About 80 losses cost $80 \times 100 = 8{,}000$ dollars. The total is $+2{,}000$ dollars, which is 20 dollars per game ✓.

**When is the game fair?** A game is **fair** when $E(X) = 0$: in the long run nobody gains. Which loss $L$ would make Lisa's game fair?

$$E(X) = 500(0.20) - L(0.80) = 0$$

*Step 1. Multiply out the first term.*

$$100 - 0.80L = 0.$$

*Step 2. Move the loss to the other side.*

$$0.80L = 100.$$

*Step 3. Divide by 0.80.*

$$L = \frac{100}{0.80} = \boxed{125}$$

With a loss of 125 dollars the game is fair. She loses only 100, so the game is good for her. In a real casino $E(X)$ is negative for the player.

![Rectangles of width probability and height value for both expected value examples](../figures/expected_value_area.png)

- Each outcome becomes a rectangle with area x times p.
- Positive areas (green) minus negative areas (red) give E(X).
- The dashed line at E(X) is the average height over the whole width.

---

## Example 2 - profit per laptop

Company XYZ:

- earns **\$40** on each working laptop it sells;
- loses **\$500** on each one returned as defective.

**3 in 100** laptops are defective.

So $P(\text{defective}) = \tfrac{3}{100} = 0.03$, and $P(\text{works}) = 1 - 0.03 = 0.97$.

| Outcome | Value $x$ | Probability $p$ | $x \cdot p$ |
|---|---:|---:|---:|
| Works | +40 | 0.97 | +38.80 |
| Defective | −500 | 0.03 | −15.00 |
| **Total** | | **1.00** | **+23.80** |

$$E(X) = \sum x\,P(x) = 40(0.97) + (-500)(0.03) = 38.80 - 15.00 = \$23.80 \text{ per laptop}$$

Selling 100 laptops is expected to earn $100 \times 23.80 = \$2{,}380$.

---

## Key takeaways

- $E(X) = \sum x\,p$: weight each outcome's value by its probability.
- Losses go in as **negative** values.
- The expected value is an **average over many trials**. A single game never pays exactly \$20.
- Total expected = number of trials × expected value per trial.
