import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Sparkles, X } from 'lucide-react';

const STORAGE_KEY = 'sgb-first-order-guide-seen';

function hasSeenNotice() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '1';
  } catch {
    return false;
  }
}

function rememberNotice() {
  try {
    window.localStorage.setItem(STORAGE_KEY, '1');
  } catch {
    // Private browsing or blocked storage: the notice simply shows next visit.
  }
}

export function FirstOrderNotice() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(false);
  const isGuidePage = location.pathname === '/how-to-order';

  useEffect(() => {
    if (isGuidePage || hasSeenNotice()) {
      return undefined;
    }

    // Mark it as seen the moment it is shown, so it never returns for this visitor.
    const timer = window.setTimeout(() => {
      rememberNotice();
      setIsVisible(true);
    }, 1200);

    return () => window.clearTimeout(timer);
  }, [isGuidePage]);

  useEffect(() => {
    if (!isVisible) {
      return undefined;
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        rememberNotice();
        setIsVisible(false);
      }
    }

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isVisible]);

  function dismiss() {
    rememberNotice();
    setIsVisible(false);
  }

  function openGuide() {
    rememberNotice();
    setIsVisible(false);
    navigate('/how-to-order');
  }

  if (!isVisible || isGuidePage) {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-labelledby="first-order-title"
      aria-describedby="first-order-description"
      className="fixed bottom-24 left-4 z-40 w-[min(21rem,calc(100vw-2rem))] sm:bottom-24 sm:left-5"
    >
      <div className="overflow-hidden rounded-[1.6rem] border border-forest/10 bg-surface shadow-[0_30px_80px_-28px_rgba(34,4,33,0.6)]">
        <div className="relative bg-forest px-5 pb-9 pt-5 text-ivory">
          <div
            className="pointer-events-none absolute -right-10 -top-12 size-28 rounded-full bg-gold/20 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#fdf8f6_1px,transparent_1px)] [background-size:18px_18px]"
            aria-hidden="true"
          />

          <span className="relative inline-flex items-center gap-1.5 rounded-full bg-ivory/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-gold ring-1 ring-inset ring-ivory/15">
            <Sparkles className="size-3" aria-hidden="true" />
            New here?
          </span>

          <button
            type="button"
            onClick={dismiss}
            aria-label="Close this guide"
            className="absolute right-3 top-3 grid size-8 place-items-center rounded-full text-ivory/55 transition hover:bg-ivory/10 hover:text-ivory"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>

        <div className="relative -mt-5 rounded-t-[1.4rem] bg-surface px-5 pb-5 pt-5">
          <h2
            id="first-order-title"
            className="font-display text-xl font-semibold text-forest"
          >
            First time ordering?
          </h2>
          <p
            id="first-order-description"
            className="mt-2 text-[13px] leading-6 text-ink/55"
          >
            See how to order in 6 simple steps &mdash; with pictures.
          </p>

          <button
            type="button"
            onClick={openGuide}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3 text-sm font-bold text-ivory transition hover:bg-forest-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            Show me how
            <ArrowRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
