# PetStock Landing Page

Landing page of **PetStock**, the inventory and sales platform for small pet stores, built by **Nexora** for the Web Applications course (1ASI0730) at UPC.

| | URL |
|---|---|
| Landing page | https://1asi0730-2620-8074-petstock.github.io/LandingPage/ |
| Web application | https://petstock-frontend.onrender.com |

## Tech stack

HTML5, CSS3 and JavaScript, with no frameworks or build step.

## Main features

- Responsive landing page for desktop, tablet and mobile.
- Spanish and English language support.
- Hero section with PetStock product presentation.
- Benefits and value proposition sections.
- "How it works" section with application screenshots.
- Store segmentation for different types of pet stores.
- Pricing section.
- Application previews.
- Product and team video section.
- FAQ with accessible expandable questions.
- Terms, privacy and other footer information.
- Accessibility features such as skip navigation, keyboard focus states and ARIA attributes.
- SEO metadata and Open Graph information.

## Structure

```text
LandingPage/
├── index.html
├── README.md
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
│
├── styles/
│   ├── beneficios.css
│   ├── como-funciona.css
│   ├── faq.css
│   ├── final-cta.css
│   ├── footer.css
│   ├── general.css
│   ├── precios.css
│   ├── segmentos.css
│   ├── videos.css
│   └── vistas-previas.css
│
└── assets/
    ├── images/
    │   ├── cash-register.webp
    │   ├── dashboard.webp
    │   ├── inventory-alerts.webp
    │   └── ...
    │
    ├── Dashboard.png
    ├── Proveedor.png
    ├── Stock.png
    │
    └── i18n/
        ├── en.json
        ├── es.json
        └── i18n.js
```

### Main files

| Path | Content |
|---|---|
| `index.html` | Main landing page and all website sections |
| `styles/` | CSS files organized by landing page section |
| `assets/images/` | Store photographs and application preview images |
| `assets/i18n/en.json` | English translations |
| `assets/i18n/es.json` | Spanish translations |
| `assets/i18n/i18n.js` | Language switching and translation logic |
| `CHANGELOG.md` | Project version history |

The **Iniciar sesión** button opens the PetStock web application.

## Landing page sections

The landing page includes:

1. Hero
2. Problem statement
3. Benefits
4. How it works
5. Store segments
6. Pricing
7. Application previews
8. Videos
9. Final call to action
10. FAQ
11. Footer

## Internationalization

The landing page supports:

- English (`en`)
- Spanish (`es`)

Translations are stored in JSON files under:

```text
assets/i18n/
```

The language switcher updates the page content dynamically and also updates the document language for accessibility and SEO.

## Accessibility

The landing page includes accessibility improvements such as:

- Skip-to-content link.
- Semantic HTML structure.
- Accessible navigation.
- Keyboard focus states.
- `aria-expanded` attributes for FAQ controls.
- Accessible footer modal.
- `role="dialog"` and `aria-modal` for modal content.
- Escape key support for closing the footer modal.
- Descriptive image alternative text.
- Responsive layout for different screen sizes.

## Images

Application screenshots and store photographs are stored locally inside:

```text
assets/images/
```

The landing page uses application screenshots to demonstrate PetStock functionality, including:

- Dashboard
- Product registration
- Inventory alerts
- Cash register
- Other application views

Store photographs are used in the store segmentation section to visually represent different types of pet stores.

## Videos

The landing page includes a dedicated videos section with:

- Product presentation video.
- Team presentation video.

Videos are embedded using YouTube and loaded lazily to improve page performance.

The video URLs are centralized in the JavaScript configuration:

```js
const VIDEO_URLS = {
  product: "",
  team: "https://www.youtube.com/embed/_8SUuAcAFlk"
};
```

The product video can be added later by updating the `product` URL without changing the HTML structure.

## Run locally

Serve the folder with any static server, for example:

```bash
npx serve .
```

A static server is needed because the translations are loaded with `fetch`.

## Deployment

GitHub Pages publishes the `main` branch.

The deployed landing page is available at:

https://1asi0730-2620-8074-petstock.github.io/LandingPage/

The PetStock web application is deployed separately at:

https://petstock-frontend.onrender.com

## Development workflow

The project follows a Git-based workflow using feature branches and the `develop` branch for integration.

Before creating a release, changes are reviewed and integrated into the release branch.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) and [CHANGELOG.md](CHANGELOG.md).

## License

[MIT](LICENSE)