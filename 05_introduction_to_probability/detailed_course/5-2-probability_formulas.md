# Lesson 5.2 - Probability Formulas

> **Video:** [Probability Formulas, Symbols & Notations - Marginal, Joint, & Conditional Probabilities](https://www.youtube.com/watch?v=bddckR734aM) by The Organic Chemistry Tutor
> **Chapter:** [5 - Introduction to Probability](https://www.video-tutor.net/introduction-to-probability.html)

This lesson collects the main probability formulas and symbols in one place.

All examples use this setup:

- Sample space $S = \{1, 2, 3, 4, 5, 6, 7, 8, 9\}$
- $A = \{1, 2, 3, 4\}$, $\quad B = \{6, 7, 8\}$, $\quad C = \{1, 7, 8, 9\}$

---

## 1. Marginal probability - a single event

The probability of **one** event, regardless of any others:

$$P(A) = \frac{\text{favorable outcomes}}{\text{total outcomes}}$$

- $n(A)$ is the number of elements in $A$. Here $n(A) = 4$ and $n(S) = 9$, and all 9 numbers are equally likely.
- $P(A) = \tfrac{n(A)}{n(S)} = \tfrac49 \approx 0.444$ (44.4%)
- $P(B) = \tfrac{n(B)}{n(S)} = \tfrac39 = \tfrac13 \approx 0.333$ (33.3%)
- $P(C) = \tfrac{n(C)}{n(S)} = \tfrac49 \approx 0.444$ (44.4%)

---

## 2. Union and intersection symbols

| Symbol | Name | Meaning | Example |
|---|---|---|---|
| $A \cup B$ | Union | Everything in $A$ **or** $B$ (or both), listed once | $B \cup C = \{1, 6, 7, 8, 9\}$ |
| $A \cap B$ | Intersection | Only what is in **both** $A$ **and** $B$ | $B \cap C = \{7, 8\}$ |

$A \cap B = \varnothing$ (no shared elements), so $A$ and $B$ are **mutually exclusive**.

The symbol $\varnothing$ is the **empty set**, a set with nothing in it.

---

## 3. Union probability - $P(A \cup B)$ (addition rule)

$P(A \cup B)$ is read "the probability of $A$ **or** $B$" (at least one of them happens).

$$\begin{aligned}
\text{Words:}\quad & P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B) \\
\text{Symbols:}\quad & P(A \cup B) = P(A) + P(B) - P(A \cap B)
\end{aligned}$$

The subtraction stops the overlap $A \cap B$ from being counted **twice**.

**Where the addition rule comes from.** Start from the counting formula for the union:

$$P(A \cup B) = \frac{n(A \cup B)}{n(S)}$$

*Step 1. Split the union into three separate pieces.* Let $a$ elements be only in $A$, $b$ only in $B$, and $c$ in both. So $c = n(A \cap B)$:

$$n(A \cup B) = a + b + c.$$

*Step 2. Add the two events.* $A$ has $a + c$ elements and $B$ has $b + c$ elements:

$$n(A) + n(B) = (a + c) + (b + c) = a + b + 2c.$$

*Step 3. Take one copy of the overlap away.* The overlap was counted twice, and we need it once:

$$n(A) + n(B) - n(A \cap B) = a + b + c = n(A \cup B).$$

*Step 4. Divide every term by $n(S)$.* Each count becomes a probability:

$$\boxed{P(A \cup B) = P(A) + P(B) - P(A \cap B)}$$

**Mutually exclusive events** can't happen together, so $A \cap B = \varnothing$ and $P(A \cap B) = 0$:

$$\begin{aligned}
\text{Words:}\quad & P(A \text{ or } B) = P(A) + P(B) \\
\text{Symbols:}\quad & P(A \cup B) = P(A) + P(B)
\end{aligned}$$

**Example - $A \cup B$ (mutually exclusive):** $A \cup B = \{1, 2, 3, 4, 6, 7, 8\}$

$$P(A \cup B) = P(A) + P(B) = \frac49 + \frac39 = \frac79 \approx 0.778$$

**Example - $B \cup C$ (they overlap at 7 and 8):** $B \cap C = \{7, 8\}$, so $P(B \cap C) = \tfrac29$

$$P(B \cup C) = P(B) + P(C) - P(B \cap C) = \frac39 + \frac49 - \frac29 = \frac59$$

- Check by listing: $B \cup C = \{1, 6, 7, 8, 9\}$ has 5 elements → $\tfrac59$ ✓.
- Without subtracting $\tfrac29$, the 7 and 8 would be counted twice.

**Venn diagrams:**

```
  A and B (mutually exclusive)          B and C (overlapping)
   ┌───────┐   ┌───────┐              ┌───────┬───┬───────┐
   │1 2 3 4│   │ 6 7 8 │              │   6   │7 8│ 1  9  │
   └───────┘   └───────┘              └───────┴───┴───────┘
       A           B                      B only  B∩C  C only
```

![Venn diagrams of A and B (separate) and B and C (overlapping) with the unions shaded](../figures/venn_union.png)

- In the left diagram the circles don't touch, so $P(A \cup B)$ is just $\tfrac49 + \tfrac39$.
- In the right diagram 7 and 8 sit in both circles.
- Adding $\tfrac39$ and $\tfrac49$ would count them twice, so $P(B \cap C) = \tfrac29$ is subtracted once.

> **Word cue:** "**or**" → $\cup$ → **addition** rule. "**and**" → $\cap$ → **multiplication** rule.

---

## 4. Joint probability - $P(A \cap B)$ (multiplication rule)

$P(A \cap B)$ is read "the probability of $A$ **and** $B$" (both happen):

$$\begin{aligned}
\text{Words:}\quad & P(A \text{ and } B) = P(A \text{ given } B)\,P(B) = P(B \text{ given } A)\,P(A) \\
\text{Symbols:}\quad & P(A \cap B) = P(A \mid B)\,P(B) = P(B \mid A)\,P(A)
\end{aligned}$$

The bar $\mid$ is read "given". $P(A \mid B)$ is the probability of $A$ when we already know that $B$ happened (section 5 below).

**Example - $B$ and $C$.** The set $C = \{1, 7, 8, 9\}$ has 4 elements, and 2 of them (7 and 8) are in $B$. So $P(B \mid C) = \tfrac24$:

$$P(B \cap C) = P(B \mid C)\,P(C) = \frac24 \cdot \frac49 = \frac29$$

- The same from the other side: $B$ has 3 elements, and 2 of them are in $C$. So $P(C \mid B)\,P(B) = \tfrac23 \cdot \tfrac39 = \tfrac29$ ✓.
- **Why multiply?** Of all draws, the part $\tfrac49$ lands in $C$. Of that part, $\tfrac24$ is also in $B$. A part of a part is a product.

**Independent events** (one does not affect the other): $P(A \mid B) = P(A)$ and $P(B \mid A) = P(B)$, so

$$\begin{aligned}
\text{Words:}\quad & P(A \text{ and } B) = P(A)\,P(B) \\
\text{Symbols:}\quad & P(A \cap B) = P(A)\,P(B)
\end{aligned}$$

This is the multiplication rule with $P(A)$ written in the place of $P(A \mid B)$.

**Example - test two pairs with the product.** The events are independent when the product equals $P(\text{both})$.

- $E = \{1, 2, 3\}$ and $F = \{1, 4, 7\}$ share only the 1. The product is $P(E)P(F) = \tfrac39 \cdot \tfrac39 = \tfrac19$, and $P(E \cap F) = \tfrac19$ too. They are **independent**. In $F$, one of 3 numbers is in $E$; in all of $S$, 3 of 9 are. Both are $\tfrac13$, so knowing $F$ tells nothing about $E$.
- For $B$ and $C$ the product is $\tfrac39 \cdot \tfrac49 = \tfrac{12}{81}$, but $P(B \cap C) = \tfrac29 = \tfrac{18}{81}$. They are **dependent**.

### Independent or dependent?

| Situation | Type | Why |
|---|---|---|
| Draw a red marble, **put it back**, then draw a blue one | **Independent** | Replacing the marble restores the bag |
| Draw a red marble, **keep it**, then draw a blue one | **Dependent** | The bag now has one fewer marble, so the second probability changes |
| Toss a coin twice | **Independent** | The first toss doesn't affect the second |

### Notation warning: $P(A \cap B)$ vs $P(AB)$

- $P(A \cap B) = P(B \cap A)$: both happen, no order implied.
- Some books write $P(AB)$ for "**$A$ first, then $B$**" and $P(BA)$ for "**$B$ first, then $A$**". These are **not always equal**.
- Read the context: are the events **simultaneous**, or does one come **before** the other?

**Example where the order matters.** A bag holds 1 red and 1 blue marble. A red marble is kept when it is drawn. A blue one is put back.

- Red, then blue: $\tfrac12$ for red. Now only the blue one is left, so blue is certain: $\tfrac12 \cdot 1 = \tfrac12$.
- Blue, then red: $\tfrac12$ for blue. It goes back, so red has $\tfrac12$ again: $\tfrac12 \cdot \tfrac12 = \tfrac14$.

---

## 5. Conditional probability - "A given B"

$P(A \mid B)$ is the probability of $A$ **given that $B$ has already happened**:

$$\begin{aligned}
\text{Words:}\quad & P(A \text{ given } B) = \frac{P(A \text{ and } B)}{P(B)}, \qquad P(B \text{ given } A) = \frac{P(A \text{ and } B)}{P(A)} \\[4pt]
\text{Symbols:}\quad & P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad P(B \mid A) = \frac{P(A \cap B)}{P(A)}
\end{aligned}$$

Conditional = joint ÷ marginal.

Lesson 5.4 shows where this formula comes from.

**Example - $B$ given $C$.** We know $P(B \cap C) = \tfrac29$ and $P(C) = \tfrac49$:

$$P(B \mid C) = \frac{P(B \cap C)}{P(C)} = \frac{2/9}{4/9} = \frac24 = \frac12$$

The ninths cancel, because 2 ninths divided by 4 ninths is $2 \div 4$. It is the same $\tfrac24$ that we counted in section 4 ✓.

---

## 6. Bayes' theorem

Replacing $P(A \cap B)$ with $P(B \mid A)\,P(A)$ from the multiplication rule gives

$$P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}$$

