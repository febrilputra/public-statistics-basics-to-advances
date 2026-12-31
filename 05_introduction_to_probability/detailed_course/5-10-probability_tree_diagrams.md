# Lesson 5.10 - Probability Tree Diagrams

> **Video:** [Probability Tree Diagrams](https://www.youtube.com/watch?v=w4wKXVwtGac) by The Organic Chemistry Tutor
> **Chapter:** [5 - Introduction to Probability](https://www.video-tutor.net/introduction-to-probability.html)

## How a tree diagram works

- Each **branch** shows one possible outcome of a step, labeled with its probability.
- Branches leaving the same point **add up to 1**.
- **Along a path ("and")** → **multiply** the probabilities.
- **Combining paths ("or")** → **add** the path probabilities.
- All the final path probabilities add up to 1.

**Why multiply along a path?** A path such as "red, then blue" is $R_1 \cap B_2$. The first branch carries $P(R_1)$. The second branch starts after red, so it carries $P(B_2 \mid R_1)$. The multiplication rule (Lesson 5.5) says

$$P(R_1 \cap B_2) = P(R_1) \cdot P(B_2 \mid R_1).$$

**Why add different paths?** Two different paths can never happen together: the first marble is red or blue, not both. They are mutually exclusive, so their probabilities add (Lesson 5.6).

---

## Problem 1 - with replacement (independent)

A bag holds **8 red** and **12 blue** marbles (20 total).

Two marbles are drawn **with replacement**.

- $P(R) = \tfrac{\text{red}}{\text{total}} = \tfrac{8}{20} = \tfrac25$
- $\;P(B) = \tfrac{\text{blue}}{\text{total}} = \tfrac{12}{20} = \tfrac35$
- These stay the same on every draw.

```
                 2/5   R  →  RR : 2/5 · 2/5 = 4/25
         R  <
   2/5 /         3/5   B  →  RB : 2/5 · 3/5 = 6/25
 start
   3/5 \         2/5   R  →  BR : 3/5 · 2/5 = 6/25
         B  <
                 3/5   B  →  BB : 3/5 · 3/5 = 9/25
```

Check: $4 + 6 + 6 + 9 = 25$, so the total is $25/25 = 1$ ✓

**(a) P(two blue)** $= \tfrac{9}{25} = 0.36 = 36\%$

**(b) P(at least one red)**: paths RR, RB, BR
$$P(RR) + P(RB) + P(BR) = \frac{4 + 6 + 6}{25} = \frac{16}{25} = 0.64$$
**Complement shortcut:** "at least one red" = "not both blue":
$$1 - P(BB) = 1 - 0.36 = 0.64 \;✓$$

**(c) P(red first, then blue)**: only RB
$$P(RB) = P(R) \cdot P(B) = \frac25 \cdot \frac35 = \frac{6}{25} = 0.24 = 24\%$$

**(d) P(one red and one blue), in any order**: RB or BR
$$P(RB) + P(BR) = \frac{6}{25} + \frac{6}{25} = \frac{12}{25} = 0.48 = 48\%$$

> (c) and (d) differ: "red **then** blue" fixes the order, while "a red **and** a blue" allows either order.

![Two-draw probability trees with and without replacement](../figures/marble_trees.png)

- Multiply along each path to get its probability.
- Then add the paths that match the question.
- Without replacement, the second-draw branches change depending on the first draw.

---

## Problem 2 - without replacement (dependent)

A bag holds **5 red** and **10 blue** marbles (15 total).

- Sally draws two **without replacement**.
- So the second-draw probabilities depend on the first draw.

**Where the branch numbers come from:**

- First draw: $P(R) = \tfrac{5}{15} = \tfrac13$ and $P(B) = \tfrac{10}{15} = \tfrac23$.
- After a red one, 4 red and 10 blue are left, 14 in total: $\tfrac{4}{14} = \tfrac27$ and $\tfrac{10}{14} = \tfrac57$.
- After a blue one, 5 red and 9 blue are left, 14 in total: $\tfrac{5}{14}$ and $\tfrac{9}{14}$.
- The lower paths: $\tfrac23 \cdot \tfrac{5}{14} = \tfrac{10}{42} = \tfrac{5}{21}$ and $\tfrac23 \cdot \tfrac{9}{14} = \tfrac{18}{42} = \tfrac37$.

```
                  4/14 = 2/7   R   →  RR : 1/3 · 2/7   = 2/21
          R  <                          (4 R, 10 B left)
   1/3  /         10/14 = 5/7  B   →  RB : 1/3 · 5/7   = 5/21
 start
   2/3  \         5/14         R   →  BR : 2/3 · 5/14  = 5/21
          B  <                          (5 R, 9 B left)
                  9/14         B   →  BB : 2/3 · 9/14  = 3/7
```

**(a) P(two red)**
$$P(RR) = P(R_1) \cdot P(R_2 \mid R_1) = \frac13 \cdot \frac27 = \frac{2}{21} \approx 0.095 = 9.5\%$$

**(b) P(one red and one blue), in any order**
$$P(RB) + P(BR) = \frac{5}{21} + \frac{5}{21} = \frac{10}{21} \approx 0.476 = 47.6\%$$

**Check that the four paths add up to 1.** Write $\tfrac37$ as $\tfrac{9}{21}$: $\dfrac{2 + 5 + 5 + 9}{21} = \dfrac{21}{21} = 1$ ✓

---

## Problem 3 - three draws with replacement

**3 blue**, **7 red** (10 total).

Megan draws 3 **with replacement**: $P(R) = 0.7$, $P(B) = 0.3$ every time.

There are $2^3 = 8$ outcomes: RRR, RRB, RBR, RBB, BRR, BRB, BBR, BBB.

**(a) P(at least one red)**: every outcome except BBB
$$1 - P(BBB) = 1 - (0.3)^3 = 1 - 0.027 = 0.973 = 97.3\%$$

**(b) P(at most two blue)**: 0, 1 or 2 blue, again everything except BBB
$$1 - P(BBB) = 1 - 0.027 = 0.973$$
"At least one red" and "at most two blue" describe the **same** event.

**(c) P(no red)** = P(BBB)
$$P(BBB) = P(B)^3 = (0.3)^3 = 0.027 = 2.7\%$$

**(d) P(exactly two blue)**: RBB, BRB, BBR
$$3 \times P(R)\,P(B)^2 = 3 \times (0.7)(0.3)(0.3) = 3 \times 0.063 = 0.189 = 18.9\%$$

The three paths have the same factors in a different order: $0.7 \cdot 0.3 \cdot 0.3 = 0.3 \cdot 0.7 \cdot 0.3 = 0.3 \cdot 0.3 \cdot 0.7 = 0.063$. So one path times the number of paths is enough. Lesson 6.2 turns this into the binomial formula.

![Three-draw tree with leaf probabilities, and a car tree with counts](../figures/three_draws_and_cars.png)

- Left: the 8 outcomes of three draws. Exactly two blue is three separate paths.
- Right: multiplying the counts by the branch percentages turns the tree into counts.

---

## Problem 4 - percentages on a tree

There are **5,000** cars in a neighborhood.

- **40%** are black and **60%** are white.
- **75%** of the black cars are sedans (the rest SUVs).
- **20%** of the white cars are SUVs (the rest sedans).

```
                          0.75  sedan   1,500
          black  2,000 <
   0.40 /                 0.25  SUV       500
 5,000
   0.60 \                 0.80  sedan   2,400
          white  3,000 <
                          0.20  SUV       600
```

**(a) P(black sedan)**
$$P(\text{black and sedan}) = \frac{\text{black sedans}}{\text{total}} = \frac{1500}{5000} = 0.30 = 30\%$$

Going along the path gives the same answer:

$$P(\text{black}) \times P(\text{sedan} \mid \text{black}) = 0.40 \times 0.75 = 0.30$$

**(b) Number of white SUVs**
$$\text{total} \times P(\text{white}) \times P(\text{SUV} \mid \text{white}) = 5000 \times 0.60 \times 0.20 = 600$$

**(c) P(black | SUV)**: against the direction of the tree

An SUV is given, so only the SUVs count. There are $500 + 600 = 1{,}100$ of them, and 500 are black:

$$P(\text{black} \mid \text{SUV}) = \frac{\text{black SUVs}}{\text{all SUVs}} = \frac{500}{1100} \approx 0.455 = 45.5\%$$

This is not the 25% on the branch. The branch says $P(\text{SUV} \mid \text{black}) = 0.25$, which is the other way round. Turning a condition around is the subject of Lesson 5.11.

---

## Key takeaways

- Multiply **along** a branch; add **across** branches.
- **With replacement:** the branch probabilities repeat. **Without replacement:** update both the counts and the total after each draw.
- "At least one …" is usually easiest as $1 - P(\text{none})$.
- Watch for "in that order" (one path) versus "in any order" (several paths).
