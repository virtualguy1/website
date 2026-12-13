# Abhinav Srivastav — portfolio

Built with [Zola](https://www.getzola.org/), a single-program static site
generator. Zola turns the Markdown and templates in this folder into plain
HTML and CSS. A small amount of JavaScript handles the theme switch and
the interactive illustration. All content is readable without JavaScript.

```
zola.toml                     Site settings: name, nav links, social links
content/_index.md             Home page text: intro, experience, skills, …
content/projects/_index.md    Projects list
content/blog/_index.md        Blog list settings (newest first)
content/blog/<post-name>.md   One file per post
templates/                    Page layouts (HTML with {{ }} placeholders)
  base.html                   Header and footer, shared by every page
  index.html                  Home page
  workstation.html            Isometric desktop and its controls
  projects.html               Projects page
  blog.html                   List of blog posts
  post.html                   One blog post
  404.html                    "Page not found"
static/                       Copied to the site as-is
  css/style.css               Shared layout and themes
  css/workstation.css         Home page illustration and motion
  js/workstation.js           Home page interactions
  assets/                     Favicon, fonts, images, résumé PDF, etc.
netlify.toml                  Netlify build settings
public/                       The built site (made by Zola)
```

## Preview locally

Install Zola (one program, no dependencies): see
<https://www.getzola.org/documentation/getting-started/installation/>, or
download a release from <https://github.com/getzola/zola/releases>. Use the
same version as `ZOLA_VERSION` in `netlify.toml`.

```sh
zola serve      # preview at http://127.0.0.1:1111, reloads as you save
zola build      # write the finished site to public/
zola check      # build and also check that links work
```

`zola serve` adds a live-reload script only while you preview.

Opening the files in `public/` by double-clicking does not work, because the
links start with `/`. Use `zola serve` instead.

## Write a blog post

Make a file in `content/blog/`, e.g. `content/blog/my-post-name.md`. The file
name becomes the address: `/blog/my-post-name/`.

```markdown
+++
title = "My post title"
description = "One-line summary, shown in the post list and search results."
date = 2026-11-05
+++

Write the post here in Markdown.

## A heading

A paragraph with `inline code`, **bold** and a [link](https://example.com).

| Command | Description |
| --- | --- |
| `ls` | Lists files. |

> A quote or tip.
```

That's it. The post appears at the top of the blog list and in the feed
(`/atom.xml`) automatically.

- **Code blocks** get coloured if you name the language:
  ```` ```bash ```` … ```` ``` ````. Colour themes are set in `zola.toml`
  under `[markdown.highlighting]`.
- **Drafts:** add `draft = true` under the date. Drafts show in `zola serve`
  only when you run `zola serve --drafts`, and are never published.
- **Images:** put the file in `static/assets/` and write
  `![Describe the image](/assets/photo.jpg)`.
- Plain HTML also works inside a post if Markdown can't do something.

## Common edits

**Home page text.** Edit `content/_index.md`. The intro, each job, and each
list (Skills, Awards, Certifications, Education) are labelled blocks. Text
fields accept Markdown, e.g. `**bold**`.

**Add a job.** In `content/_index.md`, copy a whole `[[extra.jobs]]` block,
including its `[[extra.jobs.groups]]` blocks, and paste it above the existing
one (newest first). Each group is a label (left column) and a list of points.

**Add or change a skill, award, etc.** Add or edit a `{ label = "…", text = "…" }`
row in the matching `[[extra.lists]]` block. Keep labels short (one or two
words) so they fit the left column. To add a new section (e.g. "Talks"), copy
a whole `[[extra.lists]]` block and change the heading.

**Add a project.** In `content/projects/_index.md`, copy a whole
`[[extra.projects]]` block. Leave out `url` if there is no link yet.
The optional `icon` field names an SVG in `static/assets/` without its extension.

**Nav, social links and your name.** Edit `[extra]` in `zola.toml`. Every
page updates. The footer year updates by itself on each build.

**Change colours, fonts or page width.** Edit the variables at the top
of `static/css/style.css`. The site starts in dark mode. The header switch
saves a visitor's selection in local storage when available.

**Change the page layout.** Edit the files in `templates/`. The header and
footer live only in `templates/base.html`.

**Fonts.** IBM Plex Sans (reading text) and IBM Plex Mono (name, navigation,
headings, dates) are stored in `static/assets/fonts/`, so the site makes no
requests to other servers. Both are free under the SIL Open Font License.

## Deploy

Netlify reads `netlify.toml`: it installs the Zola version in `ZOLA_VERSION`,
runs `zola build` with the site's real address, and publishes `public/`. Pull
request and branch previews are built with their own preview address. If
build settings are filled in on Netlify's website, clear them so
`netlify.toml` is used.

When you upgrade Zola locally, update `ZOLA_VERSION` to match.
