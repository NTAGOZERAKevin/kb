import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { Reveal } from '../ui/Reveal.jsx';

const faqs = [
  {
    question: 'How long does delivery take?',
    answer:
      'Orders within Kigali are usually delivered within one to two working days, and our express option can arrive within an hour for eligible addresses. Delivery to other parts of Rwanda takes two to four working days depending on the area.',
  },
  {
    question: 'Do you deliver outside Kigali?',
    answer:
      'Yes. We deliver across Rwanda, with free delivery on orders over RWF 50,000. Choose your area at checkout to see the fee and timing. For addresses outside the listed areas, contact us and we will arrange a courier quote.',
  },
  {
    question: 'Are your products genuine?',
    answer:
      'Every item is sourced from trusted suppliers and checked before it is packed. Electronics come with their standard accessories, and beauty products are stored and handled as recommended by the maker.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'You can pay by MTN Mobile Money, Airtel Money, Visa or Mastercard, or cash on delivery. Payment details and the exact steps are shown at checkout and on your order confirmation.',
  },
  {
    question: 'What if a product does not suit me?',
    answer:
      'Reach out within 14 days of delivery with your order number and we will help you find a better match or arrange a return for unused items in their original packaging. Some personal-care items cannot be returned once opened.',
  },
  {
    question: 'How do I track my order?',
    answer:
      'Sign in and open My Orders to follow each order from confirmation to delivery. You will also receive updates by email as your order is packed and dispatched.',
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="scroll-mt-28 bg-sand/50 py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-8">
        <Reveal>
          <p className="text-[10px] font-bold uppercase tracking-[0.26em] text-clay">
            Good to know
          </p>
          <h2 className="mt-4 max-w-sm font-display text-4xl font-medium leading-[1.05] text-forest sm:text-5xl">
            Questions, answered with care.
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-7 text-ink/55">
            Everything about products, delivery and returns. If something is still
            unclear, a real person is one message away.
          </p>

          <div className="mt-8 rounded-[1.75rem] border border-forest/10 bg-card p-6 shadow-[0_20px_60px_-40px_rgba(34,4,33,0.6)]">
            <p className="font-display text-2xl text-forest">Still curious?</p>
            <p className="mt-2 text-sm leading-6 text-ink/55">
              Tell us what you need and we will reply within one working day.
            </p>
            <Link
              to="/#contact"
              className="group mt-5 inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.16em] text-forest transition hover:text-clay"
            >
              Talk to our team
              <ArrowUpRight
                className="size-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={120} className="divide-y divide-forest/10 border-y border-forest/10">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div key={faq.question}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="group flex w-full items-center justify-between gap-5 py-5 text-left transition"
                  >
                    <span
                      className={`font-display text-xl font-semibold transition-colors sm:text-2xl ${
                        isOpen ? 'text-forest' : 'text-forest/75 group-hover:text-forest'
                      }`}
                    >
                      {faq.question}
                    </span>
                    <span
                      className={`grid size-9 shrink-0 place-items-center rounded-full border transition duration-300 ${
                        isOpen
                          ? 'rotate-180 border-forest bg-forest text-ivory'
                          : 'border-forest/20 text-forest group-hover:border-forest/50'
                      }`}
                    >
                      {isOpen ? (
                        <Minus className="size-3.5" aria-hidden="true" />
                      ) : (
                        <Plus className="size-3.5" aria-hidden="true" />
                      )}
                    </span>
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-all duration-500 ease-out ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 pr-12 text-sm leading-7 text-ink/60">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
