# Lesson 16.1 - The Multiple Testing Problem

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Chapter 10 (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 16 - P-Value Pitfalls

## The big picture: a valid p-value can still mislead

- Lesson 10.6 built the p-value method for **one** planned test.
- This chapter is about what goes wrong when there are **many** chances to get a small p-value, and how to fix it.

| Question | Tool | Lesson |
|---|---|---|
| Why do many tests produce false "discoveries"? | $1 - (1 - \alpha)^m$ | 16.1 (this one) |
| Which error rate should I control? | FWER vs FDR | 16.2 |
| How do I keep the chance of **any** false claim ≤ 5%? | Bonferroni, Holm | 16.3 |
| How do I keep the **share** of false claims low? | Benjamini–Hochberg | 16.4 |
| What about hidden multiple testing? | selection, optional stopping, winner's curse | 16.5 |

**1. Every test is a lottery ticket for a false positive.**

- When ${\color{#0072B2}H_0}$ is true, a valid test at $\alpha = 0.05$ still rejects 5% of the time (a Type I error, Lesson 10.2).
- One test → 5% risk.
- Twenty tests → twenty tickets.

**Why exactly 5%?** The p-value is the tail area beyond the test statistic. It is 0.05 or less exactly when the statistic lies beyond the critical value. Under ${\color{#0072B2}H_0}$ the area beyond the critical value is $\alpha = 0.05$, because that is how the critical value was chosen (Lesson 10.6). So $P(p \le 0.05) = 0.05$, and in the same way $P(p \le 0.01) = 0.01$.

**2. The chance of at least one false positive.**

- If $m$ tests are **independent** and all their nulls are true, each one is "not rejected" with probability $0.95$.
- All of them are not rejected with probability $0.95^m$ (multiplication rule, Lesson 5.7).

So:

$$P(\text{at least one false positive}) = 1 - (1 - \alpha)^m$$

- For $m = 20$: $1 - 0.95^{20} = 0.642$.
- That is nearly a two-in-three chance that something looks "significant" when nothing is going on.

The "1 minus" is the complement rule (Lesson 5.3): either no test gives a false positive, or at least one does. These two chances add to 1.

**3. The expected number of false positives**

- The expected number is simply $m \times \alpha$, here $20 \times 0.05 = 1$.
- This works even if the tests are dependent, because averages add up regardless (Lesson 18.3).

**Where the expected number comes from.** Give each test a number: $X_i = 1$ if test $i$ is a false positive, and 0 if it is not. The number of false positives is their sum, so we want

$$E(X_1 + X_2 + \dots + X_m).$$

*Step 1. Find the average of one $X_i$.* It is 1 with chance $\alpha$ and 0 with chance $1 - \alpha$:

$$E(X_i) = 1 \times \alpha + 0 \times (1 - \alpha) = \alpha.$$

*Step 2. Add the averages.* The average of a sum is the sum of the averages, related or not (Lesson 18.3):

$$\boxed{E(X_1 + \dots + X_m) = \alpha + \alpha + \dots + \alpha = m\,\alpha}$$

**Why dependence changes one formula and not the other.** Take the extreme case: 20 copies of the same test.

- They are all right or all wrong together. So $P(\text{at least one})$ is only 0.05, not 0.642.
- The count is 20 with chance 0.05 and 0 with chance 0.95. Its average is $20 \times 0.05 = 1$, the same as before.

![Left: twenty circles, one per null test, each with its p-value; one circle, test 10 with p = 0.028, is red, the others are light blue. Right: the curve 1 − 0.95^m rising with the number of tests, with points m = 1: 0.050, m = 5: 0.226, m = 10: 0.401, m = 20: 0.642 and m = 50: 0.923](../figures/multiple_testing_problem.png)

- Left: one run of 20 tests in which every null is true. Test 10 still came out "significant" (p = 0.028), purely by chance.
- Right: the more tests, the more likely at least one false alarm. With 50 tests it is 92%.

**4. Three different numbers, don't mix them up.**

| Quantity | $m = 20$, $\alpha = 0.05$ |
|---|---|
| P(a **given** test is a false positive) | 0.05 |
| P(**at least one** false positive) | 0.642 |
| **Expected number** of false positives | 1 |

**5. Where many tests come from.**

- Several outcomes.
- Several subgroups (men, women, under 40...).
- Several time points.
- All pairs of groups (Lesson 17.3).
- Several ways to analyse the data.

The **family** of tests is everything that could have produced the claim, not only what ended up in the report.

---

## Goal

Calculate the chance of at least one false positive and the expected number of false positives among $m$ tests.

## Formulas

$$P(\text{at least one false positive}) = 1 - (1 - \alpha)^m \quad \text{(independent tests, all nulls true)}$$

$$E(\text{number of false positives}) = m\,\alpha \quad \text{(any dependence, all nulls true)}$$

---

## Example

A sensor team tests 20 independent settings.

- None of them truly changes accuracy.
- Each test uses $\alpha = 0.05$.

**Step 1: no false positives at all.**
$$P(\text{none}) = 0.95^{20} = 0.3585$$

Without a power key you can square again and again: $0.95^2 = 0.9025$, $0.95^4 = 0.8145$, $0.95^8 = 0.6634$, $0.95^{16} = 0.4401$. Then $0.95^{20} = 0.95^{16} \times 0.95^4 = 0.4401 \times 0.8145 = 0.3585$.

**Step 2: at least one.**
$$P(\text{at least one}) = 1 - 0.3585 = 0.6415$$

**Step 3: expected number.**
$$E = 20 \times 0.05 = 1$$

**Interpretation:**

- If the team reports "setting 10 significantly improves accuracy (p = 0.028)" without mentioning the other 19 tests, the claim is misleading.
- With 20 tries, a p-value below 0.05 is the **usual** result, not a surprise.

**When tests are dependent** (e.g. all compared with the same control group):

- $1 - 0.95^m$ is no longer exact;
- but $m\alpha$ still gives the expected count;
- and the risk still grows with $m$.

---

## Doing it in Excel

`=1-0.95^20` → 0.6415 · `=20*0.05` → 1

---

## Your turn

- What is the chance of at least one false positive in 10 independent true-null tests at 0.05?
- What is the expected number?

**Answer:**

- $1 - 0.95^{10} = 1 - 0.5987 = 0.4013$
- Expected number $= 10 \times 0.05 = 0.5$

---

## Key takeaways

- Each true-null test has a 5% false positive risk. Many tests multiply the opportunities.
- $P(\text{at least one}) = 1 - (1 - \alpha)^m$ for independent tests: 0.401 for 10 tests, 0.642 for 20.
- The expected number of false positives is $m\alpha$, whether or not the tests are independent.
- The family of tests includes every analysis that could have produced the claim.
