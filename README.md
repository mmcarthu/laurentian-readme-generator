# Laurentian University RDM — Dataset README Generator

A bilingual (English/French), browser-based tool that helps researchers create standardized, plain-text `README.txt` documentation files for their research datasets prior to deposit or publication.

🔗 **Live Tool:** [https://mmcarthu.github.io/laurentian-readme-generator/](https://mmcarthu.github.io/laurentian-readme-generator/)

## Features
- **Guided 5-Step Workflow:**
  1. **General Information:** title, version, abstract, keywords, language, authors, contributors (Contributor Roles Taxonomy (CRediT) roles, with a link to the taxonomy), collection dates, location, funding, and Research Ethics Board (REB) approval.
  2. **Sharing & Access:** licence (CC0 1.0, CC BY, CC BY-NC, CC BY-NC-ND, CC BY-NC-SA, CC BY-SA, or custom terms, including restricted access), de-identification and sensitive information, consent and conditions of reuse, Indigenous data governance (with reference to the OCAP® and CARE principles), recommended citation, repository, and Digital Object Identifier (DOI).
  3. **Data & File Overview:** file inventory, relationships between files, version history, and related data not included in the deposit.
  4. **Methods & Variables:** collection and processing methods, instruments and software, standards and calibration, quality assurance, quality codes, repeatable variable definitions (file, name, definition, units, allowed values), and missing-data codes.
  5. **Review & Export:** completeness check, output options, and export.
- **Laurentian University Defaults:** Pre-populates institutional metadata (`Laurentian University` / `Université Laurentienne`, ROR `https://ror.org/03rcwtr18`, and campus address) and suggests Borealis as the repository.
- **Bilingual Interface (`EN | FR`):** Instant switching between English and French for both the form interface and the generated file (`README.txt` in English, `LISEZMOI.txt` in French). The interface opens in French when the browser language is French.
- **Citation Draft:** Builds a recommended citation from the form (e.g., `Surname, A., & Surname, B. (Year). Title (Version 1.0) [Data set]. Borealis. https://doi.org/…`), using `et` and `[Jeu de données]` in French. The draft should be checked against the repository record.
- **ORCID Validation:** Checks the ORCID iD format and check digit, and outputs it as an `https://orcid.org/` URI.
- **Live Preview & Instant Export:** Real-time plain-text preview with clipboard copy and `.txt` file download. Output can be wrapped at 80 characters. Blank fields are left out by default; this can be turned off to show them as `[Not specified]`.
- **Drafts:** Nothing is stored in the browser. Entries exist only while the page is open and are cleared when it is closed or reloaded. To continue later, save a draft file (`…-readme-DRAFT.txt`) and reopen it with Open Draft. The draft file begins with a bilingual note that it is not a README and should not be edited; drafts saved as `.json` still open.
- **Privacy-First:** Runs 100% client-side in the user's browser; no research metadata is transmitted to or stored on an external server. The page loads no third-party scripts, fonts, or trackers.
- **Accessibility:** Labelled form controls, keyboard-operable tooltips and dialogs (Escape to close, focus kept within the dialog), a skip link, and support for reduced-motion settings.

## Maintaining the Styles
The page no longer loads the Tailwind CSS Play CDN, which Tailwind describes as [designed for development purposes only](https://v3.tailwindcss.com/docs/installation/play-cdn). Instead, the compiled CSS is inlined in `index.html`.

The editable source is `build/src.html`, which contains the placeholder `/*__TAILWIND__*/` inside its `<style>` tag. After editing it, rebuild with [Node.js](https://nodejs.org/) installed:

```bash
npx tailwindcss@3.4.19 -c build/tailwind.config.js -i build/input.css -o build/out.css --minify
python3 -c "s=open('build/src.html').read(); c=open('build/out.css').read(); open('index.html','w').write(s.replace('/*__TAILWIND__*/', c))"
```

Edits to text or scripts can be made directly in `index.html`, but any new Tailwind class names will not be styled until the CSS is rebuilt from `build/src.html`. To keep the two files consistent, make edits in `build/src.html` and regenerate `index.html`.

## Credits, Attribution & AI Disclosure
- **Conceptual Inspiration:** Adapted from the [McMaster Research Data Management (RDM) README Generator](https://rdm.mcmaster.ca/readme) (developed by Richie Motorgeanu, Debbie Lawlor, Rebeca Gaston Jothyraj, Danica Evering, and Isaac Pratt), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), which is itself based on [Cornell University's guide to writing README files](https://data.research.cornell.edu/data-management/sharing/readme/).
- **AI Assistance Disclosure:** The source code, bilingual interface (`EN | FR`), and Laurentian University customizations for this standalone implementation were generated with assistance from Google Gemini, and subsequently reviewed, tested, and maintained by the Laurentian University RDM librarian. Further revisions before this release were prepared with assistance from Perplexity Computer and are subject to review by the Laurentian University RDM librarian.

## Changelog
### 1.2 (December 2026)
- Accessibility: the date-format examples under "Date(s) of Data Collection" now meet the WCAG 2.0 AA contrast minimum of 4.5:1.
- The Previous and Next buttons no longer run past the screen edge on narrow phones (320 pixels wide) in French. On screens narrower than 640 pixels, the buttons' arrows and the "Step 1 of 5" text are hidden; screen readers still announce the step.

### 1.1 (December 2026)
- Licence options now follow the McMaster generator: CC0 1.0, CC BY, CC BY-NC, CC BY-NC-ND, CC BY-NC-SA, CC BY-SA (all 4.0), and custom terms. The Open Government Licence – Canada and the separate restricted-access option were removed; restricted access is described under custom terms, and drafts that used it reopen with custom terms selected.
- Step 1 notes that not every field applies, and blank fields are now left out of the README by default.
- The contributors field links to the Contributor Roles Taxonomy (CRediT).
- The French interface and output use « LISEZMOI » instead of « README », and the French download is named `LISEZMOI.txt`.
- The page footer now gives APA references for the McMaster generator and the Cornell guide, followed by a centred link to the source code and the version number.
- The code is released under the MIT License.

### 1.0 (December 2026)
Initial public release:
- Five-step bilingual workflow (General Information; Sharing & Access; Data & File Overview; Methods & Variables; Review & Export), drawing on the McMaster and Cornell README templates, including sensitive-data, consent, and Indigenous data governance fields.
- Steps can be visited in any order, and no field is required to move between them.
- Live plain-text preview, clipboard copy, and `README.txt` download, with optional 80-character wrapping and omission of empty fields.
- Citation drafting and ORCID check-digit validation.
- Draft save/open as a `.txt` file; nothing is stored in the browser.
- No third-party scripts, fonts, or trackers; compiled styles are included in `index.html`.
- Accessibility support (labels, keyboard operation, dialog focus handling, skip link).
- Links to the Laurentian RDM guides and the Laurentian University Dataverse in Borealis.

## License
The code for this tool is released under the [MIT License](LICENSE). The material adapted from the McMaster Research Data Management (RDM) README Generator remains under the [Creative Commons Attribution 4.0 International License (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/), as credited above.
