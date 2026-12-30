<p align="right"><a href="./README.md"><img src="https://img.shields.io/badge/VN-Ti%E1%BA%BFng%20Vi%E1%BB%87t-138c78?style=for-the-badge" alt="Tiếng Việt"></a> <a href="./README.en.md"><img src="https://img.shields.io/badge/EN-English-355d91?style=for-the-badge" alt="English"></a></p>

# Shop Badge · Góc Nhỏ
<p align="center"><strong>A responsive storefront demo with a browser-side shopping cart.</strong></p>

<p align="center">[Open demo](https://duongdvh.github.io/shop-badge/) · [GitHub](https://github.com/duongdvh/shop-badge)</p>

<p align="center"><img src="docs/images/overview.svg" alt="Shop Badge · Góc Nhỏ — illustrative concept" width="880"></p>

<p align="center"><sub>Illustration — not a real application screenshot.</sub></p>

| Highlight | Description |
|---|---|
| 01 | Shopping cart and VND prices |
| 02 | Responsive mobile design |
| 03 | Vanilla HTML, CSS and JavaScript |

---


A responsive storefront demo with a browser-side shopping cart.

## Features

- Shopping cart and VND prices
- Responsive mobile design
- Vanilla HTML, CSS and JavaScript

## Run

Open [the demo](https://duongdvh.github.io/shop-badge/).

For project-specific architecture and guidance, see [the source README](README.md).


---

## Detailed English guide

## About

Góc Nhỏ is a sample storefront built with vanilla HTML, CSS, and JavaScript. It lists products with VND prices and provides a live shopping cart. No package installation or build step is required.

## Open the site

- **Online:** [Visit Góc Nhỏ](https://duongdvh.github.io/shop-badge/).
- **Locally:** download or clone this repository and open `index.html` in a browser. You can also use VS Code with Live Server.

## Features

- Three sample products with VND prices.
- Add, increase, decrease, or remove cart items; quantity and subtotal update immediately.
- Cart contents persist in browser storage across reloads.
- Responsive layout for mobile and desktop.
- Product names, descriptions, and prices can be edited in `app.js`.

This is a browser-only storefront sample. It does not submit orders, process payments, or store data on a server.

## Customize

Edit the `products` array in `app.js` to change product names, categories, prices, and illustrations. Prices are integer VND amounts, such as `189000`. Adjust the layout in `styles.css` and page content in `index.html`.

## Project files

| File | Purpose |
|---|---|
| `index.html` | Storefront structure and cart area |
| `styles.css` | Responsive presentation |
| `app.js` | Products, cart behavior, and local persistence |
| `.github/workflows/deploy-pages.yml` | Automatic GitHub Pages publishing |


## Naming and commit conventions

These notes describe the current structure and suggest a consistent approach for new changes; existing file names and history are not automatically renamed or rewritten.

### Naming

- Keep the `index.html`, `app.js`, and `styles.css` entry points. Prefer JavaScript `camelCase` and kebab-case for new HTML IDs/CSS classes.
- Prefer descriptive names for new files and folders; use lowercase kebab-case where appropriate, without overriding framework conventions or existing Python/module names. Paths are case-sensitive; update references if a rename is necessary.
- New branch names may describe their purpose, e.g. `feat/short-description` or `fix/short-description`; keep the existing default branch.

### Commits

Some existing commits use Conventional Commits prefixes. For new work, prefer `type: short description`, e.g. `feat: add image preview`, `fix: handle empty state`, `docs: clarify setup`. Do not rewrite existing history.

- Keep each commit focused; inspect `git status`, `git diff`, and `git diff --cached`, then run the checks relevant to the change.
- Never commit secrets, real `.env` files, private data, or unnecessary generated files. Check third-party licenses and retain required notices and attribution.
- Add a `Co-authored-by: Name <email>` trailer only for a real consenting co-author; do not rewrite shared history. On GitHub use **Commit changes…**, or stage specific files and use `git commit -m "Describe the change"`.
