# Lesson 12.1 - The Chi Square Test

> **Video:** [Chi Square Test](https://www.youtube.com/watch?v=HKDqlYSLt68) by The Organic Chemistry Tutor
> **Chapter:** [12 - The Chi-Square Distribution](https://www.video-tutor.net/chi-square-distributions.html)

## The big picture: testing counts, not averages

- Chapters 10 and 11 tested **one number**: a mean, a proportion, or a difference.
- Many questions are about **how counts are spread across several categories**: absences on each weekday, M&M colors in a bag, votes for 4 candidates.
- There is no single average to test.
- We need a way to compare a **whole table of counts** with what ${\color{#0072B2}H_0}$ predicts.

![Left: chapters 10 and 11 compare one number, a sample mean of 98 g, with the H0 claim of 100 g; one gap gives one test statistic. Right: chapter 12 compares five observed counts of teacher absences (23, 16, 14, 19, 28) with the 20 per day that H0 expects; five gaps and no single average to test, so we need one number for the total mismatch, χ²](../figures/one_number_vs_table_of_counts.png)

- Left: one sample number and one claim give one gap, which becomes z or t.
- Right: a table of counts has a gap in every category.
- Chapter 12 combines all those gaps into one number, χ².

**1. ${\color{#0072B2}H_0}$ gives the expected counts.**

${\color{#0072B2}H_0}$ says what share each category should get.

Multiply by the sample size:

$$E = n \times p$$

With 100 teachers and "absences are spread equally over 5 days", each day expects $E = 100 \times \frac15 = 20$.

**2. Why not just add up the gaps $O - E$?**

- Because they always add up to 0.
- The observed and expected counts both total 100, so every extra absence on one day is a missing one somewhere else: $+3 - 4 - 6 - 1 + 8 = 0$.

**3. Square, then divide by $E$.**

- **Squaring** makes every gap positive, so the gaps can't cancel. It also gives big gaps extra weight.
- **Dividing by $E$** measures each gap **relative to what was expected**. Missing by 8 is a lot when you expect 20, but almost nothing when you expect 1000.

**Why divide by $E$, and not by $E^2$?** With only two categories we can see it exactly. Category 1 has chance $p$ and category 2 has chance $q = 1 - p$, so $E_1 = np$ and $E_2 = nq$. We start from the formula:

$$\chi^2 = \frac{(O_1 - np)^2}{np} + \frac{(O_2 - nq)^2}{nq}.$$

*Step 1. Compare the two gaps.* The counts add up to $n$, so what one category has too much, the other has too little:

$$O_2 - nq = -(O_1 - np).$$

*Step 2. Square it.* The minus sign disappears, so both tops are the same:

$$\chi^2 = (O_1 - np)^2\left(\frac{1}{np} + \frac{1}{nq}\right).$$

*Step 3. Add the two fractions.* Use the common bottom $npq$, and $p + q = 1$:

$$\frac{1}{np} + \frac{1}{nq} = \frac{q + p}{npq} = \frac{1}{npq}.$$

*Step 4. Recognise a z-score.* A count has mean $np$ and SD $\sqrt{npq}$ (the binomial distribution, Lesson 6.2):

$$\boxed{\chi^2 = \left(\frac{O_1 - np}{\sqrt{npq}}\right)^2 = z^2}$$

**What it says.** With two categories, χ² is one squared z-score. Dividing by $E$ is what makes this come out right. Two gaps, but only one free number, so df = 1.

**Check with a coin.** 100 throws give 60 heads and 40 tails. ${\color{#0072B2}H_0}$: the coin is fair, $E = 50$ and $50$.

- $\chi^2 = \dfrac{10^2}{50} + \dfrac{(-10)^2}{50} = 2 + 2 = 4$.
- $z = \dfrac{60 - 50}{\sqrt{100 \times 0.5 \times 0.5}} = \dfrac{10}{5} = 2$, and $2^2 = 4$ ✓.
- The critical values agree too: $1.96^2 = 3.84$, which is the table value $\chi^2_{0.05,\,1}$.

Add up the pieces for every category, and you get one number for the total mismatch:

$$\chi^2 = \sum \frac{(O - E)^2}{E}$$

![Three panels. 1: the gaps O − E for Monday to Friday are +3, −4, −6, −1 and +8, and they add up to 0. 2: after squaring and dividing by 20, the pieces 0.45, 0.80, 1.80, 0.05 and 3.20 add up to χ² = 6.30. 3: the χ² curve with df 4 has its average at 4, the critical value 9.49 cuts off the top 5%, and 6.3 falls below it, so we fail to reject H0](../figures/from_gaps_to_chi_square.png)

- The five gaps cancel out, so they are squared and scaled by $E$ before being added.
- The total, 6.3, is then compared with the χ² curve to see whether it is unusually large.

**4. Why the test is always right-tailed.**

- χ² can't be negative, and $\chi^2 = 0$ means a perfect fit.
- Only a **large** χ² is evidence against ${\color{#0072B2}H_0}$, so the rejection region is always the right tail.
- A χ² near 0 just means the data fit very well.

**5. Where the χ² curve comes from.**

Each piece $\frac{O - E}{\sqrt E}$ behaves roughly like a z-score, so χ² is roughly a **sum of squared z-scores**.

That sum has its own distribution, the **chi-square distribution**:

- It starts at 0 and is skewed right, because squares are never negative.
- Its shape depends on the **degrees of freedom**. On average, χ² is about **df** when ${\color{#0072B2}H_0}$ is true. Here df = 4 and we got 6.3, a bit more than average but not unusual.

**The chi-square distribution formula.** If $Z_1, \dots, Z_k$ are independent standard normal variables, then

$$\chi^2 = Z_1^2 + Z_2^2 + \dots + Z_k^2$$

follows a chi-square distribution with $k$ degrees of freedom.

Its curve (probability density function) is

$$f(x) = \frac{x^{\,k/2 - 1}\, e^{-x/2}}{2^{k/2}\,\Gamma\!\left(\frac{k}{2}\right)}, \qquad x > 0$$

| Quantity | Formula |
|---|---|
| Mean | $\mu = k$ |
| Variance | $\sigma^2 = 2k$ |
| Standard deviation | $\sigma = \sqrt{2k}$ |

**Where the mean $k$ and the variance $2k$ come from.** We need two averages, $E[Z^2]$ and $E[Z^4]$. The curve of $Z$ is $\varphi(z) = \frac{1}{\sqrt{2\pi}}e^{-z^2/2}$. We start from the sum:

$$\chi^2 = Z_1^2 + Z_2^2 + \dots + Z_k^2.$$

*Step 1. Average of one square.* $Z$ has mean 0 and variance 1, and the variance is the average squared distance from the mean:

$$E[Z^2] = E[(Z - 0)^2] = \text{Var}(Z) = 1.$$

*Step 2. Add $k$ of them.* The average of a sum is the sum of the averages:

$$\boxed{E[\chi^2] = 1 + 1 + \dots + 1 = k}$$

*Step 3. Find the slope of $\varphi$.* The chain rule gives

$$\varphi'(z) = -z\,\varphi(z) \quad\Rightarrow\quad z\,\varphi(z) = -\varphi'(z).$$

*Step 4. Average of the fourth power.* Write $z^4 = z^3 \cdot z$ and use Step 3:

$$E[Z^4] = \int_{-\infty}^{\infty} z^3 \cdot z\,\varphi(z)\,dz = -\int_{-\infty}^{\infty} z^3\,\varphi'(z)\,dz.$$

*Step 5. Integrate by parts.* The rule is $\int u\,v' = [u\,v] - \int u'\,v$, here with $u = z^3$ and $v = \varphi$. The bracket is 0, because $\varphi$ falls to 0 much faster than $z^3$ grows:

$$E[Z^4] = -\big[z^3\varphi(z)\big]_{-\infty}^{\infty} + 3\int_{-\infty}^{\infty} z^2\,\varphi(z)\,dz = 0 + 3\,E[Z^2] = 3.$$

*Step 6. Variance of one square.* Use $\text{Var}(X) = E[X^2] - (E[X])^2$ with $X = Z^2$:

$$\text{Var}(Z^2) = E[Z^4] - (E[Z^2])^2 = 3 - 1 = 2.$$

*Step 7. Add $k$ of them.* The $Z$'s are independent, so the variances add (Lesson 11.1):

$$\boxed{\text{Var}(\chi^2) = 2 + 2 + \dots + 2 = 2k}$$

**About the symbols in $f(x)$.**

- $k$ is the degrees of freedom (df).
- $\Gamma$ is the gamma function, which extends the factorial: $\Gamma(n) = (n - 1)!$ for whole numbers, and $\Gamma\!\left(\frac12\right) = \sqrt\pi$.
- The full definition is $\Gamma(a) = \int_0^\infty t^{a - 1}e^{-t}\,dt$. The whole bottom, $2^{k/2}\,\Gamma(k/2)$, is only one number for each $k$. It is there to make the total area under the curve equal to 1.
- $x > 0$ only, because a sum of squares can't be negative. That is why the curve starts at 0.
- The mean $\mu = k$ is why χ² "averages about df" when ${\color{#0072B2}H_0}$ is true.

**Where the curve comes from.** A proof for every $k$ needs more advanced calculus. But the cases $k = 1$, 2 and 4 can be done here, and they show the pattern: $e^{-x/2}$ comes from the normal curve, and the power of $x$ grows with $k$.

**The curve for df = 1.** We start from the area up to $x$, for one squared z-score:

$$P(Z^2 \le x) = P(-\sqrt x \le Z \le \sqrt x) = 2\int_0^{\sqrt x} \varphi(z)\,dz.$$

*Step 1. Take the slope.* The area up to $x$ is the integral of the density, so the density is the slope of that area. The upper limit is $\sqrt x$, so the chain rule brings its slope $\frac{1}{2\sqrt x}$:

$$f(x) = 2\,\varphi(\sqrt x)\cdot\frac{1}{2\sqrt x} = \frac{\varphi(\sqrt x)}{\sqrt x}.$$

*Step 2. Put in $\varphi$.* Here $(\sqrt x)^2 = x$:

$$\boxed{f(x) = \frac{1}{\sqrt{2\pi}}\,x^{-1/2}\,e^{-x/2}}$$

*Step 3. Compare with the general formula.* With $k = 1$ the power is $\frac12 - 1 = -\frac12$, and the bottom is $2^{1/2}\,\Gamma\!\left(\frac12\right) = \sqrt2\,\sqrt\pi = \sqrt{2\pi}$ ✓.

**The curve for df = 2.** Think of $(Z_1, Z_2)$ as a random point in a plane. Then $Z_1^2 + Z_2^2$ is its squared distance $r^2$ from the centre. The two are independent, so their curves multiply:

$$\varphi(z_1)\,\varphi(z_2) = \frac{1}{2\pi}\,e^{-(z_1^2 + z_2^2)/2} = \frac{1}{2\pi}\,e^{-r^2/2}.$$

*Step 1. Cut the plane into thin rings.* A ring at distance $r$ with thickness $dr$ has the area $2\pi r\,dr$. The points with $r^2 > x$ lie outside the circle of radius $\sqrt x$:

$$P(\chi^2 > x) = \int_{\sqrt x}^{\infty} \frac{1}{2\pi}\,e^{-r^2/2}\cdot 2\pi r\,dr = \int_{\sqrt x}^{\infty} r\,e^{-r^2/2}\,dr.$$

*Step 2. Integrate.* The slope of $-e^{-r^2/2}$ is $r\,e^{-r^2/2}$, so

$$\boxed{P(\chi^2 > x) = \Big[-e^{-r^2/2}\Big]_{\sqrt x}^{\infty} = 0 + e^{-x/2} = e^{-x/2}}$$

*Step 3. Get the curve.* The right-tail area falls as $x$ grows, so the density is minus its slope:

$$f(x) = -\frac{d}{dx}\,e^{-x/2} = \tfrac12\,e^{-x/2}.$$

*Step 4. Compare with the general formula.* With $k = 2$ the power of $x$ is 0, and the bottom is $2^1\,\Gamma(1) = 2$ ✓.

**Why this is useful.** For df = 2 you need no table. The critical value solves $e^{-x/2} = 0.05$, so $x = -2\ln 0.05 = 5.99$. That is exactly the value in Lesson 12.3.

**The curve for df = 4.** Four squares are two pairs, and each pair has df = 2. We start from the curve of one pair:

$$g(s) = \tfrac12\,e^{-s/2}.$$

*Step 1. List the ways to reach the total $x$.* If the first pair gives $s$, the second must give $x - s$, with $s$ anywhere from 0 to $x$. Multiply the two curves and add up over all $s$:

$$f(x) = \int_0^x g(s)\,g(x - s)\,ds = \int_0^x \tfrac12\,e^{-s/2}\cdot\tfrac12\,e^{-(x - s)/2}\,ds.$$

*Step 2. Join the powers of $e$.* The $s$ cancels, because $-\frac s2 - \frac{x - s}{2} = -\frac x2$:

$$f(x) = \int_0^x \tfrac14\,e^{-x/2}\,ds.$$

*Step 3. Integrate.* Nothing under the integral depends on $s$, so it is the height times the width $x$:

$$\boxed{f(x) = \frac{x\,e^{-x/2}}{4}}$$

**Example: df = 4.** Here $\Gamma(2) = 1! = 1$ and $2^{4/2} = 4$, so the curve is

$$f(x) = \frac{x^{\,4/2 - 1}\, e^{-x/2}}{2^{4/2}\,\Gamma(2)} = \frac{x\, e^{-x/2}}{4}$$

For df = 4 the right-tail area also has a short closed form, $P(\chi^2 > x) = e^{-x/2}\left(1 + \frac{x}{2}\right)$.

**The right-tail area for df = 4.** We start from the area under the curve beyond $x$:

$$P(\chi^2 > x) = \int_x^\infty \frac{t\,e^{-t/2}}{4}\,dt.$$

*Step 1. Integrate by parts.* Take $u = \frac t4$, so $u' = \frac14$, and $v' = e^{-t/2}$, so $v = -2e^{-t/2}$:

$$P(\chi^2 > x) = \Big[-\frac t2\,e^{-t/2}\Big]_x^\infty + \int_x^\infty \tfrac12\,e^{-t/2}\,dt.$$

*Step 2. Work out the bracket.* At infinity it is 0, and we subtract the value at $x$:

$$\Big[-\frac t2\,e^{-t/2}\Big]_x^\infty = 0 + \frac x2\,e^{-x/2}.$$

*Step 3. Work out the last integral.*

$$\int_x^\infty \tfrac12\,e^{-t/2}\,dt = \Big[-e^{-t/2}\Big]_x^\infty = e^{-x/2}.$$

*Step 4. Add the two.*

$$\boxed{P(\chi^2 > x) = e^{-x/2}\left(1 + \frac x2\right)}$$

**Using it on the absences.**

This checks the table and gives the p-value:

- At the critical value: $P(\chi^2 > 9.49) = e^{-4.745}(1 + 4.745) \approx 0.0087 \times 5.745 \approx 0.050$ ✓. That is exactly the 5% the table promises.
- At our value: $P(\chi^2 > 6.3) = e^{-3.15}(1 + 3.15) \approx 0.0429 \times 4.15 \approx 0.178$. The p-value is about 0.18, which is greater than 0.05, so we fail to reject ${\color{#0072B2}H_0}$.

![Left: chi-square curves for df = 1, 2, 4 and 10, each with a dot at its mean μ = k; with more df the curve moves right and spreads out. Right: the df = 4 curve f(x) = x e^(−x/2)/4, peaking at x = 2 with mean 4; the area beyond our χ² = 6.3 is about 0.178 (the p-value) and the area beyond the critical value 9.49 is 0.05. A box gives the density formula, mean k, variance 2k and the df = 4 tail formula](../figures/chi_square_distribution_formula.png)

Left:

- Each df has its own curve.
- For $k > 2$ the top of the curve is at $x = k - 2$. For df = 4, the slope of $f$ is $\frac14 e^{-x/2}\left(1 - \frac x2\right)$, which is 0 at $x = 2$.
- The mean sits at $k$, so the curve slides right and spreads out as df grows.

Right: the df = 4 curve from the absences example.

- The p-value (light red, about 0.178) is the area beyond our 6.3.
- The darker tail beyond 9.49 is the 5% rejection region.

You won't usually compute $f(x)$ by hand. The χ² table (or software) already lists the areas.

The formula explains the curve's shape: it starts at 0, rises, then has a long right tail.

**6. Why df $= k - 1$.**

- The counts must add up to the total.
- Once you know 4 of the 5 days, the 5th is forced: $100 - 23 - 16 - 14 - 19 = 28$.
- Only $k - 1$ counts are free to vary.

**The average of χ² is $k - 1$.** We can prove that the total mismatch averages exactly $k - 1$ when ${\color{#0072B2}H_0}$ is true. Here $k$ is the number of categories. We start from the average of the sum:

$$E[\chi^2] = \sum \frac{E[(O - np)^2]}{np}.$$

*Step 1. Name the top.* It is the variance of a count, $np(1 - p)$ (Lesson 6.2):

$$\frac{E[(O - np)^2]}{np} = \frac{np(1 - p)}{np} = 1 - p.$$

*Step 2. Add over the $k$ categories.* The shares $p$ add up to 1:

$$\boxed{E[\chi^2] = \sum (1 - p) = k - \sum p = k - 1}$$

**What it says.** Each category adds a little less than 1, and together they miss exactly one. That is the one degree of freedom we lose. For the five days: $5 \times (1 - 0.2) = 4$ ✓.

The 5 steps are the same as in Chapters 10 and 11:

1. Write ${\color{#0072B2}H_0}$ (the expected distribution) and ${\color{#D55E00}H_a}$ (it doesn't fit).
2. Choose $\alpha$.
3. Find the critical value from the χ² table, with df $= k - 1$ and right-tail area $\alpha$.
4. **Compute** $\chi^2 = \sum (O - E)^2/E$. ← this lesson
5. $\chi^2$ greater than the critical value → reject ${\color{#0072B2}H_0}$. Otherwise → fail to reject ${\color{#0072B2}H_0}$.

---

## The goodness-of-fit test

Does the **observed** distribution of counts across categories match an **expected** distribution?

$$\chi^2 = \sum \frac{(O - E)^2}{E}$$

- $O$ = observed count, $E$ = expected count, for each category
- **Degrees of freedom** = $k - 1$, where $k$ = number of categories
- It is always a **right-tailed** test: a large $\chi^2$ means the observed counts are far from the expected ones
- The χ² curve is only an approximation for counts. The common rule is that every $E$ should be **at least 5**. If one is smaller, join it with a neighbouring category.

**The chi-square distribution** is **not symmetric**; it is skewed to the right.

The critical value $\chi^2_\alpha$ cuts off area $\alpha$ in the right tail:

- calculated $\chi^2$ > critical value → **rejection region** → reject ${\color{#0072B2}H_0}$
- calculated $\chi^2$ ≤ critical value → **do-not-reject region**

---

## Example - which weekday has the most absences?

- A principal expects absences to be spread **equally** over the 5-day school week.
- 100 teachers were asked which day had the most absences.
- Test at $\alpha = 0.05$.

| Day | Mon | Tue | Wed | Thu | Fri | Total |
|---|---:|---:|---:|---:|---:|---:|
| Observed $O$ | 23 | 16 | 14 | 19 | 28 | 100 |
| Expected $E$ | 20 | 20 | 20 | 20 | 20 | 100 |

**Expected counts:** $E = n \times p = 100 \times \dfrac15 = 20$ for each day.

**Hypotheses:**

- ${\color{#0072B2}H_0}$: absences happen with **equal frequencies** (a uniform distribution)
- ${\color{#D55E00}H_a}$: absences do **not** happen with equal frequencies

**Critical value:**

- df $= k - 1 = 5 - 1 = 4$
- In the χ² table with right-tail area 0.05: $\chi^2_{0.05,\,4} = 9.49$.

**Test statistic:**

| Day | $O - E$ | $(O - E)^2$ | $(O - E)^2 / E$ |
|---|---:|---:|---:|
| Mon | 3 | 9 | 0.45 |
| Tue | −4 | 16 | 0.80 |
| Wed | −6 | 36 | 1.80 |
| Thu | −1 | 1 | 0.05 |
| Fri | 8 | 64 | 3.20 |
| **Sum** | | **126** | **6.30** |

$$\chi^2 = \sum \frac{(O - E)^2}{E} = \frac{9 + 16 + 36 + 1 + 64}{20} = \frac{126}{20} = 6.3$$

(Every $E$ is 20 here, so you can add the squares first and divide once.)

- $6.3 < 9.49$, which is in the do-not-reject region.
- **Fail to reject ${\color{#0072B2}H_0}$.**

The variation between days is not large enough to say that absences are unevenly spread across the week.

**In Excel:** `=CHISQ.INV.RT(0.05, 4)` gives 9.488 and `=CHISQ.DIST.RT(6.3, 4)` gives the p-value 0.178.

![Bar chart of observed absences by weekday against 20 expected, and the chi-square curve with df 4](../figures/goodness_of_fit.png)

- Left: Friday and Wednesday are furthest from the expected 20, so they contribute the most to χ².
- Right: the total, 6.3, is still below the critical value 9.49, so the uneven pattern could be due to chance.

---

## Example 2 - expected shares that are not equal

A shop expects its customers to pay by card (50%), by phone (30%) or in cash (20%). In a sample of 200 customers, 90 paid by card, 70 by phone and 40 in cash. Does the claim fit? $\alpha = 0.05$.

- ${\color{#0072B2}H_0}$: the shares are 50%, 30% and 20%.
- ${\color{#D55E00}H_a}$: at least one share is different.

**Card, phone and cash.** We start from the formula:

$$\chi^2 = \sum \frac{(O - E)^2}{E}, \qquad E = n\,p.$$

*Step 1. Find the expected counts.* Now each category has its own $p$:

$$E = 200(0.5) = 100, \qquad 200(0.3) = 60, \qquad 200(0.2) = 40.$$

*Step 2. Find the gaps and check that they add up to 0.*

$$90 - 100 = -10, \qquad 70 - 60 = 10, \qquad 40 - 40 = 0.$$

*Step 3. Square and divide each by its own $E$.*

$$\chi^2 = \frac{100}{100} + \frac{100}{60} + \frac{0}{40} = 1 + 1.667 + 0 = 2.667.$$

*Step 4. Find the critical value.* There are 3 categories, so df = 2:

$$\chi^2_{0.05,\,2} = 5.99.$$

*Step 5. Decide.*

$$\boxed{2.667 < 5.99 \;\Rightarrow\; \text{fail to reject}}$$

**What to notice.** The same gap of 10 counts more where less was expected: 1.667 for phone, but 1 for card. The p-value is $e^{-2.667/2} = 0.26$ (the df = 2 formula above). The data fit the claim well enough.

---

## Key takeaways

- The gaps $O - E$ always add up to 0, so they are squared and divided by $E$ before being added.
- $\chi^2 = \sum (O - E)^2/E$ measures how far the observed counts are from the expected ones.
- Goodness of fit: df = number of categories − 1. It is always right-tailed.
- Large $\chi^2$ (beyond the critical value) → reject ${\color{#0072B2}H_0}$ (the data don't fit the expected distribution).
