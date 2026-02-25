import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <p className="text-xl tracking-[0.3em] font-semibold uppercase text-foreground mb-4">
              LUX<span className="text-gold">TECH</span>
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Curating the world's finest electronics for those who demand nothing but the extraordinary. Quality beyond measure.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-gold-muted mb-5">Navigation</h4>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Home', href: '/' },
                { label: 'Collection', href: '/products' },
                { label: 'New Arrivals', href: '/products' },
                { label: 'Best Sellers', href: '/products' },
              ].map(link => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-gold transition-colors duration-200 tracking-wide"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-[10px] tracking-[0.3em] uppercase text-gold-muted mb-5">Support</h4>
            <ul className="flex flex-col gap-3">
              {['Contact Us', 'Shipping Policy', 'Returns', 'Warranty'].map(item => (
                <li key={item}>
                  <span className="text-sm text-muted-foreground hover:text-gold transition-colors duration-200 tracking-wide cursor-pointer">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="border-t border-border mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground tracking-wide">
            &copy; {new Date().getFullYear()} LUXTECH. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(item => (
              <span key={item} className="text-xs text-muted-foreground hover:text-gold transition-colors cursor-pointer">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
