// ---------- helpers ----------
const $main = document.getElementById('main')
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))

let toastTimer
function toast(msg) {
  const t = document.getElementById('toast')
  t.textContent = msg
  t.classList.add('show')
  clearTimeout(toastTimer)
  toastTimer = setTimeout(() => t.classList.remove('show'), 1800)
}

// Simple line illustrations so no image files are needed.
// To use photos, replace art() with: `<img src="images/${p.id}.jpg" alt="${p.name}">`
function art(type, color) {
  const g = {
    phone: `<rect x="68" y="14" width="64" height="132" rx="10" fill="${color}"/><rect x="74" y="24" width="52" height="108" rx="4" fill="#fff"/><line x1="92" y1="19" x2="108" y2="19"/><circle cx="100" cy="78" r="14" stroke="${color}"/>`,
    laptop: `<rect x="42" y="30" width="116" height="78" rx="6" fill="#fff"/><rect x="50" y="38" width="100" height="62" fill="${color}" stroke="none"/><path d="M24 118h152l-10 14H34z" fill="#d4d8d6"/>`,
    headphones: `<path d="M44 100V84a56 56 0 0 1 112 0v16"/><rect x="34" y="92" width="26" height="46" rx="10" fill="${color}"/><rect x="140" y="92" width="26" height="46" rx="10" fill="${color}"/>`,
    earbuds: `<rect x="56" y="30" width="22" height="50" rx="11" fill="${color}"/><line x1="67" y1="80" x2="67" y2="112"/><rect x="122" y="30" width="22" height="50" rx="11" fill="${color}"/><line x1="133" y1="80" x2="133" y2="112"/><rect x="76" y="122" width="48" height="24" rx="12" fill="#fff"/>`,
    speaker: `<rect x="60" y="34" width="80" height="100" rx="26" fill="${color}"/><circle cx="100" cy="68" r="14" fill="#fff"/><circle cx="100" cy="106" r="8" fill="#fff"/>`,
    watch: `<path d="M80 12h40l4 30H76zM76 118h48l-4 30H80z" fill="#d4d8d6"/><rect x="64" y="40" width="72" height="80" rx="20" fill="${color}"/><rect x="72" y="48" width="56" height="64" rx="14" fill="#fff"/><path d="M88 80h10l6-12 6 22 4-10h6" stroke="${color}"/>`,
    charger: `<rect x="64" y="40" width="72" height="72" rx="10" fill="${color}"/><rect x="80" y="18" width="10" height="22" fill="#fff"/><rect x="110" y="18" width="10" height="22" fill="#fff"/><rect x="80" y="76" width="40" height="10" rx="5" fill="#fff"/>`,
    powerbank: `<rect x="52" y="34" width="96" height="92" rx="14" fill="${color}"/><rect x="68" y="108" width="12" height="6" fill="#fff"/><rect x="88" y="108" width="12" height="6" fill="#fff"/><path d="M104 52 92 74h14l-6 20 18-26h-14z" fill="#ff6a1a"/>`,
    hub: `<ellipse cx="100" cy="116" rx="46" ry="12" fill="#d4d8d6"/><path d="M54 116V76a46 22 0 0 1 92 0v40a46 12 0 0 1-92 0z" fill="${color}"/><circle cx="100" cy="74" r="6" fill="#ff6a1a"/>`,
    monitor: `<rect x="30" y="22" width="140" height="90" rx="6" fill="#fff"/><rect x="38" y="30" width="124" height="74" fill="${color}" stroke="none"/><path d="M100 112v22M74 138h52"/>`
  }[type] || ''
  return `<svg viewBox="0 0 200 160" aria-hidden="true"><g fill="none" stroke="#101820" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${g}</g></svg>`
}

const specRows = (specs, limit) =>
  Object.entries(specs).slice(0, limit || undefined).map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')

function priceHtml(p) {
  return `<p class="price">${money(p.price)}${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ''}</p>`
}

function cardHtml(p) {
  return `
  <article class="card">
    <a class="art-box" href="#/product/${p.id}" aria-label="${esc(p.name)}">${art(p.art, p.color)}${p.oldPrice ? '<span class="tag">Sale</span>' : ''}</a>
    <div class="body">
      <p class="brand muted">${esc(p.brand)}</p>
      <h3><a href="#/product/${p.id}">${esc(p.name)}</a></h3>
      <table class="spec"><tbody>${specRows(p.specs, 3)}</tbody></table>
      <div class="foot">${priceHtml(p)}<button class="btn small" data-add="${p.id}">Add to cart</button></div>
    </div>
  </article>`
}

