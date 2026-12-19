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

**2. Complements, unions and the addition rule.**

$P(A') = 1 - P(A)$, often the fastest route for "at least one".

For "or":

$$P(A \cup B) = P(A) + P(B) - P(A \cap B)$$

For mutually exclusive events the overlap is 0.

*(Lessons 5.2-5.3, 5.6)*

**3. Conditional probability.**

- $P(A \mid B) = P(A \cap B)/P(B)$: the "given" event becomes the new denominator.
- In a contingency table, use one row or column total.
- $P(A \mid B)$ and $P(B \mid A)$ usually differ.

*(Lesson 5.4)*

**4. Independence and the multiplication rule.**

- "And" means multiply: $P(A \cap B) = P(A)\,P(B \mid A)$.
- With replacement the events are independent and probabilities stay the same.
- Without replacement, update the counts.
- Independent is not the same as mutually exclusive.

*(Lessons 5.5, 5.7-5.8)*

**5. Expected value.** $E(X) = \sum x\,p$, with losses as negatives: the average over many trials. *(Lesson 5.9)*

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
