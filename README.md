# AMAZEN — Fashion E-commerce (React + SCSS)

A multi-page front-end clone of the AMAZEN clothing store mockups, built with
plain React (Vite), React Router, and SCSS. No UI framework, no CSS framework
— every component is hand-built and styled with its own `.scss` file.

## Getting started

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

Build for production:

```bash
npm run build
npm run preview
```

## What's included

**Pages / routes**

| Route                       | Page                                            |
| ---------------------------- | ------------------------------------------------ |
| `/`                          | Home — hero, categories, new arrivals, promos    |
| `/new-in`                    | New In — filterable product grid                 |
| `/men`, `/women`              | Gender landing pages with categories & best sellers |
| `/shoes`, `/accessories`      | Category landing pages                            |
| `/sale`                      | Sale — red banner + discount filter               |
| `/:gender/:category`          | Generic listing, e.g. `/women/tops`               |
| `/product/:id`                | Product detail — gallery, variants, add to cart   |
| `/cart`                       | Cart with quantity controls & order summary       |
| `/checkout`                   | 3-step checkout (Shipping → Payment → Review)     |
| `/about`                      | About Us — stats & values                         |
| `/contact`                    | Contact Us — info + form                          |
| `/faq`                        | FAQ accordion                                     |
| any unmatched URL             | 404                                                |

**State**

- `CartContext` (`src/context/CartContext.jsx`) holds the cart in memory
  using `useReducer` — add, update quantity, remove, clear. Wired into the
  Header badge, Cart and Checkout pages.

**Data**

- `src/data/products.js` — the full product catalogue (one shared source
  used by every page).
- `src/data/catalogData.js` — navigation links, category lists, FAQ
  content, footer links.
- `src/data/img.js` — every image in the app is requested through this one
  helper, currently pointing at Lorem Picsum placeholder photography. Swap
  the implementation here to point at your real product photos.

**Shared layout components** (so each page stays small)

- `ProductListingLayout` — filters + sort + grid + pagination, used by
  New In, Sale, and the generic category route.
- `CategoryLandingLayout` — hero + category circles + best sellers +
  promo banners, used by Men, Women, Shoes, Accessories.

## Project structure

```
src/
  components/      Reusable UI pieces (Header, Footer, ProductCard, ...)
  context/         CartContext (React Context + useReducer)
  data/            Mock product/category/FAQ data + image helper
  pages/           One folder per route, each with its own .jsx + .scss
  styles/          Shared variables, mixins, and a global reset
  App.jsx          Route definitions
  main.jsx         Entry point
```

## Notes

- Replace the placeholder images by editing `src/data/img.js` and
  `src/data/products.js`/`catalogData.js` with real photo URLs or local
  imports.
- The cart/checkout flow is fully client-side and doesn't call a real
  payment processor — wire up your own API in `Checkout.jsx` when you're
  ready to go live.
- Color and type tokens live in `src/styles/_variables.scss` — change them
  once and the whole site updates.
