# Lesson 11.2 - How to Find Cohen's D to Determine the Effect Size

> **Video:** [How to find Cohen's D to determine the Effect Size Using Pooled Standard Deviation](https://www.youtube.com/watch?v=GDe4M0xEghs) by The Organic Chemistry Tutor
> **Chapter:** [11 - Hypothesis Testing - 2 Samples](https://www.video-tutor.net/hypothesis-testing-with-two-samples.html)

## The big picture: is the difference big, not just real?

- Lesson 11.1 asked **whether** two means differ.
- This lesson asks **how much** they differ, and why that is a separate question.

**1. A test answers "real or luck?", not "big or small?".**

- Rejecting ${\color{#0072B2}H_0}$ means the gap is too large to blame on chance.
- It doesn't say the gap is large enough to matter.

**2. Significance depends on sample size.**

Lesson 10.4 showed that the same gap gives a bigger test statistic with a bigger sample, because the standard error shrinks like $1/\sqrt n$.

So:

- With **huge** samples, even a tiny, unimportant difference becomes "significant".
- With **small** samples, even a large, important difference can fail to reach significance.

**3. Cohen's $d$ removes the sample size.**

It divides by the **standard deviation** (how much individual people vary), not the **standard error** (how much sample means vary):

| | Test statistic (Lesson 11.1) | Cohen's $d$ (this lesson) |
|---|---|---|
| Divides the gap by | standard **error**, $\approx s\sqrt{1/n_1 + 1/n_2}$ | standard **deviation**, $s_{\text{pooled}}$ |
| Gets bigger with more data? | **Yes**, because the SE shrinks | **No**, because the SD stays about the same |
| Answers | Is there a difference? | How big is the difference? |

![Two studies. Study A: n = 2000 per group, d = 0.1, the curves almost fully overlap, yet z = 3.16 is significant. Study B: n = 8 per group, d = 0.9, the curves are clearly apart, yet t = 1.80 is not significant](../figures/significant_vs_big.png)

- Study A has a tiny effect ($d = 0.1$), but with 2000 people per group it is still significant.
- Study B has a large effect ($d = 0.9$), but with only 8 people per group it misses significance.
- The numbers in the picture follow from a short link between $t$ and $d$, shown at the end of this section.
- The test and Cohen's $d$ answer different questions.

**4. Why "standard deviation units"?**

- Raw gaps depend on the units: 3 points on a test, 4 pounds of weight.
- Dividing by the SD makes $d$ **unitless**, so you can compare effects across different studies and measurements.
- $d = 0.5$ means the same thing everywhere: the averages are half a standard deviation apart.

**5. Why pool the standard deviations?**

- $d$ needs **one** SD to divide by, but each group has its own $s$.
- Assuming both groups vary about the same amount, we combine them into a single best estimate, giving the bigger group more weight.

**The link between $t$ and $d$.** Two studies can have the same $d$ and a very different $t$. We start from the test statistic, with the pooled SD (written $s_p$) used for both groups:

$$t = \frac{\bar x_1 - \bar x_2}{\sqrt{\dfrac{s_p^2}{n_1} + \dfrac{s_p^2}{n_2}}}.$$

*Step 1. Take $s_p$ out of the root.*

$$t = \frac{\bar x_1 - \bar x_2}{s_p\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}}.$$

*Step 2. Recognise $d$.* The gap divided by $s_p$ is $d$ (up to its sign):

$$t = \frac{d}{\sqrt{\dfrac{1}{n_1} + \dfrac{1}{n_2}}}.$$

*Step 3. Take equal groups of size $n$.* Then $\dfrac1n + \dfrac1n = \dfrac2n$, and dividing by $\sqrt{2/n}$ is multiplying by $\sqrt{n/2}$:

$$\boxed{t = d\,\sqrt{\frac n2}}$$

**Check with the picture.**

- Study A: $0.1 \times \sqrt{2000/2} = 0.1 \times 31.6 = 3.16$, beyond $1.96$, so significant.
- Study B: $0.9 \times \sqrt{8/2} = 0.9 \times 2 = 1.80$, below $t_{0.025,\,14} = 2.145$, so not significant.
- So $t$ mixes two things, the size of the effect and the amount of data. $d$ is the size alone.

> **Report both.** A full answer says whether the difference is real (test or p-value) **and** how big it is (Cohen's $d$). For example: "significant at the 5% level, with a large effect, $d = 0.85$."

---

## What Cohen's d measures

Cohen's $d$ expresses the difference between two means **in standard-deviation units**:

$$d = \frac{|\bar x_1 - \bar x_2|}{s_{\text{pooled}}}$$

- $d = 1$: the means are 1 standard deviation apart.
- $d = 2$: 2 standard deviations apart.
- $d = 0.5$: half a standard deviation apart.

| $d$ | Effect size |
|---:|---|
| ≈ 0.2 | Small |
| ≈ 0.5 | Medium |
| ≥ 0.8 | Large |

- These borders are a habit, not a law. They were proposed by Jacob Cohen as rough guides. A small $d$ can matter a lot if the outcome is serious.
- $d$ has no sign because of the $\lvert\;\rvert$ bars. Always say which group is higher.

**What a $d$ means for people.** Take two normal curves with the same SD. The higher mean sits $d$ standard deviations above the lower one. So the share of the higher group that lies above the average of the lower group is the normal area to the left of $z = d$ (Lesson 8.1):

| $d$ | Share of the higher group above the other group's average |
|---:|---:|
| 0 | 50% (no difference) |
| 0.2 | 58% |
| 0.5 | 69% |
| 0.8 | 79% |
| 2 | 98% |

![Pairs of overlapping normal curves for small, medium and large effects, and for the two examples](../figures/cohens_d.png)

- Cohen's d measures how far apart the two curves sit, in units of the pooled standard deviation.
- The more the curves overlap, the smaller the effect.
- Example 1 (d ≈ 0.85) is a large effect; Example 2 (d ≈ 0.56) is medium.

## Pooled standard deviation

**General formula** (use it when the sample sizes differ):
$$s_{\text{pooled}} = \sqrt{\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}}$$

**Shortcut** (only when $n_1 = n_2$, or nearly so):
$$s_{\text{pooled}} = \sqrt{\frac{s_1^2 + s_2^2}{2}}$$

**Where the pooled formula comes from.** "Pool" means: put the squared deviations of both groups together, then average once. We start from the variance of one group (Lesson 3.13):

$$s^2 = \frac{\sum (x - \bar x)^2}{n - 1}.$$

*Step 1. Get the sum of squares back.* Multiply by $n - 1$. For each group:

$$\sum (x - \bar x_1)^2 = (n_1 - 1)s_1^2, \qquad \sum (x - \bar x_2)^2 = (n_2 - 1)s_2^2.$$

*Step 2. Add the two sums of squares.*

$$\text{total} = (n_1 - 1)s_1^2 + (n_2 - 1)s_2^2.$$

*Step 3. Add the degrees of freedom.* Each group uses its own mean, so each group loses one:

$$(n_1 - 1) + (n_2 - 1) = n_1 + n_2 - 2.$$

*Step 4. Divide, then take the root.*

$$\boxed{s_{\text{pooled}} = \sqrt{\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}}}$$

**Where the shortcut comes from.** We start from the general formula with $n_1 = n_2 = n$:

$$s_{\text{pooled}} = \sqrt{\frac{(n - 1)s_1^2 + (n - 1)s_2^2}{2n - 2}}.$$

*Step 1. Take out the common factor.* The top is $(n - 1)(s_1^2 + s_2^2)$ and the bottom is $2(n - 1)$:

$$s_{\text{pooled}} = \sqrt{\frac{(n - 1)(s_1^2 + s_2^2)}{2(n - 1)}}.$$

*Step 2. Cancel $n - 1$.*

$$\boxed{s_{\text{pooled}} = \sqrt{\frac{s_1^2 + s_2^2}{2}}}$$

**Careful.** You average the variances, not the SDs. For $s_1 = 3$ and $s_2 = 4$ the average SD is 3.5, but the pooled SD is $\sqrt{12.5} = 3.54$.

---

## Example 1 - two classes, equal sample sizes

| | Class 1 | Class 2 |
|---|---:|---:|
| $n$ | 20 | 20 |
| $\bar x$ | 88 | 85 |
| $s$ | 3 | 4 |

**Pooled SD (general formula):**
$$s_p = \sqrt{\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}} = \sqrt{\frac{19(3^2) + 19(4^2)}{20 + 20 - 2}} = \sqrt{\frac{171 + 304}{38}} = \sqrt{\frac{475}{38}} = \sqrt{12.5} \approx 3.5355$$

**Shortcut (equal $n$):** $\sqrt{\dfrac{s_1^2 + s_2^2}{2}} = \sqrt{\dfrac{9 + 16}{2}} = \sqrt{12.5} \approx 3.5355$, the same answer ✓

**Cohen's d:**
$$d = \frac{|\bar x_1 - \bar x_2|}{s_{\text{pooled}}} = \frac{88 - 85}{3.5355} \approx 0.85 \;\Rightarrow\; \textbf{large effect}$$

---

## Example 2 - two groups, unequal sample sizes

| | Group 1 | Group 2 |
|---|---:|---:|
| $n$ | 25 | 50 |
| $\bar x$ (lb) | 168 | 172 |
| $s$ (lb) | 5 | 8 |

**Pooled SD** (must use the general formula, because the sizes differ):
$$s_p = \sqrt{\frac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}} = \sqrt{\frac{24(5^2) + 49(8^2)}{25 + 50 - 2}} = \sqrt{\frac{600 + 3136}{73}} = \sqrt{\frac{3736}{73}} \approx 7.154$$

