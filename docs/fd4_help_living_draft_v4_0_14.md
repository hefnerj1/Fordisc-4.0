# FORDISC 4.0 Help File

## 1. What FORDISC does

FORDISC is an interactive analytical program for comparing an unknown case with selected reference samples. The built-in analytical modules use cranial and postcranial measurements.

- **FDB** - forensic cranial classification using the Forensic Data Bank-style cranial groups.
- **Howells** - cranial analysis using Howells groups and the supported UTK comparison groups.
- **International Crania** - cranial classification using the International reference dataset. This module is available only with Fordisc Pro and Fordisc Institution access.
- **Postcranial** - two independently run analyses from one shared postcranial measurement record: Postcranial classification and Stature Estimation.

The **Import Dataset** tab lets users with full access compare groups from their own reference table and classify an unknown using the table's numeric variables.

FORDISC uses **discriminant function analysis (DFA)** when exactly two reference groups are retained and **canonical variate analysis (CVA)** when three or more groups are retained. Before the final group count is known, the interface uses the general term **classification analysis** or **DFA/CVA**.

FORDISC reports statistical similarity to the selected reference groups. A classification is not, by itself, an identification. Interpretation depends on measurement quality, selected measurements, selected groups, sample sizes, missing data, reference outliers, classification accuracy, posterior probabilities, typicality probabilities, and the biological and forensic context of the case.

## 2. Case-based workflow

One FORDISC 4.0 case can contain cranial and postcranial information and an imported reference dataset. FDB, Howells, International Crania, Postcranial, and Import Dataset retain their own measurement-use and group-selection states within the case. Older `.fd4case` files remain compatible.

The recommended sequence is:

1. Start a new case or open a saved case.
2. Enter measurements.
3. Select the measurements to use.
4. Select appropriate reference groups.
5. Review Analysis Options.
6. Run the analysis. On FDB and Howells Measurement Entry, the same **Run Analysis** action is available in the header and again below the measurement table so a long page does not require scrolling back to the top.
7. Review Results, Extended Results, and Graphs.
8. Record interpretation in Notes / Run Log.
9. Export the Case Report or the complete Run Log PDF needed for documentation.

### Case ID

The Case ID appears in the interface and exported reports. A concise identifier is recommended. Do not place unnecessary personally identifying information in the Case ID.

### New case

**New case** clears the active working case and opens the FDB module. Unsaved measurements, selections, notes, and results are lost.

### Save current case

**Save current case** downloads a `.fd4case` file containing the case information, measurements, module settings, notes, and Run Log. Each new Run Log entry preserves the full Results-page information and the inches/centimeters setting shown for that completed analysis. Export a finalized report separately when an immutable reporting record is required.

If an imported dataset is loaded, the saved case includes the full reference table, along with the import selections, unknown values, and saved results. Review the save notice before sharing the file.

### Open saved case

**Open saved case** restores a `.fd4case` file and normally opens the FDB module. If the case was saved from the imported dataset workspace and Import Dataset is available, FORDISC opens that workspace with the saved setup and any retained result. The built-in modules keep their saved variable and group selections.

### Open FD3 Case

Use **Open FD3 Case** for an individual legacy case. Compatible inputs include FD3-shaped ADT, DBF, CSV, and TXT files. FORDISC previews the restored Case ID, measurements, groups, readable comments, and suggested module before applying the case. To compare groups from a legacy reference table, export it as UTF-8 CSV or tab-delimited text and use **Import Dataset**.

Some comments from older FD3 files may not be recoverable automatically. Review Case Notes after opening an FD3 case.

### Open Demo Case

The Demo Cases demonstrate the workflow. They are not interpretive standards for unknown remains. Fordisc Demo does not include an International Crania server-owned test case.

## Import Dataset

Use **Import Dataset** to run DFA or CVA with your own reference table. The tab appears when you sign in with full access, including Fordisc Pro and Fordisc Institution, on a site that offers Import Dataset. The imported table and its unknown measurements form a separate workspace within the case. Select FDB, Howells, International Crania, or Postcranial at any time to return to that module's own measurements and reference data.

### Prepare the reference table

1. Save the table as UTF-8 CSV or tab-delimited text (TSV or TXT). Use one row per reference individual and a header row with unique, nonblank column names. Use the same units for a variable throughout the file and for the corresponding unknown measurement.
2. Select **Choose dataset**. Open **Edit selections** and verify the **Group column**. Select at least two reference groups and the numeric variables to compare. Rows with blank group labels are left out.
3. Verify the **Record ID column**. IDs must be nonblank and unique across the selected reference rows. Choose **Use data row numbers** if the table has no suitable ID column. Use the resulting IDs for record review and exclusions.

Blank cells, NA, N/A, and NaN count as missing. A measurement column must contain numeric values or those missing-value entries. A text entry such as a comment in a measurement column makes that column unavailable as a numeric variable. Review **Data preview** and **Edit selections** when the columns or groups differ from what you expect.

### Compare groups or enter an unknown

With **Classify an unknown** unchecked, **Run Analysis** compares the reference groups using the numeric columns checked in **Import Dataset**. The classification matrix describes the reference individuals. Two groups produce DFA and three or more produce CVA.

Select **Enter an unknown** to open **Measurement Entry**. Enter the values you have, or paste a spreadsheet row or column in the displayed order. Populated fields are selected automatically. Clear **Use** to exclude a value while keeping it in the case. The analysis fits the reference groups using the populated fields whose **Use** boxes are checked. For example, if Length and Width are checked and Height is blank, the model uses Length and Width. In **Analysis Options**, turn off **Classify an unknown** to return to a reference-only run.

Review the complete reference counts for the variables used. Each selected group needs at least two complete records, and the fit may need more records depending on the number of variables and how much independent information they contain. If the analysis reports insufficient or dependent data, review the indicated variables and groups. Use fewer variables where scientifically appropriate, or add suitable reference records. Large comparisons may also require fewer groups or a smaller Stepwise search.

### Set Analysis Options

