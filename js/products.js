// Replace this file with an API call when you have a backend.
// `art` picks the illustration drawn by components/ProductArt.vue.
const categories = [
  { id: 'phones', label: 'Phones' },
  { id: 'laptops', label: 'Laptops' },
  { id: 'audio', label: 'Audio' },
  { id: 'wearables', label: 'Wearables' },
  { id: 'power', label: 'Power & charging' },
  { id: 'home', label: 'Smart home' }
]

const products = [
  {
    id: 'nova-x2',
    name: 'Nova X2',
    brand: 'Voltly',
    category: 'phones',
    art: 'phone',
    color: '#1F4BFF',
    price: 649,
    oldPrice: 729,
    rating: 4.6,
    stock: 14,
    desc: 'A 6.5-inch OLED phone with a two-day battery and 65 W fast charging.',
    specs: { Display: '6.5" OLED, 120 Hz', Chip: 'Octa-core 3.0 GHz', Storage: '256 GB', Battery: '5,000 mAh', Charging: '65 W wired' }
  },
  {
    id: 'pixelite-s',
    name: 'Pixelite S',
    brand: 'Lumen',
    category: 'phones',
    art: 'phone',
    color: '#101820',
    price: 399,
    rating: 4.3,
    stock: 22,
    desc: 'A compact everyday phone with a clean camera and a bright 6.1-inch screen.',
    specs: { Display: '6.1" LCD, 90 Hz', Chip: 'Octa-core 2.4 GHz', Storage: '128 GB', Battery: '4,300 mAh', Charging: '33 W wired' }
  },
  {
    id: 'aero-14',
    name: 'Aero 14',
    brand: 'Kestrel',
    category: 'laptops',
    art: 'laptop',
    color: '#5B6770',
    price: 1199,
    oldPrice: 1349,
    rating: 4.7,
    stock: 8,
    desc: 'A 1.2 kg ultrabook with a sharp 2.8K display and all-day battery.',
    specs: { Display: '14" 2.8K OLED', Memory: '16 GB', Storage: '512 GB SSD', Weight: '1.2 kg', Battery: 'Up to 16 h' }
  },
  {
    id: 'forge-16',
    name: 'Forge 16',
    brand: 'Kestrel',
    category: 'laptops',
    art: 'laptop',
    color: '#FF6A1A',
    price: 1799,
    rating: 4.5,
    stock: 5,
    desc: 'A 16-inch laptop with a dedicated GPU for video editing, 3D and games.',
    specs: { Display: '16" QHD, 165 Hz', Memory: '32 GB', Storage: '1 TB SSD', Graphics: '8 GB dedicated', Weight: '2.1 kg' }
  },
  {
    id: 'calm-anc',
    name: 'Calm ANC',
    brand: 'Lumen',
    category: 'audio',
    art: 'headphones',
    color: '#101820',
    price: 249,
    oldPrice: 299,
    rating: 4.8,
    stock: 30,
    desc: 'Over-ear wireless headphones with strong noise cancelling and 40 hours of playback.',
    specs: { Type: 'Over-ear, wireless', 'Noise cancelling': 'Active, 3 modes', Battery: '40 h', Bluetooth: '5.3', Weight: '254 g' }
  },
  {
    id: 'bud-pro',
    name: 'Bud Pro',
    brand: 'Voltly',
    category: 'audio',
    art: 'earbuds',
    color: '#1F4BFF',
    price: 129,
    rating: 4.4,
    stock: 60,
    desc: 'True wireless earbuds that fit small ears and last through a long flight.',
    specs: { Type: 'In-ear, wireless', 'Noise cancelling': 'Active', Battery: '8 h + 24 h case', Bluetooth: '5.3', 'Water rating': 'IPX4' }
  },
  {
    id: 'boom-go',
    name: 'Boom Go',
    brand: 'Lumen',
    category: 'audio',
    art: 'speaker',
    color: '#FF6A1A',
    price: 79,
    rating: 4.2,
    stock: 41,
    desc: 'A pocket-size Bluetooth speaker that survives rain, sand and drops.',
    specs: { Output: '20 W', Battery: '18 h', Bluetooth: '5.2', 'Water rating': 'IP67', Weight: '540 g' }
  },
  {
    id: 'pulse-w3',
    name: 'Pulse W3',
    brand: 'Voltly',
    category: 'wearables',
    art: 'watch',
    color: '#101820',
    price: 199,
    rating: 4.4,
    stock: 25,
    desc: 'A fitness smartwatch with built-in GPS, heart-rate and sleep tracking.',
    specs: { Display: '1.4" AMOLED', Battery: '10 days', GPS: 'Built-in', 'Water rating': '5 ATM', Sensors: 'Heart rate, SpO2' }
  },
  {
    id: 'volt-65',
    name: 'Volt 65 GaN Charger',
    brand: 'Voltly',
    category: 'power',
    art: 'charger',
    color: '#1F4BFF',
    price: 39,
    rating: 4.7,
    stock: 120,
    desc: 'One small charger for your laptop, phone and tablet, with three ports.',
    specs: { Output: '65 W total', Ports: '2× USB-C, 1× USB-A', Technology: 'GaN', Size: '58 × 58 × 29 mm', Weight: '112 g' }
  },
  {
    id: 'brick-20k',
    name: 'Brick 20K Power Bank',
    brand: 'Voltly',
    category: 'power',
    art: 'powerbank',
    color: '#5B6770',
    price: 59,
    oldPrice: 69,
    rating: 4.5,
    stock: 48,
    desc: 'A 20,000 mAh power bank that can charge a laptop and two phones at once.',
    specs: { Capacity: '20,000 mAh', Output: '100 W max', Ports: '2× USB-C, 1× USB-A', Recharge: '2.5 h', Weight: '430 g' }
  },
  {
    id: 'lumen-hub',
    name: 'Hub Mini',
    brand: 'Lumen',
    category: 'home',
    art: 'hub',
    color: '#101820',
    price: 69,
    rating: 4.1,
    stock: 33,
    desc: 'A smart home hub that connects lights, plugs and sensors in one app.',
    specs: { Protocols: 'Wi-Fi, Zigbee, Matter', Devices: 'Up to 128', Power: 'USB-C 5 V', Voice: 'Built-in mic', Size: '70 × 70 × 24 mm' }
  },
  {
    id: 'view-4k',
    name: 'View 27 4K Monitor',
    brand: 'Kestrel',
    category: 'home',
    art: 'monitor',
    color: '#5B6770',
    price: 429,
    rating: 4.6,
    stock: 12,
    desc: 'A 27-inch 4K monitor with USB-C charging, so one cable runs your whole desk.',
    specs: { Size: '27"', Resolution: '3840 × 2160', Panel: 'IPS, 60 Hz', Charging: '90 W USB-C', Ports: 'HDMI, DP, USB hub' }
  }
]

const getProduct = (id) => products.find((p) => p.id === id)
