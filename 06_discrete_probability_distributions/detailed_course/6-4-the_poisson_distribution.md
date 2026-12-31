# Lesson 6.4 - The Poisson Distribution

> **Video:** [Introduction to Poisson Distribution - Probability & Statistics](https://www.youtube.com/watch?v=m0o-585xwW0) by The Organic Chemistry Tutor
> **Chapter:** [6 - Discrete Probability Distributions](https://www.video-tutor.net/discrete-probability-distributions.html)

## The idea

The **Poisson distribution** gives the probability of **exactly $x$ events in a fixed interval** (of time, area, ...) when the events happen at a known **average rate** $\mu$ (also written $\lambda$).

$$P(X = x) = \frac{\mu^x\, e^{-\mu}}{x!}$$

- $e \approx 2.71828$
- $x! = x(x-1)\cdots 2 \cdot 1$, with $0! = 1$

**When may you use it?**

- The events come one at a time.
- One event does not make another one more or less likely (independent).
- The average rate is the same during the whole interval.

There is no largest value: $x$ can be 0, 1, 2, 3, and so on without end.

### Where the formula comes from

**From binomial to Poisson.** Cut the interval into $n$ very short slices, so short that a slice holds one event or none. Each slice is a trial with $p = \dfrac{\mu}{n}$, because the $n$ slices together must give $np = \mu$ events on average. The binomial formula (Lesson 6.2) says

$$P(X = x) = \frac{n!}{(n - x)!\,x!}\left(\frac{\mu}{n}\right)^x\left(1 - \frac{\mu}{n}\right)^{n-x}$$

*Step 1. Shorten the factorials.* In $\dfrac{n!}{(n - x)!}$ only the $x$ largest factors remain:

$$\frac{n!}{(n - x)!} = n(n - 1)\cdots(n - x + 1).$$

*Step 2. Sort the factors into four groups.* The $n^x$ from $\left(\tfrac{\mu}{n}\right)^x$ goes under the group of step 1:

$$P(X = x) = \frac{n(n - 1)\cdots(n - x + 1)}{n^x} \cdot \frac{\mu^x}{x!} \cdot \left(1 - \frac{\mu}{n}\right)^{n} \cdot \left(1 - \frac{\mu}{n}\right)^{-x}.$$

*Step 3. Let the slices become shorter and shorter, so $n \to \infty$.* The first group is $\dfrac nn \cdot \dfrac{n-1}{n} \cdots$, and each of these $x$ fractions goes to 1. In the last group $\dfrac{\mu}{n}$ goes to 0, so it goes to $1^{-x} = 1$:

$$P(X = x) \approx 1 \cdot \frac{\mu^x}{x!} \cdot \left(1 - \frac{\mu}{n}\right)^{n} \cdot 1 \qquad (n \text{ very large}).$$

*Step 4. Use the limit that belongs to the number $e$.* It is a known result of calculus:

$$\left(1 - \frac{\mu}{n}\right)^{n} \to e^{-\mu}.$$

*Step 5. Put it in.*

$$\boxed{P(X = x) = \frac{\mu^x\,e^{-\mu}}{x!}}$$

**The idea behind step 4.** For a very small number $h$, $\ln(1 - h) \approx -h$ (for example $\ln 0.99 = -0.01005$). So $\ln\left(1 - \dfrac{\mu}{n}\right)^n = n\ln\left(1 - \dfrac{\mu}{n}\right) \approx n \cdot \left(-\dfrac{\mu}{n}\right) = -\mu$, and undoing the logarithm gives $e^{-\mu}$.

**Check the limit of step 4 with numbers.** For $\mu = 1$: $n = 10$ gives $0.9^{10} = 0.3487$, $n = 100$ gives $0.99^{100} = 0.3660$, $n = 1000$ gives $0.3677$. And $e^{-1} = 0.3679$ ✓.

**Check the whole result.** Take $\mu = 8$ and $x = 7$, as in Example 3 below. The binomial value with $n = 100$ slices is 0.1440, with 1,000 slices 0.1400, and the Poisson value is 0.1396 ✓. So for large $n$ and small $p$ you can also use Poisson, with $\mu = np$, in the place of the binomial.

**The mean and the variance.** The binomial has mean $np$ and variance $npq$. With $p = \dfrac{\mu}{n}$ the mean stays $\mu$, and the variance is $\mu\left(1 - \dfrac{\mu}{n}\right)$. For $n \to \infty$ this also becomes $\mu$. So for Poisson

$$\text{mean} = \text{variance} = \mu, \qquad \sigma = \sqrt{\mu}.$$

*Example:* with 8 calls per hour on average, $\sigma = \sqrt 8 \approx 2.8$ calls.

**Do all probabilities add up to 1?** Yes. Another known result of calculus is $\dfrac{\mu^0}{0!} + \dfrac{\mu^1}{1!} + \dfrac{\mu^2}{2!} + \dots = e^{\mu}$. Multiply it by the common factor $e^{-\mu}$ and you get $e^{\mu}e^{-\mu} = e^0 = 1$.

### The mean must match the interval

If the interval changes, scale the mean in proportion:

$$\frac{\mu_2}{\mu_1} = \frac{t_2}{t_1}$$

Here $\mu_1$ is the mean for the time $t_1$, and $\mu_2$ is the mean for the time $t_2$. The rate is constant, so twice the time gives twice as many events on average. Solved for the new mean: $\mu_2 = \mu_1 \cdot \dfrac{t_2}{t_1}$.

---

## Example 1 - customers per day

A business averages **12 customers per day**.

What is the probability of exactly **8** customers in one day?

$$P(X = 8) = \frac{\mu^x\, e^{-\mu}}{x!} = \frac{12^8 e^{-12}}{8!} \approx 0.0655 = 6.55\%$$

With numbers: $12^8 = 429{,}981{,}696$, $\;e^{-12} \approx 0.000006144$ and $8! = 40{,}320$. The top is about $2641.9$, and $\dfrac{2641.9}{40{,}320} \approx 0.0655$.

---

## Example 2 - text messages

A student receives on average **7 texts per 2 hours**.

**(a) Exactly 9 texts in 2 hours.** The interval is the same, so $\mu = 7$:
$$P(X = 9) = \frac{\mu^x\, e^{-\mu}}{x!} = \frac{7^9 e^{-7}}{9!} \approx 0.1014 = 10.14\%$$

**(b) Exactly 24 texts in 8 hours.** The interval is 4 times longer, so the mean is 4 times larger:
$$\frac{\mu_2}{7} = \frac{8}{2} \;\Rightarrow\; \mu_2 = 28$$

Multiply both sides by 7: $\mu_2 = 7 \cdot 4 = 28$ texts in 8 hours. Put this into the formula:

$$P(X = 24) = \frac{\mu^x\, e^{-\mu}}{x!} = \frac{28^{24} e^{-28}}{24!} \approx 0.0601 = 6.01\%$$

---

## Example 3 - phone calls ($\mu = 8$ per hour)

**(a) Exactly 7 calls in one hour**
$$P(X = 7) = \frac{\mu^x\, e^{-\mu}}{x!} = \frac{8^7 e^{-8}}{7!} \approx 0.1396 = 13.96\%$$

**(b) At most 5 calls** ($X \le 5$, so $X = 0, 1, \dots, 5$)

Factor out $e^{-\mu}$, since only $\mu^x / x!$ changes from term to term:

$$P(X \le 5) = e^{-8}\left(\frac{8^0}{0!} + \frac{8^1}{1!} + \frac{8^2}{2!} + \frac{8^3}{3!} + \frac{8^4}{4!} + \frac{8^5}{5!}\right)$$
$$= e^{-8}\,(1 + 8 + 32 + 85.33 + 170.67 + 273.07) = e^{-8}(570.07) \approx 0.1912 = 19.12\%$$

- Here $e^{-8} \approx 0.00033546$, and $0.00033546 \times 570.07 \approx 0.1912$.
- **A quick way to get the terms:** each term is the one before times $\dfrac{\mu}{x}$. So $1 \cdot \tfrac81 = 8$, then $8 \cdot \tfrac82 = 32$, then $32 \cdot \tfrac83 = 85.33$, then $85.33 \cdot \tfrac84 = 170.67$, then $170.67 \cdot \tfrac85 = 273.07$.

**(c) More than 6 calls** ($X > 6$, which runs on to infinity)

Use the complement, since the total probability is 1:

$$P(X > 6) = 1 - P(X \le 6) = 1 - e^{-8}\sum_{x=0}^{6}\frac{8^x}{x!} = 1 - e^{-8}(934.16) \approx 1 - 0.3134 = 0.6866 = 68.7\%$$

The sum is the one from (b) plus one more term: $273.07 \cdot \tfrac86 = 364.09$, and $570.07 + 364.09 = 934.16$.

This is likely, which makes sense: the average is 8 calls, so more than 6 is the usual case.

![Poisson probability bars for the phone call and text message examples](../figures/poisson_distributions.png)

- Left: "at most 5" adds the green bars and "more than 6" is everything orange, found as 1 − P(X ≤ 6).
- Right: changing the interval from 2 hours to 8 hours multiplies the mean by 4, which moves and spreads out the whole distribution.

---

## Key takeaways

- Poisson: $P(X = x) = \dfrac{\mu^x e^{-\mu}}{x!}$ counts events in a fixed interval.
- **Adjust $\mu$** whenever the interval in the question differs from the one in the given rate.
- "At most $k$" → add $x = 0$ to $k$. "More than $k$" → $1 - P(X \le k)$.
- Mean = variance = $\mu$, and the standard deviation is $\sqrt{\mu}$.
