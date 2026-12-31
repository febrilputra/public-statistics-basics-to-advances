# Lesson 10.2 - How to Identify Type I and Type II Errors

> **Video:** [How To Identify Type I and Type II Errors In Statistics](https://www.youtube.com/watch?v=9yQm9F2_yIk) by The Organic Chemistry Tutor
> **Chapter:** [10 - Hypothesis Testing - 1 Sample](https://www.video-tutor.net/hypothesis-testing-with-one-sample.html)

## Definitions

| Error | What happens | Probability |
|---|---|---|
| **Type I** | **Reject** ${\color{#0072B2}H_0}$ when ${\color{#0072B2}H_0}$ is actually **true** | $\alpha$ (the significance level) |
| **Type II** | **Fail to reject** ${\color{#0072B2}H_0}$ when ${\color{#0072B2}H_0}$ is actually **false** | $\beta$ |
| *(correct)* Power | Reject ${\color{#0072B2}H_0}$ when it is false | $1 - \beta$, the **power of the test** |

## Decision table

| | ${\color{#0072B2}H_0}$ is **true** | ${\color{#0072B2}H_0}$ is **false** |
|---|---|---|
| **Reject** ${\color{#0072B2}H_0}$ | ❌ **Type I error** ($\alpha$) | ✅ Correct (power $= 1 - \beta$) |
| **Fail to reject** ${\color{#0072B2}H_0}$ | ✅ Correct | ❌ **Type II error** ($\beta$) |

We can't control whether ${\color{#0072B2}H_0}$ is true. We only control the decision.

(The video sometimes says "accept ${\color{#0072B2}H_0}$"; the standard wording is "fail to reject ${\color{#0072B2}H_0}$".)

![Decision table of the four outcomes and two overlapping normal curves showing alpha, beta and power](../figures/type_i_and_type_ii_errors.png)

- Left: the four combinations of decision and truth, each tagged with its confusion-matrix name (TP, TN, FP, FN).
- Right:
  - If ${\color{#0072B2}H_0}$ is true, the red tail beyond the critical value (α) is the chance of a false alarm.
  - If ${\color{#0072B2}H_0}$ is false, the orange area left of the critical value (β) is the chance of missing the effect, and the green area is the power.

## α, β and power in numbers

A bag of chips should weigh 100 g. We ask whether the machine puts in too much: ${\color{#0072B2}H_0}: \mu \le 100$ and ${\color{#D55E00}H_a}: \mu > 100$. We know $\sigma = 10$ g and weigh $n = 25$ bags. We accept a false-alarm risk of $\alpha = 0.05$. What is $\beta$ if the true mean is really 105 g?

**Finding β, step by step.** For a sample mean we use the z-score of Lesson 8.4:

$$z = \frac{\bar x - \mu}{\sigma/\sqrt n}.$$

*Step 1. Find the standard error.*

$$\frac{\sigma}{\sqrt n} = \frac{10}{\sqrt{25}} = 2.$$

*Step 2. Find the cutoff, with ${\color{#0072B2}H_0}$ true.* The right tail must be 0.05, so the left area is 0.95 and $z = 1.645$. Solve the z-score for $\bar x$, with $\mu = 100$:

$$\bar x_{\text{cut}} = 100 + 1.645(2) = 103.29.$$

We reject ${\color{#0072B2}H_0}$ when the sample mean is above 103.29 g.

*Step 3. Go to the other world.* Now the true mean is 105. The same cutoff has another z-score there:

$$z = \frac{103.29 - 105}{2} = -0.855.$$

*Step 4. Find $\beta$.* We miss the effect when $\bar x$ lands below the cutoff:

$$\beta = P(Z < -0.855) \approx 0.196.$$

*Step 5. Find the power.*

$$\boxed{1 - \beta \approx 0.804}$$

So if the bags really weigh 105 g on average, this test notices it about 80% of the time and misses it about 20% of the time.

**The two errors pull against each other.** The same calculation with one thing changed:

| $\alpha$ | $n$ | Cutoff | $\beta$ | Power |
|---:|---:|---:|---:|---:|
| 0.05 | 25 | 103.29 | 0.196 | 0.804 |
| 0.01 | 25 | 104.66 | 0.433 | 0.567 |
| 0.05 | 100 | 101.645 | 0.0004 | 0.9996 |

- A smaller $\alpha$ moves the cutoff to the right. There are fewer false alarms, but more real effects are missed.
- Only more data makes both small, because the standard error shrinks.
- $\alpha$ is one number that you choose. $\beta$ depends on how large the true effect is: a true mean of 101 g is much harder to notice than 105 g. Chapter 15 continues from here.

## Same idea as a confusion matrix (TP, TN, FP, FN)

The decision table is the same thing as a **confusion matrix** (used for medical tests and machine learning).

Just treat:

- **Reject ${\color{#0072B2}H_0}$** as a **positive** result: the test raises an alarm, "something is going on".
- **${\color{#0072B2}H_0}$ false** as **actually positive**: the effect is really there.

| | ${\color{#0072B2}H_0}$ true (actually **negative**) | ${\color{#0072B2}H_0}$ false (actually **positive**) |
|---|---|---|
| **Reject** ${\color{#0072B2}H_0}$ (test says **positive**) | **False Positive (FP)** = Type I error | **True Positive (TP)** = correct (power) |
| **Fail to reject** ${\color{#0072B2}H_0}$ (test says **negative**) | **True Negative (TN)** = correct | **False Negative (FN)** = Type II error |

How to read the names:

- The second word (**Positive** / **Negative**) is what the test said.
- The first word (**True** / **False**) says whether the test was right.

| Hypothesis-testing name | Confusion-matrix name | Rate |
|---|---|---|
| Type I error | False Positive (false alarm) | $\alpha = \dfrac{FP}{FP + TN}$, the **false positive rate** |
| Type II error | False Negative (missed detection) | $\beta = \dfrac{FN}{FN + TP}$, the **false negative rate** |
| Power | True Positive | $1 - \beta = \dfrac{TP}{TP + FN}$, the **sensitivity** (also called **recall**) |
| Correctly keeping ${\color{#0072B2}H_0}$ | True Negative | $1 - \alpha = \dfrac{TN}{TN + FP}$, the **specificity** |

**The four rates with numbers.** A test is given to 1,000 people. 900 are healthy (${\color{#0072B2}H_0}$ true) and 100 are sick (${\color{#0072B2}H_0}$ false):

| | Healthy (900) | Sick (100) |
|---|---:|---:|
| **Test positive** | FP = 45 | TP = 80 |
| **Test negative** | TN = 855 | FN = 20 |

$$\alpha = \frac{FP}{FP + TN} = \frac{45}{45 + 855} = \frac{45}{900} = 0.05$$

$$\beta = \frac{FN}{FN + TP} = \frac{20}{20 + 80} = \frac{20}{100} = 0.20$$

$$\text{power} = \frac{TP}{TP + FN} = \frac{80}{100} = 0.80, \qquad \text{specificity} = \frac{TN}{TN + FP} = \frac{855}{900} = 0.95$$

- Each rate stays inside **one column**: it divides by everybody with the same truth.
- So the two rates of one column add up to 1: $0.05 + 0.95 = 1$ and $0.20 + 0.80 = 1$.
- $\alpha = 0.05$ does **not** mean that only 5% of the positive results are wrong. Here $45 + 80 = 125$ people test positive, and $45/125 = 36\%$ of them are healthy. That question goes along a row, and it needs Bayes' theorem (Lesson 5.11).

**Medical test example.** ${\color{#0072B2}H_0}$: *the patient does not have the disease.*

A positive test result = reject ${\color{#0072B2}H_0}$.

- **False positive (Type I):** a healthy person is told they're sick.
- **False negative (Type II):** a sick person is told they're healthy.

> **Memory trick: the boy who cried wolf.** First the villagers believe him when there is no wolf: a **false positive** (Type I). Later they ignore him when the wolf is real: a **false negative** (Type II).

*Note:*

- In machine learning, the confusion matrix often puts the **actual** values in the rows and the **predicted** values in the columns, the opposite of the table above.
- The four names stay the same; only the layout flips.

## How to identify the error type

1. Mark each scenario as a **good** decision or a **bad** decision (an error).
2. For each error, ask whether the facts make **${\color{#0072B2}H_0}$ true or false**:
   - ${\color{#0072B2}H_0}$ true but rejected → **Type I**
   - ${\color{#0072B2}H_0}$ false but not rejected → **Type II**

---

## Example 1 - is John's car safe?

${\color{#0072B2}H_0}$: *John's used car is safe to drive.*

| Choice | Situation | Good or bad? | Error |
|---|---|---|---|
| A | Thinks the car is safe, but it is **not** safe | Bad | ${\color{#0072B2}H_0}$ false, not rejected → **Type II** |
| B | Thinks the car is safe, and it **is** safe | Good | — |
| C | Thinks it may not be safe, and it is **not** safe | Good | — |
| D | Thinks it may not be safe, but it **is** safe | Bad | ${\color{#0072B2}H_0}$ true, rejected → **Type I** |

**Which error is worse?**

- The Type II error (A): he drives an unsafe car and could be badly hurt.
- The Type I error (D) only means he stays home unnecessarily.

---

## Example 2 - a criminal trial

${\color{#0072B2}H_0}$: *The defendant is innocent* (presumed innocent).

| Choice | Situation | Good or bad? | Error |
|---|---|---|---|
| A | Jury says **guilty**, but he is **innocent** | Bad | ${\color{#0072B2}H_0}$ true, rejected → **Type I** |
| B | Jury says guilty, and he is **not** innocent | Good | — |
| C | Jury says **not guilty**, but he is **not** innocent | Bad | ${\color{#0072B2}H_0}$ false, not rejected → **Type II** |
| D | Jury says not guilty, and he **is** innocent | Good | — |

**Which error is worse?**

- Usually the Type I error: an innocent person goes to prison.
- Letting a guilty person go free (Type II) is also bad, but courts are designed to avoid convicting the innocent.
- This is partly a judgment call.

---

## Key takeaways

- Type I = **false alarm**: rejecting a true ${\color{#0072B2}H_0}$, probability $\alpha$.
- Type II = **missed detection**: failing to reject a false ${\color{#0072B2}H_0}$, probability $\beta$.
- Power = $1 - \beta$, the probability of correctly rejecting a false ${\color{#0072B2}H_0}$.
- Confusion-matrix names: Type I = **False Positive**, Type II = **False Negative**, power = **True Positive** rate (sensitivity), $1 - \alpha$ = **True Negative** rate (specificity).
- Which error is "worse" depends on the real-world consequences in context.
