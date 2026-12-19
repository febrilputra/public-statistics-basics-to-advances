# Short Course 17 - ANOVA and ANCOVA

> **Full chapter:** [Chapter 17 - ANOVA and ANCOVA](../17_anova_and_ancova/) (Lessons 17.1-17.5) · **Previous:** [Short course 16](0-16-p_value_pitfalls.md) · **Next:** [Short course 18](0-18-prerequisites.md)

## The one idea

- To compare several group means at once, split the total variation into a part between groups and a part within groups.
- If the groups really differ, the between part is large compared with the within part, and their ratio $F$ is large.
- ANCOVA adds a numerical covariate to remove noise and compare groups at the same covariate value.

![Three panels of the same 12 completion times for layouts A, B and C. Left: red sticks from each point to the grand mean 7, SS_T = 38. Middle: red bars from each group mean (5, 7, 9) to the grand mean, SS_B = 32. Right: red sticks from each point to its own group mean, SS_W = 6. An equals sign and a plus sign between the panels show 38 = 32 + 6](../17_anova_and_ancova/figures/anova_sum_of_squares.png)

---

## The fundamental concepts

**1. One-way ANOVA.**

${\color{#0072B2}H_0}$: all group means are equal.

The sums of squares add up, $SS_T = SS_B + SS_W$, and

$$F = \frac{MS_B}{MS_W} = \frac{SS_B/(g - 1)}{SS_W/(n_T - g)}$$

- $F \approx 1$ under ${\color{#0072B2}H_0}$.
- With two groups $F = t^2$.

*(Lesson 17.1)*

**2. The ANOVA table and effect size.**

- SS, df, MS = SS/df and $F$; right-tailed.
- Report an effect size, $\eta^2 = SS_B/SS_T$ (or the less biased $\omega^2$), and the group means in real units.

*(Lesson 17.2)*

![Left: the ANOVA table for the three layouts: between SS 32, df 2, MS 16; within SS 6, df 9, MS 0.667; total SS 38, df 11; F = 16/0.667 = 24; below it η² = 32/38 = 0.842 and ω² = 0.793. Right: the F distribution with 2 and 9 degrees of freedom, the critical value 4.26 dashed, and the observed F = 24 far to the right with p = 0.000247](../17_anova_and_ancova/figures/anova_f_test.png)

- The observed F = 24 lies far beyond the critical value 4.26, deep in the right tail of F(2, 9).
- The p-value is about 0.00025.

**3. Post-hoc comparisons.**

- A significant $F$ says some mean differs, not which.
- $g$ groups give $g(g - 1)/2$ pairs.
- Tukey's HSD or Holm control the error rate across them.

*(Lesson 17.3)*

![Left: dot plot of the three layouts with group means 5, 7 and 9. Right: for B − A, C − A and C − B, a blue Tukey 95% interval and a grey unadjusted interval; Tukey intervals [0.39, 3.61], [2.39, 5.61] and [0.39, 3.61] are wider than the unadjusted [0.69, 3.31], [2.69, 5.31] and [0.69, 3.31]; all intervals lie to the right of the red zero line](../17_anova_and_ancova/figures/pairwise_comparisons.png)

- Tukey's intervals (blue) are wider than unadjusted ones (grey), because they hold **together** with 95% confidence.
- Every interval still misses 0, so all three layouts differ from each other.

**4. ANCOVA.**

- Add a covariate: $\hat y = b_0 + b_1x + \tau z$.
- $\tau$ is the group difference at the same covariate value.
- A covariate that predicts the outcome shrinks the noise and raises power.

*(Lesson 17.4)*

![Three panels. A: drying times for methods A and B ignoring moisture, means 10 and 7, with lots of scatter; B − A = −3, p = 0.19, 95% CI [−7.84, 1.84]. B: drying time against initial moisture with two parallel fitted lines, A: ŷ = 10 + 2x and B: ŷ = 7 + 2x, a gap τ = −3, residuals small; B − A = −3, p = 0.003, 95% CI [−4.60, −1.40]. C: sum of squared errors 88 for a method-only model, 30.5 for moisture only, and 8 for moisture plus method](../17_anova_and_ancova/figures/ancova_adjustment.png)

**5. ANCOVA assumptions.**

- Check parallel slopes (no strong interaction).
- Make sure the groups overlap on the covariate.
- Adjust only for covariates measured before treatment.

*(Lesson 17.5)*

![Three panels. A: two non-parallel lines, A: 12 + 0.5x and B: 10 + 0.8x; the B − A gap is −2.0 at x = 0, 0 at x = 6.67 and +1.0 at x = 10. B: method A batches all at low moisture and method B batches all at high moisture, with a shaded empty band around 20% labelled "no data here: comparison at x = 20 is extrapolation". C: a diagram where method and baseline moisture both point to drying time (green: adjust for baseline moisture), and method points to moisture after 1 hour which points to drying time (red: don't adjust for it)](../17_anova_and_ancova/figures/ancova_assumptions.png)

- A: with an interaction, method B is slower at low x, the same at $x = 6.67$, and faster at high x.
- B: with no overlap, an "adjusted" comparison is pure extrapolation.
- C: adjust for baseline variables, not for variables on the path from treatment to outcome.

---

## Formulas to remember

| Quantity | Formula |
|---|---|
| sums of squares | $SS_T = SS_B + SS_W$ |
| mean squares | $MS_B = SS_B/(g - 1)$, $MS_W = SS_W/(n_T - g)$ |
| F statistic | $F = MS_B/MS_W$, df $(g - 1, n_T - g)$ |
| effect size | $\eta^2 = SS_B/SS_T$ |
| pairs | $g(g - 1)/2$ |
| ANCOVA | $\hat y = b_0 + b_1x + \tau z$ |

## Quick check

Three groups, 15 observations in total, $SS_B = 40$ and $SS_W = 60$.

Find $F$ and $\eta^2$.

Is it significant at 5% ($F_{0.05}(2, 12) = 3.89$)?

**Answers:**

- $MS_B = 20$
- $MS_W = 60/12 = 5$
- $F = 4.0 > 3.89$: significant.
- $\eta^2 = 40/100 = 0.40$

## Where it leads

Chapter 18 collects the maths and Python behind the advanced chapters.
