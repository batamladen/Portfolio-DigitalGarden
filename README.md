# Digital Garden – Setup Guide

Files generated to match `batamladen.com` style with **soft purple (#9b7fd4)** as the garden accent.

---

## 1. Replace these files in your Docusaurus project

Copy the following into your existing `blog/` (or whatever you named it) project:

```
docusaurus.config.js          ← replaces existing
sidebars.js                   ← replaces existing
src/css/custom.css            ← replaces existing
src/pages/index.js            ← replaces existing
src/pages/index.module.css    ← new file
docs/intro.md                 ← replaces existing
docs/notes/index.md           ← new folder + file
docs/writeups/index.md        ← new folder + file
docs/articles/index.md        ← new folder + file
```

---

## 2. Add your logo

Put your logo file (`logo.webp` — same one from main site) into:
```
static/img/logo.webp
```

If you want to use text-only instead, open `docusaurus.config.js` and remove the `logo:` block from the navbar section, and change `title: ''` to `title: 'Digital Garden'`.

---

## 3. File structure for your content

```
docs/
  notes/
    index.md          ← already included
    your-note.md      ← add your notes here
    linux-basics.md
  writeups/
    index.md          ← already included
    ctf-name-2024.md  ← add writeups here
  articles/
    index.md          ← already included
    your-article.md   ← add articles here

blog/
  2024-01-01-post-title.md   ← blog posts go here (unchanged from default)
```

### Frontmatter template for notes/writeups/articles:
```markdown
---
title: Your Title
description: Short description
tags: [ctf, linux, python]
date: 2025-01-15
---

Your content here...
```

### Frontmatter template for blog posts:
```markdown
---
title: My Post Title
authors: [batamladen]
tags: [personal, update]
---

Your content here...
```

---

## 4. Install & run

```bash
npm install
npm start
```

---

## 5. Deploy to subdomain

If hosting on GitHub Pages, set in `docusaurus.config.js`:
```js
url: 'https://digitalgarden.batamladen.com',
baseUrl: '/',
```

For Netlify/Vercel/Cloudflare Pages — just point your subdomain to the deployment and it will work out of the box.

---

## Color reference (matching batamladen.com pages)

| Page | Color |
|------|-------|
| Home | `#6a9367` (green) |
| About | `#d47e50` (orange) |
| Portfolio | `#5087d4` (blue) |
| Contact | `#d56161` (red) |
| **Digital Garden** | `#9b7fd4` (purple) |