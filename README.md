# Louis Delarue | Resume

Node and npm come from the Node version pinned in mise.toml. After reviewing
the configuration, run `mise trust` if prompted.

```sh
mise install
mise exec -- npm ci
mise exec -- npm exec -- playwright install chromium --only-shell
mise exec -- npm run validate
```

Edit `scripts/content.mjs` for both languages and `public/index.css` for
screen and print styles. `mise exec -- npm run build` produces the static
French and English pages. Open `dist/site/index.html` directly in a browser.
Validation checks mobile width, the desktop A4 dimensions and all ten
print layouts, using synthetic data for private variants.
GitHub Pages publishes only `dist/site` after validation on main.

## Local applications

Run **Tasks: Run Task > Validate and export A4 resumes** in VS Code to
validate all layouts and write both general PDFs. Alternatively, run
`mise exec -- npm run pdf` to generate and check just the two exports.
Each export checks the print layout for overflow, requires one A4 page,
checks text bounds against a 5 mm safety margin and compares extracted
text with the HTML in reading order before writing the file.
For paper copies, print the generated PDFs on A4 at actual size. Use
Fit to printable area if your printer requires larger margins.

Set `RESUME_EMAIL` in the ignored `.env` file for a clickable email in
application PDFs. Without it, PDFs include only GitHub and LinkedIn.

```sh
mise exec -- npm run pdf
mise exec -- npm run pdf -- --lang fr --role platform
mise exec -- npm run pdf -- --lang en --role backend
mise exec -- npm run pdf -- --role lead --figures
```

Defaults: both languages, `general` role, no figures. `--figures` requires
an ignored `notes/figures.json` object with numeric `alerts`, `projects`
(percentages), `teams`, `developers` and `engineers` (counts). Use only
figures cleared for disclosure. Each run replaces the same role/language
PDF under `dist/`, outside the site. Check the final PDF before sending.
Keep all private material out of `public/`, which is copied to the site.

Inspired by <https://voussoir.net/writing/css_for_printing>