// ---------- views ----------
function homeView() {
  const hero = getProduct('calm-anc')
  const featured = ['nova-x2', 'aero-14', 'pulse-w3', 'volt-65'].map(getProduct)
  return `
  <section class="hero">
    <div class="wrap hero-grid">
      <div>
        <h1>Electronics with the specs up front.</h1>
        <p class="lead">Every product shows battery, power and size before you click. Compare real numbers, then buy.</p>
        <div class="actions">
          <a href="#/shop" class="btn">Shop all products</a>
          <a href="#/shop?sale=1" class="btn ghost">See deals</a>
        </div>
      </div>
      <div class="spotlight">
        <div class="art">${art(hero.art, hero.color)}</div>
        <div class="info">
          <p class="muted">Best seller · ${esc(hero.brand)}</p>
          <h2>${esc(hero.name)}</h2>
          <table class="spec"><tbody>${specRows(hero.specs)}</tbody></table>
          <div class="buy-row">${priceHtml(hero)}<button class="btn" data-add="${hero.id}">Add to cart</button></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section wrap">
    <div class="section-head"><h2>Shop by category</h2></div>
    <div class="cats">${categories.map((c) => `<a class="cat" href="#/shop?category=${c.id}">${c.label}</a>`).join('')}</div>
  </section>

  <section class="section wrap">
    <div class="section-head"><h2>Popular right now</h2><a href="#/shop" class="text-link">View all</a></div>
    <div class="grid">${featured.map(cardHtml).join('')}</div>
  </section>

  <section class="section wrap">
    <ul class="promises">
      <li><strong>Free shipping over $100</strong><span class="muted">Delivered in 2–4 working days.</span></li>
      <li><strong>30-day returns</strong><span class="muted">Not right? Send it back for a refund.</span></li>
      <li><strong>2-year warranty</strong><span class="muted">On every product we sell.</span></li>
    </ul>
  </section>`
}

const shopState = { price: null, sort: 'featured' }

function shopView(params) {
  const maxPrice = Math.ceil(Math.max(...products.map((p) => p.price)) / 50) * 50
  const key = params.toString()
  if (shopState.key !== key) { shopState.key = key; shopState.price = maxPrice }

  const category = params.get('category') || ''
  const q = (params.get('q') || '').toLowerCase()
  const sale = params.get('sale') === '1'

  let list = products.filter((p) => p.price <= shopState.price)
  if (category) list = list.filter((p) => p.category === category)
  if (sale) list = list.filter((p) => p.oldPrice)
  if (q) list = list.filter((p) => `${p.name} ${p.brand} ${p.desc}`.toLowerCase().includes(q))
  const sorters = {
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating
  }
  if (sorters[shopState.sort]) list = [...list].sort(sorters[shopState.sort])

  const title = q ? `Results for “${esc(params.get('q'))}”`
    : sale ? 'Deals'
    : (categories.find((c) => c.id === category) || {}).label || 'All products'

  const catBtn = (id, label) => `<button class="${category === id ? 'on' : ''}" data-cat="${id}">${label}</button>`

  return `
  <div class="wrap section shop">
    <aside class="filters" aria-label="Filters">
      <h3>Category</h3>
      ${catBtn('', 'All products')}${categories.map((c) => catBtn(c.id, c.label)).join('')}
      <h3 class="gap">Max price: <span id="price-label">${money(shopState.price)}</span></h3>
      <input id="price-range" type="range" min="20" max="${maxPrice}" step="10" value="${shopState.price}" aria-label="Maximum price" />
    </aside>
    <div>
      <div class="section-head">
        <div><h1>${title}</h1><p class="muted">${list.length} ${list.length === 1 ? 'product' : 'products'}</p></div>
        <div class="field sort">
          <label for="sort">Sort by</label>
          <select id="sort">
            ${[['featured', 'Featured'], ['price-asc', 'Price: low to high'], ['price-desc', 'Price: high to low'], ['rating', 'Top rated']]
              .map(([v, l]) => `<option value="${v}" ${shopState.sort === v ? 'selected' : ''}>${l}</option>`).join('')}
          </select>
        </div>
      </div>
      ${list.length
        ? `<div class="grid">${list.map(cardHtml).join('')}</div>`
        : `<div class="empty"><h2>No products match</h2><p class="muted">Raise the price limit or clear the category to see more.</p><a href="#/shop" class="btn">Clear filters</a></div>`}
    </div>
  </div>`
}

