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

**3. Post-hoc comparisons.**

- A significant $F$ says some mean differs, not which.
- $g$ groups give $g(g - 1)/2$ pairs.
- Tukey's HSD or Holm control the error rate across them.

*(Lesson 17.3)*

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
