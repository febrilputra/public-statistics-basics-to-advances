# Lesson 9.1 - Z-Scores, Confidence Intervals, and Margin of Error

> **Video:** [How To Find The Z Score, Confidence Interval, and Margin of Error for a Population Mean](https://www.youtube.com/watch?v=DT-fPG0Hff8) by The Organic Chemistry Tutor
> **Chapter:** [9 - Confidence Intervals](https://www.video-tutor.net/confidence-intervals.html)

## Confidence interval for $\mu$ (when $\sigma$ is known)

$$\bar x - z\,\frac{\sigma}{\sqrt n} \;<\; \mu \;<\; \bar x + z\,\frac{\sigma}{\sqrt n} \qquad\text{or}\qquad \bar x \pm \text{EBM}$$

**Margin of error**, also called the **error bound for the mean (EBM)**:

$$\text{EBM} = z\,\frac{\sigma}{\sqrt n}$$

**Where the interval comes from.** The sample mean follows a normal curve with mean $\mu$ and standard deviation $\sigma/\sqrt n$ (Lesson 8.4). So its z-score is a standard normal value:

$$Z = \frac{\bar x - \mu}{\sigma/\sqrt n}.$$

*Step 1. Mark the middle area.* Choose $z$ so that the area between $-z$ and $+z$ is the confidence level CL, for example 0.95. Then with probability CL

$$-z < \frac{\bar x - \mu}{\sigma/\sqrt n} < z.$$

*Step 2. Multiply all three parts by $\sigma/\sqrt n$.* It is positive, so the signs $<$ stay:

$$-z\,\frac{\sigma}{\sqrt n} < \bar x - \mu < z\,\frac{\sigma}{\sqrt n}.$$

*Step 3. Take $\bar x$ away from all three parts.* This leaves $-\mu$ alone in the middle:

$$-\bar x - z\,\frac{\sigma}{\sqrt n} < -\mu < -\bar x + z\,\frac{\sigma}{\sqrt n}.$$

*Step 4. Multiply by $-1$.* This turns every $<$ into $>$:

$$\bar x + z\,\frac{\sigma}{\sqrt n} > \mu > \bar x - z\,\frac{\sigma}{\sqrt n}.$$

*Step 5. Write it from small to large.*

$$\boxed{\bar x - z\,\frac{\sigma}{\sqrt n} < \mu < \bar x + z\,\frac{\sigma}{\sqrt n}}$$

- In words: if $\bar x$ is less than one EBM away from $\mu$, then $\mu$ is less than one EBM away from $\bar x$. We know $\bar x$, so we draw the interval around it.
- The random part is $\bar x$, not $\mu$. The true mean stays where it is, and the interval moves from sample to sample.

## Finding the critical z-value

The area to the **left** of the positive critical value $z$ is

$$\text{left area} = \frac{\text{CL} + 1}{2}$$

where CL is the confidence level as a decimal.

- The **critical value** is the z-score at the edge of the middle area.
- Why this formula: the area left of $+z$ is the middle area CL plus the left tail. Both tails together are $1 - \text{CL}$, so one tail is half of that:

$$\text{CL} + \frac{1 - \text{CL}}{2} = \frac{2\,\text{CL} + 1 - \text{CL}}{2} = \frac{\text{CL} + 1}{2}.$$

Look this area up in a z-table that gives **left** areas.

| Confidence level | Left area | $z$ |
|---:|---:|---:|
| 90% | 0.95 | 1.645 |
| 95% | 0.975 | 1.96 |

For 90%:

- The table has 0.94950 at $z = 1.64$ and 0.95053 at $z = 1.65$.
- 0.95 is about halfway between them, so average: $z = 1.645$.

---

## Example 1 - physics test, 95% CI

$\sigma = 5.4$, $n = 50$, $\bar x = 79$

1. $z$: left area $= \dfrac{\text{CL} + 1}{2} = \dfrac{0.95 + 1}{2} = 0.975$ → $z = 1.96$
2. Standard error: $\dfrac{\sigma}{\sqrt n} = \dfrac{5.4}{\sqrt{50}} \approx 0.76368$
3. **(b) Margin of error:** $\text{EBM} = z\,\dfrac{\sigma}{\sqrt n} = 1.96 \times 0.76368 \approx 1.4968$
4. **(a) Interval:** $\bar x \pm \text{EBM} = 79 \pm 1.4968$

$$77.5032 < \mu < 80.4968$$

We are 95% confident that the mean score of the whole class lies between about **77.50 and 80.50**.

## Example 2 - chemistry test, 90% CI

$\sigma = 6.5$, $n = 100$, $\bar x = 82$

1. $z$: left area $= \dfrac{\text{CL} + 1}{2} = \dfrac{0.90 + 1}{2} = 0.95$ → $z = 1.645$
2. **(b) Margin of error:** $\text{EBM} = z\,\dfrac{\sigma}{\sqrt n} = 1.645 \times \dfrac{6.5}{\sqrt{100}} = 1.645 \times 0.65 = 1.06925$
3. **(a) Interval:** $\bar x \pm \text{EBM} = 82 \pm 1.06925$

$$80.93075 < \mu < 83.06925$$

---

## Confidence interval vs confidence level

| Term | Meaning | Example |
|---|---|---|
| **Confidence interval (CI)** | The **range of values** $(\bar x - \text{EBM},\; \bar x + \text{EBM})$ | 80.93 to 83.07 |
| **Confidence level (CL)** | The **area under the curve** between $-z$ and $+z$ | 0.90 |
| $\alpha$ | The area **outside** the interval: $\alpha = 1 - \text{CL}$, split as $\alpha/2$ in each tail | 0.10 → 0.05 per tail |

```
  α/2 = 5%  |        CL = 90%         |  α/2 = 5%
 ───────────┼─────────────────────────┼───────────
          -z             x̄           +z
       x̄ − EBM                     x̄ + EBM
```

### Interpreting "95% confidence"

If we took many samples and built a 95% interval from each one, about **95% of those intervals would contain the true mean $\mu$**, and about 5% would miss it.

The video phrases this in terms of sample means landing in the interval; this is the more precise statement.

![Normal curve with the 90 percent middle area and the matching interval, and 25 simulated 95 percent intervals](../figures/confidence_interval.png)

- Top: the confidence level is the middle area between $-z$ and $+z$, and the interval reaches one EBM either side of $\bar x$.
- Bottom: 25 simulated samples give 25 different intervals. Most of them cover the true mean (dashed line), but a few miss it, which is what "95% confident" means in the long run.

---

## What changes the margin of error?

$$\text{EBM} = z\,\frac{\sigma}{\sqrt n}$$

| Change | Effect on EBM | Why |
|---|---|---|
| **Higher** confidence level (90% → 95%) | **Larger** | $z$ grows, so the interval gets wider |
| **Larger** sample size $n$ | **Smaller** | $\sqrt n$ is in the denominator |

To get a smaller margin of error, **lower the confidence level** or **increase the sample size**.

**The same with numbers.** Take the physics test of Example 1, $\sigma = 5.4$, and change one thing at a time:

| Confidence | $n$ | $\text{EBM} = z\,\sigma/\sqrt n$ |
|---:|---:|---:|
| 90% | 50 | $1.645 \times 0.76368 = 1.256$ |
| **95%** | **50** | $1.96 \times 0.76368 = 1.497$ |
| 99% | 50 | $2.575 \times 0.76368 = 1.966$ |
| 95% | 200 | $1.96 \times 0.38184 = 0.748$ |

- Four times as many students give half the margin, because $\sqrt4 = 2$.
- A larger $\sigma$ makes the EBM larger too, but $\sigma$ belongs to the population. You cannot choose it.

The EBM is half the width of the confidence interval.

---

## Key takeaways

- CI = $\bar x \pm z\,\sigma/\sqrt n$, and EBM = $z\,\sigma/\sqrt n$.
- Critical $z$: look up the left area $(\text{CL} + 1)/2$. 90% → 1.645, 95% → 1.96.
- Higher confidence gives a wider interval. A bigger sample gives a narrower one.
