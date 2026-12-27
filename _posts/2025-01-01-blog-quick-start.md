---
layout: blog_post
published: true
title: "Example: adding a post"
title_en: "Example: adding a post"
title_zh: "示例：新增一篇博客"
date: 2025-01-01 09:00:00 +0800
tags:
  - Example
  - Guide
excerpt_en: "A short checklist for adding a new post to the blog."
excerpt_zh: "新增博客文章的简短检查清单。"
---

This is a short starter post. To add another post, copy this file into `_posts/` and change the front matter.

- Filename: `YYYY-MM-DD-slug.md`
- `title_en` / `title_zh`: title in both languages
- `date`: publication date
- `tags`: optional labels
- `excerpt_en` / `excerpt_zh`: summary shown on the Blog page

The body below the front matter is normal Markdown. Headings, lists, code blocks, tables, math and images all work.

```markdown
# A heading

- A list item
- Another list item

Use `inline code` for short snippets.
```

When you are done editing, run `bundle exec jekyll build` to check that the site still builds.
