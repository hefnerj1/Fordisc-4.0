# FORDISC changelog

## 4.0.16

Recorded December 21, 2026.

### Analysis

- Built-in analyses and Import Dataset now calculate Shape as 100 times each measurement divided by the individual’s geometric mean, following FORDISC 3. Shape Stepwise recalculates the geometric mean using the measurements retained for the final fit. Rerunning an earlier Shape case can change its results. Saved results retain their original values.

### Reference data

- International Crania includes 15 Korean female and 28 Korean male reference records under East and Southeast Asia. This dataset revision, 1.3.0-beta.1, includes 2,888 records in 30 groups.

### Results and graphs

- Extended Results labels case, group mean, and reference canonical scores CV1, CV2, and so on. The canonical plots and corresponding tables use the same axis direction.
- The 2-D canonical plot fits the visible centroids and case marker when both population ellipses and reference points are turned off. Results shows ranked typicality as Typ. R when enabled.

### Accessibility and Help

- Low Vision mode adds larger type and stronger contrast in the interface. Help displays the full running version and links to the public release history.
- The Help acknowledgment now uses the heading Assistive AI disclosure.