- The shortcut would give $\sqrt{(25 + 64)/2} \approx 6.671$, which is **wrong** here.
- Group 2 is twice as large, so its SD (8) should carry more weight.
- The correct pooled SD (7.15) is closer to 8.
- You can see the weights if you split the fraction: $s_p^2 = \frac{24}{73}(25) + \frac{49}{73}(64) = 0.329(25) + 0.671(64) = 51.2$, and $\sqrt{51.2} = 7.15$. Group 2 gets 67% of the weight.

**Cohen's d:**
$$d = \frac{|\bar x_1 - \bar x_2|}{s_{\text{pooled}}} = \frac{|168 - 172|}{7.154} = \frac{4}{7.154} \approx 0.56 \;\Rightarrow\; \textbf{medium effect}$$

---

## Key takeaways

- $d$ = |difference in means| ÷ pooled SD, a **unitless** measure of how big the difference is.
- Benchmarks: 0.2 small, 0.5 medium, 0.8+ large.
- Use the weighted pooled-SD formula unless the sample sizes are equal.
- A hypothesis test asks *whether* there is a difference. Cohen's $d$ asks *how large* it is.
- The test divides by the SE, which shrinks as $n$ grows. $d$ divides by the SD, which doesn't. So "significant" doesn't mean "big", and "not significant" doesn't mean "small".
