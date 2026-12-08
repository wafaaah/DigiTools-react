# DigiTools

DigiTools is a responsive storefront for discovering digital products for creative work, productivity, learning, and more. It features a warm brown-and-nude visual identity, an illustrated editorial homepage, and a simple demo shopping flow.

## Features

- Browse eight digital products, search by name or description, filter by category, and sort the collection.
- Add and remove products in a session-based cart; review an order summary and a demo bill.
- Sign in with one of ten sample accounts to unlock cart and purchase actions.
- Switch between light and dark themes and between English and Bangla. Preferences are saved in the browser.
- Responsive layouts, a custom logo, gradient accents, and toast notifications.

## Tech stack

- React 19 and JavaScript
- Vite 6
- Tailwind CSS 4 and DaisyUI 5
- React Toastify
- JSON product catalogue (`public/Tools.json`)

## Getting started

Requirements: Node.js 20 or newer and npm.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite to use the storefront.

## Demo sign-in

Use any of the demo account emails listed in the login form. For example:

- Email: `ava.morgan@digitools.demo`
- Password: `DigiToolsDemo1!`

All ten sample accounts use the same demo password. These accounts are for local demonstration only.

## Useful commands

```bash
npm run dev      # Start the development server
npm run lint     # Check the code with ESLint
npm run build    # Create a production build in dist/
npm run preview  # Preview the production build locally
```

## Deployment

The project is configured for the repository path `/DigiTools-react/` on GitHub Pages. The workflow at `.github/workflows/deploy.yml` runs lint, builds the site, and deploys `dist/` to GitHub Pages when changes are pushed to `main` or when manually triggered.

Once GitHub Pages is configured to publish with GitHub Actions, the site is available at:

<https://wafaaah.github.io/DigiTools-react/>

If you deploy under a different URL path, update `base` in `vite.config.js`.

## Project layout

```text
DiGiTools-react/
├── .github/workflows/      # GitHub Pages deployment workflow
├── public/
│   └── Tools.json          # Product catalogue
└── src/
    ├── Component/          # Storefront sections, product cards, cart, and controls
    ├── Pages/              # Home and login pages
    ├── context/            # Theme and language preferences
    └── data/               # Demo accounts and English-to-Bangla translations
```

## Demo limitations

Authentication uses an in-app sample account list; it is not a secure authentication service. Checkout only previews a bill: it does not save orders, connect to a payment provider, or charge a customer. Connect production authentication and payment services before accepting real users or payments.
