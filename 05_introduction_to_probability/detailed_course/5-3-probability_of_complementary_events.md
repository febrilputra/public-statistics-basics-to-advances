# Lesson 5.3 - Probability of Complementary Events

> **Video:** [Probability of Complementary Events & Sample Space](https://www.youtube.com/watch?v=0T-CaQCiSf4) by The Organic Chemistry Tutor
> **Chapter:** [5 - Introduction to Probability](https://www.video-tutor.net/introduction-to-probability.html)

## Setup - rolling one six-sided die

- Sample space $S = \{1, 2, 3, 4, 5, 6\}$
- $A$ = numbers **at most 4** = $\{1, 2, 3, 4\}$
- $B = \{3, 4, 5\}$

---

## 1. $P(A \text{ and } B)$ - intersection

$A \cap B = \{3, 4\}$ (the outcomes in **both** sets)

$$P(A \text{ and } B) = \frac{n(A \cap B)}{n(S)} = \frac26 = \frac13 \approx 0.33$$

## 2. $P(A \text{ or } B)$ - union

$A \cup B = \{1, 2, 3, 4, 5\}$ (the outcomes in **either** set; only 6 is missing)

$$P(A \text{ or } B) = \frac{n(A \cup B)}{n(S)} = \frac56 \approx 0.833 = 83.3\%$$

## 3. $P(A')$ - complement

The **complement** $A'$ is everything in $S$ that is **not** in $A$: $A' = \{5, 6\}$

$$P(A') = \frac{n(A')}{n(S)} = \frac26 = \frac13$$

## 4. $P(A)$ and the complement rule

$$P(A) = \frac{n(A)}{n(S)} = \frac46 = \frac23$$

$$P(A) + P(A') = \frac23 + \frac13 = 1$$

An event and its complement together cover the whole sample space, so their probabilities add to 1:

$$\boxed{P(A') = 1 - P(A)}$$

**The same with counts, for any event.** Every outcome is either in $A$ or not in $A$, so the two counts add up to all outcomes:

$$n(A) + n(A') = n(S)$$

*Step 1. Divide every term by $n(S)$.*

$$\frac{n(A)}{n(S)} + \frac{n(A')}{n(S)} = \frac{n(S)}{n(S)} = 1.$$

*Step 2. Read the fractions as probabilities.*

$$P(A) + P(A') = 1.$$

*Step 3. Subtract $P(A)$ on both sides.*

$$P(A') = 1 - P(A).$$

![Three Venn diagrams shading A and B, A or B, and the complement of A](../figures/intersection_union_complement.png)

The same two events shaded three ways.

- The complement A' is everything in S outside A.
- So A and A' together fill the whole box: P(A) + P(A') = 1.

---

## Example - marbles

The probability of drawing a **red** marble from a bag is 35%.

What is the probability of drawing a marble that is **not red**?

$$P(\text{not red}) = 1 - P(\text{red}) = 1 - 0.35 = 0.65 = 65\%$$

---

## Example - "at least one"

Three coins are flipped. What is the probability of **at least one** head?

- The direct way must add the cases 1 head, 2 heads and 3 heads.
- The opposite of "at least one head" is "no head at all". That is only one outcome of the 8, $TTT$, so $P(\text{no head}) = \tfrac18$.

$$P(\text{at least one head}) = 1 - P(\text{no head}) = 1 - \frac18 = \frac78 = 87.5\%$$

Check by listing: $HHH, HHT, HTH, HTT, THH, THT, TTH$ are 7 of the 8 outcomes ✓.

> The opposite of "at least one" is "none", not "all". The opposite of "at least 3" is "at most 2".

---

## Key takeaways

- Intersection ($A$ and $B$) = outcomes in **both**. Union ($A$ or $B$) = outcomes in **at least one**.
- Complement $A'$ = outcomes **not** in $A$.
- $P(A) + P(A') = 1$, so $P(A') = 1 - P(A)$. This is often the fastest route, especially for "at least one" problems.
