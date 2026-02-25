export interface Product {
  id: number
  name: string
  brand: string
  category: string
  price: number
  originalPrice?: number
  rating: number
  reviewCount: number
  badge?: string
  description: string
  longDescription: string
  features: string[]
  specs: Record<string, string>
  images: string[]
  inStock: boolean
  isNew?: boolean
  isFeatured?: boolean
}

export const CATEGORIES = ['All', 'Audio', 'Displays', 'Wearables', 'Computing', 'Photography']

export const products: Product[] = [
  {
    id: 1,
    name: 'Obsidian Pro Headphones',
    brand: 'AURA',
    category: 'Audio',
    price: 1299,
    originalPrice: 1499,
    rating: 4.9,
    reviewCount: 312,
    badge: 'Best Seller',
    description: 'Flagship over-ear headphones with 40mm planar magnetic drivers and active noise cancellation.',
    longDescription: 'The Obsidian Pro redefines what premium audio sounds like. Engineered with hand-selected 40mm planar magnetic drivers, these headphones deliver an uncompromising soundstage with pristine clarity across every frequency. The adaptive ANC system analyzes and neutralizes ambient noise in real time, ensuring total immersion in your music.',
    features: [
      'Planar magnetic 40mm drivers',
      'Adaptive Active Noise Cancellation',
      '40-hour battery life',
      'Titanium-reinforced headband',
      'Premium leather & memory foam ear cushions',
      'Lossless Bluetooth 5.3 audio',
    ],
    specs: {
      'Driver Type': 'Planar Magnetic 40mm',
      'Frequency Response': '5Hz – 50kHz',
      'Impedance': '32Ω',
      'Battery Life': '40 hours',
      'Connectivity': 'Bluetooth 5.3 / USB-C / 3.5mm',
      'Weight': '295g',
      'Noise Cancellation': 'Adaptive ANC',
    },
    images: [
      'https://placehold.co/800x800?text=Premium+black+over-ear+headphones+with+gold+accents+and+planar+magnetic+drivers',
      'https://placehold.co/800x800?text=Headphone+ear+cushion+detail+with+premium+leather+texture+and+gold+stitching',
      'https://placehold.co/800x800?text=Headphones+folded+in+luxury+black+carrying+case+with+gold+embossing',
    ],
    inStock: true,
    isFeatured: true,
  },
  {
    id: 2,
    name: 'Luminary OLED Display',
    brand: 'VELA',
    category: 'Displays',
    price: 3499,
    rating: 4.8,
    reviewCount: 98,
    badge: 'New Arrival',
    description: '32-inch 4K OLED studio monitor with true-to-life color accuracy and ultra-slim bezels.',
    longDescription: 'The Luminary OLED Display is the definitive studio monitor for creators and connoisseurs who demand nothing less than absolute precision. With a 32-inch 4K OLED panel offering 1,000,000:1 contrast ratio and 99% DCI-P3 color coverage, every image is rendered with breathtaking fidelity.',
    features: [
      '32" 4K OLED panel',
      '1,000,000:1 contrast ratio',
      '99% DCI-P3 color gamut',
      '0.1ms response time',
      'USB-C 140W Power Delivery',
      'Built-in Thunderbolt 4 hub',
    ],
    specs: {
      'Panel Type': '4K OLED',
      'Resolution': '3840 × 2160',
      'Refresh Rate': '144Hz',
      'Contrast Ratio': '1,000,000:1',
      'Color Gamut': '99% DCI-P3',
      'Response Time': '0.1ms',
      'Ports': 'Thunderbolt 4 × 2, USB-C, HDMI 2.1',
    },
    images: [
      'https://placehold.co/800x800?text=Ultra-thin+32+inch+OLED+monitor+with+dark+wallpaper+and+gold+stand+detail',
      'https://placehold.co/800x800?text=Monitor+side+profile+showing+ultra-slim+bezels+and+minimalist+design',
      'https://placehold.co/800x800?text=Monitor+displaying+vivid+color+grading+software+in+dark+studio+environment',
    ],
    inStock: true,
    isNew: true,
    isFeatured: true,
  },
  {
    id: 3,
    name: 'Chrono Elite Smartwatch',
    brand: 'AXIOM',
    category: 'Wearables',
    price: 899,
    rating: 4.7,
    reviewCount: 541,
    description: 'Titanium-cased smartwatch with sapphire crystal glass and 18-day battery life.',
    longDescription: 'The Chrono Elite is where Swiss watchmaking tradition meets cutting-edge technology. Encased in aerospace-grade titanium with a scratch-resistant sapphire crystal display, this smartwatch offers 18 days of continuous use with advanced health monitoring and GPS navigation.',
    features: [
      'Aerospace-grade titanium case',
      'Scratch-resistant sapphire crystal',
      '18-day battery life',
      'Advanced health monitoring suite',
      'GPS + GLONASS navigation',
      '100m water resistance',
    ],
    specs: {
      'Case Material': 'Grade 5 Titanium',
      'Display': '1.4" AMOLED',
      'Battery': '18 days typical use',
      'Water Resistance': '100m / ATM 10',
      'Sensors': 'HR, SpO2, EDA, ECG',
      'Connectivity': 'Bluetooth 5.2, Wi-Fi, NFC',
    },
    images: [
      'https://placehold.co/800x800?text=Luxury+titanium+smartwatch+with+sapphire+crystal+and+dark+metal+band',
      'https://placehold.co/800x800?text=Smartwatch+close-up+showing+AMOLED+display+with+dark+watch+face',
      'https://placehold.co/800x800?text=Smartwatch+wrist+shot+in+dark+studio+with+subtle+gold+accent+details',
    ],
    inStock: true,
    isFeatured: true,
  },
  {
    id: 4,
    name: 'Phantom Wireless Earbuds',
    brand: 'AURA',
    category: 'Audio',
    price: 449,
    originalPrice: 499,
    rating: 4.8,
    reviewCount: 876,
    badge: 'Top Rated',
    description: 'True wireless earbuds with custom balanced armature drivers and spatial audio.',
    longDescription: 'Phantom earbuds combine audiophile-grade balanced armature drivers with intelligent adaptive noise cancellation. With a custom-tuned acoustic chamber and spatial audio processing, they create an enveloping soundstage that defies their compact form.',
    features: [
      'Custom balanced armature drivers',
      'Spatial audio with head tracking',
      'Adaptive transparency mode',
      '36-hour total battery (case)',
      'IPX5 water resistance',
      'Wireless charging case',
    ],
    specs: {
      'Driver': 'Balanced Armature + Dynamic',
      'Battery': '9h + 27h (case)',
      'Codec': 'LDAC, AAC, SBC',
      'ANC': 'Hybrid 4-mic ANC',
      'Water Resistance': 'IPX5',
      'Case Charging': 'Qi Wireless + USB-C',
    },
    images: [
      'https://placehold.co/800x800?text=Premium+matte+black+wireless+earbuds+with+gold+trim+in+charging+case',
      'https://placehold.co/800x800?text=Earbud+close-up+showing+driver+mesh+and+gold+accent+ring+detail',
      'https://placehold.co/800x800?text=Earbuds+charging+case+open+showing+both+earbuds+with+ambient+dark+background',
    ],
    inStock: true,
  },
  {
    id: 5,
    name: 'Apex Carbon Laptop',
    brand: 'VELA',
    category: 'Computing',
    price: 4299,
    rating: 4.9,
    reviewCount: 203,
    badge: 'Editor\'s Choice',
    description: 'Ultra-thin carbon fiber laptop with an OLED touchscreen and 28-hour battery.',
    longDescription: 'The Apex Carbon is the pinnacle of portable computing. Machined from a single block of carbon fiber composite, it weighs just 990g yet houses the most powerful mobile processor available. The 14-inch 4K OLED touchscreen with 120Hz refresh rate and 400-nit peak brightness ensures every pixel is rendered with exceptional clarity.',
    features: [
      'Single-block carbon fiber chassis',
      '14" 4K OLED 120Hz touchscreen',
      '28-hour battery life',
      'Latest-gen flagship processor',
      '32GB LPDDR5X RAM',
      '2TB NVMe PCIe 5.0 SSD',
    ],
    specs: {
      'Chassis': 'Carbon Fiber Composite',
      'Display': '14" 4K OLED 120Hz Touch',
      'Processor': 'Latest-Gen Flagship',
      'Memory': '32GB LPDDR5X',
      'Storage': '2TB NVMe PCIe 5.0',
      'Battery': '28 hours',
      'Weight': '990g',
    },
    images: [
      'https://placehold.co/800x800?text=Ultra-thin+carbon+fiber+laptop+open+showing+OLED+display+on+dark+background',
      'https://placehold.co/800x800?text=Laptop+side+view+showing+extreme+thinness+and+carbon+fiber+texture',
      'https://placehold.co/800x800?text=Laptop+keyboard+close-up+with+backlit+keys+and+carbon+fiber+palm+rest',
    ],
    inStock: true,
    isFeatured: true,
  },
  {
    id: 6,
    name: 'Iris Pro Camera System',
    brand: 'AXIOM',
    category: 'Photography',
    price: 5899,
    rating: 4.9,
    reviewCount: 87,
    badge: 'Limited',
    description: 'Full-frame mirrorless camera with 65MP sensor and AI-powered autofocus system.',
    longDescription: 'The Iris Pro is a masterwork of optical engineering. Its 65-megapixel full-frame BSI-CMOS sensor captures every nuance of light and shadow with breathtaking detail. The AI-powered autofocus tracks subjects with uncanny precision across 693 phase-detection points covering 100% of the frame.',
    features: [
      '65MP full-frame BSI-CMOS sensor',
      '693-point phase-detection AF',
      'AI subject recognition & tracking',
      '8K 30fps / 4K 120fps video',
      'In-body 5-axis stabilization (8 stops)',
      'Dual CFexpress Type B slots',
    ],
    specs: {
      'Sensor': '65MP Full-Frame BSI-CMOS',
      'Autofocus': '693-point PDAF',
      'ISO Range': '64 – 204,800',
      'Video': '8K/30fps, 4K/120fps',
      'Stabilization': '8-stop IBIS',
      'Card Slots': 'Dual CFexpress Type B',
      'Weather Sealing': 'IP54',
    },
    images: [
      'https://placehold.co/800x800?text=Professional+full-frame+mirrorless+camera+body+in+matte+black+with+gold+branding',
      'https://placehold.co/800x800?text=Camera+lens+mount+detail+showing+precision+engineering+and+gold+accent+ring',
      'https://placehold.co/800x800?text=Camera+top-plate+close-up+showing+controls+and+OLED+information+display',
    ],
    inStock: false,
    isNew: true,
  },
  {
    id: 7,
    name: 'Aether Sound Bar',
    brand: 'AURA',
    category: 'Audio',
    price: 1799,
    rating: 4.7,
    reviewCount: 154,
    description: 'Premium 9.1.4 Dolby Atmos soundbar with 900W total output and room calibration.',
    longDescription: 'The Aether Sound Bar brings cinema-grade audio into your home. With nine discrete amplifiers driving a 9.1.4 Dolby Atmos configuration, it creates a three-dimensional sound field that fills any room with extraordinary precision. Advanced room correction technology automatically adapts to your space.',
    features: [
      '9.1.4 Dolby Atmos / DTS:X',
      '900W total output power',
      'Acoustic room calibration',
      'Up-firing height channels',
      'HDMI eARC passthrough',
      'Multi-room audio support',
    ],
    specs: {
      'Configuration': '9.1.4 channels',
      'Total Output': '900W RMS',
      'Audio Formats': 'Dolby Atmos, DTS:X, LPCM',
      'Connectivity': 'HDMI eARC, Optical, Wi-Fi, BT 5.0',
      'Dimensions': '1400 × 80 × 120mm',
      'Finishes': 'Matte Black / Brushed Silver',
    },
    images: [
      'https://placehold.co/800x800?text=Slim+premium+soundbar+in+matte+black+with+gold+accent+grille+on+dark+shelf',
      'https://placehold.co/800x800?text=Soundbar+close-up+showing+perforated+metal+grille+and+OLED+display+panel',
      'https://placehold.co/800x800?text=Soundbar+with+wireless+subwoofer+in+dark+home+theater+environment',
    ],
    inStock: true,
  },
  {
    id: 8,
    name: 'Prism 8K Projector',
    brand: 'VELA',
    category: 'Displays',
    price: 7999,
    originalPrice: 8999,
    rating: 4.8,
    reviewCount: 43,
    badge: 'Premium',
    description: '8K laser projector with 10,000 lumens brightness and 100,000-hour laser lifespan.',
    longDescription: 'The Prism 8K Projector is the ultimate home cinema experience. Powered by a triple-laser light engine delivering 10,000 lumens of pure brightness, it projects a perfect 8K image on screens up to 300 inches with stunning HDR performance and a 3,000,000:1 dynamic contrast ratio.',
    features: [
      'Triple-laser 8K projection engine',
      '10,000 ANSI lumens',
      '300-inch maximum image size',
      '3,000,000:1 dynamic contrast',
      '100,000-hour laser lifespan',
      'Auto focus & lens shift',
    ],
    specs: {
      'Resolution': '7680 × 4320 (8K)',
      'Brightness': '10,000 ANSI lumens',
      'Contrast': '3,000,000:1 dynamic',
      'Laser Life': '100,000 hours',
      'Max Screen': '300 inches',
      'Connectivity': 'HDMI 2.1 × 3, USB-A × 2',
    },
    images: [
      'https://placehold.co/800x800?text=Luxury+laser+projector+in+matte+black+housing+with+precision+lens+and+gold+details',
      'https://placehold.co/800x800?text=Projector+lens+close-up+showing+multi-element+optical+system+with+gold+ring',
      'https://placehold.co/800x800?text=Projector+projecting+8K+image+in+dark+home+cinema+room+with+ambient+lighting',
    ],
    inStock: true,
  },
]

export function getProductById(id: number): Product | undefined {
  return products.find(p => p.id === id)
}

export function getFeaturedProducts(): Product[] {
  return products.filter(p => p.isFeatured)
}

export function getProductsByCategory(category: string): Product[] {
  if (category === 'All') return products
  return products.filter(p => p.category === category)
}
