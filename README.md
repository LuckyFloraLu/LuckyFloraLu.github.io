# Flora Lu — personal site

Personal homepage for Flora Lu, built on the
[academic-homepage](https://github.com/luost26/academic-homepage) Jekyll template.
The template's original visual style is kept intact; the site is populated with
content from Flora's resumes and extended with a bilingual (English / 中文)
language switch.

For Windows ARM64 setup and step-by-step content editing instructions in
Chinese, see **[使用手册.md](使用手册.md)**.

## Preview locally

```bash
bundle install
bundle exec jekyll serve
```

Open <http://127.0.0.1:4000/>.

The language switch is the `中文` / `EN` link at the top right (it stays visible
on small screens too). It remembers the choice in `localStorage`, and a URL can
also force a language with `?lang=zh` or `?lang=en`. When no choice
is stored, the first visit follows the browser language.

## Site structure

The homepage keeps the template's first layout: the sticky profile card on the
left, with all content on the right in a single column (About, Education &
Honors, Experience, Projects, Self-media). Education and Honors & Awards share
one card in two columns; Experience is its own card directly below. The News
section was removed from the homepage; the `Publications` section and the
second homepage layout have been removed.

Blog and Showcase include a few published examples from the original template:
two posts in `_posts/` and three cards in `_showcase/default/`. They are meant
to be copied and edited, or hidden by setting `published: false` /
`show: false`. The project cards live in `_showcase/` with `homepage: true` and
render in the homepage Projects section, with a thumbnail on the left of each
project.

| Path | What it contains |
| --- | --- |
| `_data/profile.yml` | Name, headline, concise bio, email/social links, education, and honors. Paragraph-and-list content for Experience, Projects, and Self-media lives in Markdown files instead. |
| `_experience/` | Work experience entries, one Markdown file per role. Front matter holds the name/department/position/period; the body is Markdown. |
| `_selfmedia/` | Self-media entries. Front matter holds the account name, stats, and image; the body is Markdown. |
| `_news/` | News entries, currently not rendered on the homepage. Each file still needs `title_en`, `title_zh`, and `date`. |
| `_posts/` | Blog posts. Includes two published examples: a full Markdown reference and a short quick-start post. The personal post remains unpublished (`published: false`). |
| `_showcase/` | Project cards with `homepage: true` appear in the homepage Projects section; items with `show: true` appear on Showcase. The `_showcase/default/` examples are published; the `beyond/` and `projects/` cards are currently hidden. Project files keep title/meta/image in front matter and the description as Markdown. |
| `_data/navigation.yml` | Top navigation (Home / Blog / Showcase). |
| `_data/i18n.yml` | Small interface labels (About Me, Education, Experience, Honors & Awards, News, Projects, Self-media, Read more, language-switch aria labels). |
| `index.html` | Homepage (layout 1): profile, About, Education & Honors, Experience, Projects, Self-media. |
| `blog.html` / `_layouts/blog_post.html` | Blog index and post layout. |
| `showcase.html` | Showcase page. |
| `_includes/widgets/projects_card.html` | Homepage Projects section. Uses each project's `image` field as a left thumbnail. |
| `_includes/widgets/project_content.html` | Shared project title/meta/Markdown-body renderer used by Projects and Showcase. |
| `_includes/bilingual_markdown.html` | Splits a Markdown body into `**EN**` / `**ZH**` sections and wraps each in a language span. |
| `_includes/widgets/selfmedia_card.html` | Homepage Self-media card. Renders each `_selfmedia/` entry with its image on the left and Markdown description on the right. |
| `_includes/` | Profile card, About card, Experience card, Education & Honors card, Projects card, Self-media card, News card (unused), Blog card. |
| `assets/js/i18n.js` | Language toggle behavior and translated title/aria attributes. |
| `assets/css/global.css` | Original template stylesheet plus the bilingual visibility rule, the project and Self-media thumbnail styles, and the paragraph/list spacing for Markdown bodies. |
| `assets/images/logos/` | University crests for the Education section. |
| `assets/images/photos/portrait.jpg` | Profile portrait (the template's original cat image). |
| `assets/images/projects/` | Thumbnails used on the left of homepage project cards. |
| `assets/images/selfmedia/` | Left-hand image for the Self-media card. |
| `assets/images/covers/`, `assets/images/etc/` | Sample images used by the restored blog and Showcase examples. |

### Hidden content

Some of the personal content is preserved but hidden:

- **Blog:** `_posts/2026-12-20-desert-spring-reading.md` has
  `published: false`. Set it to `true` to show the post again. The two example
  posts are published.
- **News:** removed from the homepage. The `_news/` files and
  `_includes/widgets/news_card.html` are kept but not rendered; add the include
  back to `index.html` to restore the card.
- **Showcase:** the `Beyond work` cards in `_showcase/beyond/` have
  `show: false`; the project cards have `homepage: true` and `show: false`
  (they currently render only in the homepage Projects section). Set `show:
  true` to show an item on Showcase. The three examples in
  `_showcase/default/` are already visible.

## Optional fields

Uncomment or add the corresponding fields in `_data/profile.yml`:

- **Portrait:** replace `assets/images/photos/portrait.jpg` (or change
  `portrait_url`) with your own photo.
- **CV:** `cv_link` (a PDF under `assets/files/`).
- **Social profiles:** `linkedin`, `gscholar`, `twitter`, `orcid`.

The university crests are used for identification and can be replaced with the
official brand assets if preferred.

## Bilingual content

Visible text is normally written as a pair:

```yaml
  - en: "English text"
    zh: "中文文本"
```

Templates render both with `.lang-en` / `.lang-zh` spans, and `global.css` hides
the inactive one. The About bio and blog post bodies still use HTML wrappers
(`<div class="lang-en">` / `<div class="lang-zh">`).

Experience, Projects, and Self-media are different: write normal Markdown in
the file body, with a standalone `**EN**` paragraph followed by the English
text and a standalone `**ZH**` paragraph followed by the Chinese text. The
`bilingual_markdown.html` include turns those markers into language wrappers, so
paragraphs, lists, bold text and links all work without HTML.

```markdown
**EN**

First English paragraph.

Second English paragraph.

- A bullet
- Another bullet

**ZH**

第一段中文。

第二段中文。

- 一个要点
- 另一个要点
```

News and blog titles use `title_en` / `title_zh`. Blog posts also use
`excerpt_en` / `excerpt_zh`.

## Chinese typography

Chinese-language pages use **LXGW WenKai (霞鹜文楷)**, loaded from the pinned
`lxgw-wenkai-webfont@1.1.0` CDN (regular and bold). If the CDN is unavailable,
the browser falls back to locally installed LXGW WenKai, PingFang SC, or
Microsoft YaHei. English text keeps Lato. The font-family rule lives in
`assets/css/global.css`; the CDN `<link>` tags are in the layouts.

## Deployment

The repository is the `LuckyFloraLu.github.io` GitHub Pages site. Push to `main`
and GitHub Pages builds it with Jekyll.

## Credits

Based on [academic-homepage](https://github.com/luost26/academic-homepage)
(MIT). Most of the template's demo publications, news, blog posts and showcase
were replaced with Flora's own content; a few blog and showcase examples are
kept as editable samples adapted to this site's Markdown format. The template's
visual style, page structure, scripts and styling are otherwise kept; the
content components were adapted to render the bilingual fields, and the
Publications section and Layout 2 were removed.

Chinese text uses [LXGW WenKai](https://github.com/lxgw/LxgwWenKai)
(SIL Open Font License 1.1), distributed by the
[lxgw-wenkai-webfont](https://github.com/chawyehsu/lxgw-wenkai-webfont) package.
