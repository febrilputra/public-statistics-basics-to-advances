# Lesson 17.2 - The ANOVA Table and Effect Size

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Chapter 11 (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 17 - ANOVA and ANCOVA

## The big picture: one table holds the whole test

**1. The ANOVA table.** Every ANOVA output, by hand or by software, has the same layout:

| Source | SS | df | MS = SS/df | F |
|---|---|---|---|---|
| Between groups | $SS_B$ | $g - 1$ | $MS_B$ | $MS_B/MS_W$ |
| Within groups (error) | $SS_W$ | $n_T - g$ | $MS_W$ | |
| Total | $SS_T$ | $n_T - 1$ | | |

Both columns add up:

- $SS_B + SS_W = SS_T$;
- $(g - 1) + (n_T - g) = n_T - 1$.

These make handy checks.

**2. The F-test is always right-tailed.**

- Only a **large** F is evidence that the means differ (like the chi-square tests of Chapter 12).
- Reject ${\color{#0072B2}H_0}$ when $F > F_\alpha(g - 1, n_T - g)$, or when the p-value $< \alpha$.

Why not the left tail? $F$ near 0 means the group means lie even closer together than chance usually puts them. That says nothing in favour of "the means differ".

**Where the critical value comes from.** $F_\alpha$ is the point with area $\alpha$ to its right. It comes from an F-table or software. Only when the first number of degrees of freedom is 2, as here ($g - 1 = 2$), is there a short formula (we use it without proof), with $\nu = n_T - g$:

$$P(F_{2,\nu} > f) = \left(1 + \frac{2f}{\nu}\right)^{-\nu/2}.$$

- For $f = 4.26$ and $\nu = 9$: $(1 + 8.52/9)^{-4.5} = 1.947^{-4.5} = 0.050$. So 4.26 is the critical value for $\alpha = 0.05$.
- For $f = 24$: $(1 + 48/9)^{-4.5} = 6.333^{-4.5} = 0.00025$. That is the p-value below.

![Left: the ANOVA table for the three layouts: between SS 32, df 2, MS 16; within SS 6, df 9, MS 0.667; total SS 38, df 11; F = 16/0.667 = 24; below it η² = 32/38 = 0.842 and ω² = 0.793. Right: the F distribution with 2 and 9 degrees of freedom, the critical value 4.26 dashed, and the observed F = 24 far to the right with p = 0.000247](../figures/anova_f_test.png)

- The observed F = 24 lies far beyond the critical value 4.26, deep in the right tail of F(2, 9).
- The p-value is about 0.00025.

**3. Significance is not size: report an effect size.**

A tiny difference can be significant with huge samples.

Two common effect sizes for ANOVA:

- **Eta squared**, the share of the observed variation explained by group membership (the same as $R^2$ in Lesson 14.5):

$$\eta^2 = \frac{SS_B}{SS_T}$$

- **Omega squared**, a less biased estimate of the share in the **population**. $\eta^2$ tends to overestimate, especially in small samples:

$$\omega^2 = \frac{SS_B - (g - 1)MS_W}{SS_T + MS_W}$$

**Where omega squared comes from.** We want the share of the real differences in the whole variation:

$$\omega^2 = \frac{\text{signal}}{\text{signal} + \text{noise}}.$$

*Step 1. Take the noise out of $SS_B$.* Even with equal population means, $SS_B$ is not 0. It has $g - 1$ degrees of freedom, and each one brings one noise variance on average (Lesson 17.1). $MS_W$ estimates that variance:

$$\text{signal} = SS_B - (g - 1)MS_W.$$

*Step 2. Write down the noise.* Each of the $n_T$ observations carries one noise variance:

$$\text{noise} = n_T\,MS_W.$$

*Step 3. Add the two.* Split $n_T MS_W - (g - 1)MS_W$ into $(n_T - g)MS_W + MS_W$:

$$\text{signal} + \text{noise} = SS_B + (n_T - g)MS_W + MS_W.$$

*Step 4. Use $(n_T - g)MS_W = SS_W$.* Then $SS_B + SS_W = SS_T$:

$$\boxed{\omega^2 = \frac{SS_B - (g - 1)MS_W}{SS_T + MS_W}}$$

- $\omega^2$ can come out negative when $F < 1$.
- It is usually reported as 0 then, and you should say so if you do that.

Why $F < 1$: the top is negative when $SS_B < (g - 1)MS_W$. Divide both sides by $(g - 1)MS_W$, and this says $MS_B/MS_W < 1$, so $F < 1$.

**4. Always give the means in real units too.** "Layout C takes 4 minutes longer than A on average" means more to a reader than "$\eta^2 = 0.84$".

**Eta squared from F.** Papers often give only $F$ and its degrees of freedom. That is enough to find $\eta^2$. Start from

$$F = \frac{SS_B/(g - 1)}{SS_W/(n_T - g)}.$$

*Step 1. Divide top and bottom by $SS_T$.* Then $SS_B/SS_T = \eta^2$ and $SS_W/SS_T = 1 - \eta^2$:

$$F = \frac{\eta^2/(g - 1)}{(1 - \eta^2)/(n_T - g)}.$$

*Step 2. Solve for $\eta^2$.* Write $A = (g - 1)F$ and $B = n_T - g$. The line above says $\eta^2 B = A(1 - \eta^2)$, so $\eta^2(A + B) = A$:

$$\boxed{\eta^2 = \frac{(g - 1)F}{(g - 1)F + (n_T - g)}}$$

Check: $F = 24$ with df $(2, 9)$ gives $48/(48 + 9) = 0.842$ ✓. For the same $F$, a larger sample means a smaller $\eta^2$. This is how a tiny effect can be significant.

**5. A significant F says "some means differ", not which.**

Lesson 17.3 finds out which.

---

## Goal

Complete an ANOVA table, carry out the F-test with a critical value or p-value, and report $\eta^2$ and $\omega^2$.

## Formulas

$$F = \frac{MS_B}{MS_W}, \qquad \text{p-value} = P(F_{g - 1,\, n_T - g} > F_\text{obs})$$

$$\eta^2 = \frac{SS_B}{SS_T}, \qquad \omega^2 = \frac{SS_B - (g - 1)MS_W}{SS_T + MS_W}$$

$$\eta^2 = \frac{(g - 1)F}{(g - 1)F + (n_T - g)}$$

---

## Example

Continue the three layouts of Lesson 17.1 at $\alpha = 0.05$.

**Step 1: hypotheses.**

- ${\color{#0072B2}H_0}: \mu_A = \mu_B = \mu_C$
- ${\color{#D55E00}H_a}$: at least one mean differs.

**Step 2: ANOVA table.**

| Source | SS | df | MS | F |
|---|---:|---:|---:|---:|
| Between layouts | 32 | 2 | 16 | **24** |
| Within layouts | 6 | 9 | 0.667 | |
| Total | 38 | 11 | | |

**Step 3: critical value.**

- $F_{0.05}(2, 9) = 4.26$
- Since $24 > 4.26$, **reject ${\color{#0072B2}H_0}$**.

**Step 4: p-value.** $P(F_{2,9} > 24) = 0.000247$, far below 0.05.

**Step 5: effect sizes.**
$$\eta^2 = \frac{32}{38} = 0.842$$
$$\omega^2 = \frac{32 - 2(0.667)}{38 + 0.667} = \frac{30.67}{38.67} = 0.793$$

**Conclusion:**

- The layouts do not all have the same mean completion time ($F(2, 9) = 24$, $p < 0.001$).
- Layout explains about 84% of the observed variation (about 79% after correcting for small-sample bias).
- The means are 5, 7 and 9 minutes.

"Explains" here is statistical.

It doesn't prove that the layout **causes** the difference unless layouts were assigned at random.

---

## Doing it in Excel

| Want | Formula | Result |
|---|---|---|
| p-value | `=F.DIST.RT(24, 2, 9)` | 0.000247 |
| critical value | `=F.INV.RT(0.05, 2, 9)` | 4.256 |

---

## Your turn

- With $F = 4$ and df $= (3, 16)$ from Lesson 17.1's exercise, what is the p-value?
- If $SS_B = 60$ and $SS_W = 80$, what is $\eta^2$?

**Answer:**

- p $=$ `F.DIST.RT(4, 3, 16)` $\approx 0.027$, so reject ${\color{#0072B2}H_0}$ at $\alpha = 0.05$.
- $\eta^2 = 60/(60 + 80) = 0.429$

For $\omega^2$ we also need $MS_W = 80/16 = 5$:

$$\omega^2 = \frac{60 - 3(5)}{140 + 5} = \frac{45}{145} = 0.31.$$

It is well below 0.429, because this sample is small.

---

## Key takeaways

- ANOVA table: SS, df, MS = SS/df, and F = $MS_B/MS_W$. The SS column and the df column each add up to their totals.
- The test is right-tailed: reject when $F > F_\alpha(g - 1, n_T - g)$.
- Report an effect size: $\eta^2 = SS_B/SS_T$, or the less biased $\omega^2$.
- Also report the group means in real units.
- A significant F means at least one mean differs. Follow-up comparisons find which.
