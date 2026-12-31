# Lesson 16.3 - Bonferroni and Holm Corrections

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Chapter 10 (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 16 - P-Value Pitfalls

## The big picture: share the 5% among the tests

**1. Bonferroni: split α equally.** To keep the chance of **any** false positive (FWER) at most $\alpha$, test each of the $m$ hypotheses at level $\alpha/m$:

$$\text{reject } H_i \text{ if } p_i \le \frac{\alpha}{m}$$

**Why it works.**

- The chance that at least one of several events happens is never more than the sum of their chances (the "union bound").
- With $m$ true nulls each tested at $\alpha/m$: $P(V \ge 1) \le m \times \alpha/m = \alpha$.
- This holds whatever the dependence between the tests.

**The union bound, step by step.** Let $A_i$ be the event "test $i$ is a false positive". We want a limit for

$$P(V \ge 1) = P(A_1 \text{ or } A_2 \text{ or } \dots \text{ or } A_m).$$

*Step 1. Take two events.* The addition rule (Lesson 5.7) subtracts the overlap. An overlap cannot be negative, so leaving it out can only make the result bigger:

$$P(A_1 \text{ or } A_2) = P(A_1) + P(A_2) - P(A_1 \text{ and } A_2) \le P(A_1) + P(A_2).$$

*Step 2. Add the other events one by one.* The same argument works each time:

$$P(V \ge 1) \le P(A_1) + P(A_2) + \dots + P(A_m).$$

*Step 3. Put in the level of each test.* Each true null is rejected with chance $\alpha/m$:

$$\boxed{P(V \ge 1) \le m \times \frac{\alpha}{m} = \alpha}$$

- If only $m_0$ of the $m$ nulls are true, the sum has only $m_0$ terms. It is $m_0\alpha/m$, which is even smaller.
- Check with 5 independent tests at $0.05/5 = 0.01$: $1 - 0.99^5 = 0.049$, just under 0.05.

**2. Adjusted p-values say the same thing.**

Instead of shrinking the cutoff, inflate the p-values and compare with the usual $\alpha$:

$$p_i^\text{Bonf} = \min(1,\; m\,p_i), \quad \text{reject if } p_i^\text{Bonf} \le \alpha$$

Multiply both sides of $p_i \le \alpha/m$ by $m$ and you get $m\,p_i \le \alpha$. The $\min(1, \dots)$ is there because a probability cannot be larger than 1: with $m = 5$ and $p = 0.4$, $mp = 2$ is written as 1.

"$p \le \alpha/m$" and "$mp \le \alpha$" are the same rule, written two ways.

**3. Holm: a smarter step-down.**

- Bonferroni treats all tests as if all $m$ were still "in play".
- Holm uses the fact that once a hypothesis is rejected, fewer remain:

1. Sort the p-values: $p_{(1)} \le p_{(2)} \le \dots \le p_{(m)}$.
2. Compare $p_{(1)}$ with $\alpha/m$, $p_{(2)}$ with $\alpha/(m - 1)$, $p_{(3)}$ with $\alpha/(m - 2)$, ... and the last one with $\alpha/1$.
3. Reject one by one while the comparison succeeds. **Stop at the first failure.** We fail to reject that hypothesis and all larger ones.

- Holm also controls FWER under any dependence.
- It always rejects **at least as many** hypotheses as Bonferroni.
- There's no reason to prefer plain Bonferroni except simplicity.

**Why Holm still controls the FWER.** Let $m_0$ be the number of true nulls. Look at the first true null that Holm rejects, and say it is number $k$ in the sorted list. Its p-value passed

$$p_{(k)} \le \frac{\alpha}{m - k + 1}.$$

*Step 1. Count what came before it.* All $k - 1$ earlier rejections were false nulls, and there are only $m - m_0$ of those:

$$k - 1 \le m - m_0 \quad\Rightarrow\quad m - k + 1 \ge m_0.$$

*Step 2. Use it in the threshold.* A bigger number under the fraction line makes a smaller fraction:

$$p_{(k)} \le \frac{\alpha}{m - k + 1} \le \frac{\alpha}{m_0}.$$

*Step 3. Use the union bound.* So a false positive can happen only if one of the $m_0$ true nulls has a p-value of at most $\alpha/m_0$:

$$\boxed{P(V \ge 1) \le m_0 \times \frac{\alpha}{m_0} = \alpha}$$

**Why Holm rejects at least as many.** Holm's thresholds $\alpha/m,\ \alpha/(m - 1),\ \dots,\ \alpha$ are all at least $\alpha/m$. So a p-value that passes Bonferroni also passes Holm, and all smaller ones pass too.

![Left: five sorted p-values (0.001, 0.012, 0.021, 0.040, 0.200) on a log scale with Bonferroni's flat threshold 0.01 and Holm's rising staircase 0.01, 0.0125, 0.0167, 0.025, 0.05; the first two points are green (rejected by Holm) and an arrow marks the stop at 0.021 > 0.0167. Right: bars of raw, Bonferroni and Holm adjusted p-values for each test with a dashed line at 0.05; Bonferroni rejects only the first test, Holm the first two](../figures/bonferroni_vs_holm.png)

- Left: Bonferroni's cutoff stays at 0.01 for every test. Holm's cutoff rises step by step, so 0.012 passes (≤ 0.0125). Holm stops at 0.021, which is above 0.0167.
- Right: the same decisions as adjusted p-values. A test is rejected if its bar is at or below the 0.05 line.

**4. Holm's adjusted p-values**

Holm's adjusted p-values need a running maximum, so the adjusted values never go down as the raw p-values go up:

$$p_{(k)}^\text{Holm} = \min\!\Big(1,\; \max_{j \le k}\, (m - j + 1)\,p_{(j)}\Big)$$

**Where the formula comes from.**

- Move the threshold to the other side: $p_{(j)} \le \alpha/(m - j + 1)$ is the same as $(m - j + 1)\,p_{(j)} \le \alpha$. So the factors are $m, m - 1, \dots, 1$.
- Number $k$ is rejected only if it passes **and** all earlier ones pass. So all the values for $j = 1, 2, \dots, k$ must be at most $\alpha$.
- All of them are at most $\alpha$ exactly when the **largest** of them is. That is the $\max_{j \le k}$.

Then put them back in the original test order.

For example, tests A, B, C have $p = 0.030, 0.004, 0.020$. Sorted, that is B, C, A with adjusted values 0.012, 0.040, 0.040 (see "Your turn"). So A gets 0.040, B gets 0.012 and C gets 0.040.

---

## Goal

Apply the Bonferroni and Holm procedures, by thresholds and by adjusted p-values.

## Formulas

| Method | Compare | Adjusted p-value |
|---|---|---|
| Bonferroni | every $p_i$ with $\alpha/m$ | $\min(1, m\,p_i)$ |
| Holm | $p_{(k)}$ with $\alpha/(m - k + 1)$; stop at first failure | $\min\big(1, \max_{j \le k}(m - j + 1)p_{(j)}\big)$ |

---

## Example

- Five planned comparisons give p-values 0.001, 0.012, 0.021, 0.040 and 0.200.
- Use $\alpha = 0.05$, so $m = 5$.

**Bonferroni:**

- Cutoff $0.05/5 = 0.01$.
- Only $0.001 \le 0.01$.
- **1 rejection.**

**Holm (thresholds):**

| $k$ | $p_{(k)}$ | Threshold $\alpha/(m - k + 1)$ | Decision |
|---:|---:|---:|---|
| 1 | 0.001 | $0.05/5 = 0.0100$ | $0.001 \le 0.0100$ → reject |
| 2 | 0.012 | $0.05/4 = 0.0125$ | $0.012 \le 0.0125$ → reject |
| 3 | 0.021 | $0.05/3 = 0.0167$ | $0.021 > 0.0167$ → **stop** |
| 4 | 0.040 | $0.05/2 = 0.0250$ | fail to reject (already stopped) |
| 5 | 0.200 | $0.05/1 = 0.0500$ | fail to reject |

**2 rejections.**

Note that 0.040 ≤ 0.05 doesn't matter, because Holm already stopped at $k = 3$.

**Adjusted p-values:**

| Raw $p$ | Bonferroni $5p$ | Holm: $(m - k + 1)p$ | Holm after running max |
|---:|---:|---:|---:|
| 0.001 | 0.005 | $5(0.001) = 0.005$ | **0.005** |
| 0.012 | 0.060 | $4(0.012) = 0.048$ | **0.048** |
| 0.021 | 0.105 | $3(0.021) = 0.063$ | 0.063 |
| 0.040 | 0.200 | $2(0.040) = 0.080$ | 0.080 |
| 0.200 | 1.000 | $1(0.200) = 0.200$ | 0.200 |

- Values ≤ 0.05 are rejected.
- The same answers: Bonferroni 1, Holm 2.

---

## Doing it in Excel

With p-values sorted ascending in `B2:B6`: Bonferroni `=MIN(1,5*B2)`. Holm, raw: `C2 = (5-ROW()+2)*B2`, then running max: `D2 = MIN(1, MAX($C$2:C2))`.

---

## Your turn

1. For raw p-values 0.004, 0.020 and 0.030, find the Holm-adjusted values and the rejections at 0.05.
2. Is "multiply each p by $m$" more powerful than "compare each p with $\alpha/m$"?

**Answers:**

**1.**

- Multiply the sorted values by 3, 2, 1: 0.012, 0.040, 0.030.
- Running max: **0.012, 0.040, 0.040**.
- All three ≤ 0.05, so all three are rejected.

(Forgetting the running max gives the wrong value, 0.030, for the last one.)

The same in full, with $m = 3$:

| $k$ | $p_{(k)}$ | $(m - k + 1)\,p_{(k)}$ | Largest so far | Threshold check |
|---:|---:|---:|---:|---|
| 1 | 0.004 | $3(0.004) = 0.012$ | 0.012 | $0.004 \le 0.05/3 = 0.0167$ ✓ |
| 2 | 0.020 | $2(0.020) = 0.040$ | 0.040 | $0.020 \le 0.05/2 = 0.025$ ✓ |
| 3 | 0.030 | $1(0.030) = 0.030$ | 0.040 | $0.030 \le 0.05/1 = 0.05$ ✓ |

**2.**

- No.
- They are the same rule written two ways.

---

## Key takeaways

- Bonferroni: reject if $p \le \alpha/m$ (or $mp \le \alpha$). It controls FWER under any dependence.
- Holm: sort, compare $p_{(k)}$ with $\alpha/(m - k + 1)$, stop at the first failure. It also controls FWER, and always rejects at least as many as Bonferroni.
- Holm adjusted p-values need a running maximum.
- Both are conservative with many correlated tests. That's the price of controlling the chance of **any** false claim.
