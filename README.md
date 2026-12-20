# Voltly – Electronics store (plain HTML, CSS, JavaScript)

No install and no build. Double-click `index.html` to open the store in your browser.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page shell: header, footer, script tags |
| `css/style.css` | All styles (colors and fonts are CSS variables at the top) |
| `js/products.js` | Products and categories: edit this to change what you sell |
| `js/cart.js` | Cart logic, saved in the browser |
| `js/app.js` | Pages (home, shop, product, cart, checkout) and routing |

## Customize

- Products, prices, specs: `js/products.js`
- Shipping rules: `FREE_SHIPPING_AT` and `SHIPPING_FEE` in `js/cart.js`
- Product photos: replace the `art()` function in `js/app.js` with an `<img>` tag
- Real orders and payments: the `submit` handler in `bindCheckout()` in `js/app.js`

## Publish on GitHub Pages

1. Create an empty repository on GitHub and push this folder to the `main` branch.
2. Open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The workflow in `.github/workflows/deploy.yml` publishes the site on every push.
   Your site will be at `https://<username>.github.io/<repo-name>/`.
