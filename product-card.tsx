'use client'

import Link from 'next/link'
import { ShoppingBag, Star } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import { Product } from '@/lib/products'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart()

  return (
    <article className="group flex flex-col bg-card border border-border hover:border-gold-dim transition-all duration-300">
      {/* Image */}
      <Link href={`/products/${product.id}`} className="relative overflow-hidden aspect-square bg-surface">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-gold text-primary-foreground text-[10px] tracking-widest uppercase px-2.5 py-1 font-semibold">
            {product.badge}
          </span>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-background/70 flex items-center justify-center">
            <span className="text-xs tracking-widest uppercase text-muted-foreground border border-border px-3 py-1.5">
              Out of Stock
            </span>
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="flex flex-col gap-3 p-5">
        <div>
          <p className="text-[10px] tracking-[0.25em] uppercase text-gold-muted mb-1">{product.brand}</p>
          <Link href={`/products/${product.id}`}>
            <h3 className="text-base font-medium text-foreground leading-tight hover:text-gold transition-colors duration-200">
              {product.name}
            </h3>
          </Link>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                size={11}
                className={i < Math.round(product.rating) ? 'fill-gold text-gold' : 'text-border'}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-1 border-t border-border">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-medium text-foreground">${product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-xs text-muted-foreground line-through">${product.originalPrice.toLocaleString()}</span>
            )}
          </div>
          <button
            onClick={() => product.inStock && addToCart(product)}
            disabled={!product.inStock}
            aria-label={`Add ${product.name} to cart`}
            className="flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-gold border border-gold-dim px-3 py-1.5 hover:bg-gold hover:text-primary-foreground transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ShoppingBag size={12} />
            Add
          </button>
        </div>
      </div>
    </article>
  )
}
