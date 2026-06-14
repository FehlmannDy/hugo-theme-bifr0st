# **bifr0st** Hugo theme — Usage guide

A "Double Face" theme inherited from the **iTheme** design (Apple Newsroom style): one site, two browsing experiences switchable in a single click.

- 🌗 **Passion mode** (default): the blog, a chronological feed of articles, emoji reactions.
- 💼 **Pro mode**: the filterable portfolio and the interactive resume, designed for a recruiter.

---

## 1. Quick start

### Run the demo

```bash
cd ~/Hugo/bifr0st/exampleSite
~/Hugo/bin/hugo server
# then open http://localhost:1313
```

### Create a new site with the theme

```bash
hugo new site mysite
cp -r ~/Hugo/bifr0st mysite/themes/bifr0st
```

Then in `mysite/hugo.toml`:

```toml
theme = 'bifr0st'
```

> The demo (`exampleSite/`) uses `themesDir = '../..'` to point at the theme without copying it. On a real site, place the theme in `themes/` the usual way.

---

## 2. The Double Face system

### How it works

1. On load, a script reads the `?mode=passion` or `?mode=pro` URL parameter.
2. Otherwise, it reads the choice stored in `localStorage` (key `df-mode`).
3. Otherwise, **Passion mode** applies by default.
4. The `mode-passion` or `mode-pro` class is set on `<body>` **before rendering** (no visual flash).
5. The toggle in the navigation bar switches instantly, without a reload, and updates the URL (shareable).

### Direct links

- `https://mysite.com/?mode=passion` → opens the blog face
- `https://mysite.com/?mode=pro` → opens the recruiter face (put this on your printed resume!)

### Hiding content per mode

In any layout or HTML content, use the classes:

```html
<div class="df-passion-only">Visible only in Passion mode</div>
<div class="df-pro-only">Visible only in Pro mode</div>
```

---

## 3. Content structure

```
content/
├── posts/                  ← blog articles (Passion mode)
│   └── my-article/         ← Page Bundle: images next to the text
│       ├── index.md
│       ├── cover.png       ← article thumbnail
│       └── photo.jpg
├── portfolio/              ← projects (Pro mode)
│   └── my-project/
│       ├── index.md
│       └── cover.png
├── cv.md                   ← resume page (Pro mode)
└── about.md                ← About page (both modes)
```

### Create an article

```bash
hugo new posts/my-article/index.md
```

Article front matter:

```yaml
---
title: "My article"
date: 2026-06-12
description: "Subtitle shown under the title."
tags: ["Hugo", "Dev"]
cover: "cover.png"     # bundle image, automatically resized + WebP
---
```

### Create a portfolio project

```bash
hugo new portfolio/my-project/index.md
```

```yaml
---
title: "My project"
date: 2026-06-12
description: "A short pitch."
techs: ["Go", "Docker"]   # feeds the portfolio filters
cover: "cover.png"
repo: "https://github.com/..."   # optional: source code link
demo: "https://..."              # optional: live demo link
---
```

### The resume page

The resume is fully driven by the front matter of `content/cv.md`:

```yaml
---
title: "Curriculum Vitae"
layout: cv
pdf: "/cv-john-doe.pdf"        # file placed in static/, download button
experiences:
  - role: "Full-Stack Developer"
    company: "TechCorp — Lyon"
    start: "2024"
    end: "present"
    details: "Job description (Markdown allowed)."
    skills: ["Go", "Vue.js"]
education:
  - degree: "Master's in Computer Science"
    school: "University of Lyon 1"
    year: "2022"
skills:
  - name: "Languages"
    items: [![cover.jpg](../../T%C3%A9l%C3%A9chargements/cover.jpg)"Go", "TypeScript"]
---
Optional introduction text.
```

---

## 4. Images

### Standard Markdown

```markdown
![Alt text](photo.jpg "Centered caption")
```

→ automatic iTheme rendering: thin border, soft shadow, centered caption, **WebP q85** conversion + `srcset` when the image is in the Page Bundle.

### `img` shortcode (style control)

```markdown
{{</* img src="photo.jpg" alt="..." caption="My caption" style="center" */>}}
```

| `style`  | Rendering                                      |
|----------|------------------------------------------------|
| `center` | Reading column, 720 px max (default)           |
| `full`   | Full width (full-bleed), no border             |
| `card`   | Compact 480 px, slight zoom on hover           |

Optional `link="https://..."` parameter to make the image clickable.

### `gallery` shortcode

Place your photos in a bundle subfolder (e.g. `gallery/`), then:

```markdown
{{</* gallery match="gallery/*" */>}}
```

→ responsive grid of 600×450 WebP thumbnails, linking to the full-resolution image.

---

## 5. Code blocks

**Chroma** highlighting (native to Hugo), rounded corners, language label on top, a **Copy** button:

````markdown
```python
print("hello")
```
````

### Line highlighting

````markdown
```go {hl_lines="3-4"}
...
```
````

The Chroma style is changed in `hugo.toml` (`[markup.highlight] style = 'github'`).

---

## 6. Mermaid diagrams

```markdown
{{</* mermaid */>}}
graph LR
    A[Start] --> B[End]
{{</* /mermaid */>}}
```

- The library (≈ 200 KB) is loaded **only on pages that use the shortcode**.
- The Mermaid theme is preconfigured to match the iTheme aesthetic (soft gray, SF Pro font).

---

## 7. Emoji reactions

A reactions bar (👍 ❤️ 💡) at the end of an article, with no comment system. Configured in `hugo.toml`:

```toml
[params.reactions]
  enabled = true
  provider = 'local'        # per-browser counters (localStorage) — ideal for testing
  # provider = 'lyket'      # counters shared between visitors
  # lyketApiKey = 'pt_xxx'  # PUBLIC Lyket key (free: lyket.dev)
```

- `local`: works without any service, but each visitor only sees their own clicks.
- `lyket`: create a free account at [lyket.dev](https://lyket.dev), copy the public key → real shared counters.
- Customizable emojis: `emojis = ["👍", "❤️", "💡"]`.

---

## 8. Full configuration (reference)

```toml
baseURL = 'https://mysite.com/'
languageCode = 'en'
title = 'My Site'
theme = 'bifr0st'

[markup.highlight]
  style = 'github'      # code highlighting theme
  noClasses = true

[params]
  description = "Site description (SEO)"
  defaultCover = 'img/default-cover.png'  # fallback thumbnail
  email = 'me@example.com'

  [params.pro]                       # Pro-mode home page hero
    headline = "First name, Developer"
    tagline = "A short pitch."

  [params.reactions]
    enabled = true
    provider = 'local'

  [[params.socialMedia]]             # footer links
    name = 'GitHub'
    url = 'https://github.com/...'

  [[params.blogroll]]
    name = 'Hugo'
    url = 'https://gohugo.io/'
```

---

## 9. Built-in optimizations

- **Images**: resizing + WebP q85 + `srcset`/`sizes` + `loading="lazy"` via Page Bundles.
- **CSS**: the 3 stylesheets (iTheme base + bifr0st layer) are concatenated, minified and fingerprinted into a single file.
- **JS**: a single minified bundle (`js.Build`), loaded with `defer`, zero dependencies.
- **Mermaid**: per-page conditional loading.
- **Fonts**: the system SF Pro stack inherited from iTheme — no font downloads.

## 10. Deployment

```bash
cd ~/Hugo/bifr0st/exampleSite
~/Hugo/bin/hugo build --minify
# the static site is in public/, ready to deploy to Netlify, Vercel, GitHub Pages…
```

Don't forget to set the real `baseURL` in `hugo.toml` before the production build.
