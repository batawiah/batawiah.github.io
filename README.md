# Benjamin Atawiah — academic website

Public website: https://batawiah.github.io/

This repository contains the professional academic website of Benjamin Atawiah,
a Ph.D. candidate in Mathematics at The University of Alabama, working in
numerical analysis and scientific computing.

## Structure

- `index.html`: compact front page with a portrait, introduction, and navigation.
- `about.html`: education, appointments, computing skills, recognition, and service.
- `research.html`: spatial/time-discretization overview, a published numerical example, current projects, and research-statement download.
- `publications.html`: published article, submitted preprint, citations, talks, and conferences.
- `teaching.html`: courses, teaching preparation, teaching approach, and public PDF/LaTeX samples.
- `contact.html`: email, verified ORCID, departmental mailing address, and document links.
- `assets/site.css`: responsive layout, typography, accessibility, and print styles.
- `assets/site.js`: navigation and publication-citation controls; all core content remains available without JavaScript.
- `files/Benjamin_Atawiah_CV.pdf`: current public CV.
- `files/Benjamin_Atawiah_Research_Statement.pdf`: generic research statement.
- `files/Atawiah_Sun_2026.bib`: citation for the published article.
- `images/My_photo.jpeg`: portrait.
- `sitemap.xml`, `robots.txt`, and `favicon.svg`: search and browser metadata.

## Updating the site

Edit the relevant HTML page; keep the navigation consistent across all six pages. Keep the homepage concise; place detailed information on the appropriate linked page. Keep publication details and project
statuses consistent with the CV and research statement. Ongoing stage-dependent
RKDG and dissipative ETD projects are manuscripts in preparation. DG denotes
the spatial discretization; Runge–Kutta and ETD methods provide time integration.
The Ainsworth scholarship is listed in the CV only.

To replace the CV, keep `files/Benjamin_Atawiah_CV.pdf` as the public filename.
The older `files/Benjamin atawiah CV.pdf` URL is retained for existing links;
update both copies together. Update changed-page dates in `sitemap.xml`.

The site is static and requires no package installation or build step. GitHub
Pages serves the published branch with `.nojekyll`. Preserve the existing
Google site-verification metadata and public document URLs when editing.

Before publishing, check navigation, document links, research statuses, and the
layout on narrow and wide screens.

## Research and teaching examples

The homepage uses a small, static DG illustration; it links to the mathematical explanation on the Research page. The illustration is an original cellwise linear L2 projection of a specified sine curve, not a time-dependent PDE simulation. See `assets/README.md` for its definition.

The research plot is newly drawn from Table 1 of Atawiah and Sun (2026), DOI `10.1007/s10915-026-03437-y`. It shows the reported Fourier-stability CFL values for the compact filtered RKDG family under the assumptions stated on the page. The CSV and accessible HTML table preserve the reported precision. The plot is not a runtime benchmark, and d1 = 1 denotes the unfiltered compact scheme. No publisher PDF is included.

The Teaching page provides two public adaptations with self-contained LaTeX: a differential-equations MATLAB project with a proposed sample rubric, and a Calculus I activity. These are labeled as teaching samples; they contain no student work, identifiers, answer keys, or interview notes.

When editing styles or scripts, update their content-hash query strings in each HTML page. Publish the corresponding assets before publishing HTML that references a new hash.
