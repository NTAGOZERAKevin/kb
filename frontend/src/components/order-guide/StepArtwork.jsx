import {
  ArrowRight,
  Check,
  ChevronLeft,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Star,
  Store,
  Truck,
} from 'lucide-react';
import { featuredProducts } from '../../data/homeContent.js';
import { formatCurrency } from '../../utils/formatCurrency.js';

function Phone({ children }) {
  return (
    <div className="relative mx-auto w-full max-w-[15.5rem] shrink-0">
      <div className="rounded-[2.2rem] border-[7px] border-forest-dark bg-forest-dark shadow-[0_36px_70px_-34px_rgba(34,4,33,0.65)]">
        <div className="overflow-hidden rounded-[1.65rem] bg-[#fdf8fb] text-ink">
          <div className="flex items-center justify-between bg-white px-3 pb-1 pt-2.5 text-[7px] font-bold text-ink/45">
            <span>9:41</span>
            <span className="flex items-center gap-1" aria-hidden="true">
              <span className="h-1 w-2.5 rounded-full bg-ink/25" />
              <span className="h-1.5 w-3.5 rounded-sm border border-ink/25" />
            </span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

function ShopScreen() {
  return (
    <div className="px-3 pb-3 pt-1.5">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1 font-display text-[9px] font-semibold leading-none text-forest">
          <Store className="size-2.5" aria-hidden="true" />
          Sharon Glow
        </span>
        <ShoppingBag className="size-3 text-forest" aria-hidden="true" />
      </div>

      <div className="mt-2 flex items-center gap-1.5 rounded-full border border-forest/10 bg-white px-2 py-1.5">
        <Search className="size-2.5 text-ink/35" aria-hidden="true" />
        <span className="text-[7px] text-ink/35">Search products...</span>
      </div>

      <div className="mt-2 flex gap-1">
        {['All', 'Bags', 'Beauty', 'Shoes'].map((chip, index) => (
          <span
            key={chip}
            className={`rounded-full px-1.5 py-0.5 text-[6px] font-bold ${
              index === 0 ? 'bg-forest text-ivory' : 'bg-white text-forest/55'
            }`}
          >
            {chip}
          </span>
        ))}
      </div>

      <div className="mt-2 grid grid-cols-2 gap-1.5">
        {featuredProducts.slice(0, 4).map((product) => (
          <div key={product.id} className="rounded-lg border border-forest/5 bg-white p-1">
            <div className="aspect-[4/3] overflow-hidden rounded-md bg-sand">
              <img src={product.image} alt="" className="size-full object-cover" />
            </div>
            <p className="mt-1 truncate text-[6px] font-bold text-forest">{product.name}</p>
            <p className="text-[6px] text-ink/50">{formatCurrency(product.price)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProductScreen() {
  const product = featuredProducts[3];

  return (
    <div className="pb-3">
      <div className="flex items-center justify-between border-b border-forest/10 bg-white px-2.5 py-1.5">
        <ChevronLeft className="size-3 text-forest" aria-hidden="true" />
        <span className="text-[7px] font-bold text-forest">Product details</span>
        <ShoppingBag className="size-3 text-forest" aria-hidden="true" />
      </div>

      <div className="aspect-[4/3] overflow-hidden bg-sand">
        <img src={product.image} alt="" className="size-full object-cover" />
      </div>

      <div className="px-3 pt-2">
        <p className="text-[6px] font-bold uppercase tracking-[0.12em] text-clay">
          {product.category}
        </p>
        <p className="mt-0.5 font-display text-[9px] font-semibold leading-tight text-forest">
          {product.name}
        </p>
        <p className="mt-0.5 flex items-center gap-1 text-[6px] text-ink/45">
          <Star className="size-2 fill-gold text-gold" aria-hidden="true" />
          {product.rating.toFixed(1)} · {product.reviewCount} reviews
        </p>
        <p className="mt-1 text-[10px] font-bold text-forest">{formatCurrency(product.price)}</p>

        <div className="mt-2 flex items-center justify-between">
          <span className="text-[6px] font-bold uppercase tracking-[0.12em] text-ink/40">
            Quantity
          </span>
          <span className="flex items-center gap-2 rounded-full border border-forest/15 bg-white px-1.5 py-0.5 text-[7px] font-bold text-forest">
            <Minus className="size-2" aria-hidden="true" />1<Plus className="size-2" aria-hidden="true" />
          </span>
        </div>

        <div className="mt-2 flex items-center justify-center gap-1 rounded-full bg-forest py-1.5 text-[7px] font-bold text-ivory">
          <ShoppingBag className="size-2.5" aria-hidden="true" />
          Add to cart
        </div>
        <div className="mt-1 flex items-center justify-center rounded-full border border-forest/20 py-1.5 text-[7px] font-bold text-forest">
          Buy now
        </div>
      </div>
    </div>
  );
}

function CartScreen() {
  const items = [featuredProducts[2], featuredProducts[3]];
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="px-3 pb-3">
      <div className="flex items-center justify-between border-b border-forest/10 bg-white px-2.5 py-1.5">
        <ChevronLeft className="size-3 text-forest" aria-hidden="true" />
        <span className="text-[7px] font-bold text-forest">Your cart</span>
        <span className="text-[6px] text-ink/40">2 items</span>
      </div>

      <div className="mt-2 space-y-1.5">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-1.5 rounded-lg bg-white p-1.5">
            <div className="size-7 shrink-0 overflow-hidden rounded-md bg-sand">
              <img src={item.image} alt="" className="size-full object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[6px] font-bold text-forest">{item.name}</p>
              <p className="text-[6px] text-ink/45">Qty 1</p>
            </div>
            <p className="text-[6px] font-bold text-forest">{formatCurrency(item.price)}</p>
          </div>
        ))}
      </div>

      <div className="mt-2 space-y-1 rounded-lg bg-white p-2 text-[6.5px] text-ink/50">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="font-bold text-forest">{formatCurrency(total)}</span>
        </div>
        <div className="flex justify-between">
          <span>Delivery</span>
          <span className="font-bold text-emerald-700">Free</span>
        </div>
        <div className="flex justify-between border-t border-forest/10 pt-1 text-[7px]">
          <span className="font-bold text-forest">Total</span>
          <span className="font-bold text-forest">{formatCurrency(total)}</span>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-center gap-1 rounded-full bg-forest py-1.5 text-[7px] font-bold text-ivory">
        Checkout
        <ArrowRight className="size-2.5" aria-hidden="true" />
      </div>
      <p className="mt-1 flex items-center justify-center gap-1 text-[5.5px] text-ink/40">
        <Truck className="size-2 text-gold" aria-hidden="true" />
        Free delivery over {formatCurrency(50000)}
      </p>
    </div>
  );
}

function FormScreen() {
  const fields = [
    ['Full name', 'Aline Uwase'],
    ['Phone number', '0788 123 456'],
    ['Email address', 'you@email.com'],
    ['Street address', 'KG 11 Ave, Kigali'],
  ];

  return (
    <div className="px-3 pb-3">
      <div className="flex items-center justify-between border-b border-forest/10 bg-white px-2.5 py-1.5">
        <ChevronLeft className="size-3 text-forest" aria-hidden="true" />
        <span className="text-[7px] font-bold text-forest">Delivery details</span>
        <span className="size-3" aria-hidden="true" />
      </div>

      <div className="mt-2 space-y-1.5">
        {fields.map(([label, value]) => (
          <div key={label}>
            <p className="text-[5.5px] font-bold uppercase tracking-[0.1em] text-ink/40">{label}</p>
            <p className="mt-0.5 rounded-md border border-forest/10 bg-white px-1.5 py-1 text-[6.5px] text-forest">
              {value}
            </p>
          </div>
        ))}
        <div className="flex gap-1.5">
          <div className="flex-1">
            <p className="text-[5.5px] font-bold uppercase tracking-[0.1em] text-ink/40">City</p>
            <p className="mt-0.5 rounded-md border border-forest/10 bg-white px-1.5 py-1 text-[6.5px] text-forest">
              Kigali
            </p>
          </div>
          <div className="flex-1">
            <p className="text-[5.5px] font-bold uppercase tracking-[0.1em] text-ink/40">District</p>
            <p className="mt-0.5 rounded-md border border-forest/10 bg-white px-1.5 py-1 text-[6.5px] text-forest">
              Gasabo
            </p>
          </div>
        </div>
      </div>

      <p className="mt-2 rounded-md bg-gold/15 px-1.5 py-1 text-[5.5px] font-semibold text-forest">
        Sign in or create an account to check out.
      </p>

      <div className="mt-2 flex items-center justify-center rounded-full bg-forest py-1.5 text-[7px] font-bold text-ivory">
        Continue to payment
      </div>
    </div>
  );
}

function PaymentScreen() {
  const methods = [
    { label: 'MTN Mobile Money', detail: '078 812 3456', selected: true },
    { label: 'Airtel Money', detail: '073 456 7890', selected: false },
    { label: 'Visa card', detail: 'Card or Flutterwave', selected: false },
    { label: 'Cash on delivery', detail: 'Pay when it arrives', selected: false },
  ];

  return (
    <div className="px-3 pb-3">
      <div className="flex items-center justify-between border-b border-forest/10 bg-white px-2.5 py-1.5">
        <ChevronLeft className="size-3 text-forest" aria-hidden="true" />
        <span className="text-[7px] font-bold text-forest">Payment</span>
        <span className="size-3" aria-hidden="true" />
      </div>

      <div className="mt-2 space-y-1 rounded-lg bg-white p-2 text-[6.5px] text-ink/50">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="font-bold text-forest">{formatCurrency(79500)}</span>
        </div>
        <div className="flex justify-between">
          <span>Delivery</span>
          <span className="font-bold text-emerald-700">Free</span>
        </div>
        <div className="flex justify-between border-t border-forest/10 pt-1 text-[7px]">
          <span className="font-bold text-forest">Total</span>
          <span className="font-bold text-forest">{formatCurrency(79500)}</span>
        </div>
      </div>

      <p className="mt-2 text-[5.5px] font-bold uppercase tracking-[0.12em] text-ink/40">
        Pay with
      </p>

      <div className="mt-1 space-y-1">
        {methods.map((method) => (
          <div
            key={method.label}
            className={`flex items-center gap-1.5 rounded-md border px-1.5 py-1 ${
              method.selected ? 'border-gold bg-gold/10' : 'border-forest/10 bg-white'
            }`}
          >
            <span
              className={`grid size-2.5 place-items-center rounded-full border ${
                method.selected ? 'border-forest bg-forest text-ivory' : 'border-forest/25'
              }`}
              aria-hidden="true"
            >
              {method.selected && <Check className="size-1.5" strokeWidth={4} />}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-[6px] font-bold text-forest">{method.label}</span>
              <span className="block truncate text-[5.5px] text-ink/40">{method.detail}</span>
            </span>
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center justify-center rounded-full bg-forest py-1.5 text-[7px] font-bold text-ivory">
        Place order
      </div>
    </div>
  );
}

function ConfirmedScreen() {
  return (
    <div className="flex flex-col items-center px-3 pb-4 pt-5 text-center">
      <span className="grid size-8 place-items-center rounded-full bg-emerald-100 text-emerald-700">
        <Check className="size-4" strokeWidth={3} aria-hidden="true" />
      </span>
      <p className="mt-2 font-display text-[10px] font-semibold text-forest">Order confirmed</p>
      <p className="mt-0.5 text-[6px] leading-relaxed text-ink/45">
        Thank you. We&apos;re preparing your order.
      </p>

      <div className="mt-2.5 w-full rounded-lg bg-emerald-50 px-2 py-1.5 text-left">
        <p className="flex items-center gap-1 text-[6px] font-bold text-emerald-700">
          <Truck className="size-2.5" aria-hidden="true" />
          2&ndash;3 hours in Kigali
        </p>
        <p className="mt-0.5 pl-3.5 text-[5.5px] text-emerald-700/70">
          Up-country: 1&ndash;2 business days
        </p>
      </div>

      <p className="mt-2 text-[5.5px] font-bold uppercase tracking-[0.14em] text-ink/35">
        Order SGB-10482
      </p>
    </div>
  );
}

const SCREENS = {
  1: ShopScreen,
  2: ProductScreen,
  3: CartScreen,
  4: FormScreen,
  5: PaymentScreen,
  6: ConfirmedScreen,
};

export function StepArtwork({ step }) {
  const Screen = SCREENS[step] ?? ShopScreen;

  return (
    <Phone>
      <Screen />
    </Phone>
  );
}
