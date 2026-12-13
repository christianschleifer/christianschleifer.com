# christianschleifer.com

Christian Schleifer’s [personal blog](https://www.christianschleifer.com), built
with [Zola 0.23.6](https://github.com/getzola/zola/releases/tag/v0.23.6).

## Development

Install the Zola binary for your platform and run these commands from the repository root.

```sh
zola serve
```

Open [the local site](http://127.0.0.1:1111/) to preview changes. Before publishing, check links and build the site.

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

AWS Amplify runs the commands in `amplify.yml` on x86-64 Linux. It verifies the Zola archive checksum, checks internal
links, builds the site, and publishes `dist/`. Update the release URL and checksum together when upgrading Zola.

## Existing links

Keep the aliases in the post and section front matter. They redirect the former search and tag URLs to the post
index or to the article previously listed at that URL. They do not appear in the sitemap.

Zola publishes `/sitemap.xml` and lists it in `/robots.txt`. The static sitemap index and the copy made during the
Amplify build keep `/sitemap-index.xml` and `/sitemap-0.xml` available to crawlers that already know those URLs.
