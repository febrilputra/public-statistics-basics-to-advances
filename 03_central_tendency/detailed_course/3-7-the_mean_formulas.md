# Lesson 3.7 - The Mean Formulas

> **Video:** [Arithmetic Mean, Geometric Mean, Weighted Mean, Harmonic Mean, Root Mean Square Formula](https://www.youtube.com/watch?v=6G6i8vSa8Zs) by The Organic Chemistry Tutor
> **Chapter:** [3 - Central Tendency](https://www.video-tutor.net/central-tendency-and-variation.html)

This lesson covers five kinds of "average", how each relates to a type of sequence, and when to use each.

| Mean | Formula ($n$ values) | Two values $a, b$ |
|---|---|---|
| Arithmetic | $\dfrac{x_1 + \dots + x_n}{n}$ | $\dfrac{a+b}{2}$ |
| Geometric | $(x_1 x_2 \cdots x_n)^{1/n}$ | $\sqrt{ab}$ |
| Weighted | $\dfrac{\sum wx}{\sum w}$ | — |
| Harmonic | $\dfrac{n}{\frac{1}{x_1} + \dots + \frac{1}{x_n}}$ | $\dfrac{2}{\frac1a + \frac1b} = \dfrac{2ab}{a+b}$ |
| Root mean square | $\sqrt{\dfrac{x_1^2 + \dots + x_n^2}{n}}$ | $\sqrt{\dfrac{a^2+b^2}{2}}$ |

---

## 1. Arithmetic mean and arithmetic sequences

An **arithmetic sequence** adds the same **common difference** $d$ each time.

Example: 2, 5, 8, 11, 14, 17, 20 ($d = 3$)

- Mean of all seven terms: $\dfrac{77}{7} = 11$, which is the **middle term** $a_4$.
- The arithmetic mean of two terms equidistant from a middle term gives that middle term:
  - $\dfrac{a_1 + a_3}{2} = \dfrac{2 + 8}{2} = 5 = a_2$
  - $\dfrac{a_1 + a_5}{2} = \dfrac{2 + 14}{2} = 8 = a_3$
  - $\dfrac{a_3 + a_7}{2} = \dfrac{8 + 20}{2} = 14 = a_5$

**Why the middle term comes out.** Call the middle term $m$. The neighbours are $m - d$ and $m + d$, and the $d$ cancels:

$$\frac{(m - d) + (m + d)}{2} = \frac{2m}{2} = m$$

- Two terms that are $k$ places away are $m - kd$ and $m + kd$. The $kd$ cancels in the same way.
- All seven terms are three such pairs plus $m$ itself. Each pair adds up to $2m$, so the total is $3 \times 2m + m = 7m$ and the mean is $m$. Here $7 \times 11 = 77$ ✓

---

## 2. Geometric mean and geometric sequences

A **geometric sequence** multiplies by the same **common ratio** $r$ each time.

Example: 3, 6, 12, 24, 48, 96, 192 ($r = 2$)

- $\sqrt{a_1 a_3} = \sqrt{3 \cdot 12} = \sqrt{36} = 6 = a_2$
- $\sqrt{a_1 a_5} = \sqrt{3 \cdot 48} = \sqrt{144} = 12 = a_3$
- Geometric mean of all seven terms:
  $$(3 \cdot 6 \cdot 12 \cdot 24 \cdot 48 \cdot 96 \cdot 192)^{1/7} = (4{,}586{,}471{,}424)^{1/7} = 24 = a_4$$
  This is the middle term again.

With $n = 2$, $(x_1x_2)^{1/2}$ is just $\sqrt{ab}$.

**Reminder:** the power $\frac1n$ means "the $n$-th root". $24^7 = 4{,}586{,}471{,}424$, so $(4{,}586{,}471{,}424)^{1/7} = 24$.

**Why the middle term comes out.** The neighbours of the middle term $m$ are $\dfrac mr$ and $m\,r$. Now the $r$ cancels in the product:

$$\sqrt{\frac{m}{r} \cdot m\,r} = \sqrt{m^2} = m$$

In the product of all seven terms, every pair gives $m^2$, so the product is $m^2 \cdot m^2 \cdot m^2 \cdot m = m^7$. The 7th root is $m$.

### Application - average growth

Use the geometric mean when numbers are **multiplied** one after the other, such as yearly growth.

A town of 1,000 people grows by 60% in the first year and shrinks by 10% in the second year. What is the average change per year?

**Average growth factor.** A growth of 60% means "times 1.6". A loss of 10% means "times 0.9". We look for one factor $g$ that gives the same end result when it is used twice:

$$1000 \cdot g \cdot g = 1000 \cdot 1.6 \cdot 0.9$$

*Step 1. Divide both sides by 1000.*

$$g^2 = 1.6 \times 0.9 = 1.44$$

*Step 2. Take the square root.* This is exactly the geometric mean of 1.6 and 0.9:

$$g = \sqrt{1.6 \times 0.9} = \sqrt{1.44} = 1.2$$

*Step 3. Turn the factor back into a percentage.*

$$\boxed{g - 1 = 0.2 = 20\% \text{ per year}}$$

- Check: the real path is $1000 \to 1600 \to 1440$. With 20% each year it is $1000 \to 1200 \to 1440$ ✓
- The arithmetic mean of $+60\%$ and $-10\%$ is $25\%$. That would give $1000 \times 1.25^2 = 1562.5$ people, which is too many.

---

## 3. Weighted mean

$$\bar x_w = \frac{w_1x_1 + w_2x_2 + \dots + w_nx_n}{w_1 + w_2 + \dots + w_n}$$

Use it when the data points are **not equally important**: center of mass, average atomic mass, concentration of a mixture.

**Example - mixing salt solutions.**

150 mL of 20% NaCl is mixed with 50 mL of 40% NaCl.

Here $x$ is the concentration and $w$ is the volume:

$$C = \frac{C_1V_1 + C_2V_2}{V_1 + V_2} = \frac{20(150) + 40(50)}{150 + 50} = \frac{3000 + 2000}{200} = 25\%$$

- An equal-weight average would give 30%.
- There is more of the 20% solution, so the result is pulled toward 20%.
- With equal volumes (100 mL each), the answer would be exactly 30%.

---

## 4. Harmonic mean and harmonic sequences

The harmonic mean is the **reciprocal of the average of the reciprocals**:

$$H = \left(\frac{\frac{1}{x_1} + \dots + \frac{1}{x_n}}{n}\right)^{-1} = \frac{n}{\sum \frac{1}{x}}$$

### From the definition to the product form

Put the reciprocals over a common denominator.

**Two reminders:**

- The **reciprocal** of a number is 1 divided by it. The reciprocal of $\dfrac pq$ is $\dfrac qp$. The power $-1$ in the formula above means "take the reciprocal".
- Dividing by a fraction is the same as multiplying by its reciprocal: $\dfrac{2}{\frac{p}{q}} = 2 \times \dfrac{q}{p}$.

**Two values $a, b$** (common denominator $ab$):

$$\frac1a + \frac1b = \frac{b + a}{ab} \quad\Rightarrow\quad H = \frac{2}{\frac{a+b}{ab}} = \frac{2ab}{a+b}$$

**Three values $a, b, c$** (common denominator $abc$):

$$\frac1a + \frac1b + \frac1c = \frac{bc + ac + ab}{abc} \quad\Rightarrow\quad H = \frac{3abc}{ab + bc + ca}$$

**General $n$:** each $\frac{1}{x_j}$ becomes the product of all the *other* values over the full product, so

$$H = \frac{n\prod_{i=1}^{n} x_i}{\displaystyle\sum_{j=1}^{n}\ \prod_{i\neq j} x_i}$$

For $n = 2$, "the product of the others" is just one number ($b$ or $a$), so the denominator collapses to $a + b$.

> **Warning:** $\dfrac{n\prod x_i}{\sum x_i}$ is **only** correct for $n = 2$. Check with 1, 2, 4:
>
> - True: $H = \dfrac{3}{1 + 0.5 + 0.25} = \dfrac{3}{1.75} \approx 1.714$
> - Correct product form: $\dfrac{3(8)}{2 + 4 + 8} = \dfrac{24}{14} \approx 1.714$
> - Wrong shortcut: $\dfrac{3(8)}{1 + 2 + 4} = \dfrac{24}{7} \approx 3.43$, larger than the arithmetic mean (2.33), which a harmonic mean can never be.
>
> For $n > 2$, just use $H = \dfrac{n}{\sum \frac{1}{x}}$.

A **harmonic sequence** consists of the reciprocals of an arithmetic sequence:

$$\tfrac12, \tfrac15, \tfrac18, \tfrac1{11}, \tfrac1{14}, \tfrac1{17}, \tfrac1{20}$$

(The denominators 2, 5, 8, ... form an arithmetic sequence.)

- $\dfrac{2}{\frac{1}{h_1} + \frac{1}{h_3}} = \dfrac{2}{2 + 8} = \dfrac{1}{5} = h_2$
- $\dfrac{2}{\frac{1}{h_2} + \frac{1}{h_6}} = \dfrac{2}{5 + 17} = \dfrac{1}{11} = h_4$
- All seven terms: $\dfrac{7}{2 + 5 + 8 + 11 + 14 + 17 + 20} = \dfrac{7}{77} = \dfrac{1}{11} = h_4$

**Why the middle term comes out.** The harmonic mean first takes the reciprocals. That turns the harmonic sequence back into the arithmetic sequence 2, 5, 8, .... Its mean is the middle term, 11. The last reciprocal turns 11 into $\dfrac{1}{11}$.

### Application - average speed for equal distances

A car drives **400 mi** from A to B at **80 mph**, then returns **400 mi** at **50 mph**.

What is its average speed?

**Physics method (total distance ÷ total time):**

- Time $= \dfrac{\text{distance}}{\text{speed}}$. Time out: $\dfrac{400}{80} = 5$ h. Time back: $\dfrac{400}{50} = 8$ h.
- $\bar v = \dfrac{\text{total distance}}{\text{total time}} = \dfrac{800}{13} \approx 61.54$ mph

**Weighted-mean method (weights = time spent at each speed):**

$$\bar v = \frac{v_1 t_1 + v_2 t_2}{t_1 + t_2} = \frac{80(5) + 50(8)}{5 + 8} = \frac{800}{13} \approx 61.54 \text{ mph}$$

Or using time fractions: $80\left(\tfrac{5}{13}\right) + 50\left(\tfrac{8}{13}\right) = 80(0.3846) + 50(0.6154) \approx 61.54$ mph.

The car spends about 38.5% of the time at 80 mph and about 61.5% at 50 mph.

**Harmonic-mean method:**

$$\bar v = H = \frac{2}{\frac{1}{a} + \frac{1}{b}} = \frac{2}{\frac{1}{80} + \frac{1}{50}} = \frac{2(80)(50)}{80 + 50} = \frac{8000}{130} = \frac{800}{13} \approx 61.54 \text{ mph}$$

- The arithmetic mean (65 mph) is **wrong** here.
- The car spends **more time** at the slower speed, so the true average is closer to 50.

> When **equal distances** are covered at different speeds, the average speed is the **harmonic mean** of the speeds.

**Why the distance does not matter.** Take any one-way distance $D$ and two speeds $v_1$ and $v_2$. The average speed is

$$\bar v = \frac{\text{total distance}}{\text{total time}}.$$

*Step 1. Write both parts.* The distance is $D$ out and $D$ back. Each time is distance ÷ speed:

$$\bar v = \frac{2D}{\frac{D}{v_1} + \frac{D}{v_2}}$$

*Step 2. Take $D$ out of the bottom.*

$$\bar v = \frac{2D}{D\left(\frac{1}{v_1} + \frac{1}{v_2}\right)}$$

*Step 3. Cancel $D$.* What is left is the harmonic mean:

$$\boxed{\bar v = \frac{2}{\frac{1}{v_1} + \frac{1}{v_2}}}$$

So the 400 mi was never needed. Any distance gives 61.54 mph.

**If the times are equal instead,** each speed counts the same, and the ordinary mean is right. Drive 5 h at 80 mph and 5 h at 50 mph: $\bar v = \dfrac{80(5) + 50(5)}{5 + 5} = \dfrac{650}{10} = 65$ mph.

![The four means of 10 and 20 on a number line, and the speed-time chart for the car trip](../figures/four_means_and_average_speed.png)

- Left: for 10 and 20 the four means always come in the order H, G, A, R.
- Right: on the round trip the car spends 8 hours at 50 mph but only 5 hours at 80 mph, so the true average speed (61.5 mph, a harmonic mean) is below the plain average of 65.

---

## 5. Root mean square (RMS)

"Root" = square root, "square" = square the values:

$$x_{\text{RMS}} = \sqrt{\frac{x_1^2 + x_2^2 + \dots + x_n^2}{n}}$$

**Example.** 5, 8, 12, 16, 21

$$x_{\text{RMS}} = \sqrt{\frac{\sum x^2}{n}} = \sqrt{\frac{25 + 64 + 144 + 256 + 441}{5}} = \sqrt{\frac{930}{5}} = \sqrt{186} \approx 13.64$$

- The ordinary mean of these numbers is $\dfrac{62}{5} = 12.4$. The RMS is larger, because squaring gives the large values more weight.
- **When to use it:** when the sign does not matter but the size does. The values $-3, 3, -3, 3$ have mean 0, but $x_{\text{RMS}} = \sqrt{\dfrac{9 + 9 + 9 + 9}{4}} = 3$.
- You will meet it again: the population standard deviation is the RMS of the deviations from the mean (Lesson 3.11).

---

## 6. Comparing the four means

**Example.** $a = 10$, $b = 20$

| Mean | Calculation | Value |
|---|---|---:|
| Harmonic $H$ | $\dfrac{2(10)(20)}{30} = \dfrac{40}{3}$ | 13.33 |
| Geometric $G$ | $\sqrt{200} = 10\sqrt2$ | 14.14 |
| Arithmetic $A$ | $\dfrac{30}{2}$ | 15 |
| RMS $R$ | $\sqrt{\dfrac{100 + 400}{2}} = \sqrt{250} = 5\sqrt{10}$ | 15.81 |

$$H \le G \le A \le R$$

**Why the order is always the same.** Take two positive numbers $a$ and $b$. A square is never negative, so we start from

$$\left(\sqrt a - \sqrt b\right)^2 \ge 0.$$

*Step 1. Multiply out.* Use $(p - q)^2 = p^2 - 2pq + q^2$:

$$a - 2\sqrt{ab} + b \ge 0$$

*Step 2. Move the root to the other side and divide by 2.* This is $A \ge G$:

$$\frac{a + b}{2} \ge \sqrt{ab}$$

*Step 3. Multiply $A$ and $H$.* The factors $a + b$ and 2 cancel:

$$A \cdot H = \frac{a + b}{2} \cdot \frac{2ab}{a + b} = ab = G^2$$

*Step 4. Use this to compare $H$ and $G$.* Since $G \le A$, the fraction $\dfrac GA$ is at most 1:

$$H = \frac{G^2}{A} = G \cdot \frac{G}{A} \le G$$

*Step 5. Compare $R$ and $A$.* Subtract the squares, with the common denominator 4:

$$R^2 - A^2 = \frac{a^2 + b^2}{2} - \frac{(a + b)^2}{4} = \frac{2a^2 + 2b^2 - a^2 - 2ab - b^2}{4} = \frac{(a - b)^2}{4} \ge 0$$

So $R \ge A$, and all four are in order:

$$\boxed{H \le G \le A \le R}$$

- The four means are equal only when $a = b$. The further apart $a$ and $b$ are, the further apart the means are.
- The same order holds for any number of positive values. The full proof is beyond this lesson, but you can check it on the list of Section 5 (5, 8, 12, 16, 21): $H \approx 9.64$, $G \approx 11.00$, $A = 12.4$, $R \approx 13.64$ ✓

**Relationships between the three classical means:**

$$G = \sqrt{A \cdot H}, \qquad H = \frac{G^2}{A}, \qquad A = \frac{G^2}{H}$$

Check: $\sqrt{15 \cdot \tfrac{40}{3}} = \sqrt{200} = 10\sqrt2 = G$ ✓

If you know any two of $A$, $G$, $H$, you can find the third.

- The first relation is Step 3 above, $A \cdot H = G^2$, with a square root on both sides. Divide it by $A$ to get $H$, or by $H$ to get $A$.
- **Only for two values.** For three or more values it is wrong in general. Check with 1, 2, 3: $A = 2$, $H = \dfrac{3}{1 + \frac12 + \frac13} = \dfrac{18}{11} \approx 1.636$, so $A \cdot H \approx 3.27$. But $G^2 = (1 \cdot 2 \cdot 3)^{2/3} \approx 3.30$.

---

## Key takeaways

- **Arithmetic mean:** equal weights. It gives the middle term of an arithmetic sequence.
- **Geometric mean:** multiply, then take the $n$-th root. It gives the middle term of a geometric sequence.
- **Weighted mean:** use when the values carry different importance (volume, time, credits).
- **Harmonic mean:** average of rates over **equal distances** (or equal amounts). It gives the middle term of a harmonic sequence.
- **RMS:** square, average, then square root. It is the largest of the four.
- $H \le G \le A \le R$ and $G^2 = A \cdot H$ (this last one only for two values).
