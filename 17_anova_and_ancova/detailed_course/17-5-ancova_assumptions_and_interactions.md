# Lesson 17.5 - ANCOVA Assumptions and Interactions

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Chapter 11 (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 17 - ANOVA and ANCOVA

## The big picture: when is an "adjusted difference" meaningful?

An ANCOVA result like "B is 3 minutes faster at the same moisture" relies on three things that the F-test does not check for you.

**1. Parallel slopes (no interaction).** The additive model gives both groups the same slope, so the gap $\tau$ is the same at every covariate value.

If the slopes really differ, add an interaction (Lesson 14.3):

$$\hat y = b_0 + b_1x + \tau z + \gamma\,xz$$

Then the B − A difference **depends on $x$**:

$$\text{difference at } x = \tau + \gamma x$$

To see this, put in $z = 1$ and $z = 0$ and subtract:

$$(b_0 + b_1x + \tau + \gamma x) - (b_0 + b_1x) = \tau + \gamma x.$$

So $\gamma$ (Greek "gamma") is the difference between the two slopes: slope of B minus slope of A. And $\tau$ is now only the gap at $x = 0$.

- There is no single "adjusted effect" any more.
- Report the difference at several sensible covariate values.
- A non-significant interaction in a small study does **not** prove the slopes are parallel.
- It may just be low power.

**How little a small study can say about the slopes.** Take the drying data of Lesson 17.4. Both slopes are exactly 2, so $\gamma = 0$. How sure is that? Each slope has variance $\sigma^2/S_{xx}$ (Lesson 17.4), and the two groups are independent, so

$$\text{SE}(\gamma) = \sqrt{\text{MSE}\left(\frac{1}{S_{xx,A}} + \frac{1}{S_{xx,B}}\right)}.$$

*Step 1. Find the MSE.* The interaction model has 4 coefficients, and its SSE is still 8:

$$\text{MSE} = \frac{8}{10 - 4} = 1.333.$$

*Step 2. Find the SE.* Both groups have $S_{xx} = 10$:

$$\text{SE}(\gamma) = \sqrt{1.333(0.1 + 0.1)} = \sqrt{0.267} = 0.516.$$

*Step 3. Make the 95% interval.* With 6 degrees of freedom the t cutoff is 2.447:

$$\boxed{\gamma = 0 \pm 2.447(0.516) = 0 \pm 1.26}$$

So the slopes may still differ by more than 1 minute per % moisture, and that is half of the slope itself. "Not significant" does not mean "parallel".

**2. Overlap.**

- Comparing groups "at the same moisture" only makes sense if both groups actually **have** batches at that moisture.
- If all A batches are dry and all B batches are wet, the comparison at a middle value comes entirely from **extrapolating** both lines into a region with no data.
- The model fills the gap with assumptions, not evidence.

**On numbers.** The SE of $\tau$ in Lesson 17.4 has the term $(\bar x_B - \bar x_A)^2/(S_{xx,A} + S_{xx,B})$. Keep everything else of that example, but let the groups differ by 10% moisture:

$$\text{SE}(\tau) = \sqrt{1.143\left(\tfrac15 + \tfrac15 + \tfrac{10^2}{20}\right)} = \sqrt{6.17} = 2.48.$$

Before, it was 0.676. And even this larger SE believes that both lines stay straight across the empty gap.

**3. The right covariate: measured before treatment.**

- Adjust for things fixed **before** the groups were treated (baseline moisture, age at entry, a pre-test score).
- Don't adjust for something the treatment itself changes, such as moisture after one hour of drying.
- That variable is part of **how** the method works, so adjusting for it removes part of the effect you want to measure, and can add bias.

**On numbers.** Suppose method B saves 3 minutes in total. One minute comes from better heating. The other two come from moisture: after one hour B is 1% drier, and each % costs 2 minutes.

- Adjust for baseline moisture: B − A $= -3$. That is the full effect.
- Adjust for moisture after one hour: we compare batches that are equally wet **after** B has already dried more. The $1 \times 2 = 2$ minutes disappear, and B − A $= -1$.

![Three panels. A: two non-parallel lines, A: 12 + 0.5x and B: 10 + 0.8x; the B − A gap is −2.0 at x = 0, 0 at x = 6.67 and +1.0 at x = 10. B: method A batches all at low moisture and method B batches all at high moisture, with a shaded empty band around 20% labelled "no data here: comparison at x = 20 is extrapolation". C: a diagram where method and baseline moisture both point to drying time (green: adjust for baseline moisture), and method points to moisture after 1 hour which points to drying time (red: don't adjust for it)](../figures/ancova_assumptions.png)

- A: with an interaction, method B is faster at low x (less time), the same at $x = 6.67$, and slower at high x.
- B: with no overlap, an "adjusted" comparison is pure extrapolation.
- C: adjust for baseline variables, not for variables on the path from treatment to outcome.

**4. Other checks, as in any regression or ANOVA.**

- Independent observations, roughly constant residual spread (Welch-type methods if not), a straight-line relationship with the covariate, no single point driving the result.
- In **observational** data (groups not randomly assigned), adjusting for covariates helps but does not by itself prove cause and effect (Lesson 14.3).

---

## Goal

Check the main ANCOVA assumptions and interpret a model in which the group difference depends on the covariate.

## Formulas

$$\hat y = b_0 + b_1x + \tau z + \gamma xz$$

| Group | Line |
|---|---|
| A ($z = 0$) | $b_0 + b_1x$ |
| B ($z = 1$) | $(b_0 + \tau) + (b_1 + \gamma)x$ |
| B − A | $\tau + \gamma x$, equal to 0 at $x = -\tau/\gamma$ |

---

## Example

A fitted interaction model is

$$\hat y = 12 + 0.5x - 2z + 0.3xz$$

**Step 1: the two lines.**

- A: $\hat y = 12 + 0.5x$
- B: $\hat y = 12 + 0.5x - 2 + 0.3x = 10 + 0.8x$

**Step 2: the difference B − A.**
$$-2 + 0.3x$$

| $x$ | B − A |
|---:|---:|
| 0 | −2.0 |
| 5 | −0.5 |
| 6.67 | 0 |
| 10 | +1.0 |

The gap is zero where $-2 + 0.3x = 0$. Add 2 on both sides and divide by 0.3: $x = 2/0.3 = 6.67$. In general $\tau + \gamma x = 0$ gives $x = -\tau/\gamma$.

**Step 3: interpretation.**

- B is lower than A at small $x$ and higher at large $x$.
- The lines cross at $x = 2/0.3 = 6.67$.
- Saying "the effect of B is −2" would be true only at $x = 0$.
- Report the difference across the range of $x$ that the data actually cover, and only where both groups have data.

**The drying data of Lesson 17.4** have exactly equal slopes in both groups (2 and 2), so the interaction coefficient is 0 and the additive model is appropriate there.

---

## Doing it in Excel

Add a column `=B2*C2` (covariate × group dummy) and include it in *Data Analysis → Regression*. Its coefficient is $\gamma$. Its p-value tests whether the slopes differ, but remember the low-power caveat.

---

## Your turn

Why is adjusting for a measurement taken **after** treatment different from adjusting for baseline moisture?

**Answer:**

- A post-treatment measurement can be affected by the treatment, so it may sit on the path from treatment to outcome or reflect who stayed in the study.
- Holding it fixed removes part of the treatment's effect and can introduce bias.
- Baseline moisture is fixed before treatment, so adjusting for it only removes noise and pre-existing differences.

---

## Key takeaways

- Check parallel slopes: with an interaction, the group difference is $\tau + \gamma x$ and must be reported at chosen $x$ values.
- A non-significant interaction in a small sample doesn't prove parallel slopes.
- Make sure the groups overlap on the covariate. Otherwise the adjusted comparison is extrapolation.
- Adjust only for covariates measured before treatment, never for variables the treatment can change.
- Adjustment improves comparisons but does not turn observational data into proof of causation.
