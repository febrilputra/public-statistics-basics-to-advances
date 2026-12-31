# Lesson 17.3 - Post-Hoc Comparisons: Which Groups Differ?

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Chapter 11 (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 17 - ANOVA and ANCOVA

## The big picture: following up a significant F

**1. Pairwise comparisons are a family of tests.** With $g$ groups there are

$$\binom{g}{2} = \frac{g(g - 1)}{2}$$

pairs: 3 pairs for 3 groups, 10 pairs for 5 groups, 45 pairs for 10 groups.

Why $g(g - 1)/2$: each of the $g$ groups can be paired with $g - 1$ others. That counts A with B and B with A, so divide by 2.

- Testing each pair at 0.05 brings back the multiple testing problem of Lesson 16.1.
- A significant ANOVA does **not** license unadjusted tests of every pair.

**2. Use the ANOVA's noise estimate.** ANOVA assumes all groups share one noise variance, estimated by $MS_W$ with $n_T - g$ degrees of freedom.

A pairwise comparison uses that same estimate:

$$\text{SE}(\bar y_j - \bar y_k) = \sqrt{MS_W\left(\frac{1}{n_j} + \frac{1}{n_k}\right)}, \qquad t = \frac{\bar y_j - \bar y_k}{\text{SE}}, \qquad \text{df} = n_T - g$$

This borrows information from **all** groups, so it's more precise than a separate two-sample t-test that uses only the two groups involved.

**Where this SE comes from.** A group mean has variance $\sigma^2/n_j$ (Lesson 8.5). For the difference of two independent means, the variances add (Lesson 11.1):

$$\text{Var}(\bar y_j - \bar y_k) = \frac{\sigma^2}{n_j} + \frac{\sigma^2}{n_k} = \sigma^2\left(\frac{1}{n_j} + \frac{1}{n_k}\right).$$

Put $MS_W$ in the place of the unknown $\sigma^2$ and take the root.

What we gain, with the layouts: $MS_W$ from three groups has 9 degrees of freedom, and the t cutoff is 2.262. From two groups alone it would have 6, and the cutoff would be 2.447.

**3. Two standard ways to control the error rate.**

- **Tukey's HSD** ("honestly significant difference") is built for **all pairs**. It uses the *studentized range* distribution $q$, and gives simultaneous 95% intervals: all of them together cover the true differences 95% of the time.

$$(\bar y_j - \bar y_k) \pm q_{0.05}(g, n_T - g)\sqrt{\frac{MS_W}{n}} \quad \text{(equal group sizes } n)$$

- **Holm** (Lesson 16.3) applied to the pairwise p-values. It works for any chosen set of comparisons.

![Left: dot plot of the three layouts with group means 5, 7 and 9. Right: for B − A, C − A and C − B, a blue Tukey 95% interval and a grey unadjusted interval; Tukey intervals [0.39, 3.61], [2.39, 5.61] and [0.39, 3.61] are wider than the unadjusted [0.69, 3.31], [2.69, 5.31] and [0.69, 3.31]; all intervals lie to the right of the red zero line](../figures/pairwise_comparisons.png)

- Tukey's intervals (blue) are wider than unadjusted ones (grey), because they hold **together** with 95% confidence.
- Every interval still misses 0, so all three layouts differ from each other.

**Why Tukey covers all pairs at once.**

- The studentized range is the gap between the **largest** and the **smallest** group mean, divided by $\sqrt{MS_W/n}$.
- $q_{0.05}(g, n_T - g)$ is the value that this gap passes in only 5% of studies when all population means are equal.
- Every other pair has a smaller gap than the largest one. So if the largest gap stays below the limit, all pairs do. One limit protects the whole family.
- The values of $q$ come from a table or software.

**Compare it with a t cutoff.** For equal sizes, the pairwise SE is $\sqrt{2\,MS_W/n}$, which is $\sqrt 2$ times $\sqrt{MS_W/n}$. So

$$q\sqrt{\frac{MS_W}{n}} = \frac{q}{\sqrt 2} \times \text{SE}.$$

- For the layouts, $q/\sqrt 2 = 3.948/1.414 = 2.79$. The unadjusted cutoff is 2.262. That is why the blue intervals are wider.
- With unequal group sizes, use this second form with the SE of that pair. It is called the **Tukey-Kramer** method.

**4. Planned contrasts can be sharper.**

- If, **before** seeing the data, you planned one specific question, such as "new layout C vs the average of A and B", test just that one contrast.
- The coefficients of a contrast add to zero, e.g. $\bar y_C - \tfrac12\bar y_A - \tfrac12\bar y_B$.
- One planned test needs no multiple-testing correction, and it doesn't require a significant overall F first.

**A planned contrast, step by step.** The question is "C against the average of A and B". The contrast is

$$L = \bar y_C - \tfrac12\bar y_A - \tfrac12\bar y_B.$$

*Step 1. Put in the means 5, 7, 9.*

$$L = 9 - \tfrac12(5) - \tfrac12(7) = 9 - 6 = 3.$$

*Step 2. Find its variance.* The means are independent, and constants come out squared (Lesson 18.3):

$$\text{Var}(L) = \frac{\sigma^2}{n}\left(1^2 + \left(\tfrac12\right)^2 + \left(\tfrac12\right)^2\right) = 1.5\,\frac{\sigma^2}{n}.$$

*Step 3. Put in $MS_W = 0.667$ and $n = 4$.*

$$\text{SE} = \sqrt{1.5 \times \frac{0.667}{4}} = \sqrt{0.25} = 0.5.$$

*Step 4. Test it with $n_T - g = 9$ degrees of freedom.*

$$\boxed{t = \frac{3}{0.5} = 6, \qquad p = 0.0002}$$

C takes about 3 minutes longer than the average of the other two. In general, with coefficients $c_j$ that add to 0, $\text{SE} = \sqrt{MS_W \sum c_j^2/n_j}$.

---

## Goal

Carry out pairwise comparisons after ANOVA with the pooled SE, and control the error rate with Tukey's HSD or Holm.

## Formulas

$$\text{SE} = \sqrt{MS_W\left(\tfrac{1}{n_j} + \tfrac{1}{n_k}\right)}, \qquad t = \frac{\bar y_j - \bar y_k}{\text{SE}}, \qquad \text{df} = n_T - g$$

$$\text{Tukey HSD half-width} = q_{0.05}(g, n_T - g)\sqrt{\frac{MS_W}{n}}$$

Contrast $L = \sum c_j\bar y_j$ with $\sum c_j = 0$:

$$\text{SE}(L) = \sqrt{MS_W\sum \frac{c_j^2}{n_j}}, \qquad t = \frac{L}{\text{SE}(L)}, \qquad \text{df} = n_T - g$$

---

## Example

Layouts A, B, C (Lesson 17.1):

- Means 5, 7, 9
- $n = 4$ each
- $MS_W = 0.667$
- df $= 9$

**Step 1: pooled SE** (the same for every pair, since all $n = 4$).
$$\text{SE} = \sqrt{0.667\left(\tfrac14 + \tfrac14\right)} = \sqrt{0.333} = 0.577$$

**Step 2: t statistics and raw p-values (df = 9).**

| Pair | Difference | $t$ = diff / 0.577 | Raw p | Holm-adjusted p |
|---|---:|---:|---:|---:|
| C − A | 4 | 6.93 | 0.00007 | $3 \times 0.00007 = 0.0002$ |
| B − A | 2 | 3.46 | 0.0071 | $2 \times 0.0071 = 0.0142$ |
| C − B | 2 | 3.46 | 0.0071 | $1 \times 0.0071 \to$ running max $= 0.0142$ |

All three Holm-adjusted p-values are below 0.05.

- $t$ for C − A is $4/0.577 = 6.93$. For the other two pairs it is $2/0.577 = 3.46$.
- The raw p-values are two-tailed areas of the t distribution with 9 degrees of freedom, from software.
- Holm: sort the p-values and multiply by 3, 2, 1. The last one would be 0.0071, but the running maximum keeps it at 0.0142 (Lesson 16.3).

**Step 3: Tukey HSD.** $q_{0.05}(3, 9) = 3.948$, so
$$\text{HSD} = 3.948\sqrt{\frac{0.667}{4}} = 3.948(0.408) = 1.61$$

| Pair | Difference | Tukey 95% interval | Contains 0? |
|---|---:|---|---|
| B − A | 2 | $2 \pm 1.61 = [0.39,\ 3.61]$ | no |
| C − A | 4 | $4 \pm 1.61 = [2.39,\ 5.61]$ | no |
| C − B | 2 | $2 \pm 1.61 = [0.39,\ 3.61]$ | no |

**Conclusion:**

- All three layouts differ.
- C is slowest, A fastest, and each step is about 2 minutes, though with only 4 runs per layout the gaps could be anywhere from about 0.4 to 3.6 minutes.

For comparison, an unadjusted 95% interval uses $t_{0.025, 9} = 2.262$:

- $2 \pm 2.262(0.577) = 2 \pm 1.31 = [0.69, 3.31]$
- It is narrower, but it doesn't protect the family.

---

## Doing it in Excel

Excel has no Tukey function. Compute $t$ by hand and get the p-values with `=T.DIST.2T(3.46, 9)` → 0.0071, then apply Holm (Lesson 16.3). In Python: `statsmodels.stats.multicomp.pairwise_tukeyhsd`.

---

## Your turn

A significant omnibus F test is followed by a statement: "The group with the largest sample mean is higher than every other group."

Is that justified by the F test alone?

**Answer:**

- No.
- The F test only says that **at least one** mean differs.
- Claims about particular pairs need pairwise comparisons with suitable error control (Tukey, Holm) or pre-planned contrasts.

---

## Key takeaways

- $g$ groups give $g(g - 1)/2$ pairs, a family of tests that needs error control.
- Pairwise SE uses the ANOVA's $MS_W$ and df $= n_T - g$.
- Tukey's HSD gives simultaneous intervals for all pairs. Holm works on any set of p-values.
- Adjusted intervals are wider than unadjusted ones. That's the price of protecting the whole family.
- A single pre-planned contrast needs no adjustment and doesn't require a significant F first.
