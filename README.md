# christianschleifer.com

Christian Schleifer’s [personal blog](https://www.christianschleifer.com), built
with [Zola 0.23.6](https://github.com/getzola/zola/releases/tag/v0.23.6).

## Development

Install the Zola binary for your platform and run these commands from the repository root.

```sh
zola serve
```

Open [the local site](http://127.0.0.1:1111/) to preview changes. Before publishing, check internal links and build the
site. `zola check` skips external HTTP and HTTPS links by default.

```sh
zola check
zola build
```

## Writing

Create a Markdown file in `content/posts/`. Its filename determines the URL. For example,
`content/posts/bitmap-in-rust.md` becomes `/posts/bitmap-in-rust/`. Start with TOML front matter.

```toml
+++
title = "Bitmap in Rust"
description = "Walk-through implementation of a simple bitmap in Rust."
date = 2025-01-12T20:00:00+01:00
+++
```

Use level-two headings for sections. Zola builds the table of contents and highlights fenced code blocks. Link to other
posts with Markdown such as `[Indices and Bitmaps](@/posts/indices-and-bitmaps.md)` so Zola can check the destination.

For a custom social preview, place a PNG in `static/posts/<slug>/index.png` and set `image = "posts/<slug>/index.png"`
under `[extra]` in the front matter.

## Deployment

AWS Amplify Gen 3 deploys pushes to `main` to the `christianschleifer-site` app in Ireland (`eu-west-1`).
`amplify.jsonc` runs `scripts/build-amplify.sh` on ARM64 Linux. The script downloads the layer containing the
static Zola executable from [Zola’s official image](https://github.com/getzola/zola/pkgs/container/zola),
verifies its SHA-256 digest, checks internal links, and builds the static files in `dist/`. It requires no Docker
daemon or GitHub credentials.

When upgrading Zola, select the Linux ARM64 image for the new version and verify that its `zola` executable
is still statically linked. Update the version comment and `layer` in the script with the digest of the compressed
layer containing `zola`. The image manifest has a separate digest.

The root domain redirects permanently to `www.christianschleifer.com`. Amplify samples 5% of production requests
for CloudWatch access logs. Both access and build logs expire after 14 days. Update the English and German
privacy notices if logging changes.

## Existing links

Keep the aliases in the post and section front matter. They redirect the former search and tag URLs to the post
index or to the article previously listed at that URL. They do not appear in the sitemap.

Zola publishes `/sitemap.xml` and lists it in `/robots.txt`. The static sitemap index and the copy made during the
Amplify build keep `/sitemap-index.xml` and `/sitemap-0.xml` available to crawlers that already know those URLs.
