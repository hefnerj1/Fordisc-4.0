<img width="400" alt="Fordisc4_logo_crop" src="https://github.com/user-attachments/assets/53f5fe80-698b-4b2a-a600-3157a53057ea" />

# FORDISC 4.0

**Public project information, access details, release notes, and contributor acknowledgments for FORDISC 4.0.**

[Launch FORDISC 4.0](https://www.fordisc.com) · [Purchase access through UTK](https://secure.touchnet.com/C21610_ustores/web/store_main.jsp?STOREID=15&SINGLESTORE=true) · [View release notes](CHANGELOG.md)

> [!IMPORTANT]
> This is a public repository only. It contains **no FORDISC application source, computational engine, reference datasets, case data, credentials, deployment configuration, or release binaries**. The production application and source repository are maintained separately.

## Release status

The current public application release is **4.0.16**.

## What's new:

FORDISC 4.0 rebuilds the FORDISC analytical workflow as a modern web application. Major additions include:

- Browser-based access with no local installation.
- Modern Results, Extended Results, graphs, a five-lane Case Report, and a complete case-based Run Log.
- Backward-compatible saved cases with independent module selections.
- Standard, Soft Midnight, and Color-Vision Accessible viewing modes, together with keyboard-navigation, report-layout, and graph-presentation improvements.
- Student, Pro, and Institution access plans.

International Crania is included for Fordisc Pro and Fordisc Institution. It is not included in Fordisc Demo or Fordisc Student, and there is no server-owned International Demo Case.

FORDISC 4.0 uses discriminant function analysis (DFA) language for exactly two retained groups and canonical variate analysis (CVA) language for three or more retained groups. DF Weights are displayed only for two-group analyses.

## Access

- **Fordisc Demo:** Built-in FDB, Howells, and Postcranial Demo Cases with Results and Graphs. No sign-in required.
- **Fordisc Student:** FDB and Postcranial access for eligible users, including measurement entry, Results, Graphs, and limited case management. A verified `.edu` address is accepted automatically; other institutional domains, including international academic domains, require approval before purchase.
- **Fordisc Pro:** Full individual access to all supported FORDISC 4.0 modules and tools, including International Crania.
- **Fordisc Institution:** Full access for organizations and laboratories, including 15 named users. Additional named users may be added through an approved arrangement.

Current pricing and purchase options are maintained in the [UTK FORDISC Store](https://secure.touchnet.com/C21610_ustores/web/store_main.jsp?STOREID=15&SINGLESTORE=true). Account activation instructions are supplied by email after purchase; please allow up to 24 hours for setup.

Account invitation, activation, verification, and password-recovery emails use FORDISC branding. The production email workflows have been validated with tested `.edu`, `.mil`, and `.com` accounts. Those delivery tests are separate from Fordisc Student eligibility.

## Contributors

The contributor roster is maintained in [CONTRIBUTORS.md](CONTRIBUTORS.md).

## Citation

Hefner, JT, Jantz RL, and Ousley SD. FORDISC 4.0: Personal computer forensic discriminant functions. University of Tennessee; 2026.

See [CITATION.md](CITATION.md) for the preferred citation and documentation guidance.

## Support and security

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


Subscription and eligibility support: **fordisc.support@gmail.com**
