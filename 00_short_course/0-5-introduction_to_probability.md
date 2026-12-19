# Short Course 5 - Introduction to Probability

> **Full chapter:** [Chapter 5 - Introduction to Probability](../05_introduction_to_probability/) (Lessons 5.1-5.11) · **Previous:** [Short course 4](0-4-measures_of_position.md) · **Next:** [Short course 6](0-6-discrete_probability_distributions.md)

## The one idea

Probability is the long-run share of times an outcome happens, a number from 0 to 1.

A few rules cover almost everything:

- "or" means add (minus the overlap);
- "and" means multiply (using a conditional probability unless the events are independent);
- "not" means subtract from 1;
- Bayes' theorem turns a conditional probability around.

![Three Venn diagrams shading A and B, A or B, and the complement of A](../05_introduction_to_probability/figures/intersection_union_complement.png)

---

## The fundamental concepts

**1. Basic probability.**

- With equally likely outcomes, $P(A)$ = favorable ÷ total.
- List the sample space.
- A tree diagram helps for multi-step experiments.
- Read the wording: "at least", "at most", "exactly".

*(Lesson 5.1)*

![Tree diagram of three coin flips with the 8 outcomes and which ones count for each question](../05_introduction_to_probability/figures/three_coin_tree.png)

Every path through the tree is one of the 8 equally likely outcomes.

Count the ticks:

- 4 outcomes have at least two tails (4/8 = 1/2);
- 3 have exactly one tail (3/8).

**2. Complements, unions and the addition rule.**

$P(A') = 1 - P(A)$, often the fastest route for "at least one".

For "or":

$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$

For mutually exclusive events the overlap is 0.

*(Lessons 5.2-5.3, 5.6)*

![Venn diagrams of A and B (separate) and B and C (overlapping) with the unions shaded](../05_introduction_to_probability/figures/venn_union.png)

- In the left diagram the circles don't touch, so $P(A \cup B)$ is just $\tfrac49 + \tfrac39$.
- In the right diagram 7 and 8 sit in both circles.
- Adding $\tfrac39$ and $\tfrac49$ would count them twice, so $P(B \cap C) = \tfrac29$ is subtracted once.

**3. Conditional probability.**

- $P(A \mid B) = P(A \cap B)/P(B)$: the "given" event becomes the new denominator.
- In a contingency table, use one row or column total.
- $P(A \mid B)$ and $P(B \mid A)$ usually differ.

*(Lesson 5.4)*

![Venn diagrams of algebra and chemistry students with the given group shaded](../05_introduction_to_probability/figures/conditional_venn.png)

The given group shrinks the sample space.

- P(chemistry | algebra) only looks at the 150 algebra students.
- P(algebra | chemistry) only looks at the 80 chemistry students.
- So the same overlap of 30 gives two different answers.

**4. Independence and the multiplication rule.**

- "And" means multiply: $P(A \cap B) = P(A)\,P(B \mid A)$.
- With replacement the events are independent and probabilities stay the same.
- Without replacement, update the counts.
- Independent is not the same as mutually exclusive.

*(Lessons 5.5, 5.7-5.8)*

![Bags of marbles before and after the first draw, with and without replacement](../05_introduction_to_probability/figures/with_without_replacement.png)

- With replacement the second bag is identical to the first, so the draws are independent.
- Without replacement one marble is missing, so the second probability uses 24 marbles.

**5. Expected value.** $E(X) = \sum x\,p$, with losses as negatives: the average over many trials. *(Lesson 5.9)*

![Rectangles of width probability and height value for both expected value examples](../05_introduction_to_probability/figures/expected_value_area.png)

- Each outcome becomes a rectangle with area x times p.
- Positive areas (green) minus negative areas (red) give E(X).
- The dashed line at E(X) is the average height over the whole width.

**6. Trees and Bayes' theorem.**

Multiply along branches, add across them.

Bayes:

$$P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B \mid A)P(A) + P(B \mid A')P(A')}$$

A positive test for a rare condition is often a false alarm.

*(Lessons 5.10-5.11)*

![Bayes tree for the screening test and bars of 10,000 men and of the positive tests](../05_introduction_to_probability/figures/bayes_tree_and_counts.png)

---

## Formulas to remember

| Quantity | Formula |
|---|---|
| complement | $P(A') = 1 - P(A)$ |
| addition rule | $P(A \cup B) = P(A) + P(B) - P(A \cap B)$ |
| conditional | $P(A \mid B) = P(A \cap B)/P(B)$ |
| multiplication rule | $P(A \cap B) = P(A)P(B \mid A)$ |
| independence | $P(A \cap B) = P(A)P(B)$ |
| expected value | $E(X) = \sum xp$ |

## Quick check

A condition affects 1% of people.

A test catches 90% of cases but also gives 5% false positives.

If you test positive, what is the chance you have the condition?

**Answers:**

- $P(+) = 0.009 + 0.0495 = 0.0585$
- So $P(\text{condition} \mid +) = 0.009/0.0585 = 0.15$: only 15%.

## Where it leads

Chapter 6 gives probabilities for whole families of counts: the binomial, geometric and Poisson distributions.
