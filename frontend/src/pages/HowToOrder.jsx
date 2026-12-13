import { ArrowRight, ArrowUpRight, MessageCircle, Sparkles } from 'lucide-react';
import { StepArtwork } from '../components/order-guide/StepArtwork.jsx';
import { Button } from '../components/ui/Button.jsx';
import { Reveal } from '../components/ui/Reveal.jsx';
import { siteConfig } from '../config/site.js';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';
import { formatCurrency } from '../utils/formatCurrency.js';

const whatsappNumber = siteConfig.phone.replace(/[^\d]/g, '');

const steps = [
  {
    title: 'Find your product',
    body: 'Browse the shop by department or search by name. Not sure what to pick? Tap "Ask AI" for a hand-picked suggestion, or try the Gift Finder for a thoughtful idea.',
  },
  {
    title: 'Add it to your cart',
    body: 'Open the product, check the details and stock, set your quantity, then tap "Add to cart". You can keep browsing and add as many items as you like.',
  },
  {
    title: 'Open your cart',
    body: 'Tap the bag icon at the top right. Review your items and totals, then tap "Checkout".',
    note: `Delivery is free on orders over ${formatCurrency(siteConfig.freeDeliveryThreshold)} — Kigali delivery starts at ${formatCurrency(2000)}.`,
  },
  {
    title: 'Enter your details',
    body: 'Sign in or create an account, then confirm your name, phone, email and delivery address. Add a landmark note so the rider finds you easily.',
  },
  {
    title: 'Pay securely',
    body: `Pay with MTN Mobile Money, Airtel Money, Visa card, Flutterwave or Pesapal — or choose cash on delivery. Your total already includes the delivery fee, if any.`,
  },
  {
    title: 'We deliver to your door',
    body: 'You get an order number right away and can follow every step from your orders page. Same-day Kigali orders arrive in 2–3 hours; up-country orders in 1–2 business days.',
  },
];

export default function HowToOrder() {
  useDocumentTitle('How to order');

  return (
    <>
      <section className="relative overflow-hidden bg-forest text-ivory">
        <div className="pointer-events-none absolute -right-24 -top-28 size-96 rounded-full bg-gold/15 blur-3xl animate-float-slow" />
        <div className="pointer-events-none absolute -left-24 bottom-0 size-80 rounded-full bg-moss/25 blur-3xl" />
        <div className="relative mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 lg:py-20">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-ivory/20 bg-ivory/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
              <Sparkles className="size-3.5" aria-hidden="true" />
              New here?
            </p>
            <h1 className="mt-6 font-display text-4xl font-medium leading-tight sm:text-5xl lg:text-6xl">
              How to <span className="italic text-gold">order</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-ivory/65 sm:text-base">
              Six simple steps — from finding a product to getting it at your door.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Button to="/shop" variant="gold" size="lg">
                Start shopping
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
              <Button href={`https://wa.me/${whatsappNumber}`} variant="light" size="lg">
                <MessageCircle className="size-4" aria-hidden="true" />
                Chat on WhatsApp
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-sand/30 py-14 sm:py-20">
        <div className="mx-auto max-w-5xl space-y-6 px-4 sm:px-6 lg:px-8">
          {steps.map((step, index) => {
            const isEven = index % 2 === 1;

            return (
              <Reveal key={step.title} delay={40}>
                <article className="grid overflow-hidden rounded-[2rem] border border-forest/10 bg-surface md:grid-cols-2">
                  <div
                    className={`flex items-center justify-center bg-sand/45 px-6 py-10 sm:py-12 ${
                      isEven ? 'md:order-2' : ''
                    }`}
                  >
                    <StepArtwork step={index + 1} />
                  </div>

                  <div className="flex flex-col justify-center px-6 py-10 sm:px-10 md:py-14">
                    <span className="grid size-11 place-items-center rounded-full border border-gold/60 bg-gold/10 font-display text-lg font-semibold text-clay">
                      {index + 1}
                    </span>
                    <h2 className="mt-5 font-display text-2xl font-medium text-forest sm:text-3xl">
                      {step.title}
                    </h2>
                    <p className="mt-3 text-sm leading-7 text-ink/55 sm:text-[15px]">{step.body}</p>

                    {step.note && (
                      <p className="mt-5 inline-flex items-start gap-2 self-start rounded-2xl bg-emerald-50 px-4 py-2.5 text-xs font-semibold leading-5 text-emerald-700">
                        <TruckIcon />
                        {step.note}
                      </p>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-20 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-clay via-[#7c1f5e] to-clay px-6 py-14 text-center sm:px-12">
            <div className="pointer-events-none absolute -left-16 -top-20 size-64 rounded-full bg-gold/25 blur-3xl animate-aurora" />
            <div className="pointer-events-none absolute -bottom-24 -right-10 size-72 rounded-full bg-ivory/15 blur-3xl animate-aurora [animation-delay:-7s]" />
            <div className="relative">
              <h2 className="font-display text-3xl font-medium text-ivory sm:text-4xl">
                Need a hand?
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-ivory/75">
                Message us on WhatsApp and our team will happily help you place your order.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a
                  href={`https://wa.me/${whatsappNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-ivory px-6 py-3.5 text-sm font-bold text-forest transition hover:-translate-y-0.5 hover:bg-white"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  {siteConfig.phone}
                </a>
                <Button to="/shop" variant="light" size="lg">
                  Start shopping
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

function TruckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="mt-0.5 size-3.5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M14 18V6a1 1 0 0 0-1-1H2v12h12Z" />
      <path d="M14 9h4l4 4v5h-8" />
      <circle cx="6.5" cy="18.5" r="2.5" />
      <circle cx="18.5" cy="18.5" r="2.5" />
    </svg>
  );
}
