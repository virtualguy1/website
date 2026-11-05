# Abhinav Srivastav — portfolio

Plain HTML and CSS. No JavaScript, no build step, no dependencies.

```
index.html                    Home: intro, experience, skills
projects/index.html           Projects
blog/index.html               List of blog posts
blog/<post-name>/index.html   One folder per post
404.html                      "Page not found"
css/style.css                 The only stylesheet
assets/                       Favicon, images, résumé PDF, etc.
templates/                    Copy-paste starters (not published)
_redirects                    Netlify settings
```

## Preview locally

Double-click `index.html` to open it in your browser. Everything works straight
from the files, so no server is needed.

## How links work

Links and the stylesheet use **relative paths**. Each page adds one `../` for
every folder it sits inside, then writes the path from the site's top folder:

| Page lives in             | Stylesheet link            | Link to projects                |
| ------------------------- | -------------------------- | ------------------------------- |
| `index.html` (top level)  | `css/style.css`            | `projects/index.html`           |
| `projects/`, `blog/`      | `../css/style.css`         | `../projects/index.html`        |
| `blog/my-post/`           | `../../css/style.css`      | `../../projects/index.html`     |

`404.html` is the one exception. It uses paths that start with `/`, because
Netlify can show it at any address.

## Common edits

**Change the text on the home page.** Edit `index.html`. Each section is
labelled (`INTRO`, `Experience`, `Skills`). The intro box's bottom line is the
`<p class="status">`: the `<strong>` part shows in the accent colour.

**Experience and skills layout.** Both use a two-column list
(`<dl class="ledger">`): each row is a `<dt>` label on the left and a `<dd>`
with the content on the right. On phones the label sits above the content.

```html
<dt>Label</dt>
<dd>Content</dd>
```

**Add a job.** In `index.html`, copy everything from `<!-- JOB START -->` to
`<!-- JOB END -->`, paste it straight above the existing `JOB START`, and change
the text. The first row (`class="ledger-head"`) holds the dates and job title.
The rows after it (Architecture, Performance, …) group the bullet points, so
rename, add or remove them to suit the job.

**Add or change a skill group.** Add or edit a `<dt>`/`<dd>` pair in the Skills
list. Keep labels short (one or two words) so they fit the left column.

**Add a project.** Copy the block from `templates/project.html` into
`projects/index.html`, inside `<main>`.

**Write a blog post.**

1. Make a folder: `blog/my-post-name/` (this becomes the URL `/blog/my-post-name/`).
2. Copy `templates/post.html` into it as `index.html`.
3. Replace `POST TITLE`, `ONE-LINE SUMMARY` and `YYYY-MM-DD`.
4. Write the post between `POST CONTENT START` and `POST CONTENT END`. Plain
   tags like `<h2>`, `<p>`, `<ul>`, `<table>`, `<code>`, `<pre>` and
   `<blockquote>` are styled automatically. No classes needed.
5. Add it to the top of the list in `blog/index.html` by copying one `<li>` block.

The post template already has the right `../../` paths for a post folder.

**Add an image.** Put the file in `assets/` and link to it with the right
number of `../`, e.g. from a blog post:
`<img src="../../assets/photo.jpg" alt="Describe the image">`.

**Change colours, fonts or page width.** Edit the `SETTINGS` block at the top of
`css/style.css`. Colours come from OpenCode's default theme. Dark is the
default, and the light colours below it apply when a visitor's system is in
light mode. In light mode, muted text, links and headings use slightly darker
shades than OpenCode's own light theme so they stay readable.

**Fonts.** IBM Plex Sans (reading text) and IBM Plex Mono (name, navigation,
headings, dates) are stored in `assets/fonts/`, so the site makes no requests
to other servers. Both are free under the SIL Open Font License.

## Things repeated on every page

The header and footer appear on every page. They only differ in the number
of `../` in their links. Update every page when you:

- add or rename a navigation link (also in `templates/post.html` and `404.html`)
- change a social link or email
- update the year in `© 2026` each January

The only per-page difference in the header is `aria-current="page"`, which
underlines the current section in the nav.

## Deploy

Netlify serves this folder as-is: no build command, publish directory `.`
(the repo root).