function productView(id) {
  const p = getProduct(id)
  if (!p) {
    return `<div class="wrap section"><div class="empty"><h2>Product not found</h2><p class="muted">This product may have been removed.</p><a href="#/shop" class="btn">Back to shop</a></div></div>`
  }
  const related = products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 3)
  return `
  <div class="wrap section">
    <nav class="crumbs muted" aria-label="Breadcrumb"><a href="#/shop">Shop</a> / ${esc(p.name)}</nav>
    <div class="detail">
      <div class="art">${art(p.art, p.color)}</div>
      <div class="info">
        <p class="muted">${esc(p.brand)}</p>
        <h1>${esc(p.name)}</h1>
        <p aria-label="Rated ${p.rating} out of 5">★ ${p.rating} / 5</p>
        <p>${esc(p.desc)}</p>
        <p class="price big">${money(p.price)}${p.oldPrice ? `<s>${money(p.oldPrice)}</s><span class="tag">Save ${money(p.oldPrice - p.price)}</span>` : ''}</p>
        <p class="${p.stock <= 10 ? 'stock-low' : 'stock-ok'}">${p.stock <= 10 ? `Only ${p.stock} left` : 'In stock'}</p>
        <div class="buy">
          <div class="field qty-field"><label for="qty">Quantity</label><input id="qty" type="number" min="1" max="${p.stock}" value="1" /></div>
          <button class="btn" id="add-detail" data-id="${p.id}">Add to cart</button>
          <a href="#/cart" class="btn ghost">Go to cart</a>
        </div>
        <h2 style="font-size:1.2rem">Specifications</h2>
        <table class="spec"><tbody>${specRows(p.specs)}</tbody></table>
      </div>
    </div>
    ${related.length ? `<section class="related"><h2>More in this category</h2><div class="grid">${related.map(cardHtml).join('')}</div></section>` : ''}
  </div>`
}

function cartView() {
  const lines = Cart.lines()
  if (!lines.length) {
    return `<div class="wrap section"><h1 class="page-title">Your cart</h1><div class="empty"><h2>Your cart is empty</h2><p class="muted">Add a product to see it here.</p><a href="#/shop" class="btn">Browse products</a></div></div>`
  }
  const ship = Cart.shipping()
  return `
  <div class="wrap section">
    <h1 class="page-title">Your cart</h1>
    <div class="layout">
      <ul class="lines">
        ${lines.map(({ product: p, qty }) => `
        <li class="line">
          <a class="thumb" href="#/product/${p.id}" aria-label="${esc(p.name)}">${art(p.art, p.color)}</a>
          <div>
            <h3><a href="#/product/${p.id}">${esc(p.name)}</a></h3>
            <p class="muted">${esc(p.brand)} · ${money(p.price)} each</p>
            <button class="link-btn" data-remove="${p.id}">Remove</button>
          </div>
          <div class="qty">
            <button aria-label="Decrease quantity" data-dec="${p.id}">−</button>
            <span aria-live="polite">${qty}</span>
            <button aria-label="Increase quantity" data-inc="${p.id}" ${qty >= p.stock ? 'disabled' : ''}>+</button>
          </div>
          <p class="price sum">${money(p.price * qty)}</p>
        </li>`).join('')}
      </ul>
      <aside class="summary">
        <h2>Order summary</h2>
        <dl>
          <div><dt>Subtotal</dt><dd>${money(Cart.subtotal())}</dd></div>
          <div><dt>Shipping</dt><dd>${ship ? money(ship) : 'Free'}</dd></div>
          <div class="total"><dt>Total</dt><dd>${money(Cart.total())}</dd></div>
        </dl>
        ${ship ? `<p class="muted note">Add ${money(FREE_SHIPPING_AT - Cart.subtotal())} more for free shipping.</p>` : ''}
        <a href="#/checkout" class="btn block">Go to checkout</a>
      </aside>
    </div>
  </div>`
}

function checkoutView() {
  const lines = Cart.lines()
  if (!lines.length) {
    return `<div class="wrap section"><div class="empty"><h2>Your cart is empty</h2><a href="#/shop" class="btn">Browse products</a></div></div>`
  }
  const ship = Cart.shipping()
  const field = (id, label, extra = '') =>
    `<div class="field"><label for="${id}">${label}</label><input id="${id}" ${extra} /><span class="error" id="err-${id}"></span></div>`
  return `
  <div class="wrap section">
    <h1 class="page-title">Checkout</h1>
    <div class="layout">
      <form class="checkout-form" id="checkout-form" novalidate>
        <h2>Delivery</h2>
        ${field('name', 'Full name', 'autocomplete="name"')}
        ${field('email', 'Email', 'type="email" autocomplete="email"')}
        ${field('address', 'Street address', 'autocomplete="street-address"')}
        <div class="row">
          ${field('city', 'City', 'autocomplete="address-level2"')}
          ${field('zip', 'Postal code', 'autocomplete="postal-code"')}
        </div>
        <h2>Payment</h2>
        ${field('card', 'Card number', 'inputmode="numeric" autocomplete="cc-number" placeholder="Demo only, nothing is charged"')}
        <button class="btn block" type="submit">Place order · ${money(Cart.total())}</button>
      </form>
      <aside class="summary">
        <h2>Your order</h2>
        <ul>${lines.map((l) => `<li><span>${l.qty} × ${esc(l.product.name)}</span><span>${money(l.product.price * l.qty)}</span></li>`).join('')}</ul>
        <dl>
          <div><dt>Subtotal</dt><dd>${money(Cart.subtotal())}</dd></div>
          <div><dt>Shipping</dt><dd>${ship ? money(ship) : 'Free'}</dd></div>
          <div class="total"><dt>Total</dt><dd>${money(Cart.total())}</dd></div>
        </dl>
      </aside>
    </div>
  </div>`
}