- **None** uses the original values. **Log** uses 100 times the natural logarithm of each measurement. Nonpositive reference measurements count as missing when Log is selected.
- **Shape** divides each measurement by that individual's geometric mean and multiplies by 100, as in FORDISC 3. Shape needs at least two eligible measurements and three complete, positive reference records per selected group. Checked unknown measurements must be positive for Log and Shape.
- **Stepwise selection** requires at least four candidate variables. For an unknown, check **Use** for at least four populated fields. **Min** sets the requested starting subset size. **Max** caps how many variables the model may retain. For example, four checked candidates and **Max** of 2 allow a model with at most two retained variables. **Step** controls the improvement required to continue. If **Run Analysis** is blocked, read the message on screen or hover over the button. Choose **None** under Stepwise to fit a smaller set directly.
- Stepwise starts with reference records complete for the whole candidate set. Additional records may enter the final fit if they are complete for the retained variables. For **Shape**, the final model recalculates each individual's geometric mean from the retained variables. Every retained value must be positive.
- **LOO (Jackknife; 1, N-1)** scores each reference individual using a fit that leaves that individual out. When Stepwise is active, the result is labeled **Leave-one-out accuracy after variable selection**. The selected variables are fixed across those fits, so the accuracy estimate is conditional on the choice of variables made using the full selection sample. If the chosen variables do not support every holdout, review the model or choose **Resubstitution (N, N)** for a descriptive comparison using the same records for fitting and scoring.
- The **Outlier threshold** flags reference records for review. To omit a specific reference record, enter its ID on a separate line under **Exclude IDs** and rerun. **Nearest neighbors** controls how many reference individuals close to the unknown in discriminant-score space are shown.

### Review and save the analysis

Use **Results**, **Extended Results**, and **Graphs** to review the selected and retained variables, reference counts, classification matrix, and relationship to each group. An imported run reports the predicted group even if all typicality probabilities are low. The prediction identifies the best match among the selected groups. Use typicality and distance to assess how well the unknown fits those groups.

Rerun after changing the measurements, selections, or analysis settings. FORDISC marks the previous result out of date. **Notes / Run Log** retains the settings and results of each completed run. The **Case Report** includes the latest successful run for each imported reference source, alongside completed built-in analyses. Use **Export Run Log as PDF** to retain the full sequence of completed runs.

**Run Analysis** sends the selected reference rows and columns, record IDs, and any checked unknown values to FORDISC for calculation. **Save current case** downloads a local copy that includes the full imported table, including unselected rows and columns, along with case data and saved results. Remove unnecessary identifying information before importing and share the saved case only with people authorized to receive its contents. If Import Dataset is temporarily unavailable, FORDISC preserves the imported setup and runs in saved copies so you can reopen them where Import Dataset is available.

## 3. Measurement Entry

Measurement Entry uses abbreviation-first cards. The field label identifies the measurement code; the supporting label and acceptable range help with entry and review.

FDB, Howells, International Crania, and Postcranial show a compact **Reference Groups** panel above Measurement Entry. All cranial and Postcranial classification group selection is completed in that panel. On the Postcranial screen, the label changes with the selected group count because those selections control DFA or CVA but do not control stature estimation.

Measurements shared by FDB, Howells, and International Crania use one cranial case record. Entering a shared cranial value in one module makes it available in the others, while measurement-use and group selections remain independent by module. Postcranial values are stored in the same overall case. From that shared postcranial record, the user chooses either **Run Postcranial DFA/CVA** or **Estimate Stature**; one analysis is not a prerequisite for the other.

### Use all with Classify Case on

When **Classify Case** is checked, **Use all** selects all entered, eligible, non-calculated measurements. Blank measurements remain unselected so they do not produce case-input errors.

### Use all with Classify Case off

When **Classify Case** is unchecked, FORDISC performs a group-only analysis. In this mode, **Use all** selects all available eligible non-calculated measurements, even when the case fields are blank. No unknown case is classified and no case marker is shown on the graph.

In FDB, **Use all** selects the standard cranial measurements in either mode. To use mandibular measurements, select their **Use** boxes individually in the **Mandible** section. Mandibular-only and mixed cranial and mandibular analyses use the same reference-availability checks as other FDB comparisons.

### Use none and Clear data

**Use none** clears measurement-use selections without erasing entered values. **Clear data** erases the module's entered values; use it carefully.

### Calculated cranial values

FORDISC displays supported calculated cranial angles and related auxiliary values as read-only fields. In the standard FDB workflow, calculated and auxiliary variables are not automatically included in the default candidate pool.

## 4. Measurement range checking

When **Check for measurement error** is on, entered values are checked against the current FORDISC measurement ranges. The control is displayed prominently at the top of the **Core analysis** panel on the Options page and includes an explicit **On/Off** status. An out-of-range value may indicate a typographical error, a measurement problem, unusual preservation, pathology, deformation, trauma, or genuine biological variation.

An out-of-range warning does not prove that the value is wrong. Verify the landmark, technique, units, and data entry. If the value is valid but inappropriate for population-affinity analysis because it is affected by pathology, trauma, treatment, or taphonomy, exclude that measurement from the analysis and document the reason.

When measurement checking is intentionally bypassed, that setting is recorded in reports.

## 5. Measurement Checks symbols, colors, and importance columns

The Measurement Checks table follows the FD3 diagnostic rules. Each current-case value is compared separately with **every selected group's own mean and standard deviation**. FORDISC does not average the group means or standard deviations to create the check symbol. A sign is added only when the case crosses the same boundary for all selected groups; the original FD3 0.1-unit tolerance is retained.

- **+ or -** - the case value is higher or lower than all selected group means.
- **++ or --** - approximately one to two group standard deviations from all selected group means.
- **+++ or ---** - approximately two to three group standard deviations from all selected group means.
- **++++ or ----** - at least three group standard deviations from all selected group means.

FD3's strong-deviation color convention is retained:

- Values at least two standard deviations **high** are shown in bold blue.
- Values at least two standard deviations **low** are shown in bold red.

The plus/minus symbols remain visible so color is not the only cue. A colored value is an instruction to review the measurement, not an automatic declaration that it is erroneous.

The importance columns also use FD3 formulas:

