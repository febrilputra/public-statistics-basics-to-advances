# Lesson 14.3 - Adjustment and Interaction Terms

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Chapter 7 (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 14 - Multiple Regression

## The big picture: what "holding the others fixed" really means

**1. A slope can change when you add a predictor.**

- Suppose the big batches in a data set happen to be mostly coated.
- If you regress time on batch size **alone**, the size slope also picks up the extra coating time, because size and coating travel together.
- Put coating in the model and the size slope becomes the change **within** a coating group.
- That is called **adjusting** for coating.

**2. Adjusting is not the same as proving cause.**

- A multiple regression slope is an "all else **in the model** equal" comparison.
- A variable left out of the model can still bias it (**confounding**).
- Adding the wrong variable can also hurt, for example one that is itself caused by the thing you're studying.
- For example, a training course raises skill, and skill raises output. If you hold skill fixed, you remove the way in which the course works, and its slope looks like 0.
- Choose predictors from your understanding of the process, not by the rule "more is always better".

**3. An interaction lets a slope depend on a group.**

The model $\hat y = b_0 + b_1x + b_2z$ forces both groups to share the slope $b_1$, which gives parallel lines. Adding the product $xz$,

$$\hat y = b_0 + b_1x + b_2z + b_3\,xz$$

gives each group its own slope:

- $z = 0$: $\hat y = b_0 + b_1x$, slope $b_1$
- $z = 1$: $\hat y = (b_0 + b_2) + (b_1 + b_3)x$, slope $b_1 + b_3$

The second line, slowly: put $z = 1$ into $b_0 + b_1x + b_2z + b_3xz$. That gives $b_0 + b_1x + b_2 + b_3x$. Now put the two fixed numbers together and the two terms with $x$ together.

So $b_3$ is the **difference between the two slopes**. If $b_3 = 0$, the lines are parallel again.

**4. With an interaction, the group gap changes along $x$.**

- Gap = coated − uncoated $= b_2 + b_3x$.
- Subtract the two lines: $\big[(b_0 + b_2) + (b_1 + b_3)x\big] - \big[b_0 + b_1x\big] = b_2 + b_3x$. The terms $b_0$ and $b_1x$ cancel.
- There is no longer one single "coating effect", so you report the gap at chosen values of $x$.

![Three panels. A: six batches where big batches are coated; ignoring coating gives a dashed line with slope 2.9, while each group has slope 2. B: two parallel lines, uncoated and coated, with green arrows showing a gap of 3 at x = -1, 0 and 1. C: with an interaction the coated line is steeper and the gaps are 2, 3 and 4](../figures/confounding_and_interaction.png)

- A: leaving coating out bends the size slope from 2 up to 2.9, because the larger batches here are mostly coated.
- B: without an interaction the gap is the same everywhere.
- C: with an interaction the lines spread apart, so the gap depends on batch size.

**5. Keep the lower-order terms.**

- If you include $xz$, also keep $x$ and $z$ in the model.
- Otherwise the model forces the gap or a slope to be 0 at $x = 0$ for no good reason.
- Without $z$: the gap is $b_2 + b_3x$ with $b_2 = 0$, so it is $b_3x$. Both lines must meet at $x = 0$.
- Without $x$: the slope of the $z = 0$ group is $b_1 = 0$. That line must be flat.

---

## Goal

Explain what an adjusted slope means, and write, read and evaluate a model with an interaction term.

## Formulas

| Model | Slope of $x$ | Gap (group 1 − group 0) at a given $x$ |
|---|---|---|
| Additive: $b_0 + b_1x + b_2z$ | $b_1$ in both groups | $b_2$ (constant) |
| Interaction: $b_0 + b_1x + b_2z + b_3xz$ | $b_1$ ($z = 0$), $b_1 + b_3$ ($z = 1$) | $b_2 + b_3x$ |

---

## Example 1: a slope that is bent by a missing predictor

| Group | Centred size $x$ | Time $y$ |
|---|---|---|
| uncoated | −2, −1, 0 | 6, 8, 10 |
| coated | 0, 1, 2 | 13, 15, 17 |

Within each group, time rises by exactly **2 minutes per item**, and coated batches are 3 minutes higher.

**Ignoring coating** (Lesson 13.1 on all six points): $\bar x = 0$, $\bar y = 11.5$.

$$S_{xy} = \sum (x - \bar x)(y - \bar y) = (-2)(-5.5) + (-1)(-3.5) + 0 + 0 + (1)(3.5) + (2)(5.5) = 29$$

$$S_{xx} = \sum (x - \bar x)^2 = 4 + 1 + 0 + 0 + 1 + 4 = 10$$

$$\text{slope} = \frac{29}{10} = 2.9$$

- **With coating in the model**, the slope is **2**.
- The extra 0.9 came from the fact that the big batches were coated, not from batch size.

**Where the 2 comes from.** The points of each group lie exactly on a line: $\hat y = 10 + 2x$ for uncoated (6, 8, 10 at $-2, -1, 0$) and $\hat y = 13 + 2x$ for coated (13, 15, 17 at $0, 1, 2$). So the model $\hat y = 10 + 2x + 3z$ has SSE = 0, and no other can be better.

**Where the 0.9 comes from.** We can calculate the extra part exactly. We start from the slope of $y$ on $x$ alone (Lesson 13.1):

$$\text{slope} = \frac{S_{xy}}{S_{xx}}, \qquad S_{xy} = \sum (x - \bar x)(y - \bar y).$$

*Step 1. Put the full model in for $y$.* With $y = b_0 + b_1x + b_2z$, the $b_0$ cancels in the deviation:

$$y - \bar y = b_1(x - \bar x) + b_2(z - \bar z).$$

*Step 2. Multiply by $(x - \bar x)$ and add up.*

$$S_{xy} = b_1S_{xx} + b_2S_{xz}, \qquad S_{xz} = \sum (x - \bar x)(z - \bar z).$$

*Step 3. Divide by $S_{xx}$.*

$$\boxed{\text{slope alone} = b_1 + b_2\,\frac{S_{xz}}{S_{xx}}}$$

*Step 4. Put in the numbers.* Here $\bar x = 0$, so $S_{xz} = \sum xz = 0 + 1 + 2 = 3$:

$$\text{slope alone} = 2 + 3 \times \frac{3}{10} = 2.9 \;✓$$

**What the formula says.** The fraction $S_{xz}/S_{xx} = 0.3$ is the slope of $z$ on $x$: how fast coating goes up with size. The slope is bent only if **both** parts are not zero:

- $b_2 \ne 0$: the missing predictor really changes $y$.
- $S_{xz} \ne 0$: it is related to $x$ in this data set.

In the balanced data of Lesson 14.2, $S_{xz} = 0$. There the size slope is 2 with or without coating. (With noise in the data, the formula still holds for the fitted coefficients, because the residuals of the full model times $x$ add up to 0.)

## Example 2: reading an interaction

$$\hat y = 5 + 2x - 3z + 4xz$$

- $z = 0$: $\hat y = 5 + 2x$
- $z = 1$: $\hat y = 5 + 2x - 3 + 4x = 2 + 6x$
- Gap ($z = 1$ minus $z = 0$): $-3 + 4x$
- How to get it: $(2 + 6x) - (5 + 2x) = -3 + 4x$.
- The lines cross where the gap is 0: $-3 + 4x = 0$, so $4x = 3$ and $x = 0.75$.

| $x$ | Gap $-3 + 4x$ |
|---:|---:|
| 0 | −3 |
| 0.75 | 0 |
| 1 | +1 |
| 2 | +5 |

- Saying "the effect of $z$ is −3" is only correct at $x = 0$.
- The lines cross at $x = 0.75$, and after that group 1 is **higher**.

---

## Doing it in Excel

Make the interaction column yourself, e.g. `=B2*C2` for $x \times z$, and include it with $x$ and $z$ in `LINEST` or *Data Analysis → Regression*.

---

## Your turn

The fitted model is $\hat y = 10 + 2x + 3z + 1\cdot xz$. Find the coated-minus-uncoated gap at $x = -1$, $0$ and $1$.

**Answer:** Put in both values of $z$.

- Uncoated, $z = 0$: $\hat y = 10 + 2x$.
- Coated, $z = 1$: $\hat y = 10 + 2x + 3 + x = 13 + 3x$.
- Subtract: $(13 + 3x) - (10 + 2x) = 3 + x$.
- At $x = -1$: $3 - 1 = 2$. At $x = 0$: $3$. At $x = 1$: $3 + 1 = 4$.

Gap $= 3 + 1\cdot x$, which gives 2, 3 and 4 minutes (panel C of the figure).

---

## Key takeaways

- A multiple regression slope compares cases that differ in that predictor only, with the other **included** predictors held fixed.
- Leaving out a predictor that is related to both $x$ and $y$ can bend a slope (2 became 2.9 in the example).
- Adjusting for variables in a regression does not by itself prove cause and effect.
- An interaction term $xz$ lets the slope of $x$ differ between groups. The group gap becomes $b_2 + b_3x$.
- When you include an interaction, keep the main terms $x$ and $z$ too.
