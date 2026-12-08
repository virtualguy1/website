---
name: publish-blog
description: Format a provided Markdown file as a Zola blog post and add it to this portfolio's blog. Use when asked to add or publish a Markdown write-up on the portfolio site.
---

# Publish a blog post

From the portfolio root, read the provided Markdown file and follow the blog conventions in `README.md` and `content/blog/`. Create `content/blog/<slug>.md`, leaving the source file intact. Use a user-supplied slug when available. Otherwise, use a lowercase, hyphen-separated slug based on the title. The filename normally determines the `/blog/<slug>/` URL. If a destination or URL already belongs to a post, use an available slug or ask before replacing the existing post.

Start the file with Zola TOML front matter:

```toml
+++
title = "Post title"
description = "One-sentence summary of the post."
date = 2026-12-08
+++
```

- Convert existing title, description, and publication date metadata to this format, preserving the user's values and compatible Zola metadata. If a title is missing, use the opening H1 or derive one from the filename. Write a one-sentence description from the post if missing. Use today's date if no publication date is given. Write the date as an unquoted `YYYY-MM-DD` value and escape quotes and backslashes in TOML strings.
- Preserve the author's wording, structure, links, and code. Remove an opening H1 that duplicates the title rendered by the post template. Use `/assets/<filename>` for supplied local images copied into `static/assets/`, and keep remote image URLs.
- Published posts must omit `draft = true`. Use it when the user asks to add the post as a draft.

Run `zola check` from the portfolio root. Fix issues introduced by the post and report any remaining verification blockers. Return the Markdown path and the resulting site route. Adding the file completes the task unless the user also requests a commit, push, or deployment.
