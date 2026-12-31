# Lesson 18.2 - Probability Rules and Bayes' Theorem

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Appendices A–F (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 18 - Mathematical and Python Prerequisites

## The big picture: which way round is the condition?

- Chapter 5 introduced the probability rules.
- This lesson collects the ones the later chapters rely on, and stresses the most common trap: confusing $P(A \mid B)$ with $P(B \mid A)$.

**1. The basic rules** (Lessons 5.2–5.7):

- complement: $P(A^c) = 1 - P(A)$
- addition: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ (subtract the overlap so it isn't counted twice)
- conditional: $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$ (restrict attention to the cases where $B$ happened)
- multiplication: $P(A \cap B) = P(A \mid B)\,P(B)$

The signs in these rules:

- $\cap$ means "and", $\cup$ means "or" (one of them or both), $A^c$ means "not $A$", and $\mid$ means "given that".
- The multiplication rule is the conditional rule multiplied by $P(B)$ on both sides.

**All four on one table.** Take the 1,000 parts of the figure below: 90 are flawed and flagged, 10 are flawed and not flagged, 180 are good but flagged, 720 are good and not flagged. $D$ = flawed, $F$ = flagged.

- Complement: $P(D) = 100/1000 = 0.10$, so $P(D^c) = 0.90$.
- Addition: $P(D \cup F) = 0.10 + 0.27 - 0.09 = 0.28$. Count to check: $90 + 10 + 180 = 280$ ✓.
- Conditional: $P(F \mid D) = 0.09/0.10 = 0.90$. Among the 100 flawed parts, 90 are flagged.
- Multiplication: $P(D \cap F) = 0.90 \times 0.10 = 0.09$. That is 90 of 1,000.

**2. Independence is a property, not a default.**

- $A$ and $B$ are independent if $P(A \cap B) = P(A)P(B)$, i.e. knowing one doesn't change the chance of the other.
- **Mutually exclusive** events (they can't both happen) are the opposite: they are **dependent**.
- If one happens, the other can't.

**Examples.**

- Independent: roll two dice. $P(\text{six and six}) = \frac{1}{36} = \frac16 \times \frac16$ ✓.
- Dependent: flawed and flagged. The product is $0.10 \times 0.27 = 0.027$, but $P(D \cap F) = 0.09$. A flaw makes a flag more likely, as it should.
- Mutually exclusive: one die shows 1 or 2. $P(1 \cap 2) = 0$, but the product is $\frac16 \times \frac16 = \frac{1}{36}$. These are not equal, so the events are dependent.

**3. Conditional probability is not symmetric.** $P(\text{flag} \mid \text{flawed})$ and $P(\text{flawed} \mid \text{flag})$ answer different questions and can be very different.

**Bayes' theorem** connects them:

$$P(D \mid F) = \frac{P(F \mid D)\,P(D)}{P(F)}, \qquad P(F) = P(F \mid D)P(D) + P(F \mid D^c)P(D^c)$$

The second formula is the **law of total probability**: add up the ways $F$ can happen.

**Bayes' theorem, step by step.** We know $P(F \mid D)$ and want $P(D \mid F)$. Start from the definition:

$$P(D \mid F) = \frac{P(D \cap F)}{P(F)}.$$

*Step 1. Rewrite the top.* "Flawed and flagged" is the same event as "flagged and flawed". Use the multiplication rule with $D$ as the condition:

$$P(D \cap F) = P(F \mid D)\,P(D).$$

*Step 2. Split the bottom.* A flagged part is either flawed or good, never both. So the two chances add:

$$P(F) = P(F \cap D) + P(F \cap D^c).$$

*Step 3. Use the multiplication rule on each piece.*

$$P(F) = P(F \mid D)P(D) + P(F \mid D^c)P(D^c).$$

*Step 4. Put both into the fraction.*

$$\boxed{P(D \mid F) = \frac{P(F \mid D)P(D)}{P(F \mid D)P(D) + P(F \mid D^c)P(D^c)}}$$

- In words: the flags from flawed parts, divided by all flags.
- $P(D)$, how common flaws are before any test, is called the **base rate** or the **prior** probability.

![Three panels. Left: 1,000 small squares: 90 red (flawed and flagged), 10 light red (flawed, missed), 180 orange (good but flagged), 720 light blue (good, not flagged). Middle: a tree from 1,000 to flawed 100 (0.10) and good 900 (0.90), then flag 90 / no flag 10 and flag 180 / no flag 720. Right: among flagged parts, 90 of 270 are flawed (0.333) when 10% are flawed, but only 9 of 207 (0.043) when 1% are flawed](../figures/bayes_sensor.png)

- Left and middle: out of 1,000 parts, 270 get flagged, and only 90 of those are really flawed.
- Right: the rarer the flaw, the smaller the share of flags that are real. The sensor itself hasn't changed.

**4. Counting is the easiest way.**

- Imagine 1,000 cases and fill in the tree with counts.
- This "natural frequency" method avoids most mistakes.

**5. Why it matters for p-values.**

- A p-value is $P(\text{data this extreme} \mid {\color{#0072B2}H_0})$.
- It is **not** $P({\color{#0072B2}H_0} \mid \text{data})$.
- Reversing the condition needs prior probabilities, just as the sensor example needed the 10% flaw rate.
- That is why a p-value alone can't tell you how likely a hypothesis is (Lesson 15.5).

Lesson 15.5 has an example with counts: 1,000 ideas, of which 900 have no effect. $P(\text{significant} \mid \text{no effect})$ is 0.05. But of the 135 significant results, 45 have no effect, so $P(\text{no effect} \mid \text{significant}) = 45/135 = 0.33$.

---

## Goal

Apply the probability rules and use Bayes' theorem (or a frequency tree) to reverse a conditional probability.

## Formulas

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad P(D \mid F) = \frac{P(F \mid D)P(D)}{P(F \mid D)P(D) + P(F \mid D^c)P(D^c)}$$

---

## Example

- 10% of manufactured parts have a surface flaw.
- A sensor flags 90% of flawed parts and also (wrongly) flags 20% of good parts.
- A part is flagged.

What is the chance it is really flawed?

**Step 1: count (1,000 parts).**

| | Flagged | Not flagged | Total |
|---|---:|---:|---:|
| Flawed | $100 \times 0.9 = 90$ | 10 | 100 |
| Good | $900 \times 0.2 = 180$ | 720 | 900 |
| **Total** | **270** | 730 | 1,000 |

**Step 2: answer from the table.**
$$P(\text{flawed} \mid \text{flagged}) = \frac{90}{270} = \frac13 = 0.333$$

**Step 3: the same with Bayes' formula.**
$$P(F) = 0.9(0.1) + 0.2(0.9) = 0.09 + 0.18 = 0.27$$
$$P(D \mid F) = \frac{0.9 \times 0.1}{0.27} = \frac{0.09}{0.27} = 0.333$$

Here $P(D) = 0.1$, so $P(D^c) = 1 - 0.1 = 0.9$. Be careful: the two numbers 0.9 mean different things. One is $P(F \mid D)$, the other is $P(D^c)$.

**Interpretation:**

- The sensor catches 90% of flaws, yet **two out of three** flagged parts are fine.
- Good parts are so common that their 20% false-flag rate produces more flags than the real flaws do.

---

## Doing it in Excel

`=0.9*0.1/(0.9*0.1+0.2*0.9)` → 0.333

---

## Your turn

Keep the same sensor, but suppose only **1%** of parts are flawed.

Find $P(\text{flawed} \mid \text{flagged})$.

**Answer:**
$$\frac{0.9(0.01)}{0.9(0.01) + 0.2(0.99)} = \frac{0.009}{0.009 + 0.198} = \frac{0.009}{0.207} = 0.043$$

- Only about 4% of flags are real.
- (In counts: 9 real flags among 207.)

The counts for 1,000 parts: 10 are flawed, and $10 \times 0.9 = 9$ of them are flagged. 990 are good, and $990 \times 0.2 = 198$ of them are flagged. Together that is $9 + 198 = 207$ flags.

---

## Key takeaways

- $P(A \mid B) = P(A \cap B)/P(B)$, the probability within the cases where $B$ happened.
- $P(A \mid B) \ne P(B \mid A)$ in general. Bayes' theorem converts one into the other, using the base rate.
- Independent means the joint probability equals the product. Mutually exclusive events are dependent.
- Filling in a table or tree of counts for 1,000 cases is the most reliable method.
- A p-value is $P(\text{data} \mid {\color{#0072B2}H_0})$, not $P({\color{#0072B2}H_0} \mid \text{data})$.