- **DF Weights** are displayed only for an analysis with exactly two retained groups. FD4 reports the same raw Fisher coefficients used by FD3: the inverse pooled within-group variance-covariance matrix multiplied by the difference between the two group means. The first displayed group is oriented toward positive DF scores and the second toward negative scores. The weights are intentionally omitted from every table and report for analyses with three or more groups; multigroup interpretation uses canonical variates and canonical structure coefficients instead.
- **GS Imp % / Relative Group Importance** describes how strongly a measurement contributes to separation among the selected reference groups. For a two-group analysis it is based on the absolute product of the group-mean difference and discriminant-function weight. For a multigroup analysis it is based on squared canonical structure coefficients weighted by the corresponding displayed canonical eigenvalues. Values are normalized to total 100%.
- **CC Imp % / Relative Case Importance** describes how strongly a measurement contributes to the current case's pattern of separation from the selected groups. FD3 combines the measurement's group-separation importance with the difference between the case's maximum and mean absolute distances from the selected group means, then normalizes the values to total 100%.

Importance percentages are descriptive diagnostics. They do not independently establish that a measurement is biologically decisive, valid, or erroneous.

## 6. Reference data availability and sample-size advisories

A measurement may be valid but recorded for too few individuals in one or more selected reference groups. Standard cranial analyses apply the existing measurement-selection rules before checking reference availability. FDB first uses its standard measurement set, which does not include MOW. FDB, Howells, and International Crania then exclude measurements with fewer than nine recorded values in any selected group. These exclusions do not erase the entered measurements from the case.

The **Reference data availability** panel identifies excluded measurements and explains why each was excluded. For a completed analysis, use the final sample sizes shown in Results. When analysis cannot proceed, the panel also shows complete reference counts for each selected group, before Stepwise selection and automatic outlier filtering.

If analysis cannot proceed, the same panel shows the available measurement-specific details and usable group counts, with **Review Measurements** and **Review Groups** controls. Sometimes the combination of missing values limits the usable sample without a single measurement accounting for the problem. In that situation, review the selected measurement set and reference groups together. The advisory itself does not remove additional measurements or change group selections.

FORDISC may display a non-blocking sample-size advisory when the number of measurements is high relative to the smallest complete reference group. Review the cross-validated classification accuracy, determinant and covariance diagnostics, reference outliers, and case typicalities. Consider fewer measurements or a documented Stepwise analysis when appropriate.

The advisory does not automatically change the analysis.

## 7. Reference groups and world map

Reference groups define the comparison question. Begin with scientifically appropriate candidate groups; do not include or remove groups solely to force a preferred classification. Group selection is performed in the compact **Reference Groups** panel above Measurement Entry.

Common shortcuts include:

- **All Females**
- **All Males**
- **All Available Groups**
- **Clear groups**

### Howells Reference Group Map

The **Howells Reference Group Map** tab appears after Help for full-access users. It reproduces the complete Howells location map from the FORDISC 3 Help file. The optional **Howells Samples and Codes** directory lists the current FORDISC 4.0 Howells sample codes and documented source areas.

The current map intentionally represents only the Howells populations. FDB groups are not plotted because several FDB samples encompass broad or overlapping source regions rather than a single defensible map location. Map locations are geographic orientation only. They do not represent biological, social, or population boundaries and are not a substitute for a scientifically appropriate comparison question.

### FDB groups

FDB includes the currently supported forensic cranial groups. The group abbreviations in tables and reports use standard uppercase codes such as AF, AM, BF, BM, CHM, GTM, HF, HM, JF, JM, VM, WF, and WM.

### Howells groups

The Howells module includes the supported Howells samples plus the supported UTK comparison groups. Several measurements are not available in all Howells samples and may be removed before analysis.

### International Crania groups

International Crania includes the established international reference groups plus **Chinese Male**, **Vietnamese Male**, **Guatemalan Maya Male**, **Mexican Female**, **Mexican Male**, **Guatemalan Male**, **Korean Female**, and **Korean Male**. Measurement availability varies by group. In particular, the Vietnamese Male sample contains fewer of the 56 International measurements. Review the **Reference data availability** advisory and the usable group sample sizes for the measurements selected in a particular analysis.

The v1.2.0 reference release adds **Mexican Female**, **Mexican Male**, and **Guatemalan Male**. The Guatemalan Male and Guatemalan Maya Male samples remain distinct. The group totals shown at selection are not the complete-case counts for a particular analysis.

### Postcranial groups

Postcranial classification uses the supported postcranial reference groups selected in the compact Reference Groups panel. Exactly two retained groups produce DFA; three or more produce CVA. Stature reference selection is separate, and the selected classification groups do not filter the stature reference sample.

## 8. Analysis Options

### Classify Case

When checked, FORDISC classifies the current case using the entered selected measurements. When unchecked, FORDISC compares the selected reference groups without classifying an unknown. Blank selected case measurements are allowed in group-only mode.

### Classification Rate Estimation

- **LOO (Jackknife; 1, N-1)** removes each reference individual in turn, recalculates the classification functions, and classifies that omitted individual. It is the default and the preferred FORDISC estimate of classification performance.
- **Resubstitution (N, N)** classifies each reference individual with a function that included that individual. It is generally optimistic and is mainly useful for comparison, diagnostics, and FD3-style Turbo selection.

### Classify only if Typ. F exceeds the threshold

In the built-in classification modules, this option withholds the displayed predicted group when all Typ. F values are at or below the configured threshold. Review the complete relationship table when all typicalities are low. Import Dataset reports the best match among the selected groups and displays the available typicality values for interpretation.

### Transformations

- **None** uses the original measurements.
- **Log** uses natural-log transformed measurements, scaled for readable output.
- **Shape** divides each measurement by that individual's geometric mean and multiplies by 100. It needs at least two eligible measurements, with positive values in every measurement used to calculate the geometric mean. This follows the calculation in the archived FORDISC 3 source.

Transformations apply to DFA/CVA. Stature estimation always uses the original entered measurements.

With Stepwise set to **None**, the fitted model uses all supported selected measurements. With Stepwise active, the initial subsets use the Shape values calculated from the complete candidate set. Later forward additions use Shape values recalculated for each proposed subset. The final fit uses the retained measurements to calculate the geometric mean and includes reference records with complete, positive values on those measurements.

Results and the Case Report record the Shape method, the measurements used for normalization, and the number of fitted coordinates. Earlier FD4 Shape runs used centered natural logs. Saved results retain their original fitted values. Rerun an older case to compare its result under the FORDISC 3 method.

