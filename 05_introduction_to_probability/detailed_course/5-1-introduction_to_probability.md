# Lesson 5.1 - Introduction to Probability

> **Video:** [Introduction to Probability, Basic Overview - Sample Space, & Tree Diagrams](https://www.youtube.com/watch?v=SkidyDQuupA) by The Organic Chemistry Tutor
> **Chapter:** [5 - Introduction to Probability](https://www.video-tutor.net/introduction-to-probability.html)

## Probability of an event

$$P(A) = \frac{\text{number of favorable outcomes (outcomes in } A)}{\text{total number of possible outcomes}}$$

This counting formula works when all outcomes are **equally likely**.

### Range of values

$$0 \le P(A) \le 1$$

**Why?** With $N$ possible outcomes, the number of favourable ones is at least 0 and at most $N$. Divide by $N$: the smallest value is $\dfrac{0}{N} = 0$ and the largest is $\dfrac{N}{N} = 1$.

| $P(A)$ | Meaning |
|---|---|
| 0 | Impossible, it never happens |
| 1 | Certain, it always happens (100%) |
| 0.3 | 30% chance: about 3 times in 10 tries, or 30 in 100 |

*Example:* if 20% of a city's residents drive a blue car, then:

- picking 100 people at random should give **about 20** blue-car drivers;
- picking 1,000 should give about 200.

---

## Sample space and tree diagrams

The **sample space** $S$ is the set of **all possible outcomes**.

**One coin:** $S = \{H, T\}$

**Two coins:** use a tree diagram.

```
        H ── HH
     H <
        T ── HT
start
        H ── TH
     T <
        T ── TT
```

$S = \{HH, HT, TH, TT\}$, so 4 outcomes.

**Three coins:**

$S = \{HHH, HHT, HTH, HTT, THH, THT, TTH, TTT\}$, so $2^3 = 8$ outcomes.

> In general, flipping $n$ coins gives $2^n$ equally likely outcomes.

**Why $2^n$?** Each new coin splits every path of the tree in two, so the number of outcomes doubles each time: 2, then $2 \cdot 2 = 4$, then $2 \cdot 2 \cdot 2 = 8$. After $n$ coins there are $n$ factors of 2.

**Why must the outcomes be equally likely?** Flip two coins and count the heads. The result is 0, 1 or 2, so you may think that each has probability $\tfrac13$. That is wrong:

- "1 head" happens in two ways, $HT$ and $TH$. "0 heads" and "2 heads" happen in one way each.
- The four outcomes $HH, HT, TH, TT$ are equally likely, so count those: $P(0) = \tfrac14$, $P(1) = \tfrac24$, $P(2) = \tfrac14$.

---

## Example 1 - coins

**(a) Two coins: P(at least one head)?**
Favorable: $\{HH, HT, TH\}$, which is 3 of 4 outcomes.
$$P = \frac{\text{favorable outcomes}}{\text{total outcomes}} = \frac34 = 0.75 = 75\%$$

**(b) Three coins: P(at least two tails)?**
Favorable: $\{HTT, THT, TTH, TTT\}$, which is 4 of 8.
$$P = \frac{\text{favorable outcomes}}{\text{total outcomes}} = \frac48 = \frac12 = 50\%$$

**(c) Three coins: P(exactly one tail)?**
Favorable: $\{HHT, HTH, THH\}$, which is 3 of 8.
$$P = \frac{\text{favorable outcomes}}{\text{total outcomes}} = \frac38 = 0.375 = 37.5\%$$

![Tree diagram of three coin flips with the 8 outcomes and which ones count for each question](../figures/three_coin_tree.png)

Every path through the tree is one of the 8 equally likely outcomes.

Count the ticks:

- 4 outcomes have at least two tails (4/8 = 1/2);
- 3 have exactly one tail (3/8).

---

## Example 2 - one six-sided die

$S = \{1, 2, 3, 4, 5, 6\}$

| Event | Favorable outcomes | Probability $= \frac{\text{favorable}}{6}$ |
|---|---|---|
| (a) a 2 | {2} | $\tfrac16 \approx 0.167$ (16.7%) |
| (b) a 3 or a 5 | {3, 5} | $\tfrac26 = \tfrac13 \approx 33.3\%$ |
| (c) **at most** 4 ($x \le 4$) | {1, 2, 3, 4} | $\tfrac46 = \tfrac23 \approx 66.7\%$ |
| (d) **greater than** 3 ($x > 3$, so 3 is excluded) | {4, 5, 6} | $\tfrac36 = \tfrac12 = 50\%$ |
| (e) at most 5 ($x \le 5$) | {1, 2, 3, 4, 5} | $\tfrac56 \approx 83.3\%$ |

![Six die faces with the favorable outcomes highlighted for five events](../figures/die_events.png)

The favorable faces for each die question.

Note how:

- "at most 4" includes 4;
- "greater than 3" leaves 3 out.

**The five phrases, all with the number 4 on one die:**

| Phrase | Symbol | Is 4 included? | Outcomes | Probability |
|---|---|---|---|---|
| exactly 4 | $x = 4$ | yes | {4} | $\tfrac16$ |
| at least 4 (4 or more) | $x \ge 4$ | yes | {4, 5, 6} | $\tfrac36$ |
| more than 4 | $x > 4$ | no | {5, 6} | $\tfrac26$ |
| at most 4 (4 or fewer) | $x \le 4$ | yes | {1, 2, 3, 4} | $\tfrac46$ |
| fewer than 4 | $x < 4$ | no | {1, 2, 3} | $\tfrac36$ |

"At least 4" and "fewer than 4" together are all six faces: $\tfrac36 + \tfrac36 = 1$. So are "more than 4" and "at most 4": $\tfrac26 + \tfrac46 = 1$.

---

## Key takeaways

- $P(A)$ = favorable ÷ total, when the outcomes are equally likely.
- Every probability is between 0 and 1. Multiply by 100 for a percentage.
- List the **sample space**; a **tree diagram** helps for multi-step experiments.
- Read the wording carefully: "at least", "at most", "greater than" (strict), "exactly".