It is the conditional probability formula with the joint probability rewritten.

**Example - turn $P(B \mid C)$ around.** We know $P(B \mid C) = \tfrac12$, $P(C) = \tfrac49$ and $P(B) = \tfrac39$. We want $P(C \mid B)$:

$$P(C \mid B) = \frac{P(B \mid C)\,P(C)}{P(B)} = \frac{\frac12 \cdot \frac49}{\frac39} = \frac{2/9}{3/9} = \frac23$$

Check by counting: 2 of the 3 elements of $B$ (7 and 8) are in $C$, so $\tfrac23$ ✓.

---

## 7. Negation (complement) probability

$$\begin{aligned}
\text{Words:}\quad & P(\text{not } A) = 1 - P(A) \\
\text{Symbols:}\quad & P(A') = 1 - P(A)
\end{aligned}$$

$P(A')$ is read "the probability of **not** $A$".

The complement is also written $A^c$ (the most common form in textbooks), $\bar A$ or $\sim A$.

- $P(A') = 1 - P(A) = 1 - \tfrac49 = \tfrac59$. Check: $S$ has 5 elements outside $A$ (5, 6, 7, 8, 9) ✓
- If $P(B) = 0.35$, then $P(B') = 1 - P(B) = 1 - 0.35 = 0.65$, a 65% chance that $B$ does not occur.

This works because the total probability of all outcomes is 1.

In symbols: $A$ and $A'$ have nothing in common, and together they are all of $S$. So the addition rule gives $P(A) + P(A') = P(S) = 1$. Subtract $P(A)$ on both sides.

---

## Formula summary

| Type | Words | Symbols |
|---|---|---|
| Marginal | $P(A) = \dfrac{\text{favorable}}{\text{total}}$ | (same) |
| Union (or) | $P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)$ | $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ |
| Union, mutually exclusive | $P(A \text{ or } B) = P(A) + P(B)$ | $P(A \cup B) = P(A) + P(B)$ |
| Joint (and) | $P(A \text{ and } B) = P(A \text{ given } B)P(B) = P(B \text{ given } A)P(A)$ | $P(A \cap B) = P(A \mid B)P(B) = P(B \mid A)P(A)$ |
| Joint, independent | $P(A \text{ and } B) = P(A)P(B)$ | $P(A \cap B) = P(A)P(B)$ |
| Conditional | $P(A \text{ given } B) = \dfrac{P(A \text{ and } B)}{P(B)}$ | $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$ |
| Bayes | $P(A \text{ given } B) = \dfrac{P(B \text{ given } A)P(A)}{P(B)}$ | $P(A \mid B) = \dfrac{P(B \mid A)P(A)}{P(B)}$ |
| Complement | $P(\text{not } A) = 1 - P(A)$ | $P(A') = 1 - P(A)$ |
