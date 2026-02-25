import Navbar from '@/components/navbar'
import CartSidebar from '@/components/cart-sidebar'
import Footer from '@/components/footer'
import ProductCard from '@/components/product-card'
import { getFeaturedProducts, products } from '@/lib/products'
import Link from 'next/link'
import { ArrowRight, Shield, Truck, RefreshCw, Headphones } from 'lucide-react'

export default function HomePage() {
  const featured = getFeaturedProducts()
  const newArrivals = products.filter(p => p.isNew)

  return (
    <>
      <Navbar />
      <CartSidebar />

      <main>
        {/* ── Hero ─────────────────────────────────────────────── */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background image */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://placehold.co/1920x1080?text=Dark+luxury+home+studio+environment+with+premium+electronics+and+subtle+gold+ambient+lighting"
              alt="Luxury electronics studio environment with dark tones and gold ambient lighting"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-background/75" />
          </div>

          {/* Gold top rule */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gold-dim z-10" />

          <div className="relative z-10 text-center px-6 max-w-4xl mx-auto pt-16">
            <p className="text-[10px] tracking-[0.5em] uppercase text-gold mb-8 font-medium">
              Premium Electronics
            </p>
            <h1 className="text-5xl md:text-7xl lg:text-8xl text-foreground leading-none mb-8 text-balance font-light italic">
              Crafted for the
              <br />
              <span className="text-gold not-italic font-semibold">Extraordinary</span>
            </h1>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto mb-12 text-pretty">
              Discover our curated collection of the world's finest electronics — where precision engineering meets uncompromising elegance.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/products"
                className="inline-flex items-center gap-3 bg-gold text-primary-foreground px-10 py-4 text-xs tracking-[0.3em] uppercase font-semibold hover:opacity-90 transition-opacity duration-200"
              >
                Explore Collection
                <ArrowRight size={14} />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-3 border border-border text-foreground px-10 py-4 text-xs tracking-[0.3em] uppercase hover:border-gold hover:text-gold transition-all duration-200"
              >
                New Arrivals
              </Link>
            </div>
          </div>

          {/* Bottom scroll hint */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
            <div className="w-px h-12 bg-gold-dim" />
          </div>
        </section>

        {/* ── Category strip ───────────────────────────────────── */}
        <section className="border-y border-border bg-surface py-8">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-4">
              {['Audio', 'Displays', 'Wearables', 'Computing', 'Photography'].map(cat => (
                <Link
                  key={cat}
                  href={`/products?category=${cat}`}
                  className="text-xs tracking-[0.3em] uppercase text-muted-foreground hover:text-gold transition-colors duration-200"
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ── Featured Products ─────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-[10px] tracking-[0.4em] uppercase text-gold-muted mb-3">Handpicked</p>
              <h2 className="text-3xl md:text-4xl text-foreground font-light italic">
                Featured Collection
              </h2>
            </div>
            <Link
              href="/products"
              className="hidden md:inline-flex items-center gap-2 text-xs tracking-widest uppercase text-gold-muted hover:text-gold transition-colors duration-200"
            >
              View All
              <ArrowRight size={12} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 md:hidden text-center">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-xs tracking-widest uppercase text-gold border border-gold-dim px-6 py-2.5 hover:bg-gold hover:text-primary-foreground transition-all duration-200"
            >
              View All Products
              <ArrowRight size={12} />
            </Link>
          </div>
        </section>

        {/* ── Full-width Banner ─────────────────────────────────── */}
        <section className="relative h-[480px] overflow-hidden">
          <img
            src="https://placehold.co/1920x480?text=Premium+laptop+and+headphones+on+dark+marble+surface+with+soft+gold+accent+lighting"
            alt="Premium laptop and headphones displayed on dark marble with gold accent lighting"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-background/65" />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <p className="text-[10px] tracking-[0.5em] uppercase text-gold mb-4">Limited Edition</p>
            <h2 className="text-4xl md:text-5xl text-foreground font-light italic mb-6 text-balance">
              The Apex Carbon Series
            </h2>
            <p className="text-sm text-muted-foreground max-w-md mb-8 text-pretty leading-relaxed">
              Machined from a single block of carbon fiber. 990 grams of computing perfection. Engineered for those who refuse to compromise.
            </p>
            <Link
              href="/products/5"
              className="inline-flex items-center gap-3 bg-gold text-primary-foreground px-10 py-3.5 text-xs tracking-[0.3em] uppercase font-semibold hover:opacity-90 transition-opacity"
            >
              Discover More
              <ArrowRight size={14} />
            </Link>
          </div>
        </section>

        {/* ── New Arrivals ──────────────────────────────────────── */}
        {newArrivals.length > 0 && (
          <section className="max-w-7xl mx-auto px-6 py-24">
            <div className="flex items-end justify-between mb-12">
              <div>
                <p className="text-[10px] tracking-[0.4em] uppercase text-gold-muted mb-3">Just Arrived</p>
                <h2 className="text-3xl md:text-4xl text-foreground font-light italic">New Arrivals</h2>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {newArrivals.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        )}

        {/* ── Trust Pillars ─────────────────────────────────────── */}
        <section className="border-t border-border bg-surface py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  icon: <Truck size={20} className="text-gold" />,
                  title: 'Complimentary Delivery',
                  desc: 'White-glove delivery service on all orders over $500.',
                },
                {
                  icon: <Shield size={20} className="text-gold" />,
                  title: 'Lifetime Warranty',
                  desc: 'Every product is backed by our comprehensive warranty program.',
                },
                {
                  icon: <RefreshCw size={20} className="text-gold" />,
                  title: '30-Day Returns',
                  desc: 'Unconditional returns within 30 days for total peace of mind.',
                },
                {
                  icon: <Headphones size={20} className="text-gold" />,
                  title: 'Concierge Support',
                  desc: '24/7 dedicated support from our team of specialists.',
                },
              ].map(pillar => (
                <div key={pillar.title} className="flex flex-col items-start gap-3">
                  <div className="p-2.5 border border-gold-dim">
                    {pillar.icon}
                  </div>
                  <h3 className="text-sm tracking-wide font-medium text-foreground">{pillar.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">{pillar.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Newsletter ────────────────────────────────────────── */}
        <section className="max-w-7xl mx-auto px-6 py-24">
          <div className="border border-gold-dim p-12 text-center max-w-2xl mx-auto">
            <p className="text-[10px] tracking-[0.5em] uppercase text-gold mb-4">Exclusive Access</p>
            <h2 className="text-3xl text-foreground font-light italic mb-4 text-balance">
              Join the Inner Circle
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-8 text-pretty">
              Receive early access to new collections, private events, and exclusive offers reserved for our most discerning clients.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={e => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email address"
                className="flex-1 bg-input border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-gold transition-colors"
              />
              <button
                type="submit"
                className="px-8 py-3 bg-gold text-primary-foreground text-xs tracking-[0.2em] uppercase font-semibold hover:opacity-90 transition-opacity shrink-0"
              >
                Subscribe
              </button>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
