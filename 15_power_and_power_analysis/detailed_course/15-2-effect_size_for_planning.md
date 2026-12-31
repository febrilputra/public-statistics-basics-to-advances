# Lesson 15.2 - Effect Size for Planning

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Chapter 9 (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 15 - Power and Power Analysis

## The big picture: how big an effect are we looking for?

**1. Power needs a target.**

- "What is the power?" has no answer until you say **which** effect you want to detect.
- A study can have 99% power for a huge effect and 10% power for a tiny one.
- So the first planning step is to choose the effect size.

**2. Cohen's $d$ puts the effect on a standard scale.**

Lesson 11.2 used Cohen's $d$ to describe an observed difference. For planning we use the same idea with the **assumed** values:

$$d = \frac{|\Delta|}{\sigma} = \frac{\text{difference in means}}{\text{standard deviation}}$$

- $d = 0.5$ means the two group means are half a standard deviation apart.
- Because it has no units, the same power tables work for minutes, kilograms or test scores.

The units cancel in the division. A gap of 2 minutes with SD 4 minutes gives $d = 2/4 = 0.5$. In seconds it is $120/240 = 0.5$ again.

**3. Picture the overlap.**

The figure shows **individual** measurements in two groups.

- With $d = 0.2$ the curves overlap by 92%.
- With $d = 0.8$ the overlap is still 69%.
- Even "large" effects leave many individuals in group A scoring higher than individuals in group B.

![Three panels with two normal curves each, group A in blue and group B in orange. With d = 0.2 the curves overlap by 92%, with d = 0.5 by 80%, and with d = 0.8 by 69%. A green bar shows the gap between the means in standard deviations](../figures/effect_size_overlap.png)

- As $d$ grows, the curves separate and the shaded overlap shrinks.
- Our workshop example has $d = 2/4 = 0.5$.

**Where the overlap formula comes from.** Measure everything in standard deviations. Then group A is $N(0, 1)$ and group B is $N(d, 1)$. The overlap is the area that lies under **both** curves, so it is the area under the lower one:

$$\text{overlap} = \text{area under the lower of the two curves}.$$

*Step 1. Find where the curves cross.* The two curves are $e^{-x^2/2}$ and $e^{-(x - d)^2/2}$ times the same constant. They are equal when the squares are equal:

$$x^2 = (x - d)^2 = x^2 - 2dx + d^2 \quad\Rightarrow\quad 2dx = d^2 \quad\Rightarrow\quad x = \frac{d}{2}.$$

*Step 2. Take the part left of the crossing.* There curve B is the lower one. Its centre is $d$, so subtract $d$ to get a z-score:

$$P\!\left(B < \tfrac{d}{2}\right) = P\!\left(Z < \tfrac{d}{2} - d\right) = \Phi\!\left(-\tfrac{d}{2}\right).$$

$\Phi(z)$ is the area under the standard normal curve to the left of $z$. It is the number in the z-table (Lesson 8.1).

*Step 3. Take the part right of the crossing.* There curve A is the lower one. By symmetry, the area right of $+d/2$ equals the area left of $-d/2$:

$$P\!\left(A > \tfrac{d}{2}\right) = \Phi\!\left(-\tfrac{d}{2}\right).$$

*Step 4. Add the two parts.*

$$\boxed{\text{overlap} = 2\,\Phi\!\left(-\tfrac{d}{2}\right)}$$

Check with the three panels:

- $d = 0.2$: $2\,\Phi(-0.1) = 2(0.4602) = 0.92$.
- $d = 0.5$: $2\,\Phi(-0.25) = 2(0.4013) = 0.80$.
- $d = 0.8$: $2\,\Phi(-0.4) = 2(0.3446) = 0.69$.

**4. Where should $d$ come from?** Good choices, from best to worst:

- **The smallest difference that would matter in practice**: "we would only switch processes if it saves at least 2 minutes".
- Previous careful studies of similar situations.
- Cohen's rough labels (0.2 small, 0.5 medium, 0.8 large), only as a last resort. They know nothing about your workshop.

Using an exciting result from a small pilot study is risky.

- Small studies that "worked" tend to have overestimated effects.
- So the main study ends up **underpowered**.

**Why a small study that "worked" shows too much.** Take $n = 16$ per group, SD 4 and a true difference of 2 minutes.

- $\text{SE} = 4\sqrt{2/16} = 1.414$, so the cutoff is $1.96 \times 1.414 = 2.77$ minutes (Lesson 15.1).
- Only results above 2.77 are significant. So every significant result is larger than the true 2.
- Plan with $d = 2.77/4 = 0.69$ and the formula of Lesson 15.4 asks for only 33 per group.
- With the true $d = 0.5$, those 33 per group give a power of about 52%, not 80%.

**5. Individuals vs means.**

- The overlap of **individuals** doesn't decide the test.
- The test compares **means**, and a mean from a big sample is very precise (SE shrinks like $1/\sqrt n$).
- Even heavily overlapping groups can be told apart with enough data. That is what Lesson 15.3 shows.

---

## Goal

Choose and compute a planning effect size, and understand what it says about the overlap of two groups.

## Formulas

$$d = \frac{|\Delta|}{\sigma}, \qquad \text{overlap of two normal curves} = 2\,\Phi\!\left(-\frac{d}{2}\right)$$

$\Phi$ = standard normal CDF (the z-table, Lesson 8.1).

---

## Example

- The workshop would adopt the new process only if it saves **at least 2 minutes** on average.
- Past records show the SD of preparation times is about **4 minutes**.

**Step 1: planning effect size.**
$$d = \frac{2}{4} = 0.5$$

**Step 2: overlap.**
$$2\,\Phi(-0.25) = 2(0.4013) = 0.80$$

- So 80% of the two distributions overlap.
- Many individual new-process batches will still be slower than many old-process ones, even when the average saving is 2 minutes.

**Step 3: what to report.**

- Report **both** scales: "We plan to detect a 2-minute difference (SD 4 minutes, $d = 0.5$)."
- The minutes are what people care about.
- $d$ is what goes into the power calculation.

| $d$ | Label | Overlap $2\Phi(-d/2)$ |
|---:|---|---:|
| 0.2 | small | 92% |
| 0.5 | medium | 80% |
| 0.8 | large | 69% |

---

## Doing it in Excel

`=2*NORM.S.DIST(-0.5/2, TRUE)` → 0.80

---

## Your turn

A meaningful change in a blood test is 3 units, and the SD between people is 6 units.

- What $d$ should the planner use?
- What is the overlap?

**Answer:**

- $d = 3/6 = 0.5$
- The overlap is $2\Phi(-0.25) = 80\%$.
- Report the 3-unit difference too, so readers know the practical size.

The value for the overlap comes from the z-table: $\Phi(-d/2) = \Phi(-0.25) = 0.4013$, and $2 \times 0.4013 = 0.80$.

---

## Key takeaways

- Power is always "power to detect a difference of size ___".
- Cohen's $d = |\Delta|/\sigma$ measures the difference in standard deviations.
- Base $d$ on the smallest difference that matters in practice, not on an optimistic pilot result.
- Even a "large" $d = 0.8$ leaves 69% overlap between individuals. Tests compare means, which become precise with large $n$.
