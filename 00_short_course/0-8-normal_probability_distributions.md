# Short Course 8 - Normal Probability Distributions

> **Full chapter:** [Chapter 8 - Normal Probability Distributions](../08_normal_probability_distributions/) (Lessons 8.1-8.5) · **Previous:** [Short course 7](0-7-continuous_distributions.md) · **Next:** [Short course 9](0-9-confidence_intervals.md)

## The one idea

- The normal curve is described by its mean and standard deviation.
- A z-score converts any normal value to the standard one.

It matters so much because of the central limit theorem:

- averages of many observations are approximately normal, with a spread that shrinks as $\sigma/\sqrt n$;
- this holds whatever the shape of the original data.

![Bell curve of test scores with the eight empirical-rule regions and the 68, 95 and 99.7 percent brackets](../08_normal_probability_distributions/figures/empirical_rule.png)

---

## The fundamental concepts

**1. The standard normal distribution.** Convert with

$$z = \frac{x - \mu}{\sigma}, \qquad x = \mu + z\sigma$$

- A z-table gives the left area.
- The empirical rule: about 68%, 95% and 99.7% lie within 1, 2 and 3 SDs.

*(Lesson 8.1)*

![Normal bell curve showing z-scores from -3 to 3 and corresponding values from mu minus 3 sigma to mu plus 3 sigma](../08_normal_probability_distributions/figures/normal_distribution_z_scores.png)

- Each step of one $\sigma$ in $x$ is one step in $z$.
- The mean $\mu$ sits at $z = 0$.

**2. Exact areas.**

- The precise values are 68.27, 95.45 and 99.73%: integrals of the normal PDF, computed with technology.
- Multiply a probability by the group size to get a count.

*(Lesson 8.2)*

![Normal curve with precise empirical-rule percentages, the plus or minus 2 sigma area, and a zoom on the right tail](../08_normal_probability_distributions/figures/normal_precise_and_tail.png)

- Top: the more precise region percentages.
- Bottom right: integrating only up to 100 captures the orange part (0.00117) but misses the purple part beyond 100.
- Integrating to infinity gives the full 0.00135.

**3. The law of large numbers.**

- As the number of trials grows, the observed average gets closer to the true average.
- It says nothing about any single trial.

*(Lesson 8.3)*

![Running proportion of heads over 1,000 flips, and sample mean weights by sample size](../08_normal_probability_distributions/figures/law_of_large_numbers.png)

- Left: three simulated runs of 1,000 coin flips. Each wanders early on, then all three close in on 0.5.
- Right: the sample mean weights from the lesson, which jump around for small samples and settle near 161-162 lb.

**4. The central limit theorem.** Sample means are approximately normal for large $n$ (often $n \ge 30$), with

$$\mu_{\bar x} = \mu, \qquad \sigma_{\bar x} = \frac{\sigma}{\sqrt n}$$

Ask whether the question is about one value, a mean or a sum. *(Lesson 8.4)*

![Histograms of simulated sample means from a uniform and an exponential population for n = 5 and n = 30](../08_normal_probability_distributions/figures/central_limit_theorem.png)

**5. The standard error of the mean.**

- SE $= \text{SD}/\sqrt n$.
- The SD describes individual values.
- The SE describes sample means.

*(Lesson 8.5)*

![Five ages with s and SE bars, and sampling distributions for n = 25 and n = 100](../08_normal_probability_distributions/figures/standard_error.png)

- Left: the SD describes how spread out the five ages are, while the SE describes how much the mean of five ages would vary.
- Right: going from n = 25 to n = 100 halves the SE, so the curve of sample means gets twice as narrow.

---

## Formulas to remember

| Quantity | Formula |
|---|---|
| z-score | $z = (x - \mu)/\sigma$ |
| empirical rule | 68 / 95 / 99.7% within 1 / 2 / 3 SD |
| mean of $\bar x$ | $\mu$ |
| standard error | $\sigma/\sqrt n$ |
| z for a mean | $z = (\bar x - \mu)/(\sigma/\sqrt n)$ |

## Quick check

IQ scores are normal with $\mu = 100$, $\sigma = 15$.

1. What share score above 130?
2. A sample of 25 people is taken. What is the chance their mean is above 106?

**Answers:**

**(1)**

- $z = 2$: about 2.3%.

**(2)**

- SE $= 15/5 = 3$
- $z = 6/3 = 2$: also about 2.3%.

## Where it leads

Chapter 9 turns the standard error around to build confidence intervals.
