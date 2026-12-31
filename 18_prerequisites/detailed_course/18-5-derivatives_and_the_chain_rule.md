# Lesson 18.5 - Derivatives and the Chain Rule

> **Reading:** *The StatQuest Illustrated Guide to Statistics*, Appendices A–F (Starmer, 2026) · [references](../../Reference.md#sq-statquest)
> **Chapter:** 18 - Mathematical and Python Prerequisites

## The big picture: finding the bottom of a curve

- Least squares (Lesson 13.1) says "choose the line with the **smallest** sum of squared errors".
- To find that minimum exactly, we need derivatives.
- Lesson 8.2 already used calculus for areas under curves.
- Here we use it for slopes.

**1. A derivative is a slope at a point.**

$$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$$

It is the slope of the **tangent line**, the straight line that just touches the curve at $x$.

- Negative means the curve is going down;
- positive means going up;
- 0 means flat.

**The slope of x squared, from the definition.** Read the fraction as "rise divided by run": the curve rises by $f(x + h) - f(x)$ while $x$ moves by $h$. "$\lim h \to 0$" means: make the step smaller and smaller. For $f(x) = x^2$:

$$f'(x) = \lim_{h \to 0} \frac{(x + h)^2 - x^2}{h}.$$

*Step 1. Expand the square.*

$$\frac{x^2 + 2xh + h^2 - x^2}{h} = \frac{2xh + h^2}{h}.$$

*Step 2. Divide by $h$.*

$$2x + h.$$

*Step 3. Let $h$ go to 0.*

$$\boxed{f'(x) = 2x}$$

At $x = 3$ the slope is 6: near 3, the square grows 6 times as fast as $x$. Check: $3.01^2 = 9.0601$, so a step of 0.01 gives a rise of 0.0601, about $6 \times 0.01$.

**2. The rules you need.**

| Function | Derivative |
|---|---|
| constant $c$ | $0$ |
| $x^r$ | $r\,x^{r - 1}$ (power rule) |
| $c\,f(x)$ | $c\,f'(x)$ |
| $f(x) + g(x)$ | $f'(x) + g'(x)$ |
| $f(g(x))$ | $f'(g(x))\cdot g'(x)$ (**chain rule**) |

**One example for each rule.**

| Rule | Example | Why |
|---|---|---|
| constant | $7 \to 0$ | a flat line has no slope |
| power | $x^3 \to 3x^2$, $\ x \to 1$ | the power comes down in front, and then goes down by 1 |
| constant factor | $4x^2 \to 4 \times 2x = 8x$ | a curve 4 times as high is 4 times as steep |
| sum | $x^2 + 3x \to 2x + 3$ | the rises add |
| chain | $(5 - 2m)^2 \to 2(5 - 2m)(-2)$ | see point 3 |

The power rule for $x^3$ works like the one for $x^2$: $(x + h)^3 = x^3 + 3x^2h + 3xh^2 + h^3$. Subtract $x^3$, divide by $h$, and let $h$ go to 0. Only $3x^2$ is left.

**3. The chain rule: outside times inside.** For something like $(5 - 2m)^2$:

- differentiate the **outside** (the square: $2 \times$ whatever is inside);
- then multiply by the derivative of the **inside** ($5 - 2m$ gives $-2$).

**Why multiply?** Let $u = 5 - 2m$ be the inside. If $m$ grows by 1, $u$ changes by $-2$. If $u$ grows by a little, $u^2$ changes $2u$ times as much. So a small step in $m$ is first multiplied by $-2$ and then by $2u$.

**Check without the chain rule.** Expand first: $(5 - 2m)^2 = 25 - 20m + 4m^2$. The power rule gives $-20 + 8m$. The chain rule gives $2(5 - 2m)(-2) = -20 + 8m$, the same.

**4. At a minimum, the derivative is 0.**

- At the bottom of a smooth valley the tangent is flat.
- So: set $f'(x) = 0$ and solve.
- Then check that it really is a **minimum**: the **second derivative** $f''(x) > 0$ means the curve bends upward (a valley, not a hill).

**Three curves with slope 0 at $x = 0$.** The condition $f'(x) = 0$ alone is not enough:

| Curve | $f'(x)$ | $f''(x)$ | At $x = 0$ |
|---|---|---|---|
| $x^2$ | $2x$ | $2 > 0$ | a valley: minimum |
| $-x^2$ | $-2x$ | $-2 < 0$ | a hill: maximum |
| $x^3$ | $3x^2$ | $6x$, so 0 at $x = 0$ | neither: flat for a moment, then up again |

$f''$ is the derivative of the derivative. $f'' > 0$ means the slope is growing: from negative (down) through 0 to positive (up). That is a valley.

![Left: the U-shaped loss L(m) = (5 − 2m)² with three tangent lines: slope −12 at m = 1 (red, downhill), slope 0 at m = 2.5 (green, flat at the bottom), slope +12 at m = 4 (orange, uphill). Right: the derivative L′(m) = 8m − 20, a straight line crossing zero at m = 2.5, marked as the minimum; a note says L″(m) = 8 > 0 so the curve bends upward](../figures/derivative_and_minimum.png)

- Left: the tangent slopes are −12, 0 and +12.
- Right: the derivative is negative to the left of 2.5 and positive to the right. It crosses 0 exactly at the bottom of the curve.

**5. A numerical check.** You can check a derivative with a small step $h$:

$$f'(x) \approx \frac{f(x + h) - f(x - h)}{2h}$$

It takes one step to the right and one to the left, so the run is $2h$. For $x^2$ it is even exact: $(x + h)^2 - (x - h)^2 = 4xh$, and $4xh/2h = 2x$.

- Too large an $h$ is inaccurate, and too tiny an $h$ loses precision in the computer.
- Something like $h = 10^{-5}$ is usually fine.
- It is a check, not a replacement for the exact derivative.

---

## Goal

Differentiate simple functions with the power and chain rules, and use $f'(x) = 0$ and $f''(x) > 0$ to find a minimum.

## Formulas

$$\frac{d}{dx}x^r = r\,x^{r - 1}, \qquad \frac{d}{dx}f(g(x)) = f'(g(x))\,g'(x)$$

At a minimum: $f'(x) = 0$ and $f''(x) > 0$.

---

## Example

Minimise $L(m) = (5 - 2m)^2$.

**Step 1: derivative by the chain rule.**

- Outside: $u^2 \to 2u$
- Inside: $u = 5 - 2m \to -2$

$$L'(m) = 2(5 - 2m)(-2) = -4(5 - 2m) = 8m - 20$$

The last step multiplies out the bracket: $-4 \times 5 = -20$ and $-4 \times (-2m) = +8m$.

**Step 2: set it to 0.**
$$8m - 20 = 0 \quad\Rightarrow\quad m = 2.5$$

**Step 3: second derivative.**
$$L''(m) = 8 > 0 \quad \Rightarrow \text{ a minimum}$$

**Step 4: check.**

- $L(2.5) = (5 - 5)^2 = 0$, the smallest possible value of a square.
- Tangent slopes at other points: $L'(1) = -12$ and $L'(4) = +12$, as in the figure.

**Step 5: numerical check at $m = 1$.** With $h = 0.001$:
$$\frac{L(1.001) - L(0.999)}{0.002} = \frac{(2.998)^2 - (3.002)^2}{0.002} = \frac{8.988 - 9.012}{0.002} = -12 \checkmark$$

---

## Doing it in Excel

Put $m$ in A2 and `=(5-2*A2)^2` in B2. A numerical slope: `=((5-2*(A2+0.001))^2-(5-2*(A2-0.001))^2)/0.002`. *Solver* can minimise B2 by changing A2. It finds 2.5.

---

## Your turn

Differentiate $(7 - 3m)^2$ and find its minimum.

**Answer:**

- $\dfrac{d}{dm}(7 - 3m)^2 = 2(7 - 3m)(-3) = 18m - 42$
- Setting it to 0 gives $m = 7/3 \approx 2.333$.
- The second derivative is $18 > 0$, so this is the unique minimum.

**The same in single steps.** We minimise

$$f(m) = (7 - 3m)^2.$$

*Step 1. Take the derivative with the chain rule.* The outside gives $2(7 - 3m)$ and the inside gives $-3$:

$$f'(m) = 2(7 - 3m)(-3) = -6(7 - 3m) = 18m - 42.$$

*Step 2. Set it to 0 and solve.*

$$18m - 42 = 0 \quad\Rightarrow\quad m = \frac{42}{18} = \frac73.$$

*Step 3. Check the bend.*

$$f''(m) = 18 > 0 \quad\Rightarrow\quad \boxed{\text{minimum at } m = \tfrac73}$$

*Step 4. Check the value.* A square cannot be below 0, and here it is exactly 0:

$$f\!\left(\tfrac73\right) = (7 - 7)^2 = 0.$$

---

## Key takeaways

- A derivative is the slope of the tangent: negative going down, positive going up, 0 when flat.
- Power rule: $x^r \to r x^{r - 1}$. Chain rule: outside derivative × inside derivative.
- To minimise a smooth function: set the derivative to 0, solve, and check that the second derivative is positive.
- A finite-difference slope is a useful check of a hand-derived derivative.
