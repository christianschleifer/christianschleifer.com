# Repository Guidelines

## Project Structure

This is a Zola blog. Site settings live in `zola.toml`. Edit the homepage in `content/_index.md`, posts in
`content/posts/`, and standalone pages in `content/`. Keep existing filenames and heading IDs stable for incoming links.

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
front matter in Markdown and `@/posts/filename.md` for internal post links.

## Commits and Pull Requests

Use short, imperative commit subjects. Describe changes and validation in pull requests, link related issues when
available, and include screenshots for visible layout changes.
