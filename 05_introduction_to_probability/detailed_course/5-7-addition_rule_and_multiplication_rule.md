# Lesson 5.7 - Addition Rule and Multiplication Rule

> **Video:** [Multiplication & Addition Rule - Probability - Mutually Exclusive & Independent Events](https://www.youtube.com/watch?v=94AmzeR9n2w) by The Organic Chemistry Tutor
> **Chapter:** [5 - Introduction to Probability](https://www.video-tutor.net/introduction-to-probability.html)

## Addition rule - "or"

$$P(A \text{ or } B) = P(A \cup B) = P(A) + P(B) - P(A \text{ and } B)$$

- **Mutually exclusive** events: $P(A \text{ and } B) = 0$, so $P(A \text{ or } B) = P(A) + P(B)$.
- The general form **always** works.

## Multiplication rule - "and"

Start from conditional probability:

$$P(A \mid B) = \frac{P(A \text{ and } B)}{P(B)} \;\Rightarrow\; P(A \text{ and } B) = P(A \mid B)\,P(B)$$

$$P(B \mid A) = \frac{P(A \text{ and } B)}{P(A)} \;\Rightarrow\; P(A \text{ and } B) = P(B \mid A)\,P(A)$$

**Independent** events: $P(A \mid B) = P(A)$ and $P(B \mid A) = P(B)$, so

$$P(A \text{ and } B) = P(A)\,P(B)$$

**Why one test for independence is enough.** Suppose only $P(A \mid B) = P(A)$ is known. We show that $P(B \mid A) = P(B)$ follows:

$$P(A \mid B) = P(A)$$

*Step 1. Multiply both sides by $P(B)$.* The left side becomes the joint probability:

$$P(A \text{ and } B) = P(A)\,P(B).$$

*Step 2. Divide both sides by $P(A)$.* The left side becomes the other conditional probability:

$$P(B \mid A) = \frac{P(A \text{ and } B)}{P(A)} = P(B).$$

So if $B$ tells nothing about $A$, then $A$ tells nothing about $B$. You need to check only one of the three equations.

> "$A$ and $B$" means both happen **together**, so $P(A \text{ and } B) = P(B \text{ and } A)$. This is not the same as "$A$ **then** $B$", where order can matter.

## Tests

| Property | Test |
|---|---|
| **Independent** | $P(A \mid B) = P(A)$, or equivalently $P(A \text{ and } B) = P(A)P(B)$ |
| **Mutually exclusive** | $P(A \text{ and } B) = 0$ |

**All the combinations, with an example for each:**

| | Example | Why |
|---|---|---|
| Independent, not mutually exclusive | A coin shows heads ($\tfrac12$), a die shows 6 ($\tfrac16$) | $P(\text{both}) = \tfrac{1}{12} = \tfrac12 \cdot \tfrac16$, and it is not 0 |
| Mutually exclusive, not independent | One die shows 1; the same die shows 6 | $P(\text{both}) = 0$, but $\tfrac16 \cdot \tfrac16 = \tfrac{1}{36}$ |
| Neither | Sarah's courses below | $P(\text{both}) = 0.28$: not 0, and not the product 0.21 |
| Both at once | Not possible when $P(A)$ and $P(B)$ are above 0 | $P(\text{both})$ would have to be 0 and also $P(A)P(B) > 0$ |

Mutually exclusive events are strongly **dependent**: when the die shows 1, you know for sure that it does not show 6.

---

## Example - Sarah's course choices

- $P(A)$ = P(enrolls in algebra) = 0.30
- $P(B)$ = P(enrolls in biology) = 0.70
- $P(A \mid B)$ = P(algebra | biology) = 0.40

**(a) P(algebra *and* biology)** - multiplication rule
$$P(A \text{ and } B) = P(A \mid B)\,P(B) = 0.40 \times 0.70 = 0.28 = 28\%$$

**(b) P(algebra *or* biology)** - addition rule
$$P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B) = 0.30 + 0.70 - 0.28 = 0.72 = 72\%$$

**(c) Are the events independent?**

- $P(A \mid B) = 0.40$ but $P(A) = 0.30$.
- They are not equal, so the events are **not independent**: taking biology makes algebra more likely.

- The product test says the same: $P(A)\,P(B) = 0.30 \times 0.70 = 0.21$, but $P(A \text{ and } B) = 0.28$.
- And from the other side: $P(B \mid A) = \dfrac{P(A \text{ and } B)}{P(A)} = \dfrac{0.28}{0.30} \approx 0.933$, which is more than $P(B) = 0.70$.

**(d) Are the events mutually exclusive?**

- $P(A \text{ and } B) = 0.28 \ne 0$, so they are **not mutually exclusive**.
- She can take both.

**The four regions of the Venn diagram.** Start with the overlap and subtract:

- algebra and biology: $0.28$
- only algebra: $P(A) - 0.28 = 0.30 - 0.28 = 0.02$
- only biology: $P(B) - 0.28 = 0.70 - 0.28 = 0.42$
- neither: $1 - P(A \text{ or } B) = 1 - 0.72 = 0.28$. It is a coincidence that this equals the overlap.

![Venn diagram with probabilities and an area diagram of Sarah's course choices](../figures/addition_multiplication_rules.png)

- Left: the four regions add up to 1 (0.02 + 0.28 + 0.42 + 0.28).
- Right: the same probabilities as areas.
- Within the biology column, algebra fills 40%, which is higher than the overall 30% (red line).
- So the events are not independent.

---

## Key takeaways

- **Or → add** (and subtract the overlap). **And → multiply** (use a conditional probability unless the events are independent).
- Independent ≠ mutually exclusive:
  - independent: one doesn't affect the other, $P(A \cap B) = P(A)P(B)$
  - mutually exclusive: they can't both happen, $P(A \cap B) = 0$