### Exclude IDs

Enter one reference ID per line to exclude specific reference individuals. Exclusions are reported in output. Excluding an outlier is an analytical decision; verify the record and rerun the analysis after exclusions.

### Outlier threshold

The displayed F-typicality threshold controls which reference individuals are flagged as outliers. FORDISC detects and reports these records but does not automatically remove them. After Stepwise selection, reference-outlier diagnostics are calculated from the **variables actually retained and used in the final DFA or CVA**, matching the final reference sample and dimensionality rather than the larger original candidate-variable pool.

### Viewing mode

Analysis Options offers four viewing modes with the same text sizes.

- **Standard** uses a light interface and Apricot-based graph colors.
- **Midnight** uses navy surfaces, soft-white text, and subdued borders.
- **Spectrum** uses graph colors, marker shapes, line styles, and histogram hatching to help distinguish groups.
- **Charcoal** uses charcoal surfaces, high-contrast text, and visible focus outlines.

Your browser saves the viewing preference. Printed reports use white page backgrounds and retain Spectrum's graph cues when that mode is selected.

Outlier detection follows the selected classification-rate setting: leave-one-out diagnostics omit the reference individual being evaluated, while resubstitution diagnostics use the full fitted reference sample. Excluding a flagged individual remains a documented analytical decision; FORDISC does not automate iterative removal.

## 9. Stepwise Variable Selection

Stepwise selection evaluates candidate subsets of the selected eligible measurements. It is useful when many measurements are available, when complete reference coverage is limited, or when a documented comparison of variable-selection methods is required. Stepwise output is not automatically superior to a carefully selected standard analysis.

At least four measurements must be selected before Stepwise can run.

### FD3-compatible selection cohort

The built-in reference modules use a fixed complete-case cohort during Stepwise variable selection. See **Import Dataset** for the imported-reference cohort, Shape, and leave-one-out details.

1. Candidate variables are ordered alphabetically, as in FD3.
2. The Stepwise selection cohort consists of reference individuals complete for **all original eligible candidate measurements**.
3. Every candidate subset is evaluated on that same fixed cohort. Competing candidates therefore do not gain or lose records simply because they contain different variables.
4. FORDISC selects the individuals complete on the retained variables for the final fit, so group sample sizes may increase. For **Shape**, it recalculates the geometric mean from those retained variables.

This distinction is especially important for Forward Mean % and Forward Minimum %, where changing the candidate cohort can change the retained variables.

### Min, Max, and Step

- **Min** is the minimum number of variables in the initial combinations. With **Shape**, FORDISC raises a minimum of one to two.
- **Max** is the maximum number retained.
- **Step** is the minimum improvement required before another variable is accepted.

A candidate must be strictly better than the incumbent and must meet the Step threshold. A tie does not replace the first-best candidate. A Step of zero forces the procedure toward Max using FD3-compatible behavior.

FD3 method defaults are:

- Forward Mean %: **0.005**
- Forward Minimum %: **0.005**
- Forward Wilks' Lambda: **0.002**
- Forward Cohen's Kappa: **0.001**

### Turbo

For percentage and Kappa methods, Turbo uses resubstitution during variable selection and then runs the final requested classification-rate estimate, normally LOO, with the retained variables. Turbo is faster but the selection criterion is based on the optimistic resubstitution results.

### Forward Mean %

Selects variables by mean group classification accuracy. Unweighted Mean gives each group equal influence; Weighted Mean gives larger groups more influence.

### Forward Minimum %

Selects variables to improve the lowest group classification percentage. It helps prevent a high overall rate from hiding very poor performance in one group.

### Forward Wilks' Lambda

Selects variables by reducing Wilks' Lambda, a multivariate within-group to total-variation criterion. Lower is better.

### Forward Cohen's Kappa

Selects variables by the configured FD3-style group Kappa criterion, which evaluates classification performance relative to prevalence/chance expectations.

### Recording Stepwise results

Reports and bench notes record the method, Min, Max, Step, Turbo setting, weighting, original candidate count, retained variables, and final classification result. Review both classification performance and case typicality.

## 10. Warnings, errors, and color legend

FORDISC uses color as a secondary cue; important conditions also have text labels or symbols.

- **Pale yellow warning cards** - review is advised, but the analysis may still be valid.
- **Red error cards** - the requested operation could not proceed.
- **Pale yellow reference-outlier rows** - the reference individual has an explicit outlier flag; the text flag is authoritative.
- **Bold typicality values** - probability is at least 0.01 but below 0.05.
- **Bold red typicality values** - probability is below 0.01.
- **Blue/red Measurement Checks values** - strong high/low deviations as explained above.
- **Graph colors and marker shapes** - identify reference groups only. They do not indicate rank, confidence, or statistical significance.
- **Black case marker or X** - identifies the current case when a case is classified.

## 11. Results

Results are the primary practitioner-facing summary.

Large tables scroll horizontally, with the first column remaining visible.

### Warnings and Checks

Review all warnings before interpreting the classification. The panel records sparse measurements, measurements removed before DFA/CVA, range warnings, case-representation warnings, classification safeguards, and detected reference outliers. Pale-yellow highlighting is reserved for an actual reference-outlier warning or flagged reference-outlier row. An ordinary Analysis Options entry such as **Outlier threshold** is a setting and is not itself an outlier warning.

### Classification Summary

The summary identifies the predicted group when not withheld, posterior probability, displayed typicalities, ranked position, and classification accuracy.

### Classification Matrix

The matrix shows how the reference groups classify among themselves using counts or percentages. The total line reports the chosen rate-estimation method. More groups and more difficult comparisons normally reduce classification accuracy.

### Multigroup Classification

The relationship table lists each group, D-squared distance, posterior probability, Typ. F, Typ. chi-square, and Typ. R with rank when enabled.

### Posterior probability

Posterior probabilities are relative probabilities under the assumption that the unknown belongs to one of the selected groups. They sum to one and can change substantially when the comparison set changes. A high posterior probability does not rescue a classification when the case is atypical of every group.

### Typ. F

Typ. F uses the Hawkins/F distribution form implemented in FD3 and accounts for D-squared, group sample size, number of variables, total sample size, and number of groups.

### Typ. chi-square

