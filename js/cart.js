// Cart stored in the browser (localStorage). Items: [{ id, qty }]
const CART_KEY = 'voltly-cart-html'
const FREE_SHIPPING_AT = 100
const SHIPPING_FEE = 7.9

const money = (n) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(n)

const Cart = {
  items: (() => {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || [] } catch { return [] }
  })(),

  save() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(this.items)) } catch {}
    updateCartCount()
  },
  lines() {
    return this.items
      .map((i) => ({ product: getProduct(i.id), qty: i.qty }))
      .filter((l) => l.product)
  },
  count() { return this.lines().reduce((n, l) => n + l.qty, 0) },
  subtotal() { return this.lines().reduce((s, l) => s + l.product.price * l.qty, 0) },
  shipping() { const s = this.subtotal(); return s === 0 || s >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE },
  total() { return this.subtotal() + this.shipping() },

  add(id, qty = 1) {
    const p = getProduct(id)
    if (!p) return
    const item = this.items.find((i) => i.id === id)
    if (item) item.qty = Math.min(item.qty + qty, p.stock)
    else this.items.push({ id, qty: Math.min(qty, p.stock) })
    this.save()
  },
  setQty(id, qty) {
    if (qty <= 0) return this.remove(id)
    const p = getProduct(id)
    const item = this.items.find((i) => i.id === id)
    if (item && p) { item.qty = Math.min(qty, p.stock); this.save() }
  },
  remove(id) { this.items = this.items.filter((i) => i.id !== id); this.save() },
  clear() { this.items = []; this.save() }
}

function updateCartCount() {
  const el = document.getElementById('cart-count')
  if (el) el.textContent = Cart.count()
}
