import { ArrowDownRight, ArrowRight, BadgeCheck, ShieldCheck, Star, Truck } from 'lucide-react';
import { AnimatedNumber } from '../ui/AnimatedNumber.jsx';
import { Button } from '../ui/Button.jsx';
import { Marquee } from '../ui/Marquee.jsx';
import { siteConfig } from '../../config/site.js';
import { SocialIcon } from '../ui/SocialIcon.jsx';

const headline = [
  { text: 'Everything', delay: 40 },
  { text: 'you', delay: 110 },
  { text: 'love,', delay: 180 },
];

const promises = [
  { icon: BadgeCheck, label: 'Genuine products' },
  { icon: Truck, label: 'Fast delivery' },
  { icon: ShieldCheck, label: 'Secure checkout' },
];

const stats = [
  { value: 5000, suffix: '+', label: 'Products in store' },
  { value: 4.9, decimals: 1, suffix: '/5', label: 'Average rating' },
  { value: 27, suffix: '', label: 'Departments' },
];

const ticker = [
  'Electronics · Fashion · Beauty · Home',
  'Free delivery over RWF 50,000',
  'Genuine products, quality checked',
  'Secure checkout',
  'Delivered across Rwanda',
  'New arrivals every week',
];

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-forest text-ivory">
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/images/hero-banner.jpg"
            alt="A shopper using her phone with Kigali city views, a Rwanda flag and shelves of bags, phones, perfumes and shoes behind her"
            width="1344"
            height="736"
            fetchPriority="high"
            decoding="async"
            className="size-full object-cover object-[68%_center]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-forest/95 via-forest/80 to-forest/95 lg:hidden"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 hidden bg-[linear-gradient(90deg,#3c0b3d_0%,rgba(60,11,61,0.94)_32%,rgba(60,11,61,0.72)_48%,rgba(60,11,61,0.32)_64%,rgba(60,11,61,0.06)_80%,transparent_100%)] lg:block"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.05] [background-image:radial-gradient(#fdf8f6_1px,transparent_1px)] [background-size:24px_24px]"
          />
        </div>
  
        <div className="relative mx-auto flex min-h-[26rem] max-w-7xl items-center px-4 pb-12 pt-10 sm:min-h-[30rem] sm:px-6 lg:min-h-[34rem] lg:px-8 lg:pb-16 lg:pt-14">
          <div className="max-w-xl">
            <p className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.28em] text-gold">
              <span className="relative grid size-2 place-items-center">
                <span className="absolute size-2 rounded-full bg-gold animate-pulse-dot" />
              </span>
              Your everyday store · Kigali, Rwanda
            </p>
  
            <h1 className="mt-7 max-w-2xl font-display text-[2rem] font-medium leading-[1.08] tracking-[-0.01em] sm:text-[3.25rem] lg:text-[4rem]">
              <span className="flex flex-wrap items-baseline gap-x-[0.28em] gap-y-1">
                {headline.map((word) => (
                  <span
                    key={word.text}
                    className="word-in"
                    style={{ animationDelay: `${word.delay}ms` }}
                  >
                    {word.text}
                  </span>
                ))}
                <span className="word-in italic text-gold" style={{ animationDelay: '390ms' }}>
                  delivered.
                </span>
              </span>
              <span
                className="mt-2 block word-in font-display text-[0.42em] font-normal italic leading-tight text-gold"
                style={{ animationDelay: '470ms' }}
              >
                One store, endless choices.
              </span>
            </h1>
  
            <p className="mt-7 max-w-lg text-base leading-8 text-ivory/75 sm:text-lg">
              Shop electronics, women&apos;s bags, shoes, fashion, beauty oils, home
              essentials and much more, all in one place and delivered to your door.
            </p>
  
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="#collection" variant="gold" size="lg" className="shine-hover">
                Shop all products
                <ArrowDownRight className="size-4" aria-hidden="true" />
              </Button>
              <Button href="#ritual-finder" variant="light" size="lg">
                Find a gift
                <ArrowRight className="size-4" aria-hidden="true" />
              </Button>
            </div>
  
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-4">
              <div className="flex items-center gap-2">
                {siteConfig.socials.map((social) => (
                  <a
                    key={social.key}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${siteConfig.name} on ${social.label}`}
                    className="block rounded-[28%] shadow-soft transition duration-300 hover:-translate-y-1 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                  >
                    <SocialIcon name={social.key} className="size-11" />
                  </a>
                ))}
              </div>
              <div>
                <div className="flex items-center gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="size-3.5 fill-current" aria-hidden="true" />
                  ))}
                  <span className="ml-2 text-xs font-semibold text-ivory/80">4.9 / 5</span>
                </div>
                <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-ivory/55">
                  See every product on our socials
                </p>
              </div>
            </div>
  
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-ivory/15 pt-6">
              {promises.map(({ icon: Icon, label }) => (
                <span
                  key={label}
                  className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.17em] text-ivory/65 transition hover:text-ivory"
                >
                  <Icon className="size-3.5 text-gold" aria-hidden="true" />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="relative border-y border-ivory/10 bg-forest-dark py-4 text-gold/85">
        <Marquee items={ticker} duration={38} />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 divide-y divide-ivory/10 px-4 py-8 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
        {stats.map((stat) => (
          <div key={stat.label} className="px-3 py-4 text-center first:pl-0 last:pr-0 sm:px-6 sm:py-0">
            <p className="font-display text-2xl font-semibold text-ivory sm:text-4xl">
              <AnimatedNumber
                value={stat.value}
                format={(number) =>
                  stat.decimals
                    ? number.toFixed(stat.decimals)
                    : Math.round(number).toLocaleString()
                }
              />
              <span className="text-gold">{stat.suffix}</span>
            </p>
            <p className="mt-1 text-[9px] font-bold uppercase tracking-[0.14em] text-ivory/40 sm:text-[10px]">
              {stat.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