Typ. chi-square is based on D-squared and the chi-square distribution. It does not include the finite group-sample adjustment used by Typ. F and is commonly lower.

### Typ. R

Typ. R ranks the case D-squared against leave-one-out own-group D-squared values. FD3's legacy insertion rule uses a strict-greater comparison and one baseline array position. In FORDISC 4.0 this is reproduced as one plus the number of reference distances less than or equal to the case distance, capped at the group sample size. The denominator is the group sample size plus one.

This convention preserves the FD3 endpoints. A case farther from a group than every reference individual is reported as **1/(n+1)** rather than zero; for example, a group with 194 reference individuals displays approximately **0.005 (194/195)**.

## 12. Extended Results

Extended Results provide supporting statistical tables, including available combinations of:

Extended Results uses the same horizontal scrolling behavior for large tables.

- Group means and standard deviations
- Pooled within-group variance-covariance matrix
- Group variance-covariance matrices
- Pooled correlation matrix
- VCVM determinant and trace summaries
- Kullback homogeneity test
- Eigenvalues and proportions of variation
- Canonical structure coefficients
- Mahalanobis distance and significance matrices
- Reference individual classifications
- Reference outlier flags
- Nearest discriminant neighbors for two-group DFA or nearest canonical neighbors for multigroup CVA
- Jackknifed VCVM output
- Stepwise selection log and selection-sample information
- All stature equations

The displayed multigroup eigenvalues use the FD3 equal-prior group-centroid normalization. The displayed percentages of total canonical variation are unchanged.

## 13. Graphs

Graphs are generated from the completed analysis and do not rerun the model.

### Two-group histogram

Two-group analysis displays a histogram of reference discriminant scores. The horizontal axis is **DF Score** and uses the same raw FD3 coefficient scale as the DF Weights table. The displayed score subtracts the midpoint between the two group mean scores, so the vertical line at zero is the sectioning point. The current case is shown with an X when Classify Case is on. Group-only analyses show the histogram without the case marker. Bin width can be adjusted.

### Multigroup canonical plot

Analyses with three or more groups display canonical variate axes labeled CV1, CV2, CV3, and so on. Axis labels include the percentage of total canonical variation. Numerical ticks, grid lines, group centroids, reference points, ellipses, and the case marker support interpretation.

Multiplying every score on a canonical axis by −1 gives the same statistical solution. **FD3 axis orientation** (**Reverse axes** for imported data) sets the direction of the multigroup graphs and the corresponding scores and structure coefficients in Extended Results. Distances, classifications, typicalities, and stored scores keep their original values.

**Show sex only** colors the reference points by recorded sex in FDB, Howells, and International Crania canonical plots. It is off by default. Female, Male, and Unspecified points have distinct colors and symbols, with a legend inside the plot. Missing or unrecognized sex values appear as Unspecified; sex is not inferred from group names. Point positions, axes, results, and the case marker remain unchanged. Population centroids, ellipses, and their labels keep their original population-based display. Group visibility continues to control which reference groups are shown.

The option applies to the live 2D and 3D canonical plots, the expanded view, and their individual SVG downloads. It resets for a new result. Older results without the required sex metadata must be rerun to enable it. Two-group histograms and other graph types keep their existing display. Run Log and Case Report snapshots retain their population-based graphics.

### Ternary plot

The ternary plot is available when the analysis was fitted to exactly three reference groups, all three are visible, and posterior probabilities are available. A point near a corner has a high posterior probability for that group.

### Dendrogram

The dendrogram summarizes group relationships from pairwise Mahalanobis distances. It is a descriptive view of the selected groups and variables.

### 3D canonical plot

When at least three canonical axes are available, the 3D plot shows reference scores, centroids, and the case in CV1-CV2-CV3 space. Rotation changes only the view. Use the Rotate and Zoom buttons for keyboard or single-click control; pointer drag and wheel controls remain available.

### Stature graphs

The selected-equation graph shows reference points, the fitted regression line, prediction interval, and case. The supplemental interval plot compares available stature estimates and intervals. Both graphs use the stature display units selected in Analysis Options or, for Fordisc Student, in the Postcranial stature settings.

### Expand and export

Use **Expand plot** for a larger view. Graph snapshots in reports and supported downloads use the same CV/DF labels and calibrated axes.

## 14. Postcranial classification and stature

Postcranial Measurement Entry presents measurements in a compact horizontal anatomical layout. One shared postcranial measurement record supports two **separate** analyses. The screen and header provide independent actions for **Run Postcranial DFA** with exactly two groups, **Run Postcranial CVA** with three or more groups, and **Estimate Stature**. The readiness line reports whether each operation can run.

Stature may be calculated directly from the checked, entered postcranial measurements and the selected stature reference settings. A Postcranial classification analysis does not need to be run first. If a current Postcranial classification result exists, its top classified group may be used as an optional stature-group shortcut; otherwise choose **Any** or a manual stature group.

### Postcranial DFA/CVA

Postcranial DFA/CVA follows the same variable, group, classification-rate, Stepwise, outlier, probability, and reporting principles as cranial classification. The compact **Reference Groups** panel controls only this analysis.

Running Postcranial DFA/CVA does not automatically run stature estimation. Conversely, running stature estimation does not calculate a classification matrix, posterior probabilities, typicality probabilities, reference outliers, or other classification output.

### Stature estimation

Select **Estimate Stature** to calculate stature without running DFA or CVA. Stature uses the original entered measurements and its own reference source, group mode, prediction interval, birth-year limits, missing-birth-year setting, maximum measurements per equation, sort order, and display units.

The stature-group choices are independent of the classification comparison groups:

- **Any** is the default and does not require a previous classification analysis.
- **Manual group** offers BF, BM, WF, and WM for **19th C CStats** (Terry). **Trotter MStats** offers BM and WM, and **20th C FStats** offers BF, BM, WF, WM, and HM. **Any** is available for all three sources. When you change the reference source or open a saved case, a manual group that is unavailable for that source resets to **Any**.
- **Current top Postcranial classification group** is available only when a classification analysis has been run with the current postcranial measurements, checked variables, groups, and settings. If the current top group is unavailable in the selected stature reference, FORDISC uses **Any** and reports that resolution.

