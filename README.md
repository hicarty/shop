# Haven Carty — Shopify Theme

A customised Shopify Dawn theme based on **Dawn 16.2.0**, adapted to bring the Haven Carty portfolio and e-commerce experience into Shopify's native storefront architecture.

The theme combines Dawn's established Shopify functionality with the restrained visual identity of the original v0 portfolio: monochrome styling, Inter typography, editorial layouts, generous spacing and considered navigation.

## Project overview

This repository contains the Shopify storefront theme developed from the original Haven Carty portfolio project.

The migration replaces the earlier standalone Liquid theme implementation with an official Dawn foundation, preserving Shopify's native commerce functionality while adapting the storefront's design and content experiences.

### Design direction

- Minimal black, white and grey colour palette.
- Inter typography and carefully spaced lettering.
- Editorial layouts and considered image grids.
- Haven Carty navigation and visual identity.
- Consistent styling across desktop and mobile storefront experiences.
- Native Shopify interactions rather than custom replacements for core commerce functionality.

## Storefront experiences

The theme carries the original portfolio's visual direction into the following storefront experiences:

- **Home** — Editorial landing page and featured content.
- **Suits** — Suit collection and product discovery.
- **Knitwear** — Knitwear collection and product discovery.
- **E-commerce** — Dynamic Shopify product catalogue.
- **Designers** — Designer-focused editorial content.
- **About** — Brand and portfolio information.
- **Contact** — Contact experience and enquiry forms.

Additional native Shopify templates and functionality are styled to maintain a consistent experience.

## Shopify functionality

The theme uses Dawn's native Shopify architecture wherever possible.

This includes:

- Dynamic product and collection rendering.
- Native product forms and variant selection.
- Shopping cart and cart drawer functionality.
- Shopify search.
- Blog and article templates.
- Standard content pages.
- Password-protected storefront experience.
- Theme editor settings and configurable sections.
- Responsive layouts.
- Shopify-compatible localisation and storefront functionality.

The catalogue remains connected to Shopify's existing product records. No duplicate or hardcoded sample product catalogue has been introduced.

Existing affiliate-product support and contact form functionality have also been retained.

## Theme architecture

The implementation is based on Shopify Dawn 16.2.0.

The theme uses Shopify's native Liquid, JSON templates, sections, snippets, assets and configuration files.

Key directories:

| Directory | Purpose |
|---|---|
| `assets/` | Stylesheets, JavaScript and visual assets |
| `config/` | Theme settings and configuration |
| `layout/` | Main storefront layouts |
| `locales/` | Translation and language resources |
| `sections/` | Modular storefront sections |
| `snippets/` | Reusable Liquid components |
| `templates/` | Page, product, collection and other templates |

## Development

The theme is designed to be developed and maintained using Shopify's native tooling.

### Requirements

- A Shopify store.
- Shopify CLI.
- Node.js (as required by the development tooling).
- Git.

### Local development

Install Shopify CLI following the official documentation:

https://shopify.dev/docs/themes/tools/cli

Authenticate with the appropriate Shopify store:

```bash
shopify auth login
```

Navigate to the theme directory:

```bash
cd shopify-theme
```

Start a development preview:

```bash
shopify theme dev
```

Run Shopify's theme validation:

```bash
shopify theme check
```

## Repository structure

The repository separates the Shopify theme from the original portfolio application.

- `shopify-theme/` — Customised Dawn 16.2.0 Shopify theme.
- `roadmap.md` — Project roadmap and remaining implementation tasks.
- Migration ledger — Records migration decisions, completed work and outstanding handoff items.

The original Lovable portfolio and `/shop` application remain unchanged by the Shopify theme migration.

## Deployment and handoff

A new owner-uploadable Shopify theme ZIP has been prepared for installation through Shopify.

The migration does not automatically publish or replace the live storefront.

The following steps remain under store-owner control:

1. Upload the packaged theme to Shopify.
2. Preview the theme against the connected Shopify store.
3. Confirm that existing products and collections are available to the storefront.
4. Review imagery, navigation, responsive layouts and theme editor settings.
5. Test product selection, cart interactions and checkout.
6. Publish the theme when approved.

The existing live theme and Shopify product records have not been modified as part of this work.

## Validation

The implementation is intended to retain Dawn's native theme architecture and Shopify compatibility.

Validation includes:

- Liquid and theme structure checks.
- JSON template and settings inspection.
- Shopify Theme Check.
- Review of native Shopify product and collection integration.
- Confirmation that no sample product catalogue or duplicated product records have been introduced.

Shopify preview, store-specific product availability and checkout still require verification in the owner's Shopify environment.

## Credits and licensing

This theme is built on [Shopify Dawn](https://github.com/Shopify/dawn), Shopify's reference open-source theme.

Dawn's original licensing terms are retained. See [`LICENSE.md`](LICENSE.md) for details.

Original portfolio design direction and Haven Carty branding are specific to this project.

---

**Project:** Haven Carty  
**Platform:** Shopify  
**Base theme:** Dawn 16.2.0  
**Architecture:** Shopify Liquid / JSON templates  
**Status:** Custom theme migration and packaging completed; owner-side preview and deployment verification outstanding.
