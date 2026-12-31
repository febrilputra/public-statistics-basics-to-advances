# Lesson 6.2 - Finding the Probability of a Binomial Distribution

> **Video:** [Finding The Probability of a Binomial Distribution Plus Mean & Standard Deviation](https://www.youtube.com/watch?v=3PWKQiLK41M) by The Organic Chemistry Tutor
> **Chapter:** [6 - Discrete Probability Distributions](https://www.video-tutor.net/discrete-probability-distributions.html)

## Formula

$$P(X = x) = {}_nC_x\, p^x\, q^{\,n-x}, \qquad {}_nC_x = \frac{n!}{(n - x)!\,x!}$$

| Symbol | Meaning |
|---|---|
| $n$ | number of trials |
| $x$ | number of successes you want (**exactly** $x$) |
| $p$ | probability of success on one trial |
| $q = 1 - p$ | probability of failure on one trial |

**Mean and standard deviation:** $\mu = np$, $\quad \sigma = \sqrt{npq}$

**Conditions:**

- a fixed number of trials;
- each trial is success or failure;
- the trials are independent;
- $p$ is the same on every trial.

---

## Where the formulas come from

**Start small: 2 successes in 3 trials.** Write S for success and F for failure.

- The orders with 2 successes are SSF, SFS and FSS. That is 3 orders.
- SSF has probability $p \cdot p \cdot q = p^2q$. SFS has $p \cdot q \cdot p$, which is the same. So has FSS.
- Together: $P(X = 2) = 3p^2q$. For a fair coin this is $3 \cdot \tfrac14 \cdot \tfrac12 = \tfrac38$, the answer of Lesson 5.8 ✓.

**The binomial formula, step by step.** All orders have the same probability, so

$$P(X = x) = (\text{number of orders}) \times (\text{probability of one order})$$

*Step 1. Find the probability of one order.* Take the order with all $x$ successes first and then the $n - x$ failures. The trials are independent, so multiply:

$$\underbrace{p \cdot p \cdots p}_{x} \cdot \underbrace{q \cdot q \cdots q}_{n - x} = p^x q^{\,n-x}.$$

Any other order has the same factors in another sequence, so it has the same probability.

*Step 2. Count the orders.* An order is fixed when you choose which $x$ of the $n$ trials are the successes. The number of ways to choose is

$${}_nC_x = \frac{n!}{(n - x)!\,x!}.$$

*Step 3. Add the equal probabilities.* Two different orders cannot happen together, so add them (Lesson 5.6). Adding ${}_nC_x$ equal numbers is a multiplication:

$$\boxed{P(X = x) = {}_nC_x\, p^x\, q^{\,n-x}}$$

**Why the number of choices has this formula.** Follow it with $n = 5$ and $x = 2$: choose 2 of the 5 trials 1, 2, 3, 4, 5.

$${}_nC_x = \frac{n!}{(n - x)!\,x!}$$

*Step 1. Choose one after the other.* There are 5 ways for the first and 4 for the second:

$$5 \cdot 4 = 20.$$

*Step 2. Write this with factorials.* $n!$ means $n(n-1)\cdots 2 \cdot 1$. Dividing by $3!$ removes the factors that we do not need:

$$5 \cdot 4 = \frac{5 \cdot 4 \cdot 3 \cdot 2 \cdot 1}{3 \cdot 2 \cdot 1} = \frac{5!}{3!} = \frac{n!}{(n - x)!}.$$

*Step 3. Remove the double counting.* "Trials 1 and 4" and "trials 4 and 1" are the same choice. Two things can be put in $2! = 2$ orders, so every choice was counted $x! = 2$ times. Divide:

$${}_5C_2 = \frac{5!}{3!\,2!} = \frac{20}{2} = \boxed{10}$$

**The special case $0! = 1$.** There is one way to choose nothing, so ${}_nC_0$ must be 1. The formula gives $\dfrac{n!}{n!\,0!}$, and this is 1 only when $0! = 1$.

**The mean and the standard deviation.** Split the number of successes into single trials. $X_i$ is 1 when trial $i$ is a success and 0 when it is a failure:

$$X = X_1 + X_2 + \dots + X_n$$

*Step 1. Find the mean of one trial.* Value times probability, added up:

$$E(X_i) = 1 \cdot p + 0 \cdot q = p.$$

*Step 2. Find the variance of one trial.* Use $\sigma^2 = E(X_i^2) - \mu^2$ (Lesson 6.1). Because $1^2 = 1$ and $0^2 = 0$, $E(X_i^2)$ is also $p$:

$$\text{Var}(X_i) = p - p^2 = p(1 - p) = pq.$$

*Step 3. Add the $n$ means.* The mean of a sum is the sum of the means:

$$\mu = p + p + \dots + p = np.$$

*Step 4. Add the $n$ variances.* This is allowed because the trials are independent (Lesson 18.3):

$$\sigma^2 = pq + pq + \dots + pq = npq.$$

*Step 5. Take the square root.*

$$\boxed{\mu = np, \qquad \sigma = \sqrt{npq}}$$

**What the mean says.** In 30 trials with $p = 0.25$, about a quarter of the trials succeed: $30 \times 0.25 = 7.5$ on average.

---

## Example 1 - rolling a die

A die is rolled **12** times.

What is the probability of getting a **4 exactly five times**?

- $n = 12$
- $x = 5$
- $p = \tfrac16$ (one face out of six)
- $q = \tfrac56$

**Combination by hand:**
$${}_{12}C_5 = \frac{n!}{(n - x)!\,x!} = \frac{12!}{7!\,5!} = \frac{12 \cdot 11 \cdot 10 \cdot 9 \cdot 8}{5 \cdot 4 \cdot 3 \cdot 2 \cdot 1} = 11 \cdot 9 \cdot 8 = 792$$

- $12! = 12 \cdot 11 \cdot 10 \cdot 9 \cdot 8 \cdot 7!$, so the $7!$ cancels.
- Below, $5 \cdot 2 = 10$ cancels the 10 above, and $4 \cdot 3 = 12$ cancels the 12 above. That leaves $11 \cdot 9 \cdot 8$.

**Probability:**
$$P(X = 5) = {}_nC_x\, p^x\, q^{\,n-x} = 792 \left(\tfrac16\right)^5 \left(\tfrac56\right)^7 \approx 0.0284 = 2.84\%$$

With numbers: $\left(\tfrac16\right)^5 \approx 0.0001286$ and $\left(\tfrac56\right)^7 \approx 0.2791$, so $792 \times 0.0001286 \times 0.2791 \approx 0.0284$. The mean is $np = 12 \cdot \tfrac16 = 2$ fours, so five of them is rare.

---

## Example 2 - guessing on a multiple-choice test

A test has **20** questions, each with 4 choices (A-D) and one correct answer.

A student guesses on every question.

What is the probability of **exactly 6** correct?

- $n = 20$
- $x = 6$
- $p = \tfrac14 = 0.25$
- $q = 0.75$

$${}_{20}C_6 = \frac{n!}{(n - x)!\,x!} = \frac{20!}{14!\,6!} = \frac{20 \cdot 19 \cdot 18 \cdot 17 \cdot 16 \cdot 15}{6!} = 38{,}760$$

$$P(X = 6) = {}_nC_x\, p^x\, q^{\,n-x} = 38{,}760\,(0.25)^6(0.75)^{14} \approx 0.1686 = 16.86\%$$

With numbers: $6! = 720$ and $\dfrac{27{,}907{,}200}{720} = 38{,}760$. Then $(0.25)^6 \approx 0.0002441$ and $(0.75)^{14} \approx 0.01782$.

(With 5 answer choices instead, $p = 0.20$ and $q = 0.80$.)

---

## Example 3 - students taking algebra

25% of students at a school take algebra.

**30** students are chosen at random.

- $n = 30$
- $p = 0.25$
- $q = 0.75$

**(a) P(exactly 7 take algebra)**
$$P(X = 7) = {}_nC_x\, p^x\, q^{\,n-x} = {}_{30}C_7\,(0.25)^7(0.75)^{23} = 2{,}035{,}800\,(0.25)^7(0.75)^{23} \approx 0.1662 = 16.6\%$$

**(b) P(fewer than 5 take algebra)**, so $X < 5$, meaning $X = 0, 1, 2, 3, 4$ (5 is not included):

| $x$ | $P(X = x) = {}_{30}C_x (0.25)^x (0.75)^{30-x}$ |
|---:|---:|
| 0 | 0.000179 |
| 1 | 0.001786 |
| 2 | 0.008631 |
| 3 | 0.026853 |
| 4 | 0.060420 |
| **Sum** | **0.09787** ≈ **9.79%** |

**The first rows worked out:**

$$P(X = 0) = {}_{30}C_0\,(0.25)^0(0.75)^{30} = 1 \cdot 1 \cdot 0.0001786 \approx 0.000179$$

$$P(X = 1) = {}_{30}C_1\,(0.25)^1(0.75)^{29} = 30 \cdot 0.25 \cdot 0.0002381 \approx 0.001786$$

Any number to the power 0 is 1, and there are 30 places for a single success.

> **Correction:** the video adds only $x = 1$ to $4$ and gets 9.77%. "Fewer than 5" also includes **$x = 0$** (no algebra students at all), which adds 0.00018, so the correct total is about **9.79%**. The difference is tiny here, but leaving out $x = 0$ is a common mistake.

For large $n$, adding many terms gets tedious.

A normal approximation, or the complement rule with a calculator's binomial CDF, is faster.

- **Binomial CDF** means the sum $P(X \le x)$ of all terms from 0 up to $x$. In Excel, `=BINOM.DIST(4,30,0.25,TRUE)` gives 0.0979.
- **Complement rule:** "at least 5" is the opposite of "fewer than 5". So $P(X \ge 5) = 1 - P(X \le 4) = 1 - 0.0979 = 0.9021$.
- **At least one** is the shortest case: $P(X \ge 1) = 1 - P(X = 0) = 1 - q^n = 1 - (0.75)^{30} \approx 0.9998$.
- **Normal approximation** means: use the bell curve with the same $\mu$ and $\sigma$ (Lesson 8.1).

**(c) Mean and standard deviation**
$$\mu = np = 30(0.25) = 7.5$$
$$\sigma = \sqrt{npq} = \sqrt{30(0.25)(0.75)} = \sqrt{5.625} \approx 2.37$$

**What this says:** two standard deviations around the mean run from $7.5 - 4.74 = 2.76$ to $7.5 + 4.74 = 12.24$. So 3 to 12 algebra students is the usual result. Adding the exact terms from 3 to 12 gives about 97%.

![Binomial probability bar charts for all three examples](../figures/binomial_distributions.png)

The full distribution behind each example.

- "Exactly 7" is a single bar.
- "Fewer than 5" is the sum of the five green bars, including the almost invisible bar at x = 0.
- The bars are tallest near the mean np = 7.5.

---

## Key takeaways

- Identify $n$, $x$, $p$ and $q$ first, then substitute into ${}_nC_x p^x q^{n-x}$.
- "Exactly $x$" → one term. "Fewer than / at most / at least" → **add several terms**, and remember $x = 0$ when it applies.
- $\mu = np$ and $\sigma = \sqrt{npq}$.