As in FORDISC 3, stature considers only the checked, entered stature-compatible length or height variables: CALCXL, CLAXLN, FEMBLN, FEMXLN, FIBXLN, HUMXLN, INNOHT, RADXLN, SACAHT, SCAPHT, TIBXLN, ULNXLN, and ULNPHL. Other checked postcranial measurements remain available to DFA/CVA but are not submitted to the stature regression generator.

Classification group selection, Stepwise selection, transformations, reference-outlier exclusions, and classification results do not alter the stature reference pool. The stature reference source and stature group controls determine that pool independently.

The **Stature units** setting defaults to **Inches** for continuity with FORDISC 3. Select **Centimeters** to convert stature estimates, prediction intervals, equation coefficients, graphs, and report tables for display. The conversion uses 1 inch = 2.54 centimeters and does not change the reference data, equation selection, classification, point-estimate calculation, ranking, or other analytical results. The summed bone-measurement value remains in its original measurement units. Fordisc Student users can make the same choice in the Postcranial Stature settings on Measurement Entry.

The **Prediction interval** defaults to **95%** for new cases and when analysis options are reset. You can select **90%**, **95%**, or **99%**. Opening a saved case retains its explicitly saved interval. If no interval was saved, FORDISC uses 95%. Results and reports give the interval level and the lower and upper limits. The legacy **PI** column shows the half-width, or the amount above and below the point estimate, marked with **±**. For example, an estimate of 66.0 in with a half-width of ±2.0 in has limits of 64.0 and 68.0 in.

The prediction interval is more important than the point estimate. It expresses the expected range for an individual estimate rather than only uncertainty around a sample mean.

Current stature source options correspond to the supported FD3-style forensic, Trotter/military measured, and historical cadaver/measured reference sources. Sample sizes vary by measurement combination and filters.

#### Trotter MStats

Trotter MStats uses measured statures and long-bone measurements from Trotter and Gleser’s World War II military reference sample. The historical reference file uses the left measurement when available and substitutes the right measurement when the left is missing. The table stores one value per measurement without a side field.

Trotter’s original tibial measurements omitted the medial malleolus. The reference lengths already include the historical adjustment of 10 mm for the White male reference group and 13 mm for the Black male reference group. These values were rounded from the mean differences observed when a subset of the Terry Collection was remeasured. Enter the case’s measured tibial condylo-malleolar length (TIBXLN) as recorded. The historical adjustments apply only to the reference data.

Sources include Jantz, Hunt, and Meadows (1995), DOI 10.1520/JFS15379J, and Lynch et al. (2019), DOI 10.1111/1556-4029.13806.

## 15. Notes, Run Log, and bench notes

Case Notes are saved in the `.fd4case` file. The Run Log follows the FORDISC 3 running-log model: every completed analysis is appended chronologically as **RUN 1, RUN 2,** and so on, and the complete Results page for that run is repeated in the log. A Postcranial DFA/CVA and a stature estimate are recorded as separate runs. Classification entries retain their classification material; stature entries retain their stature settings, selected compatible measurements, estimates, and display units.

The **Export Run Log as PDF** control opens a print-ready document that repeats the same Results-page presentation for every recorded run, with each entry identified as **RUN 1, RUN 2,** and so forth. Choose **Save as PDF** in the browser print dialog. Wide Run Log tables use a page size that preserves all group columns. Case Notes and the Run Log do not replace the analyst's interpretation or agency documentation requirements.

## 16. Reports and exports

### Case Report and PDF

The **Case Report** summarizes the latest successful result for each analysis type and each imported reference source used in the case. This includes FDB Cranial classification, Howells Cranial classification, International Crania classification, Postcranial classification, Stature Estimation, and imported reference classification. Each classification result is labeled DFA for exactly two groups or CVA for three or more groups. The Run Log retains the earlier and intermediate runs.

Each DFA/CVA summary records the completed run, measurements and reference groups used, transformation and Stepwise status, classification results, typicality probabilities, classification accuracy, removed measurements, reference-outlier counts, and important warnings when available. The stature summary records the measurements used, stature reference source and group, best-ranked equation, point estimate, prediction interval, display units, and number of equations evaluated.

The Case Report also includes the graph snapshots retained with the latest successful result for every completed analytical lane. Graphs for earlier analytical lanes appear under **Case Analysis Graphs**; the current active result retains its full detailed tables and graph snapshots under **Detailed Analysis**. Stature reporting includes both the selected-equation graph and the supplemental estimate-interval graph when available. Saving and reopening a `.fd4case` file preserves the combined Case Analysis Summary and its retained graph snapshots through the saved Run Log.

The report identifies the application simply as **FORDISC 4.0**. Browser PDF output uses one FORDISC page-number system; disable the browser print dialog's own Headers and footers if it would add a second unrelated page-number series.

### Run Log PDF

The Report page contains one reporting panel with two controls: **Download Case Report** and **Export Run Log as PDF**. **Download Case Report** opens a print-ready view; choose **Save as PDF** in the browser print dialog. The Case Report provides the latest case-level summary; the Run Log PDF preserves every completed run in chronological order rather than replacing earlier results.


## 17. Core FORDISC analytical principles

The following FD3 principles remain central:

- Explicit selection of appropriate reference groups
- Measurement-use controls rather than deleting case values
- Measurement range checking
- Automatic removal of variables not adequately represented in every selected group
- LOO cross-validation as the default accuracy estimate
- Posterior and multiple typicality probabilities
- Reference outlier detection and documented exclusions
- Forward Mean, Forward Minimum, Wilks, and Kappa Stepwise methods
- Separate interpretation of classification accuracy, relative probability, and absolute fit
- Two-group histograms and multigroup canonical displays
- Reports that record settings needed to review and repeat the analysis

## 18. Measurement abbreviation reference

The definitions below follow the terminology used in the FD3 Help and standard FORDISC measurement references.

### Core FDB cranial measurements

