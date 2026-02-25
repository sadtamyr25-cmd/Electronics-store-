'use client'

import Link from 'next/link'
import { ShoppingBag, Search, Menu, X } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import { useState } from 'react'

export default function Navbar() {
  const { totalItems, openCart } = useCart()
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <span className="text-xl tracking-[0.3em] font-semibold uppercase text-foreground">
              LUX<span className="text-gold">TECH</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-10">
            <Link
              href="/"
              className="text-sm tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors duration-200"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-sm tracking-widest uppercase text-muted-foreground hover:text-gold transition-colors duration-200"
            >
              Collection
            </Link>
          </nav>

          {/* Right icons */}
          <div className="flex items-center gap-5">
            <button
              aria-label="Search"
              className="text-muted-foreground hover:text-gold transition-colors duration-200"
            >
              <Search size={18} />
            </button>
            <button
              onClick={openCart}
              aria-label={`Shopping cart, ${totalItems} items`}
              className="relative text-muted-foreground hover:text-gold transition-colors duration-200"
            >
              <ShoppingBag size={18} />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-gold text-primary-foreground text-[10px] flex items-center justify-center font-semibold">
                  {totalItems}
                </span>
              )}
            </button>
            <button
              className="md:hidden text-muted-foreground hover:text-gold transition-colors"
              onClick={() => setMobileOpen(v => !v)}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-background px-6 py-6 flex flex-col gap-6">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="text-sm tracking-widest uppercase text-muted-foreground hover:text-gold"
            >
              Home
            </Link>
            <Link
              href="/products"
              onClick={() => setMobileOpen(false)}
              className="text-sm tracking-widest uppercase text-muted-foreground hover:text-gold"
            >
              Collection
            </Link>
          </div>
        )}
      </header>
    </>
  )
}
