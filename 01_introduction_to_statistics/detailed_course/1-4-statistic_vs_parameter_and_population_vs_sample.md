# Lesson 1.4 - Statistic vs Parameter and Population vs Sample

> **Video:** [Statistic vs Parameter & Population vs Sample](https://www.youtube.com/watch?v=Mb9BuEkbaHQ) by The Organic Chemistry Tutor
> **Chapter:** [1 - Introduction to Statistics](https://www.video-tutor.net/introduction-to-statistics.html)

## Population vs sample

- **Population:** *everyone or everything* in the group being studied.
- **Sample:** a **subset**, a smaller part of the population that is actually measured.

## Statistic vs parameter

- **Parameter:** a number that describes the **population**.
- **Statistic:** a number that describes a **sample**.

> **Memory aid:** **P**arameter ↔ **P**opulation, **S**tatistic ↔ **S**ample.

### Example - average age in town XYZ

Town XYZ has **100,000** residents, and we want their average age.

- Asking all 100,000 people is a lot of work, so we ask **100** residents and average their ages.
- The average age of those 100 people is the **sample mean** $\bar x$, which is a **statistic**.
- The true average age of all 100,000 residents is the **population mean** $\mu$, which is a **parameter**.
- Population size = 100,000; sample size = 100.

![A sample ellipse inside a population ellipse, with parameter and statistic symbols](../figures/population_sample_symbols.png)

- The sample is part of the population.
- Numbers computed from the sample (x̄, s, p̂) are statistics.
- We use them to estimate the population's parameters (μ, σ, p).

**A parameter is fixed, a statistic moves.** Take a tiny "town" of 5 people, so that we can see everything. Their ages are 20, 30, 40, 50, 60.

- Parameter: $\mu = \dfrac{\sum x}{N} = \dfrac{20 + 30 + 40 + 50 + 60}{5} = \dfrac{200}{5} = 40$. There is only one answer.
- Statistic from the sample 20, 30, 60: $\bar x = \dfrac{\sum x}{n} = \dfrac{110}{3} \approx 36.7$.
- Statistic from another sample, 30, 50, 60: $\bar x = \dfrac{\sum x}{n} = \dfrac{140}{3} \approx 46.7$.

Each sample gives its own $\bar x$, near 40 but not equal to it. In a real town you see only one sample and you do not know $\mu$. That is why $\bar x$ is called an **estimate**. Lesson 3.9 shows how the estimate gets better with a larger sample.

---

## Symbols

| Quantity | Sample (statistic) | Population (parameter) |
|---|:---:|:---:|
| Mean | $\bar x$ ("x-bar") | $\mu$ ("mu") |
| Standard deviation | $s$ | $\sigma$ ("sigma") |
| Variance | $s^2$ | $\sigma^2$ |
| Proportion | $\hat p$ ("p-hat") | $p$ |
| Size | $n$ (lowercase) | $N$ (uppercase) |

- Roman letters ($\bar x$, $s$, $\hat p$, $n$) are usually used for samples.
- Greek letters ($\mu$, $\sigma$) and plain $p$, $N$ are used for populations.

**What the quantities mean:**

- **Mean:** the average. Both means are "sum ÷ count", $\bar x = \dfrac{\sum x}{n}$ and $\mu = \dfrac{\sum x}{N}$. Only the group differs.
- **Standard deviation:** a typical distance of the values from the mean (Lesson 3.11). **Variance** is its square (Lesson 3.13).
- **Proportion:** the part of the group that has some property, $\hat p = \dfrac{\text{number with the property}}{n}$. If 20 of 100 people in a sample own a cat, then $\hat p = \dfrac{20}{100} = 0.20$.
- The **hat** on $\hat p$ means "estimated from a sample".

---

## Quick quiz - statistic or parameter?

- A parameter describes **everyone** in the group.
- A statistic describes **only some** of them.

| # | Statement | Answer | Symbol |
|---|---|---|:---:|
| 1 | The average weight of **all** males in the United States | **Parameter** | $\mu$ |
| 2 | The average height of **100 cats** in California (out of millions) | **Statistic** | $\bar x$ |
| 3 | The average test score of **20 students** in a class of 500 | **Statistic** | $\bar x$ |
| 4 | The average test score of **all** students in the class | **Parameter** | $\mu$ |

Two more, with other symbols:

- "35 of 500 light bulbs taken from the production line are broken." Only some bulbs were tested, so it is a **statistic**: $\hat p = \dfrac{35}{500} = 0.07$.
- "The standard deviation of the ages of **all** 12 players of a team." Everyone is included, so it is a **parameter**: $\sigma$.

**The question decides who the population is.** The 500 students of rows 3 and 4 are the population if you ask about this class. If you ask about all students in the country, the same 500 are only a sample, and their average is a statistic.

---

## Key takeaways

- **Population** = the whole group. **Sample** = the part you actually observe.
- **Parameter** describes a population. **Statistic** describes a sample.
- In practice we usually compute statistics ($\bar x$, $s$, $\hat p$) to **estimate** unknown parameters ($\mu$, $\sigma$, $p$).