- **GOL** - Maximum cranial length, glabella to opisthocranion.
- **XCB** - Maximum cranial breadth between the most lateral cranial points.
- **ZYB** - Bizygomatic breadth between right and left zygion.
- **BBH** - Basion-bregma height.
- **BNL** - Basion-nasion length.
- **BPL** - Basion-prosthion length.
- **MAB** - Maximum external palate or maxillo-alveolar breadth.
- **MAL** - Maximum external palate or maxillo-alveolar length.
- **AUB** - Biauricular breadth between right and left radiculare.
- **UFHT** - Upper facial height.
- **WFB** - Minimum frontal breadth between frontotemporale.
- **UFBR** - Upper facial breadth between frontomalare temporale.
- **ASB** - Biasterionic breadth between right and left asterion.
- **ZMB** - Zygomaxillary breadth between right and left zygomaxillare.
- **NLH** - Nasal height.
- **NLB** - Nasal breadth.
- **OBB** - Orbital breadth.
- **OBH** - Orbital height.
- **EKB** - Biorbital breadth.
- **DKB** - Interorbital breadth.
- **FRC** - Frontal chord.
- **PAC** - Parietal chord.
- **OCC** - Occipital chord.
- **FOL** - Foramen magnum length.
- **FOB** - Foramen magnum breadth.
- **MDH** - Mastoid height.
- **MOW** - Midorbital width between right and left zygoorbitale.

### Mandibular measurements

- **GNI** - Chin height from infradentale to gnathion.
- **HMF** - Mandibular body height at the mental foramen.
- **TMF** - Mandibular body thickness at the mental foramen.
- **GOG** - Bigonial breadth.
- **CDL** - Bicondylar breadth.
- **WRB** - Minimum ramus breadth.
- **MLN** - Mandibular length.
- **XRH** - Maximum ramus height.
- **MAN** - Mandibular angle.

### Common Howells measurements

The Howells module includes the core measurements above and the supported Howells chords, subtenses, fractions, radii, and facial measurements. Examples include NOL, XFB, WCB, JUB, NDS, WNB, SIS, SSS, FMB, NAS, DKS, IML, XML, MLS, WMH, SOS, GLS, STB, FRS, FRF, PAS, PAF, OCS, OCF, and the standard cranial radii. Use the displayed measurement label and established Howells definition; do not infer a measurement from its abbreviation alone.

### Common postcranial measurements

- **CLAXLN** - Clavicle maximum length.
- **CLAAPD** - Clavicle anteroposterior diameter at midshaft.
- **CLAVRD** - Clavicle superior-inferior or vertical diameter at midshaft.
- **SCAPHT** - Scapula height.
- **SCAPBR** - Scapula breadth.
- **HUMXLN** - Humerus maximum length.
- **HUMEBR** - Humerus epicondylar breadth.
- **HUMHDD** - Maximum vertical diameter of the humeral head.
- **HUMMXD** - Maximum humerus diameter at midshaft.
- **HUMMWD** - Minimum humerus diameter at midshaft.
- **RADXLN** - Radius maximum length.
- **RADAPD** - Radius anteroposterior diameter at midshaft.
- **RADTVD** - Radius transverse diameter at midshaft.
- **ULNXLN** - Ulna maximum length.
- **ULNPHL** - Ulna physiological length.
- **ULNDVD** - Ulna dorsovolar diameter.
- **ULNTVD** - Ulna transverse diameter.
- **ULNCIR** - Ulna minimum circumference.
- **SACAHT** - Sacrum anterior height.
- **SACABR** - Sacrum anterior breadth.
- **SACS1B** - Transverse breadth of the first sacral segment.
- **INNOHT** - Innominate maximum height.
- **ILIABR** - Iliac breadth.
- **PUBCLN** - Pubis length.
- **ISCHLN** - Ischium length.
- **FEMXLN** - Femur maximum length.
- **FEMBLN** - Femur bicondylar length.
- **FEMEBR** - Femur epicondylar breadth.
- **FEMHDD** - Maximum femoral head diameter.
- **TIBXLN** - Tibia condylo-malleolar length.
- **TIBPEB** - Proximal tibial epiphyseal breadth.
- **TIBDEB** - Distal tibial epiphyseal breadth.
- **FIBXLN** - Fibula maximum length.
- **CALCXL** - Calcaneus maximum length.
- **CALCBR** - Calcaneus middle breadth.

## 19. Statistical glossary

### D-squared

Squared Mahalanobis distance from the case to a reference-group centroid using the pooled within-group covariance matrix. Smaller values indicate greater multivariate similarity under the selected model.

### Variance-covariance matrix

A matrix containing measurement variances and covariances. LDA uses the pooled within-group matrix to scale and combine measurement differences.

### Canonical variate

A linear combination used to display multigroup separation in fewer dimensions. The sign/direction of a canonical axis is arbitrary.

### Wilks' Lambda

A multivariate ratio of within-group to total variation. Lower values indicate stronger separation for the evaluated variable set.

### Sensitivity

The proportion of actual members of a group correctly classified into that group.

### Specificity

The proportion of members of all other groups correctly classified outside the target group.

### Balanced accuracy

The mean of sensitivity and specificity.

### Cohen's Kappa

A classification-performance measure adjusted for expected agreement related to prevalence/chance.

### No Information Rate

The accuracy obtained by assigning every reference individual to the largest group.

## 20. Interpretation cautions

- Do not test a case only against groups chosen to support a preferred conclusion.
- Do not trust a classification when the case is atypical of every selected group.
- Verify strong measurement deviations and out-of-range values.
- Consider the effect of small reference samples, missing measurements, and reference outliers.
- Do not interpret posterior probability as an absolute probability that a social identity is correct.
- Use modern FDB groups for appropriate modern forensic comparisons; consider Howells and historical groups for different temporal or geographic questions.
- Avoid using adult standards uncritically for immature individuals.
- Document every exclusion, transformation, Stepwise setting, and rerun that affects the result.

## 21. Troubleshooting

### A Student email is not eligible

Fordisc Student automatically accepts a verified `.edu` email address. Students whose institutions use another domain—including international academic domains—must have that exact institutional domain approved before purchasing. Contact **fordisc.support@gmail.com** with the institution name and email domain; do not send a password or verification code. After approval, add and verify the institutional address in FORDISC and select **Refresh access**. `.gov` and `.mil` addresses are not accepted automatically, but an eligible institution's exact domain may be approved.

### Fordisc Demo asks for a sign-in

Return to the signed-out opening page and choose **Try the Fordisc Demo**. Fordisc Demo can access only the built-in Demo Cases, Results, and Graphs. A temporary busy or rate-limit message may appear if the public demonstration is processing several requests; wait briefly and try again.

