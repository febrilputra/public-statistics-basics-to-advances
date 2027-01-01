# Statistics: From Basics to Advanced

My statistics notes in one place, from the first definitions to multiple regression, power analysis, multiple testing and ANOVA. Every lesson is its own Markdown note, named `chapter-lesson-title.md`, written in my own words with worked examples, re-checked calculations and illustrated figures.

- **Chapters 1–13 (basics)** follow [The Organic Chemistry Tutor's statistics course](https://www.video-tutor.net/statistic.html). Each note covers one video and links to it. Where a video contains a slip, the note says so and gives the corrected value. Chapters 5 to 13 also have a `handwritten_note/` folder.
- **Chapters 14–18 (advanced)** cover topics the course above does not: multiple regression, power and sample size, p-value pitfalls and multiple testing, ANOVA and ANCOVA, and a mathematical and Python prerequisites toolbox. They follow the topic order of Josh Starmer's *The StatQuest Illustrated Guide to Statistics*, with new explanations, made-up teaching data, and figures drawn by each chapter's `figures/make_figures.py`.
- **Read it in the browser and tick what you have done:** download or clone the repository and open [index.html](index.html) in Chrome or Edge. See [Reading pages](#reading-pages).
- Each chapter folder has a `short_course/` folder (the chapter in one short lesson) and a `detailed_course/` folder (every full lesson, and the whole chapter in one PDF). In both, each lesson is there as Markdown (`4-1-….md`), as PDF (`4-1-….pdf`) and with a PDF for my own notes (`4-1b-notes_….pdf`, blank lined paper until I write in it).
- **Want to play with it?** Every chapter has an [interactive page](#interactive-pages) with sliders and animations.
- **New to statistics, or revising?** Start with the [short course](00_short_course/README.md): one short lesson per chapter with its fundamental concepts, key formulas and a quick check, 18 in all.

The videos and website belong to The Organic Chemistry Tutor, and *The StatQuest Illustrated Guide to Statistics* belongs to Josh Starmer. These notes are a personal study companion, not affiliated with or endorsed by either. See [References](Reference.md) for attribution and [Publication notes](PUBLICATION.md) for licensing considerations.

## A quick look

Some of the figures in these notes. Click a picture to open its lesson.

| [![A population of dots, a sample of 100 with 20 blue, and boxes for descriptive and inferential statements](01_introduction_to_statistics/figures/descriptive_vs_inferential.png)](01_introduction_to_statistics/detailed_course/1-2-descriptive_statistics_vs_inferential_statistics.md) | [![Bell curve of test scores with the eight empirical-rule regions and the 68, 95 and 99.7 percent brackets](08_normal_probability_distributions/figures/empirical_rule.png)](08_normal_probability_distributions/detailed_course/8-1-standard_normal_distributions.md) |
|---|---|
| **[Lesson 1.2: Descriptive Statistics vs Inferential Statistics](01_introduction_to_statistics/detailed_course/1-2-descriptive_statistics_vs_inferential_statistics.md)**<br>Describe the sample, then reason back to the whole population. | **[Lesson 8.1: Standard Normal Distributions](08_normal_probability_distributions/detailed_course/8-1-standard_normal_distributions.md)**<br>68, 95 and 99.7 percent of a normal distribution lie within 1, 2 and 3 standard deviations. |
| [![Three panels. 1: the gaps O − E for Monday to Friday are +3, −4, −6, −1 and +8, and they add up to 0. 2: after squaring and dividing by 20, the pieces 0.45, 0.80, 1.80, 0.05 and 3.20 add up to χ² = 6.30. 3: the χ² curve with df 4 has its average at 4, the critical value 9.49 cuts off the top 5%, and 6.3 falls below it, so we fail to reject H0](12_the_chi-square_distribution/figures/from_gaps_to_chi_square.png)](12_the_chi-square_distribution/detailed_course/12-1-the_chi_square_test.md) | [![Three panels. Left: a guessed line ŷ = 2x + 1 with red squares on the residuals, SSE = 5.18. Middle: the least squares line ŷ = 2.41x − 0.83, where the squares almost vanish, SSE = 0.17. Right: SSE plotted against the slope is a U-shape with its lowest point at m = 2.414](13_regression_and_correlation/figures/why_least_squares.png)](13_regression_and_correlation/detailed_course/13-1-the_least_squares_method.md) |
| **[Lesson 12.1: The Chi Square Test](12_the_chi-square_distribution/detailed_course/12-1-the_chi_square_test.md)**<br>From the gaps between observed and expected counts to one number, χ². | **[Lesson 13.1: The Least Squares Method](13_regression_and_correlation/detailed_course/13-1-the_least_squares_method.md)**<br>The best line is the one with the smallest total of squared errors. |
| [![Left: a 2-by-2 table of decisions against truth, with Type I error (α) in red, power in green, Type II error (β) in light orange. Right: two normal curves for the difference in sample means, blue centred at 0 if H0 is true and orange centred at 2 if the true difference is 2 minutes; dashed cutoffs at ±1.39; red tails of the blue curve are α, the light-orange part of the orange curve inside the cutoffs is β ≈ 0.19, and the green part beyond the cutoff is power ≈ 0.81](15_power_and_power_analysis/figures/power_two_curves.png)](15_power_and_power_analysis/detailed_course/15-1-what_is_statistical_power.md) | [![Three panels of the same 12 completion times for layouts A, B and C. Left: red sticks from each point to the grand mean 7, SS_T = 38. Middle: red bars from each group mean (5, 7, 9) to the grand mean, SS_B = 32. Right: red sticks from each point to its own group mean, SS_W = 6. An equals sign and a plus sign between the panels show 38 = 32 + 6](17_anova_and_ancova/figures/anova_sum_of_squares.png)](17_anova_and_ancova/detailed_course/17-1-one_way_anova_and_sums_of_squares.md) |
| **[Lesson 15.1: What Is Statistical Power?](15_power_and_power_analysis/detailed_course/15-1-what_is_statistical_power.md)**<br>Power: the chance that a study finds an effect that is really there. | **[Lesson 17.1: One-Way ANOVA and Sums of Squares](17_anova_and_ancova/detailed_course/17-1-one_way_anova_and_sums_of_squares.md)**<br>ANOVA splits the total variation into between groups and within groups. |

The [formula sheet](formula_sheet/00_febril/formula_sheet.pdf) has the formulas of all chapters, with a small sketch of what each one means. These are its first two pages. Click them to open the PDF.

[![The first two pages of the formula sheet: blue chapter bars, and cards with formulas, small sketches and lesson numbers](formula_sheet/00_febril/formula_sheet_preview.png)](formula_sheet/00_febril/formula_sheet.pdf)

## How each lesson is laid out

1. **The big picture**: why the topic matters and how it connects to earlier lessons, with a large illustrated figure.
2. **Goal** and **Formulas**: what you'll be able to do and the formulas you need.
3. **Example**: a worked example, step by step, with every calculation shown.
4. **Doing it in Excel**: the matching spreadsheet functions.
5. **Your turn** (Chapters 14–18): a practice problem with its answer.
6. **Key takeaways**.

Lesson numbers in the text (e.g. "Lesson 13.1") point to other notes, so you can jump back to a tool when you need it. Chapter 18 is a reference chapter for the maths and code behind Chapters 13–17.

## Lessons

### Chapter 1 - Introduction to Statistics

- **Short lesson:** [Chapter 1 in short](01_introduction_to_statistics/short_course/0-1-introduction_to_statistics.md)
- **Play with it:** [interactive page for Chapter 1](01_introduction_to_statistics/interactive/01_introduction_to_statistics.html)
- [Lesson 1.1 - Introduction to Statistics](01_introduction_to_statistics/detailed_course/1-1-introduction_to_statistics.md)
- [Lesson 1.2 - Descriptive Statistics vs Inferential Statistics](01_introduction_to_statistics/detailed_course/1-2-descriptive_statistics_vs_inferential_statistics.md)
- [Lesson 1.3 - Quantitative vs Qualitative Data](01_introduction_to_statistics/detailed_course/1-3-quantitative_vs_qualitative_data.md)
- [Lesson 1.4 - Statistic Vs Parameter and Population vs Sample](01_introduction_to_statistics/detailed_course/1-4-statistic_vs_parameter_and_population_vs_sample.md)
- [Lesson 1.5 - Scales of Measurement](01_introduction_to_statistics/detailed_course/1-5-scales_of_measurement.md)

### Chapter 2 - Graphs and Tables

- **Short lesson:** [Chapter 2 in short](02_graphs_and_tables/short_course/0-2-graphs_and_tables.md)
- **Play with it:** [interactive page for Chapter 2](02_graphs_and_tables/interactive/02_graphs_and_tables.html)
- [Lesson 2.1 - How to Make a Simple Frequency Table](02_graphs_and_tables/detailed_course/2-1-how_to_make_a_simple_frequency_table.md)
- [Lesson 2.2 - Relative Frequency Distribution Table](02_graphs_and_tables/detailed_course/2-2-relative_frequency_distribution_table.md)
- [Lesson 2.3 - Cumulative Relative Frequency Table](02_graphs_and_tables/detailed_course/2-3-cumulative_relative_frequency_table.md)
- [Lesson 2.4 - Dot Plots and Frequency Tables](02_graphs_and_tables/detailed_course/2-4-dot_plots_and_frequency_tables.md)
- [Lesson 2.5 - Line Plots](02_graphs_and_tables/detailed_course/2-5-line_plots.md)
- [Lesson 2.6 - Stem and Leaf Plots](02_graphs_and_tables/detailed_course/2-6-stem_and_leaf_plots.md)
- [Lesson 2.7 - Side by Side Stem and Leaf Plots](02_graphs_and_tables/detailed_course/2-7-side_by_side_stem_and_leaf_plots.md)
- [Lesson 2.8 - How to Make a Histogram Using a Frequency Distribution Table](02_graphs_and_tables/detailed_course/2-8-how_to_make_a_histogram_using_a_frequency_distribution_table.md)
- [Lesson 2.9 - How to Make a Frequency Polygon](02_graphs_and_tables/detailed_course/2-9-how_to_make_a_frequency_polygon.md)

### Chapter 3 - Central Tendency

- **Short lesson:** [Chapter 3 in short](03_central_tendency/short_course/0-3-central_tendency.md)
- **Play with it:** [interactive page for Chapter 3](03_central_tendency/interactive/03_central_tendency.html)
- [Lesson 3.1 - Statistics Formulas and Equations](03_central_tendency/detailed_course/3-1-statistics_formulas_and_equations.md)
- [Lesson 3.2 - Mean, Median, Mode, and Range](03_central_tendency/detailed_course/3-2-mean_median_mode_and_range.md)
- [Lesson 3.3 - How to Calculate the Median Using a Formula](03_central_tendency/detailed_course/3-3-how_to_calculate_the_median_using_a_formula.md)
- [Lesson 3.4 - How to Calculate the Range, Midrange, and Coefficient of Range](03_central_tendency/detailed_course/3-4-how_to_calculate_the_range_midrange_and_coefficient_of_range.md)
- [Lesson 3.5 - How to Find the Missing Value Given the Mean](03_central_tendency/detailed_course/3-5-how_to_find_the_missing_value_given_the_mean.md)
- [Lesson 3.6 - How to Find the Weighted Mean](03_central_tendency/detailed_course/3-6-how_to_find_the_weighted_mean.md)
- [Lesson 3.7 - The Mean Formulas](03_central_tendency/detailed_course/3-7-the_mean_formulas.md)
- [Lesson 3.8 - Formulas of Statistics in Excel](03_central_tendency/detailed_course/3-8-formulas_of_statistics_in_excel.md)
- [Lesson 3.9 - Sample Mean and Population Mean](03_central_tendency/detailed_course/3-9-sample_mean_and_population_mean.md)
- [Lesson 3.10 - Averages and Uncertainty Calculations](03_central_tendency/detailed_course/3-10-averages_and_uncertainty_calculations.md)
- [Lesson 3.11 - How to Calculate the Standard Deviation](03_central_tendency/detailed_course/3-11-how_to_calculate_the_standard_deviation.md)
- [Lesson 3.12 - Standard Deviation and Coefficient of Variation](03_central_tendency/detailed_course/3-12-standard_deviation_and_coefficient_of_variation.md)
- [Lesson 3.13 - How to Calculate Variance](03_central_tendency/detailed_course/3-13-how_to_calculate_variance.md)
- [Lesson 3.14 - Mean, Median, and Mode of Grouped Data](03_central_tendency/detailed_course/3-14-mean_median_and_mode_of_grouped_data.md)
- [Lesson 3.15 - Standard Deviation of Grouped Data](03_central_tendency/detailed_course/3-15-standard_deviation_of_grouped_data.md)
- [Lesson 3.16 - How to Calculate the Median of Grouped Data](03_central_tendency/detailed_course/3-16-how_to_calculate_the_median_of_grouped_data.md)
- [Lesson 3.17 - How to Calculate the Mode of Grouped Data](03_central_tendency/detailed_course/3-17-how_to_calculate_the_mode_of_grouped_data.md)
- [Lesson 3.18 - Mean Absolute Deviation](03_central_tendency/detailed_course/3-18-mean_absolute_deviation.md)
- [Lesson 3.19 - How to Calculate the Average Deviation](03_central_tendency/detailed_course/3-19-how_to_calculate_the_average_deviation.md)

### Chapter 4 - Measures of Position

- **Short lesson:** [Chapter 4 in short](04_measures_of_position/short_course/0-4-measures_of_position.md)
- **Play with it:** [interactive page for Chapter 4](04_measures_of_position/interactive/04_measures_of_position.html)
- [Lesson 4.1 - Quartiles, Deciles, and Percentiles](04_measures_of_position/detailed_course/4-1-quartiles_deciles_and_percentiles.md)
- [Lesson 4.2 - How to Find the Interquartile Range](04_measures_of_position/detailed_course/4-2-how_to_find_the_interquartile_range.md)
- [Lesson 4.3 - The Coefficient of Quartile Deviation](04_measures_of_position/detailed_course/4-3-the_coefficient_of_quartile_deviation.md)
- [Lesson 4.4 - How to Make Box and Whisker Plots](04_measures_of_position/detailed_course/4-4-how_to_make_box_and_whisker_plots.md)
- [Lesson 4.5 - Skewness with Box Plots](04_measures_of_position/detailed_course/4-5-skewness_with_box_plots.md)

### Chapter 5 - Introduction to Probability

- **Short lesson:** [Chapter 5 in short](05_introduction_to_probability/short_course/0-5-introduction_to_probability.md)
- **Play with it:** [interactive page for Chapter 5](05_introduction_to_probability/interactive/05_introduction_to_probability.html)
- [Lesson 5.1 - Introduction to Probability](05_introduction_to_probability/detailed_course/5-1-introduction_to_probability.md)
- [Lesson 5.2 - Probability Formulas](05_introduction_to_probability/detailed_course/5-2-probability_formulas.md)
- [Lesson 5.3 - Probability of Complementary Events](05_introduction_to_probability/detailed_course/5-3-probability_of_complementary_events.md)
- [Lesson 5.4 - Conditional Probability with Venn Diagrams and Contingency Tables](05_introduction_to_probability/detailed_course/5-4-conditional_probability_with_venn_diagrams_and_contingency_tables.md)
- [Lesson 5.5 - Probability of Independent and Dependent Events](05_introduction_to_probability/detailed_course/5-5-probability_of_independent_and_dependent_events.md)
- [Lesson 5.6 - Probability of Mutually Exclusive Events with Venn Diagrams](05_introduction_to_probability/detailed_course/5-6-probability_of_mutually_exclusive_events_with_venn_diagrams.md)
- [Lesson 5.7 - Addition Rule and Multiplication Rule](05_introduction_to_probability/detailed_course/5-7-addition_rule_and_multiplication_rule.md)
- [Lesson 5.8 - Compound Probability of Independent Events](05_introduction_to_probability/detailed_course/5-8-compound_probability_of_independent_events.md)
- [Lesson 5.9 - How to Calculate the Expected Value](05_introduction_to_probability/detailed_course/5-9-how_to_calculate_the_expected_value.md)
- [Lesson 5.10 - Probability Tree Diagrams](05_introduction_to_probability/detailed_course/5-10-probability_tree_diagrams.md)
- [Lesson 5.11 - Bayes Theorem of Probability with Tree Diagrams](05_introduction_to_probability/detailed_course/5-11-bayes_theorem_of_probability_with_tree_diagrams.md)

### Chapter 6 - Discrete Probability Distributions

- **Short lesson:** [Chapter 6 in short](06_discrete_probability_distributions/short_course/0-6-discrete_probability_distributions.md)
- **Play with it:** [interactive page for Chapter 6](06_discrete_probability_distributions/interactive/06_discrete_probability_distributions.html)
- [Lesson 6.1 - Probability Distribution Formulas](06_discrete_probability_distributions/detailed_course/6-1-probability_distribution_formulas.md)
- [Lesson 6.2 - Finding the Probability of a Binomial Distribution](06_discrete_probability_distributions/detailed_course/6-2-finding_the_probability_of_a_binomial_distribution.md)
- [Lesson 6.3 - The Geometric Distribution](06_discrete_probability_distributions/detailed_course/6-3-the_geometric_distribution.md)
- [Lesson 6.4 - The Poisson Distribution](06_discrete_probability_distributions/detailed_course/6-4-the_poisson_distribution.md)
- [Lesson 6.5 - Continuous vs Discrete Data](06_discrete_probability_distributions/detailed_course/6-5-continuous_vs_discrete_data.md)

### Chapter 7 - Continuous Distributions

- **Short lesson:** [Chapter 7 in short](07_continuous_distributions/short_course/0-7-continuous_distributions.md)
- **Play with it:** [interactive page for Chapter 7](07_continuous_distributions/interactive/07_continuous_distributions.html)
- [Lesson 7.1 - Continuous Probability Distributions](07_continuous_distributions/detailed_course/7-1-continuous_probability_distributions.md)
- [Lesson 7.2 - Cumulative Distribution Functions and Probability Density Functions](07_continuous_distributions/detailed_course/7-2-cumulative_distribution_functions_and_probability_density_functions.md)
- [Lesson 7.3 - Probability of a Uniform Distribution](07_continuous_distributions/detailed_course/7-3-probability_of_a_uniform_distribution.md)
- [Lesson 7.4 - Probability of an Exponential Distribution](07_continuous_distributions/detailed_course/7-4-probability_of_an_exponential_distribution.md)

### Chapter 8 - Normal Probability Distributions

- **Short lesson:** [Chapter 8 in short](08_normal_probability_distributions/short_course/0-8-normal_probability_distributions.md)
- **Play with it:** [interactive page for Chapter 8](08_normal_probability_distributions/interactive/08_normal_probability_distributions.html)
- [Lesson 8.1 - Standard Normal Distributions](08_normal_probability_distributions/detailed_course/8-1-standard_normal_distributions.md)
- [Lesson 8.2 - Standard Normal Distribution with Calculus](08_normal_probability_distributions/detailed_course/8-2-standard_normal_distribution_with_calculus.md)
- [Lesson 8.3 - Law of Large Numbers](08_normal_probability_distributions/detailed_course/8-3-law_of_large_numbers.md)
- [Lesson 8.4 - The Central Limit Theorem](08_normal_probability_distributions/detailed_course/8-4-the_central_limit_theorem.md)
- [Lesson 8.5 - The Standard Error of the Mean](08_normal_probability_distributions/detailed_course/8-5-the_standard_error_of_the_mean.md)

### Chapter 9 - Confidence Intervals

- **Short lesson:** [Chapter 9 in short](09_confidence_intervals/short_course/0-9-confidence_intervals.md)
- **Play with it:** [interactive page for Chapter 9](09_confidence_intervals/interactive/09_confidence_intervals.html)
- [Lesson 9.1 - Z-Scores, Confidence Intervals, and Margin of Error](09_confidence_intervals/detailed_course/9-1-z_scores_confidence_intervals_and_margin_of_error.md)
- [Lesson 9.2 - How to Find the Z-score Given the Confidence Intervals](09_confidence_intervals/detailed_course/9-2-how_to_find_the_z_score_given_the_confidence_intervals.md)
- [Lesson 9.3 - Student's T-Distribution](09_confidence_intervals/detailed_course/9-3-students_t_distribution.md)
- [Lesson 9.4 - Finding a Confidence Interval of a Population Proportion](09_confidence_intervals/detailed_course/9-4-finding_a_confidence_interval_of_a_population_proportion.md)
- [Lesson 9.5 - How to Calculate the Sample Size](09_confidence_intervals/detailed_course/9-5-how_to_calculate_the_sample_size.md)
- [Lesson 9.6 - Chebyshev's Theorem](09_confidence_intervals/detailed_course/9-6-chebyshevs_theorem.md)

### Chapter 10 - Hypothesis Testing - 1 Sample

- **Short lesson:** [Chapter 10 in short](10_hypothesis_testing-1_sample/short_course/0-10-hypothesis_testing_1_sample.md)
- **Play with it:** [interactive page for Chapter 10](10_hypothesis_testing-1_sample/interactive/10_hypothesis_testing-1_sample.html)
- [Lesson 10.1 - Hypothesis Testing - Null and Alternative Hypotheses](10_hypothesis_testing-1_sample/detailed_course/10-1-hypothesis_testing_null_and_alternative_hypotheses.md)
- [Lesson 10.2 - How to Identify Type I and Type II Errors](10_hypothesis_testing-1_sample/detailed_course/10-2-how_to_identify_type_i_and_type_ii_errors.md)
- [Lesson 10.3 - One Tailed and Two Tailed Tests](10_hypothesis_testing-1_sample/detailed_course/10-3-one_tailed_and_two_tailed_tests.md)
- [Lesson 10.4 - Test Statistic for Means and Population Proportions](10_hypothesis_testing-1_sample/detailed_course/10-4-test_statistic_for_means_and_population_proportions.md)
- [Lesson 10.5 - Hypothesis Testing Problems - Z Test and T Statistics](10_hypothesis_testing-1_sample/detailed_course/10-5-hypothesis_testing_problems_z_test_and_t_statistics.md)
- [Lesson 10.6 - P-Value Method for Hypothesis Testing](10_hypothesis_testing-1_sample/detailed_course/10-6-p_value_method_for_hypothesis_testing.md)
- [Lesson 10.7 - Hypothesis Testing - Solving Problems with Proportions](10_hypothesis_testing-1_sample/detailed_course/10-7-hypothesis_testing_solving_problems_with_proportions.md)

### Chapter 11 - Hypothesis Testing - 2 Samples

- **Short lesson:** [Chapter 11 in short](11_hypothesis_testing-2_samples/short_course/0-11-hypothesis_testing_2_samples.md)
- **Play with it:** [interactive page for Chapter 11](11_hypothesis_testing-2_samples/interactive/11_hypothesis_testing-2_samples.html)
- [Lesson 11.1 - Hypothesis Testing - Difference of Two Means](11_hypothesis_testing-2_samples/detailed_course/11-1-hypothesis_testing_difference_of_two_means.md)
- [Lesson 11.2 - How to Find Cohen's D to Determine the Effect Size](11_hypothesis_testing-2_samples/detailed_course/11-2-how_to_find_cohens_d_to_determine_the_effect_size.md)
- [Lesson 11.3 - Hypothesis Testing with Two Proportions](11_hypothesis_testing-2_samples/detailed_course/11-3-hypothesis_testing_with_two_proportions.md)
- [Lesson 11.4 - Matched or Paired Samples](11_hypothesis_testing-2_samples/detailed_course/11-4-matched_or_paired_samples.md)

### Chapter 12 - The Chi-Square Distribution

- **Short lesson:** [Chapter 12 in short](12_the_chi-square_distribution/short_course/0-12-the_chi_square_distribution.md)
- **Play with it:** [interactive page for Chapter 12](12_the_chi-square_distribution/interactive/12_the_chi-square_distribution.html)
- [Lesson 12.1 - The Chi Square Test](12_the_chi-square_distribution/detailed_course/12-1-the_chi_square_test.md)
- [Lesson 12.2 - The Chi Square Distribution Test of a Single Standard Deviation](12_the_chi-square_distribution/detailed_course/12-2-the_chi_square_distribution_test_of_a_single_standard_deviation.md)
- [Lesson 12.3 - Tests of Independence Using Chi-Square Distribution](12_the_chi-square_distribution/detailed_course/12-3-tests_of_independence_using_chi_square_distribution.md)

### Chapter 13 - Regression & Correlation

- **Short lesson:** [Chapter 13 in short](13_regression_and_correlation/short_course/0-13-regression_and_correlation.md)
- **Play with it:** [interactive page for Chapter 13](13_regression_and_correlation/interactive/13_regression_and_correlation.html)
- [Lesson 13.1 - The Least Squares Method](13_regression_and_correlation/detailed_course/13-1-the_least_squares_method.md)
- [Lesson 13.2 - How to Calculate the Covariance](13_regression_and_correlation/detailed_course/13-2-how_to_calculate_the_covariance.md)
- [Lesson 13.3 - Correlation Coefficient](13_regression_and_correlation/detailed_course/13-3-correlation_coefficient.md)
- [Lesson 13.4 - Calculating the Correlation Coefficient Using the Covariance Formula](13_regression_and_correlation/detailed_course/13-4-calculating_the_correlation_coefficient_using_the_covariance_formula.md)

### Chapter 14 - Multiple Regression

- **Short lesson:** [Chapter 14 in short](14_multiple_regression/short_course/0-14-multiple_regression.md)
- **Play with it:** [interactive page for Chapter 14](14_multiple_regression/interactive/14_multiple_regression.html)
- [Lesson 14.1 - Introduction to Multiple Regression](14_multiple_regression/detailed_course/14-1-introduction_to_multiple_regression.md)
- [Lesson 14.2 - Dummy Variables for Categories](14_multiple_regression/detailed_course/14-2-dummy_variables_for_categories.md)
- [Lesson 14.3 - Adjustment and Interaction Terms](14_multiple_regression/detailed_course/14-3-adjustment_and_interaction_terms.md)
- [Lesson 14.4 - Comparing Nested Models with the F-Test](14_multiple_regression/detailed_course/14-4-comparing_nested_models_with_the_f_test.md)
- [Lesson 14.5 - R², Adjusted R², and Overfitting](14_multiple_regression/detailed_course/14-5-r_squared_adjusted_r_squared_and_overfitting.md)
- [Lesson 14.6 - Multicollinearity and the VIF](14_multiple_regression/detailed_course/14-6-multicollinearity_and_vif.md)

### Chapter 15 - Power and Power Analysis

- **Short lesson:** [Chapter 15 in short](15_power_and_power_analysis/short_course/0-15-power_and_power_analysis.md)
- **Play with it:** [interactive page for Chapter 15](15_power_and_power_analysis/interactive/15_power_and_power_analysis.html)
- [Lesson 15.1 - What Is Statistical Power?](15_power_and_power_analysis/detailed_course/15-1-what_is_statistical_power.md)
- [Lesson 15.2 - Effect Size for Planning](15_power_and_power_analysis/detailed_course/15-2-effect_size_for_planning.md)
- [Lesson 15.3 - What Affects Power?](15_power_and_power_analysis/detailed_course/15-3-what_affects_power.md)
- [Lesson 15.4 - Sample Size for Comparing Two Means](15_power_and_power_analysis/detailed_course/15-4-sample_size_for_comparing_two_means.md)
- [Lesson 15.5 - Checking Power by Simulation (and Power Mistakes)](15_power_and_power_analysis/detailed_course/15-5-checking_power_by_simulation.md)

### Chapter 16 - P-Value Pitfalls and Multiple Testing

- **Short lesson:** [Chapter 16 in short](16_p_value_pitfalls/short_course/0-16-p_value_pitfalls.md)
- **Play with it:** [interactive page for Chapter 16](16_p_value_pitfalls/interactive/16_p_value_pitfalls.html)
- [Lesson 16.1 - The Multiple Testing Problem](16_p_value_pitfalls/detailed_course/16-1-the_multiple_testing_problem.md)
- [Lesson 16.2 - FWER and FDR: Two Ways to Count Mistakes](16_p_value_pitfalls/detailed_course/16-2-fwer_and_fdr.md)
- [Lesson 16.3 - Bonferroni and Holm Corrections](16_p_value_pitfalls/detailed_course/16-3-bonferroni_and_holm_corrections.md)
- [Lesson 16.4 - The Benjamini–Hochberg Procedure (FDR)](16_p_value_pitfalls/detailed_course/16-4-benjamini_hochberg_false_discovery_rate.md)
- [Lesson 16.5 - Selection, Optional Stopping, and the Winner's Curse](16_p_value_pitfalls/detailed_course/16-5-selection_optional_stopping_and_the_winners_curse.md)

### Chapter 17 - ANOVA and ANCOVA

- **Short lesson:** [Chapter 17 in short](17_anova_and_ancova/short_course/0-17-anova_and_ancova.md)
- **Play with it:** [interactive page for Chapter 17](17_anova_and_ancova/interactive/17_anova_and_ancova.html)
- [Lesson 17.1 - One-Way ANOVA and Sums of Squares](17_anova_and_ancova/detailed_course/17-1-one_way_anova_and_sums_of_squares.md)
- [Lesson 17.2 - The ANOVA Table and Effect Size](17_anova_and_ancova/detailed_course/17-2-the_anova_table_and_effect_size.md)
- [Lesson 17.3 - Post-Hoc Comparisons: Which Groups Differ?](17_anova_and_ancova/detailed_course/17-3-post_hoc_comparisons.md)
- [Lesson 17.4 - ANCOVA: Adjusting for a Covariate](17_anova_and_ancova/detailed_course/17-4-ancova_adjusting_for_a_covariate.md)
- [Lesson 17.5 - ANCOVA Assumptions and Interactions](17_anova_and_ancova/detailed_course/17-5-ancova_assumptions_and_interactions.md)

### Chapter 18 - Mathematical and Python Prerequisites

- **Short lesson:** [Chapter 18 in short](18_prerequisites/short_course/0-18-prerequisites.md)
- **Play with it:** [interactive page for Chapter 18](18_prerequisites/interactive/18_prerequisites.html)
- [Lesson 18.1 - Sums, Products, and Logarithms](18_prerequisites/detailed_course/18-1-sums_products_and_logarithms.md)
- [Lesson 18.2 - Probability Rules and Bayes' Theorem](18_prerequisites/detailed_course/18-2-probability_rules_and_bayes_theorem.md)
- [Lesson 18.3 - Expectation, Variance, and Covariance](18_prerequisites/detailed_course/18-3-expectation_variance_and_covariance.md)
- [Lesson 18.4 - The Law of Large Numbers and the Central Limit Theorem](18_prerequisites/detailed_course/18-4-law_of_large_numbers_and_central_limit_theorem.md)
- [Lesson 18.5 - Derivatives and the Chain Rule](18_prerequisites/detailed_course/18-5-derivatives_and_the_chain_rule.md)
- [Lesson 18.6 - Deriving the Least Squares Line](18_prerequisites/detailed_course/18-6-deriving_the_least_squares_line.md)
- [Lesson 18.7 - Matrix Notation and R²](18_prerequisites/detailed_course/18-7-matrix_notation_and_r_squared.md)
- [Lesson 18.8 - Arrays and Reproducible Experiments in Python](18_prerequisites/detailed_course/18-8-arrays_and_reproducible_experiments.md)

## Reading pages

[index.html](index.html) is the start page. Every chapter has one page, e.g. [01_introduction_to_statistics.html](01_introduction_to_statistics/01_introduction_to_statistics.html), with the short course, the detailed course and the interactive page in tabs.

- **Two checkboxes, *Read* and *Understood*,** stand beside every chapter, lesson, section and point. Ticking a lesson ticks everything in it, and a lesson is ticked by itself when all its parts are.
- The start page shows a progress bar for every chapter and a button to continue where you stopped.
- **The ticks are kept by your browser**, not in the files, so always use the same browser. Use *Save ticks to a file* on the start page now and then, because clearing the browser data removes them. *Load ticks from a file* brings them back.
- If a part is rewritten after you ticked it, the tick stays and the part shows *Changed since you ticked it*.
- *Open in PDF app* and *My handwritten notes* work on Windows after a one-time setup: run `powershell -ExecutionPolicy Bypass -File scripts/interactive/enable_open_in_app.ps1` in this folder. It registers a link type (`statistics-notes:`) for your user account that opens only the PDFs of these notes. Add `-Remove` to undo it.
- The pages need no internet and no installation. (GitHub itself only shows the source code of an HTML file.)

## Interactive pages

Each chapter has one HTML page with a small set of cards. Every card shows one idea as a live graph with its own sliders.

- Move a slider: the graph, the formula and the numbers change together.
- Press **Play** to animate, and drag the graph where a hint says so.
- Press **Step by step** under a lesson title to go to its worked solutions. The equation comes first, then every button press shows one more step. Not every lesson has them.
- Where a card has a data box, type your own numbers to see the result for your data.
- The start-up values usually match the worked example of the lesson.
- **Previous** and **Next** go to the neighbouring chapter.
- The buttons at the top and bottom of a page are for the **short course** lesson of the chapter. The buttons under each lesson title are for that **full lesson**.
- **View PDF here** shows the PDF beside the sliders. **Open in PDF app** opens it in your default PDF app.
- **Open notes** opens your own notes in the PDF app, e.g. `short_course/0-9b-notes_confidence_intervals.pdf` at the top and `detailed_course/9-1b-notes_z_scores_confidence_intervals_and_margin_of_error.pdf` under Lesson 9.1. They start as blank lined paper (`scripts/interactive/notes_template.pdf`). If one is missing, the button makes it; an existing file is never overwritten.
- *Open in PDF app* and *Open notes* work on Windows after a one-time setup, because a browser may not start other programs by itself. Run `powershell -ExecutionPolicy Bypass -File scripts/interactive/enable_open_in_app.ps1` in this folder. It registers a link type for your user account that opens only the PDFs of these notes and makes new notes files. Add `-Remove` to undo it. In Chrome or Edge, tick *Always allow* the first time, and it will not ask again. In the browser inside VS Code, right-click the button and choose *Open Link in External Browser*.
- The pages need no internet and no installation. Download or clone the repository and open the `.html` file in a browser. (GitHub itself only shows the source code of an HTML file.)

## Formula sheet

- [Formula sheet (PDF)](formula_sheet/00_febril/formula_sheet.pdf) · [HTML](formula_sheet/00_febril/formula_sheet.html): every formula from Chapters 1–18, each with a small sketch of what it means, plus a "Which formula do I need?" table.

## Rebuilding figures and PDFs

The figures for Chapters 14–18 are drawn by one script per chapter. With Python 3.12 and the packages in [requirements.txt](requirements.txt):

```bash
python -m pip install -r requirements.txt
python 14_multiple_regression/figures/make_figures.py
```

Each script writes PNG files (used in the notes) and SVG files (for sharp scaling) next to itself. Random examples use fixed seeds, so the numbers quoted in the lessons come out the same.

Other tools (they need Perl and Google Chrome, and an internet connection for the maths fonts):

- `perl formula_sheet/00_febril/make_formula_sheet.pl` rebuilds the formula sheet HTML and PDF. `python scripts/formula_sheet_preview.py` then redraws its picture in this README.
- `python scripts/reader/build_reader.py` rebuilds the reading pages from the lessons in a few seconds. Run it after changing a lesson. It needs only Python. The formulas are drawn by [KaTeX](scripts/reader/katex/LICENSE) (MIT licence), which is included.
- `perl scripts/export_markdown.pl` exports every lesson to a PDF beside it. Add a folder name, e.g. `perl scripts/export_markdown.pl 14_multiple_regression`, for one chapter.
- **The lesson PDFs are clean copies.** If you draw on one and export that lesson again, the version with your notes is first copied to `my_annotated_pdfs/`. The notes files (`...b-notes_...pdf`) are never touched. `perl scripts/export_markdown.pl --carry` moves the notes onto the new PDF instead, with `scripts/carry_annotations.py` (needs Python with PyMuPDF).
- `python scripts/interactive/build.py` rebuilds the interactive pages from each chapter's `interactive/chapter.js` and the shared `scripts/interactive/lab.js`, `stats.js` and `lab.css`. Add a chapter number, e.g. `09`, for one chapter. It needs neither Chrome nor a connection.
- `python scripts/interactive/build_steps.py` collects the step-by-step solutions from the lessons into each chapter's `interactive/steps.json`. Run it after changing a solution, then run `build.py`. It needs Chrome and an internet connection.
- `python scripts/check_links.py` checks that every local link and image in the notes exists. GitHub Actions runs it, together with the figure scripts, on every push.

## Archived chapters

An earlier version of this repository was a set of single-file chapters with Jupyter notebooks. The chapters whose topics are now covered by Chapters 1–13 (introduction, fundamentals, histograms, probability models, hypothesis testing, p-values and intervals, simple regression, t-tests) are kept unchanged in [old_chapters/](old_chapters/README.md) for reference.

## Statistical conventions used throughout

- A p-value is a tail probability under a specified null model, not the probability that the null hypothesis is true.
- Confidence levels describe repeated-sampling coverage. Report effect sizes and intervals, not only decisions.
- SD describes variation in observations. SE describes variation in an estimate.
- A density height is not a probability. Probability is area.
- Inference, prediction and causality ask different questions. Assumptions and study design matter for each.
- Model comparisons use the same observations, explicit parameter counts and appropriate variance assumptions.