function bindCheckout() {
  const form = document.getElementById('checkout-form')
  if (!form) return
  form.addEventListener('submit', (e) => {
    e.preventDefault()
    const v = (id) => document.getElementById(id).value.trim()
    const rules = {
      name: [v('name'), 'Enter your full name.'],
      email: [/^\S+@\S+\.\S+$/.test(v('email')) ? 'ok' : '', 'Enter a valid email address, like name@example.com.'],
      address: [v('address'), 'Enter your street address.'],
      city: [v('city'), 'Enter your city.'],
      zip: [v('zip'), 'Enter your postal code.'],
      card: [v('card').replace(/\s/g, '').length >= 12 ? 'ok' : '', 'Enter your card number (at least 12 digits).']
    }
    let valid = true
    for (const [id, [val, msg]] of Object.entries(rules)) {
      document.getElementById('err-' + id).textContent = val ? '' : msg
      if (!val) valid = false
    }
    if (!valid) return

    // TODO: send the order to your backend / payment provider here.
    const orderNo = 'VL-' + Math.floor(100000 + Math.random() * 900000)
    const name = v('name'), email = v('email')
    Cart.clear()
    $main.innerHTML = `
      <div class="wrap section"><div class="done">
        <h1>Order placed</h1>
        <p>Thanks, ${esc(name)}. Your order number is <strong>${orderNo}</strong>.</p>
        <p class="muted">A confirmation will be sent to ${esc(email)}.</p>
        <a href="#/shop" class="btn">Continue shopping</a>
      </div></div>`
    window.scrollTo(0, 0)
  })
}

// ---------- events ----------
document.addEventListener('click', (e) => {
  const t = e.target.closest('button')
  if (!t) return
  const d = t.dataset
  if (d.add) { Cart.add(d.add); toast('Added to cart') }
  else if (t.id === 'add-detail') {
    const qty = Math.max(1, parseInt(document.getElementById('qty').value, 10) || 1)
    Cart.add(d.id, qty); toast('Added to cart')
  }
  else if (d.cat !== undefined) { location.hash = d.cat ? `#/shop?category=${d.cat}` : '#/shop' }
  else if (d.inc) { const l = Cart.lines().find((x) => x.product.id === d.inc); Cart.setQty(d.inc, l.qty + 1); render() }
  else if (d.dec) { const l = Cart.lines().find((x) => x.product.id === d.dec); Cart.setQty(d.dec, l.qty - 1); render() }
  else if (d.remove) { Cart.remove(d.remove); render() }
})

document.addEventListener('input', (e) => {
  if (e.target.id === 'price-range') {
    shopState.price = Number(e.target.value)
    render(true)
  }
})
document.addEventListener('change', (e) => {
  if (e.target.id === 'sort') { shopState.sort = e.target.value; render(true) }
})

document.getElementById('search-form').addEventListener('submit', (e) => {
  e.preventDefault()
  const q = document.getElementById('search-input').value.trim()
  location.hash = q ? `#/shop?q=${encodeURIComponent(q)}` : '#/shop'
})

// ---------- router (hash based, works on file:// and GitHub Pages) ----------
function render(keepFocusScroll) {
  const raw = location.hash.slice(1) || '/'
  const [path, qs = ''] = raw.split('?')
  const params = new URLSearchParams(qs)
  const parts = path.split('/').filter(Boolean)
  const y = window.scrollY

  let html
  if (parts[0] === 'shop') html = shopView(params)
  else if (parts[0] === 'product') html = productView(parts[1])
  else if (parts[0] === 'cart') html = cartView()
  else if (parts[0] === 'checkout') html = checkoutView()
  else html = homeView()

  $main.innerHTML = html
  if (parts[0] === 'checkout') bindCheckout()
  updateCartCount()

  if (keepFocusScroll === true) {
    window.scrollTo(0, y)
    const active = shopState.focusId && document.getElementById(shopState.focusId)
    if (active) active.focus()
  }
}

// keep slider focus while dragging
document.addEventListener('focusin', (e) => { shopState.focusId = e.target.id })

window.addEventListener('hashchange', () => { render(); window.scrollTo(0, 0) })
document.getElementById('year').textContent = new Date().getFullYear()
render()