### A FORDISC session ended after signing in elsewhere

FORDISC allows one active session per named user. If the same account activates FORDISC in another browser, private/incognito window, computer, or device, the newer activation ends the prior session. Multiple tabs within the same browser session remain allowed. Select **Return to sign in** and sign in again only when that browser or device should become the active FORDISC session. If you did not initiate the other activation, reset your account password and contact subscription support if unauthorized access is suspected.

### Replacing or losing a computer or device

No device-transfer or device-removal request is required. Sign in to FORDISC from the replacement device. That activation becomes the active FORDISC session and ends the prior session. If the lost device may have been accessible to someone else, reset the account password as a precaution. Institution administrators should remove a member from the institutional account when that person no longer requires access; a replacement computer does not require a new institutional seat.

### Session verification is temporarily unavailable

FORDISC could not verify your session. Wait briefly and try again. Fordisc Demo is unaffected because it does not require an account.

### Analysis will not run

For cranial or Postcranial classification, confirm that at least the required number of reference groups is selected, enough measurements are checked, required case values are present when Classify Case is on, measurement checking has been addressed, and enough complete reference records remain.

For stature, no classification groups are required. Confirm that at least one of the 13 stature-compatible measurements is both checked and entered, that a valid stature group is selected, and that measurement checking has been addressed.

### A selected measurement was removed

The measurement lacked more than eight complete reference rows in at least one selected group. Review the coverage details and report. Select a different measurement set or comparison set if appropriate.

### A large Howells analysis takes longer

A Howells comparison using many reference groups with **LOOCV** can take longer than a smaller comparison because each reference individual must be evaluated under leave-one-out calculations. Keep the analysis window open while **Processing analysis** is displayed. If the calculation limit is reached, no partial result is saved.

### Stepwise differs from a standard analysis

Stepwise selects a different variable set and may increase final sample sizes. Compare the retained variables, selection method, fixed selection cohort, final group counts, classification matrix, and case typicalities.

### The selected language does not update

Select English or Español from the Language control. If the labels do not update, refresh the application and select the language again.

## 22. Contributors

- **Scientific Lead & FORDISC 4.0 Director:** Joseph T. Hefner
- **Computational Engine:** Michael W. Kenyhercz, Joseph T. Hefner, and Richard L. Jantz
- **Original FORDISC Developers:** Richard L. Jantz and Stephen D. Ousley
- **Statistical Consultation:** Richard L. Jantz, Michael W. Kenyhercz, and Valerie Sgheiza
- **Beta Testing:** Valerie Sgheiza, Christopher Rainwater, Andrea Zurek-Ost, Carolyn Isaac, Alexandra Klales, Phoebe Stubblefield, Laura Manthey, Yangseung Jeong, and M. Ancern
- **Translations:** Luis L. Cabo and Kelly Kamnikar
- **Institutional Support:** University of Tennessee, Knoxville, and the UTK Forensic Anthropology Center

### Forensic Data Bank acknowledgments

The Forensic Data Bank was built over several decades through contributions from investigators, laboratories, and graduate research assistants. Attribution in the legacy records is not uniform. Depending on the record, the named responsible party may be the laboratory director, submitting investigator, analyst, data collector, or person who digitized the data.

The acknowledgments below recognize documented contributions without assigning sole responsibility for every associated case. This list reflects the records reviewed for this release and may be expanded as additional historical records are resolved.

#### Investigators and other FDB contributors

Bruce E. Anderson; J. Lawrence Angel; Francisco Baires; William M. Bass; Hugh Berryman; Thomas Bodkin; William Cawley; Kate Driscoll; Beatrix Dudzik; Anthony B. Falsetti; Cristina Figueroa Soto; Donna Fontana; David M. Glassman; Joseph T. Hefner; Nicholas P. Herrmann; Lana Ilias; Richard L. Jantz; Ginesse A. Listi; Jennifer Love; Heli Maijanen; Mary H. Manhein; Laura Manthey; Lee Meadows Jantz; Kyle McCormick; Peer Moore-Jansen; Stephen P. Nawrocki; Stephen D. Ousley; Karli Palmer; Michael Pietrusewsky; Ted Rathbun; William C. Rodriguez III; Ann Ross; Sarah Schwing; Corey Sparks; M. Kate Spradley; Meredith L. Tise; Douglas H. Ubelaker; M. V. Velti; T. Y. Wadford; and Katy Weisensee.

#### Graduate research assistants

The following graduate research assistants supported data collection and related work associated with the FDB:

- Peer Moore-Jansen, 1985–1989
- Stephen D. Ousley, 1990–1996
- Ann Ross, 1996–2000
- M. Kate Spradley, 2001–2006
- Kate Driscoll, 2006–2010
- Beatrix Dudzik, 2010–2015
- Lana Ilias, 2015–2017
- William Cawley, 2017–2019
- Laura Manthey, 2019–2020
- Karli Palmer, 2021
- Helen Martin, 2021–2023
- Sarah Schwing, 2024–2025
- T. Y. Wadford, 2025–2026

#### Assistive AI disclosure

Assistive AI tools, including OpenAI’s ChatGPT and Codex, helped with software development, interface refinement, and documentation for FORDISC 4.0. The human development team retains responsibility for the software’s scientific implementation, review, and release decisions.

Analytical results are calculated by FORDISC’s statistical engine using the selected reference data and analysis settings. Generative AI does not perform case analyses or generate case-specific interpretations. Practitioners remain responsible for evaluating results, recognizing methodological limitations, and applying appropriate professional judgment.

## 23. Citation and support

Cite FORDISC 4.0 as:

Hefner, JT, Jantz RL, and Ousley SD. FORDISC 4.0: Personal computer forensic discriminant functions. University of Tennessee; 2026.

Analytical documentation should also record the module, reference data, variables, groups, and options used. The historical FORDISC 3 citation remains relevant when discussing the lineage of the methods:

Jantz, R. L., and Ousley, S. D. FORDISC 3: Computerized Forensic Discriminant Functions. Version 3.1. The University of Tennessee, Knoxville.

For subscription and eligibility questions, contact **fordisc.support@gmail.com**. Do not send case measurements or personally identifying case information unless specifically requested through an approved secure channel.
