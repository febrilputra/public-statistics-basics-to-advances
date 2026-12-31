# Lesson 9.3 - Student's T-Distribution

> **Video:** [Student's T Distribution - Confidence Intervals & Margin of Error](https://www.youtube.com/watch?v=MUD390jtgQs) by The Organic Chemistry Tutor
> **Chapter:** [9 - Confidence Intervals](https://www.video-tutor.net/confidence-intervals.html)

## When to use t instead of z

| Use the **normal (z)** distribution when... | Use **Student's t** when... |
|---|---|
| the **population** SD $\sigma$ is known | only the **sample** SD $s$ is known |
| $n \ge 30$ | $n < 30$ |

Having only $s$ and a small $n$ are both signs that you need $t$.

(If $\sigma$ is unknown but $n \ge 30$, $t$ is still the exact choice, and $z$ is a good shortcut, because the two are almost equal there. The table in Lesson 10.4 lists all four cases.)

## Formulas

$$\bar x \pm t_{\nu,\,\alpha/2}\,\frac{s}{\sqrt n}, \qquad \text{EBM} = t_{\nu,\,\alpha/2}\,\frac{s}{\sqrt n}$$

| Symbol | Meaning |
|---|---|
| $\nu = n - 1$ | **Degrees of freedom** (Greek "nu") |
| $\alpha = 1 - \text{CL}$ | The total area outside the interval, i.e. both tails |
| $\alpha/2 = \dfrac{1 - \text{CL}}{2}$ | The **one-tail** area, used to look up $t$ |

```
  α/2   |          1 − α          |   α/2
 ───────┼─────────────────────────┼───────
       −t                        +t
```

**Reading a t-table:** go to the row for $\nu$ and the column for the one-tail area $\alpha/2$.

A small piece of a t-table, with the two rows used below:

| $\nu$ | 0.10 | 0.05 | 0.025 | 0.01 | 0.005 |
|---:|---:|---:|---:|---:|---:|
| 9 | 1.383 | 1.833 | 2.262 | 2.821 | 3.250 |
| 19 | 1.328 | 1.729 | 2.093 | 2.539 | 2.861 |
| ∞ (the normal curve) | 1.282 | 1.645 | 1.960 | 2.326 | 2.576 |

Each row belongs to one curve. Going down a column, the values shrink towards $z$.

---

## Why do we need a second distribution?

**What $t$ is.** With $\sigma$ known, the z-score has only one random part, $\bar x$. If we put $s$ in the place of $\sigma$, we get a new quantity with **two** random parts:

$$z = \frac{\bar x - \mu}{\sigma/\sqrt n} \qquad\longrightarrow\qquad t = \frac{\bar x - \mu}{s/\sqrt n}.$$

- In some samples $s$ comes out too small. Then the bottom is too small and $t$ is far from 0.
- So large values are more common for $t$ than for $z$. The curve has **heavier tails**, and the critical value must lie further out.
- With a large $n$, $s$ is close to $\sigma$, and $t$ becomes the same as $z$.
- The exact formula of the t curve is beyond this course. Its areas are in the t-table. "Student" was the pen name of W. S. Gosset, who found it.

**What goes wrong with $z$?** Suppose you use $\bar x \pm 1.96\,s/\sqrt n$ and call it a 95% interval. This is the share of intervals that really contain $\mu$:

| $n$ | 1.96 with $s$ really covers | $t$ value that covers 95% |
|---:|---:|---:|
| 5 | 87.8% | 2.776 |
| 10 | 91.8% | 2.262 |
| 20 | 93.5% | 2.093 |
| 30 | 94.0% | 2.045 |

**Degrees of freedom.** $s$ is built from the deviations $x - \bar x$, and these always add up to 0:

$$\sum (x - \bar x) = \sum x - n\bar x = n\bar x - n\bar x = 0.$$

- So the last deviation is never free. With three values, if two deviations are $-1$ and $4$, the third must be $-3$.
- Only $n - 1$ of them can be chosen freely. That number is the degrees of freedom, $\nu = n - 1$.

**The interval** follows from the same five steps as in Lesson 9.1. Only the letters change: $s$ for $\sigma$ and $t_{\nu,\,\alpha/2}$ for $z$. For a small sample the data themselves should be roughly normal, without strong outliers.

---

## Example 1 - student weights, 95% CI

20 students: $\bar x = 165$ lb, $s = 4.5$ lb.

$s$ is a **sample** SD (the school has far more than 20 students) and $n = 20 < 30$, so use $t$.

- $\nu = n - 1 = 20 - 1 = 19$
- $\alpha/2 = (1 - \text{CL})/2 = (1 - 0.95)/2 = 0.025$
- Table: $t_{19,\,0.025} = 2.093$

**(b) Margin of error**
$$\text{EBM} = t_{\nu,\,\alpha/2}\,\frac{s}{\sqrt n} = 2.093 \times \frac{4.5}{\sqrt{20}} = \frac{9.4185}{4.4721} \approx 2.106$$

**(a) Interval**
$$\bar x \pm \text{EBM} = 165 \pm 2.106 \;\Rightarrow\; 162.894 < \mu < 167.106$$

We are 95% confident that the mean weight of all the school's students is between about **162.9 and 167.1 lb**.

(With $z = 1.96$ the margin would be $1.96 \times 4.5/\sqrt{20} \approx 1.972$. That is too narrow for a sample of 20.)

![t curves with 2 and 9 degrees of freedom compared with the normal curve, and the t critical values for 19 degrees of freedom](../figures/t_vs_normal.png)

- Left: t has heavier tails than the normal curve, especially with few degrees of freedom.
- Right: for $\nu = 19$ the 95% critical value is 2.093, a bit further out than z = 1.96, so t intervals are slightly wider.

---

## Example 2 - chemistry scores, 90% CI

The class has 500 students.

10 scores were sampled: 76, 84, 69, 92, 58, 89, 73, 97, 85, 77.

**(a) Sample mean and SD**

$$\bar x = \frac{\sum x}{n} = \frac{800}{10} = 80$$

Distances from 80: 4, 4, 11, 12, 22, 9, 7, 17, 5, 3 (squaring removes the signs).

$$s = \sqrt{\frac{\sum (x - \bar x)^2}{n - 1}} = \sqrt{\frac{4^2 + 4^2 + 11^2 + 12^2 + 22^2 + 9^2 + 7^2 + 17^2 + 5^2 + 3^2}{10 - 1}} = \sqrt{\frac{1234}{9}} \approx 11.709$$

**(b) Margin of error at 90%**

- $\nu = n - 1 = 10 - 1 = 9$
- $\alpha/2 = (1 - \text{CL})/2 = (1 - 0.90)/2 = 0.05$
- Table: $t_{9,\,0.05} = 1.8331$

$$\text{EBM} = t_{\nu,\,\alpha/2}\,\frac{s}{\sqrt n} = 1.8331 \times \frac{11.709}{\sqrt{10}} \approx 6.787$$

**(c) 90% confidence interval**
$$\bar x \pm \text{EBM} = 80 \pm 6.787 \;\Rightarrow\; 73.213 < \mu < 86.787$$

---

## Key takeaways

- Use $t$ when $\sigma$ is unknown (you only have $s$), especially when $n < 30$.
- Degrees of freedom $\nu = n - 1$. Look up the one-tail area $\alpha/2 = (1 - \text{CL})/2$.
- CI = $\bar x \pm t\,s/\sqrt n$. The $t$ value is larger than $z$ for small samples, which gives a wider and more cautious interval.
