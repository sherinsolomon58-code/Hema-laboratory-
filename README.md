# HemaLab — Hematology learning & lab companion

A mobile-first Progressive Web App (PWA) prototype designed for hematology students and laboratory learners. It can be hosted with **GitHub Pages** and installed from a supported Android browser.

## Included features
- CBC learning calculator: MCV, MCH and MCHC calculations
- Illustrative adult flagging ranges for selected CBC parameters
- Hematology study notes
- Peripheral smear morphology quick guide
- Multiple-choice practice quiz
- Offline cache / installable PWA setup

## Publish using GitHub on your phone
1. Sign in at [GitHub](https://github.com/) and create a new **public repository** named `hemalab`.
2. Extract this ZIP on your phone.
3. Upload **all files inside the HemaLab folder** to the root of the repository. Keep the file names and folder structure unchanged.
4. Open the repository's **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select branch **main** and folder **/(root)**, then press **Save**.
7. Wait for GitHub Pages to publish. Open the Pages URL shown in Settings → Pages.
8. On Android Chrome, open the published site, tap the browser menu (⋮), then choose **Install app** or **Add to Home screen**.

## CBC formulas
- MCV (fL) = PCV (%) × 10 ÷ RBC (million/µL)
- MCH (pg) = Hb (g/dL) × 10 ÷ RBC (million/µL)
- MCHC (g/dL) = Hb (g/dL) × 100 ÷ PCV (%)

## Important clinical-use limitation
This is an educational prototype, not a validated medical device or laboratory information system. The displayed intervals are illustrative only. They are not universal diagnostic cut-offs. Do not use this app alone for patient diagnosis, treatment decisions, or authorization/release of laboratory reports. Validate all calculations, units, reference intervals, flags and workflows against your analyzer, local SOPs and qualified laboratory professionals before any clinical use.

## Project structure
- `index.html` — app screens and content
- `style.css` — responsive mobile-first design
- `app.js` — calculations, navigation and quiz
- `manifest.json` — PWA metadata
- `service-worker.js` — offline caching
- `icon.svg` — app icon

## Next development stage
Possible additions: differential count calculator, reticulocyte indices, coagulation reference guide, expanded morphology atlas, case-based learning, PDF study notes, and secure patient-result workflows (which require proper authentication, privacy controls, validation and audit trails).
