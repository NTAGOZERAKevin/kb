import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ShoppingBag, Star } from 'lucide-react';
import { useCart } from '../../context/cart-context.js';
import { formatCurrency } from '../../utils/formatCurrency.js';

export function ProductCard({ product, onAdd, index = 0 }) {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const slug = product.slug || product.id;
  const isSoldOut = typeof product.stock === 'number' && product.stock <= 0;

  function addToCart() {
    if (isSoldOut) {
      return;
    }

    if (onAdd) {
      onAdd(product);
    } else {
      addItem(product, 1);
    }
  }

  function buyNow() {
    if (isSoldOut) {
      return;
    }

    addToCart();
    navigate('/checkout');
  }

  return (
    <article
      className="group flex flex-col animate-fade-up"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand">
        <Link to={`/shop/${slug}`} className="block size-full" aria-label={`View ${product.name}`}>
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="size-full object-cover transition duration-700 ease-out group-hover:scale-105"
          />
        </Link>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-dark/25 via-transparent to-transparent" />
        {product.tag && (
          <span className="absolute left-4 top-4 rounded-full bg-surface/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.16em] text-forest backdrop-blur-sm">
            {product.tag}
          </span>
        )}
        <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-2">
          <span className="rounded-full bg-surface/90 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-forest backdrop-blur-sm">
            {product.category}
          </span>
          {product.rating > 0 && (
            <span className="flex items-center gap-1 rounded-full bg-forest-dark/90 px-2.5 py-1.5 text-[10px] font-bold text-ivory backdrop-blur-sm">
              <Star className="size-3 fill-gold text-gold" aria-hidden="true" />
              {product.rating}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-1 pt-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="font-display text-2xl font-semibold leading-tight text-forest">
            <Link to={`/shop/${slug}`} className="transition hover:text-forest-light">
              {product.name}
            </Link>
          </h3>
          <div className="whitespace-nowrap pt-1 text-right">
            <p className="text-sm font-bold text-forest">{formatCurrency(product.price)}</p>
            {product.compareAtPrice > product.price && (
              <p className="text-[11px] text-ink/35 line-through">
                {formatCurrency(product.compareAtPrice)}
              </p>
            )}
          </div>
        </div>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-ink/55">{product.description}</p>
        {typeof product.stock === 'number' && (
          <p
            className={`mt-3 text-[10px] font-bold uppercase tracking-[0.14em] ${
              product.stock > 0 ? 'text-moss' : 'text-clay'
            }`}
          >
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>
        )}

        <div className="mt-auto flex items-center gap-2 pt-5">
          <button
            type="button"
            onClick={addToCart}
            disabled={isSoldOut}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full border border-forest/20 bg-transparent px-3 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-forest transition hover:border-forest hover:bg-forest/5 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ShoppingBag className="size-3.5" aria-hidden="true" />
            Add to cart
          </button>
          <button
            type="button"
            onClick={buyNow}
            disabled={isSoldOut}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-full bg-forest px-3 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-ivory shadow-[0_14px_30px_-18px_rgba(34,4,33,0.95)] transition hover:-translate-y-0.5 hover:bg-forest-light disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
          >
            {isSoldOut ? 'Sold out' : 'Buy now'}
            {!isSoldOut && <ArrowRight className="size-3.5" aria-hidden="true" />}
          </button>
        </div>
      </div>
    </article>
  );
}
