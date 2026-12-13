# Repository Guidelines

## Project Structure

This is Christian Schleifer’s personal website, built with Zola. The homepage introduces Christian’s work as a
software engineer and provides contact links. About, CV, and Writing are separate sections of the site.

Edit site settings and contact links in `zola.toml`, the homepage in `content/_index.md`, and the profile and CV in
`content/about.md` and `content/cv.md`. The PDF lives in `static/cv/`. Keep technical articles in `content/posts/`
and the English and German legal pages in `content/`. Preserve existing filenames, aliases, and heading IDs for incoming links.

Tera templates live in `templates/`. Shared components are in `templates/components.html` and SVGs in
`templates/icons/`. Static assets, CSS and JavaScript live in `static/`. Zola writes generated files to `dist/`. AWS
Amplify Gen 3 deployment is configured in `amplify.jsonc` and `scripts/build-amplify.sh`.

## Development and Validation

Use Zola 0.23.6, matching the version in the Amplify build.

- `zola serve` starts the development server at http://127.0.0.1:1111/.
- `zola check` validates content and internal links. External HTTP and HTTPS links are skipped by default.
- `zola build` renders all templates and creates the production site.

Run the link check and build before handing off changes. Preview affected pages on mobile and desktop, including both
color schemes for style changes.

## Coding Style

Use two-space indentation in templates, CSS, and JavaScript. Prefer semantic HTML and native browser features. Use TOML
front matter in Markdown and `@/posts/filename.md` for internal article links.

## Commits and Pull Requests

Use short, imperative commit subjects. Describe changes and validation in pull requests, link related issues when
available, and include screenshots for visible layout changes.
