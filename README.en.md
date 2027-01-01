<div align="right">
  <a href="README.md"><img src="https://img.shields.io/badge/Tiếng_Việt-red" alt="Tiếng Việt"></a>
  <a href="README.en.md"><img src="https://img.shields.io/badge/English-blue" alt="English"></a>
</div>

# Shop Badge · Góc Nhỏ

Responsive sample storefront with a browser-side shopping cart.


## Demo

<p align="center"><img src="docs/images/overview.svg" width="880" alt="Shop Badge · Góc Nhỏ"></p>

Concept illustration, not an application screenshot.

[Open demo / view releases](https://duongdvh.github.io/shop-badge/)

## Table of contents

- [Introduction](#introduction)
- [Features](#features)
- [Technology](#technology)
- [System requirements and installation](#system-requirements-and-installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [Directory structure](#directory-structure)
- [Testing](#testing)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [FAQ](#faq)
- [License and contact](#license-and-contact)

## Introduction

Frontend sample for HTML/CSS/JS learners and storefront UI experiments.

## Features

- Three sample products with VND prices.
- Add, increment/decrement, remove; instant subtotals.
- Cart persistence across reloads and responsive layout.

## Technology

HTML, CSS, JavaScript, localStorage.

## System requirements and installation

Requires a modern browser; no npm or build. For a local HTTP preview, install Git and Python 3, then run:

```bash
git clone https://github.com/duongdvh/shop-badge.git
cd shop-badge
python -m http.server 8080
```

Open http://localhost:8080/. On Windows, use `py -m http.server 8080` if needed.

## Usage

Select a product, add it, and change the quantity in the cart.

## Configuration

Edit the `products` array in `app.js` (integer VND prices, e.g. `189000`). Modify `styles.css` and `index.html` as needed.

## Directory structure

- `index.html`
- `styles.css`
- `app.js`
- `.github/workflows/deploy-pages.yml`

## Testing

Open the UI on desktop and mobile, exercise the primary flow, inspect console and asset paths.

## Roadmap

[CẦN BỔ SUNG] — official roadmap not confirmed.

## Contributing

Dedicated `CONTRIBUTING.md`: [CẦN BỔ SUNG]. Open an issue or PR, keep the scope focused, verify changes and do not commit tokens or private data.

## FAQ

**Does it process orders or payments?** No. Frontend demo only, without a backend or payment system.

## License and contact

See the terms and scope in the [existing LICENSE](LICENSE). This documentation does not modify licensing or asset rights.

Repository owner / contact: [@duongdvh](https://github.com/duongdvh). Report issues via [Issues](https://github.com/duongdvh/shop-badge/issues).

**Detailed documentation before standardization:** [README.en.md](https://github.com/duongdvh/shop-badge/blob/86c7681560bb7f088df1d98e2c5043c3d5ff5403/README.en.md). Retained for advanced instructions and prior conventions; recheck against current source.
