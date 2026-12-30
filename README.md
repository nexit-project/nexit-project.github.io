<p align="center">
  <img src="static/img/logo.svg" width="180" alt="nexit">
</p>

<h1 align="center">nexit</h1>
<p align="center"><b>Think outside. Boot inside.</b></p>

The website and documentation for nexit, a FreeBSD-based operating system. nexit is only in planning for now. Built with Docusaurus 3.10.2 and Bootstrap 6.0.0-alpha.2.

## Run it

You need Node.js 20 or newer.

```bash
npm install
npm start        # local preview at http://localhost:3000
npm run build    # finished site in build/
```

## Where things are

| Path | What it holds |
| --- | --- |
| `src/pages/index.js` | Home page |
| `docs/` | Documentation. Add a `.md` file and it appears in the menu |
| `src/pages/*.md` | Architecture, About and Team, in Markdown |
| `src/css/motion.css` | Animations shared by all pages |
| `src/css/custom.css` | Colors and type for the Docusaurus theme |
| `src/scss/bootstrap.scss` | Which Bootstrap components are included, and their colors |
| `docusaurus.config.js` | Address, menu and footer |

After a change in `src/scss/bootstrap.scss`, run `npm run css`.

## Add a page

A new documentation page is one file, for example `docs/faq.md`:

```md
---
sidebar_position: 6
title: Common questions
---

Write here in Markdown.
```

For a page outside the documentation, put the file in `src/pages/` and add a link in `docusaurus.config.js`. Copy the top of `src/pages/about.md`.

`docs/writing.md` shows how to add highlighted code and Mermaid diagrams.

These components work in any Markdown page without an import: `<Layers />`, `<Lineage />`, `<Compare />` and `<Member>`. Put members inside `<Team>` to show them in two columns. Photos for the team go in `static/img/team/`.

## Animations

To make something appear on scroll, wrap it in `<Motion>` and add `data-rise=""` to the parts that should move. People who ask their system for less motion see the finished page at once.

## Bootstrap components

Ready to use in pages and in `.mdx` files: buttons, accordion, avatar, badge, card, chip, dialog, drawer, list group, nav and tabs, placeholder, progress, spinner, stepper, toast and tooltip.

```jsx
<a className="btn-solid theme-primary" href="/docs/intro">Read the docs</a>
```

- Card and badge need the extra class `bs` (`card bs`), because Docusaurus has its own.
- Components with a script load it in the browser, as `src/components/BuildTabs` does.
- Navbar, menu, pagination, breadcrumb, alert, collapse, grid and utilities are left out because they clash with Docusaurus.

Bootstrap 6 is an alpha. The version is pinned, so read its release notes before you upgrade.

## Publish

The configuration expects the repository `nexit-project/nexit-project.github.io`. Then run:

```bash
GIT_USER=<your GitHub name> npm run deploy
```

For another address, change `url` and `BASE_URL` in `docusaurus.config.js`.

---

<p align="center"><code>exit(0)</code> to something better.</p>
