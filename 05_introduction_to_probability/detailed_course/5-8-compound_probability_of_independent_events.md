# Lesson 5.8 - Compound Probability of Independent Events

> **Video:** [Compound Probability of Independent Events - Coins & 52 Playing Cards](https://www.youtube.com/watch?v=EHU6pVSczb4) by The Organic Chemistry Tutor
> **Chapter:** [5 - Introduction to Probability](https://www.video-tutor.net/introduction-to-probability.html)

## Rule

For **independent** events, multiply:

$$P(A \text{ and } B) = P(A) \cdot P(B)$$

**Why multiply?** Think of 100 people who each flip a coin twice.

- About half of them, 50, get heads first.
- The second flip knows nothing about the first. So half of these 50, which is 25, get heads again.
- Half of a half is $\tfrac12 \cdot \tfrac12 = \tfrac14$, and $\tfrac{25}{100} = \tfrac14$ ✓.

For more independent events, continue in the same way: $P(A \text{ and } B \text{ and } C) = P(A) \cdot P(B) \cdot P(C)$.

---

## Example 1 - coins

**(a) Two heads in two flips**
$$P(HH) = P(H) \cdot P(H) = \frac12 \cdot \frac12 = \frac14$$
Check with the sample space $\{HH, HT, TH, TT\}$: 1 of 4 outcomes ✓

**(b) Heads, tails, heads, in that order, in three flips**
$$P(HTH) = P(H) \cdot P(T) \cdot P(H) = \left(\frac12\right)^3 = \frac18$$
Only 1 of the 8 outcomes ($HHH, HHT, HTH, HTT, THH, THT, TTH, TTT$) matches.

**(c) Two tails and one head, in any order**
The matching outcomes are $HTT$, $THT$, $TTH$:
$$P = \frac{\text{favorable outcomes}}{\text{total outcomes}} = \frac38$$

The same with products: each of the three orders has probability $\left(\tfrac12\right)^3 = \tfrac18$. Two different orders cannot happen together, so add them: $\tfrac18 + \tfrac18 + \tfrac18 = \tfrac38$ ✓.

> **Does order matter?** In (b) a specific sequence is required, so only one outcome counts. In (c) any arrangement counts, so add up all the matching outcomes.

---

## A standard 52-card deck

| Suit | Color | Cards |
|---|---|---|
| ♦ Diamonds | Red | A, 2-10, J, Q, K (13) |
| ♥ Hearts | Red | 13 |
| ♠ Spades | Black | 13 |
| ♣ Clubs | Black | 13 |

- 4 suits × 13 = **52** cards; **26 red**, **26 black**; no jokers.
- Each rank (e.g. queen) appears **4** times, once per suit.

---

## Example 2 - cards

**(a) P(queen)**
$$P(\text{queen}) = \frac{\text{queens}}{\text{cards}} = \frac{4}{52} = \frac{1}{13} \approx 0.0769 = 7.69\%$$

**(b) P(black card numbered greater than 3 and at most 9)**
The numbers are 4, 5, 6, 7, 8, 9 (6 values), and there are two black suits (♠ and ♣):
$$P = \frac{\text{favorable cards}}{\text{cards}} = \frac{6 \times 2}{52} = \frac{12}{52} = \frac{3}{13}$$

**(c) P(red king first, then a diamond), *without* replacement**

This is **dependent**: how many diamonds are left depends on *which* red king was drawn.

Split it into two cases and add them (the cases are mutually exclusive):

| Case | First card | Second card | Probability |
|---|---|---|---|
| 1 | King of ♥ ($\tfrac{1}{52}$) | any ♦; all 13 are still there ($\tfrac{13}{51}$) | $\tfrac{1}{52} \cdot \tfrac{13}{51} = \tfrac{1}{204}$ |
| 2 | King of ♦ ($\tfrac{1}{52}$) | any ♦; only 12 are left ($\tfrac{12}{51}$) | $\tfrac{1}{52} \cdot \tfrac{12}{51} = \tfrac{1}{221}$ |

$$P = P(\text{case 1}) + P(\text{case 2}) = \frac{1}{204} + \frac{1}{221} = \frac{13}{2652} + \frac{12}{2652} = \frac{25}{2652} \approx 0.0094$$

(Common denominator: $2652 = 4 \cdot 3 \cdot 13 \cdot 17$.)

- To get the common denominator, multiply the top and the bottom of $\tfrac{1}{204}$ by 13 and of $\tfrac{1}{221}$ by 12. Both give $2652$, which is also $52 \cdot 51$.
- **Check by counting:** there are $52 \cdot 51 = 2652$ ordered pairs of cards. The king of ♥ can be followed by 13 diamonds and the king of ♦ by 12, so $13 + 12 = 25$ pairs fit ✓.

> Writing $P(\text{red king}) \times P(\text{diamond}) = \tfrac{2}{52} \times \tfrac{13}{51}$ would be **wrong**, because the second probability depends on which king was taken.

![Card grids highlighting queens and black cards 4 to 9, plus the two cases for a red king then a diamond](../figures/cards.png)

Counting favorable cards in the deck.

- For part (c) the number of diamonds left depends on which red king was taken first.
- So the two cases are worked out separately and added.

---

## Key takeaways

- Independent events: multiply the probabilities. $n$ fair coin flips in a specific order: $(1/2)^n$.
- "In any order" → count all the arrangements that work.
- Without replacement → dependent. If the second probability depends on *which* first outcome happened, split into cases and add.
