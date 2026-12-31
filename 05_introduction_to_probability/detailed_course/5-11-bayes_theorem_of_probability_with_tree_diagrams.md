# Lesson 5.11 - Bayes' Theorem of Probability with Tree Diagrams

> **Video:** [Bayes' Theorem of Probability With Tree Diagrams & Venn Diagrams](https://www.youtube.com/watch?v=OByl4RJxnKA) by The Organic Chemistry Tutor
> **Chapter:** [5 - Introduction to Probability](https://www.video-tutor.net/introduction-to-probability.html)

## Deriving Bayes' theorem

Start from two conditional probabilities:

$$P(A \mid B) = \frac{P(A \cap B)}{P(B)}, \qquad P(B \mid A) = \frac{P(A \cap B)}{P(A)}$$

Both give the same joint probability:

$$P(A \mid B)\,P(B) = P(A \cap B) = P(B \mid A)\,P(A)$$

Divide by $P(B)$:

$$\boxed{P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}}$$

Bayes' theorem gives a conditional probability when you know the **reverse** one, $P(B \mid A)$.

**Where the denominator $P(B)$ comes from.** Often $P(B)$ is not given. Then build it from two cases: $A$ happens, or $A$ does not happen ($A'$). We want

$$P(B) = \;?$$

*Step 1. Split $B$ into two parts.* Every outcome in $B$ is either in $A$ or not in $A$. The two parts share nothing, so their probabilities add:

$$P(B) = P(B \cap A) + P(B \cap A').$$

*Step 2. Use the multiplication rule on each part.*

$$\boxed{P(B) = P(B \mid A)\,P(A) + P(B \mid A')\,P(A')}$$

- This is the **law of total probability**. On a tree it means: multiply along each path that ends in $B$, then add these paths.
- With three or more cases that cover everything and do not overlap, add one such product for each case.

**The words of Bayes' theorem.** $P(A)$ is what you know before the news $B$. It is called the **prior** probability, or the base rate. $P(A \mid B)$ is what you know after the news. It is called the **posterior** probability.

---

## Example 1 - slips of paper (checking the formula)

A bottle holds slips numbered 1-9, each equally likely to be drawn.

- $A = \{1, 2, 3, 4, 5\}$
- $B = \{4, 5, 6, 7, 8, 9\}$
- $A \cap B = \{4, 5\}$

Venn regions:

- $A$ only = {1, 2, 3}
- Both = {4, 5}
- $B$ only = {6, 7, 8, 9}

Probabilities:

- $P(A) = \tfrac59$
- $P(B) = \tfrac69$
- $P(B \mid A)$: of $A$'s 5 numbers, 2 are in $B$, so $\tfrac25$

**Using Bayes:**
$$P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)} = \frac{\frac25 \cdot \frac59}{\frac69} = \frac{2/9}{6/9} = \frac26 = \frac13$$

On the top, the 5 cancels: $\tfrac25 \cdot \tfrac59 = \tfrac29$. Then 2 ninths divided by 6 ninths is $\tfrac26$.

**Check with the direct formula:**
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)} = \frac{2/9}{6/9} = \frac13 \;✓$$

---

## Example 2 - medical screening

- 12% of men develop prostate cancer: $P(C) = 0.12$
- With cancer, the test is positive 95% of the time: $P(+ \mid C) = 0.95$
- Without cancer, there is a 6% false-positive rate: $P(+ \mid C') = 0.06$

A **false positive** is a positive test for a man without cancer. A **false negative** is a negative test for a man with cancer, here $1 - 0.95 = 0.05$.

**Find $P(C \mid +)$**, the chance of having cancer given a positive test.

### Step 1 - tree diagram

```
                 0.95  positive   →  0.12 × 0.95 = 0.1140
        C  <
 0.12 /          0.05  negative   →  0.12 × 0.05 = 0.0060
start
 0.88 \          0.06  positive   →  0.88 × 0.06 = 0.0528
        C' <
                 0.94  negative   →  0.88 × 0.94 = 0.8272
```

### Step 2 - total probability of a positive test

A positive result happens through either branch, so add them:

$$P(+) = P(C)P(+ \mid C) + P(C')P(+ \mid C') = 0.1140 + 0.0528 = 0.1668$$

### Step 3 - Bayes

$$P(C \mid +) = \frac{P(+ \mid C)\,P(C)}{P(+)} = \frac{0.95 \times 0.12}{0.1668} = \frac{0.114}{0.1668} \approx 0.683$$

- A man with a positive test has about a **68.3%** chance of having cancer.
- So about **31.7%** of positive results are false alarms ($1 - 0.683$).

### Same answer with counts (imagine 10,000 men)

| | Positive | Negative | Total |
|---|---:|---:|---:|
| Cancer (12%) | 1,140 | 60 | 1,200 |
| No cancer (88%) | 528 | 8,272 | 8,800 |
| **Total** | **1,668** | 8,332 | 10,000 |

$$P(C \mid +) = \frac{\text{cancer and positive}}{\text{all positive}} = \frac{1140}{1140 + 528} = \frac{1140}{1668} \approx 0.683 \;✓$$

The choice of 10,000 doesn't matter, because only the ratio counts.

**How the table is filled:** $12\%$ of 10,000 is 1,200 men with cancer, so 8,800 are without. $95\%$ of 1,200 is 1,140, and $6\%$ of 8,800 is 528.

![Bayes tree for the screening test and bars of 10,000 men and of the positive tests](../figures/bayes_tree_and_counts.png)

- Out of 10,000 men, 1,668 test positive, but only 1,140 of them have cancer.
- Restricting to the positive tests gives P(C | +) = 1,140 / 1,668 ≈ 0.683.

### What does a negative test say?

Now the news is "negative". Take the two paths of the tree that end in negative:

$$P(C \mid -) = \frac{0.0060}{0.0060 + 0.8272} = \frac{0.0060}{0.8332} \approx 0.0072 = 0.7\%$$

The chance of cancer falls from 12% to less than 1%. The four path probabilities still add up to 1: $0.1668 + 0.8332 = 1$ ✓.

---

## Example 3 - the same test for a rare disease

Keep the test (95% and 6%), but let only **1%** of the people have the disease $D$.

**The rare disease, step by step.** We want the chance of the disease after a positive test $T$:

$$P(D \mid T) = \frac{P(T \mid D)\,P(D)}{P(T)}$$

*Step 1. Find the path "disease and positive".*

$$P(T \mid D)\,P(D) = 0.95 \times 0.01 = 0.0095.$$

*Step 2. Find the path "no disease and positive".*

$$P(T \mid D')\,P(D') = 0.06 \times 0.99 = 0.0594.$$

*Step 3. Add the two paths.*

$$P(T) = 0.0095 + 0.0594 = 0.0689.$$

*Step 4. Divide.*

$$P(D \mid T) = \frac{0.0095}{0.0689} \approx \boxed{0.138}$$

- Only about 14% of the positive tests are real, although the test is the same as before.
- In 10,000 people: 95 real positives and 594 false alarms. The healthy group is 99 times larger, so its 6% gives more people than the 95% of the small group.

---

## Key takeaways

- $P(A \mid B) = \dfrac{P(B \mid A)P(A)}{P(B)}$, which turns a known conditional probability around.
- The denominator often has to be built from a tree: $P(B) = P(B \mid A)P(A) + P(B \mid A')P(A')$.
- A positive test does **not** guarantee the condition. Rare conditions plus false positives can produce many false alarms.
- Converting to counts (e.g. 10,000 people) is an easy way to check the answer.
