# Lesson 2.8 - How to Make a Histogram Using a Frequency Distribution Table

> **Video:** [How To Make a Histogram Using a Frequency Distribution Table](https://www.youtube.com/watch?v=AndS0RLdxtk) by The Organic Chemistry Tutor
> **Chapter:** [2 - Graphs and Tables](https://www.video-tutor.net/graphs-and-tables.html)

## Steps

1. **Group the data into classes**, ranges of equal width. For test scores, a width of 10 is natural: 40-49, 50-59, ...
2. **Count the frequency** of each class to make a **frequency distribution table**.
3. **Draw the axes:**
   - x-axis (independent variable): the classes, such as the scores.
   - y-axis (dependent variable): the frequency.
4. **Draw a bar for each class**, with height equal to its frequency. The bars **touch**, which is what makes it a histogram rather than a bar graph.

**How many classes, and how wide?** If no width is natural, start from the range (highest − lowest) and choose about 5 to 10 classes:

$$\text{class width} \approx \frac{\text{highest} - \text{lowest}}{\text{number of classes}}$$

- Example: the lowest score is 42 and the highest is 98, and you want 6 classes. Then $\dfrac{98 - 42}{6} = \dfrac{56}{6} \approx 9.3$. Round **up** to an easy number, 10, so that all the data fits.
- Too few classes hide the shape. Too many classes leave most bars with 0 or 1 value.

**How to count.** Take the scores one by one and make a mark in the class of each. A score of 70 belongs to 70-79, not to 60-69. Each score goes into exactly one class. At the end the frequencies must add up to $n$. Lesson 1.1, Example 10, does this for a list of 15 scores.

**Why equal widths?** The eye compares the **areas** of the bars. With equal widths, twice the area is twice the height, so the picture is honest. A class that is twice as wide would collect more values only because it is wide.

---

## Example - test scores of a class

| Score range | Grade | Frequency |
|---|:---:|---:|
| 40-49 | F | 1 |
| 50-59 | F | 1 |
| 60-69 | D | 2 |
| 70-79 | C | 4 |
| 80-89 | B | 5 |
| 90-100 | A | 4 |
| **Total** | | **17** |

The last class, 90-100, contains 11 possible scores and the others contain 10. This is the usual way to give the top score of 100 a place. The difference is small, so we still draw it as one bar like the others.

![Histogram of the 17 test scores, with the three reading questions shaded below it](../figures/histogram_test_scores.png)

- The top chart is the histogram.
- Its bars touch, and the modal class 80-89 is shown in orange.
- The three small charts below shade the bars used to answer each question in the next section.

### Shape and mode

- The bars are short on the left and tall on the right, so the **long tail is on the left**. The data is **skewed left** (negative skew).
- The **modal class** (the class with the highest frequency) is **80-89**.

**Why is it called skewed left when most data is on the right?** The name follows the **tail**, the long low part, and not the peak. A few low scores (one in the 40s, one in the 50s) stretch the data to the left. They also pull the mean below the median (Lesson 1.1, Section 4).

---

## Answering questions from a histogram

Let $S$ be a student's score.

**1. How many students scored *at most* 69?** "At most 69" means $S \le 69$, so 69 is the maximum.
$$\#(S \le 69) = \text{sum of the frequencies of every class up to } 69 = 1 + 1 + 2 = 4 \text{ students}$$

**2. How many scored *at least* 80?** "At least 80" means $S \ge 80$, so 80 is the minimum.
$$\#(S \ge 80) = \text{sum of the frequencies of every class from } 80 \text{ up} = 5 + 4 = 9 \text{ students}$$

**3. How many scored between 60 and 89, inclusive?** "Inclusive" means 60 and 89 are counted.
$$\#(60 \le S \le 89) = \text{sum of the frequencies of the classes from } 60 \text{ to } 89 = 2 + 4 + 5 = 11 \text{ students}$$

> "Between 60 and 89" **exclusive** would mean 61 to 88. Check whether a question says inclusive or exclusive.

**Two checks and one limit:**

- "At most 69" and "at least 70" together are all the students: $4 + (4 + 5 + 4) = 17$ ✓
- As a fraction: 9 of the 17 students scored at least 80, and $\dfrac{9}{17} \approx 0.53$, so about 53%.
- A histogram can only answer questions that start and end at the edge of a class. "How many scored at most 75?" cannot be answered: you know that 4 scores lie in 70-79, but not where in the class. For the same reason the exclusive question above needs the original scores.

---

## Key takeaways

- Build the **frequency distribution table first**, then draw the histogram.
- Histogram bars **touch**; bar-graph bars don't.
- Long tail on the left → skewed left. Long tail on the right → skewed right.
- "At most" = $\le$, "at least" = $\ge$, "inclusive" = endpoints included.
