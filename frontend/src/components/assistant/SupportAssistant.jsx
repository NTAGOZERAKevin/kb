import { useEffect, useRef, useState } from 'react';
import {
  CreditCard,
  Info,
  MessageSquare,
  PackageSearch,
  RotateCcw,
  Send,
  ShoppingBag,
  Truck,
  X,
} from 'lucide-react';
import { assistantService } from '../../services/store.service.js';
import { siteConfig } from '../../config/site.js';
import { getErrorMessage } from '../../utils/getErrorMessage.js';

const GREETING =
  "Hi, I'm the Sharon Glow assistant. Ask me about our products, delivery, payment or how ordering works.";

const CAPABILITIES = [
  { label: 'Shop products', question: 'What products do you sell?', icon: ShoppingBag },
  { label: 'Delivery', question: 'How much is delivery?', icon: Truck },
  { label: 'Payment', question: 'How do I pay?', icon: CreditCard },
  { label: 'Orders', question: 'Track my order', icon: PackageSearch },
];

const DOT_PATTERN = {
  backgroundImage: 'radial-gradient(rgba(217, 166, 60, 0.28) 1px, transparent 1px)',
  backgroundSize: '22px 22px',
  maskImage: 'radial-gradient(130% 85% at 50% 0%, #000 10%, transparent 72%)',
  WebkitMaskImage: 'radial-gradient(130% 85% at 50% 0%, #000 10%, transparent 72%)',
};

export function SupportAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [messages, setMessages] = useState([{ role: 'assistant', content: GREETING }]);
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    // Avoid popping the mobile keyboard open as soon as the sheet appears.
    if (hasStarted && window.matchMedia('(min-width: 640px)').matches) {
      inputRef.current?.focus();
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    window.addEventListener('keydown', handleEscape);

    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, hasStarted]);

  useEffect(() => {
    const node = scrollRef.current;

    if (node) {
      node.scrollTop = node.scrollHeight;
    }
  }, [messages, isSending]);

  async function sendQuestion(question) {
    const text = question.trim();

    if (!text || isSending) {
      return;
    }

    const conversation = [...messages, { role: 'user', content: text }];

    setMessages(conversation);
    setInput('');
    setError('');
    setIsSending(true);

    try {
      const { reply } = await assistantService.chat(conversation.slice(-8));
      setMessages((current) => [...current, { role: 'assistant', content: reply }]);
    } catch (requestError) {
      setError(
        getErrorMessage(requestError, 'Our assistant could not answer just now. Please try again.'),
      );
    } finally {
      setIsSending(false);
    }
  }

  function startChat(question) {
    setHasStarted(true);
    setError('');

    if (question) {
      sendQuestion(question);
    }
  }

  function resetChat() {
    setHasStarted(false);
    setMessages([{ role: 'assistant', content: GREETING }]);
    setInput('');
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendQuestion(input);
  }

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-expanded={false}
        aria-label="Open the AI assistant"
        className="group fixed bottom-5 right-4 z-40 flex items-center gap-2.5 rounded-full bg-gradient-to-r from-gold-light via-gold to-gold-light py-2 pl-2 pr-4 text-[#220421] shadow-[0_20px_45px_-18px_rgba(217,166,60,0.85)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105 sm:right-5"
      >
        <span className="grid size-9 place-items-center rounded-full bg-[#220421] p-1 ring-1 ring-gold-light/40">
          <img
            src="/brand/golden-crown-mark.png"
            alt=""
            className="size-full object-contain"
            draggable="false"
          />
        </span>
        <span className="text-[10px] font-bold uppercase tracking-[0.16em]">Ask AI</span>
      </button>
    );
  }

  return (
    <div
      role="dialog"
      aria-label="AI shopping assistant"
      className="fixed inset-x-3 bottom-3 z-50 flex h-[min(38rem,calc(100dvh-5.5rem))] flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0b050b] text-white shadow-[0_45px_120px_-30px_rgba(0,0,0,0.85)] sm:inset-x-auto sm:bottom-5 sm:right-5 sm:w-[25rem]"
    >
      <header className="relative flex shrink-0 items-center justify-between gap-3 border-b border-white/10 bg-white/[0.03] px-4 py-3.5">
        <div className="flex items-center gap-3">
          <span className="grid size-9 place-items-center rounded-xl bg-gold/10 p-1 ring-1 ring-gold/30">
            <img
              src="/brand/golden-crown-mark.png"
              alt=""
              className="size-full object-contain"
              draggable="false"
            />
          </span>
          <div>
            <p className="font-display text-base font-medium leading-tight text-white">
              AI Assistant
            </p>
            <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-gold/80">
              Sharon Glow Boutique
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {hasStarted && (
            <button
              type="button"
              onClick={resetChat}
              aria-label="Start a new chat"
              className="grid size-8 place-items-center rounded-lg border border-white/10 text-white/45 transition hover:border-white/25 hover:text-white"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close assistant"
            className="grid size-8 place-items-center rounded-lg border border-white/10 text-white/55 transition hover:border-white/25 hover:bg-white/5 hover:text-white"
          >
            <X className="size-4" aria-hidden="true" />
          </button>
        </div>
      </header>

      {!hasStarted ? (
        <>
          <div className="relative flex-1 overflow-y-auto px-5 py-7 text-center">
            <div
              className="pointer-events-none absolute inset-0 opacity-80"
              style={DOT_PATTERN}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-1/2 top-0 h-56 w-56 -translate-x-1/2 -translate-y-1/3 rounded-full bg-gold/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative">
              <img
                src="/brand/golden-crown-mark.png"
                alt="Sharon Glow Boutique emblem"
                className="mx-auto h-16 w-auto object-contain drop-shadow-[0_12px_32px_rgba(217,166,60,0.35)]"
                draggable="false"
              />
              <p className="mt-1.5 font-display text-[13px] font-semibold uppercase tracking-[0.14em] text-gold">
                Sharon Glow
              </p>

              <h2 className="mt-6 font-display text-[1.9rem] font-medium leading-[1.1] tracking-tight text-white">
                Your Intelligent Assistant
              </h2>
              <p className="mx-auto mt-2.5 max-w-[17rem] text-[13px] leading-relaxed text-white/50">
                Powered by AI to help you explore Sharon Glow Boutique.
              </p>

              <div className="mt-7 grid grid-cols-2 gap-2.5">
                {CAPABILITIES.map(({ label, question, icon: Icon }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => startChat(question)}
                    className="group flex flex-col items-center gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] px-3 py-4 transition duration-300 hover:-translate-y-0.5 hover:border-gold/40 hover:bg-white/[0.06]"
                  >
                    <span className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-gold-light to-gold text-[#220421] shadow-[0_10px_24px_-12px_rgba(217,166,60,0.9)] transition group-hover:scale-105">
                      <Icon className="size-4.5" aria-hidden="true" />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.12em] text-white/80">
                      {label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="shrink-0 border-t border-white/10 bg-white/[0.02] px-4 py-3.5">
            <button
              type="button"
              onClick={() => startChat()}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-gold-light via-gold to-gold-light py-3 text-sm font-bold text-[#220421] shadow-[0_18px_40px_-20px_rgba(217,166,60,0.95)] transition hover:brightness-105"
            >
              <MessageSquare className="size-4" aria-hidden="true" />
              Start chatting
            </button>
            <p className="mt-2.5 flex items-start justify-center gap-1.5 text-center text-[10px] leading-relaxed text-white/40">
              <Info className="mt-px size-3 shrink-0 text-gold/70" aria-hidden="true" />
              Sharon Glow AI can make mistakes. Check important info.
            </p>
          </div>
        </>
      ) : (
        <>
          <div
            ref={scrollRef}
            aria-live="polite"
            className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
          >
            {messages.map((message, index) => {
              const isUser = message.role === 'user';

              return (
                <div
                  key={`${message.role}-${index}`}
                  className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  {!isUser && (
                    <span className="mb-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-gold/25 bg-gold/10 p-0.5">
                      <img
                        src="/brand/golden-crown-mark.png"
                        alt=""
                        className="size-full object-contain"
                        draggable="false"
                      />
                    </span>
                  )}
                  <div className={`max-w-[82%] ${isUser ? 'items-end' : 'items-start'}`}>
                    <p
                      className={`mb-1 text-[9px] font-bold uppercase tracking-[0.16em] ${
                        isUser ? 'text-right text-white/30' : 'text-gold/60'
                      }`}
                    >
                      {isUser ? 'You' : 'Assistant'}
                    </p>
                    <p
                      className={
                        isUser
                          ? 'whitespace-pre-wrap rounded-2xl rounded-br-md bg-gradient-to-br from-gold to-gold-light px-3.5 py-2.5 text-sm font-medium leading-relaxed text-[#220421]'
                          : 'whitespace-pre-wrap rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-sm leading-relaxed text-white/85'
                      }
                    >
                      {message.content}
                    </p>
                  </div>
                </div>
              );
            })}

            {isSending && (
              <div className="flex items-end gap-2">
                <span className="mb-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-gold/25 bg-gold/10 p-0.5">
                  <img
                    src="/brand/golden-crown-mark.png"
                    alt=""
                    className="size-full object-contain"
                    draggable="false"
                  />
                </span>
                <div className="flex w-16 items-center justify-center gap-1 rounded-2xl rounded-bl-md border border-white/10 bg-white/[0.05] px-3.5 py-3">
                  <span className="size-1.5 animate-bounce rounded-full bg-gold/60 [animation-delay:-0.2s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-gold/60 [animation-delay:-0.1s]" />
                  <span className="size-1.5 animate-bounce rounded-full bg-gold/60" />
                </div>
              </div>
            )}

            {error && (
              <p className="rounded-xl border border-rose-400/20 bg-rose-500/10 px-3 py-2 text-xs leading-relaxed text-rose-200">
                {error}
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="shrink-0 border-t border-white/10 bg-white/[0.02] px-3 py-3">
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.05] p-1.5 transition focus-within:border-gold/40">
              <input
                ref={inputRef}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                maxLength={800}
                placeholder="Ask about a product, delivery or an order"
                aria-label="Your question"
                className="min-w-0 flex-1 bg-transparent px-2.5 py-1.5 text-sm text-white placeholder:text-white/35 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!input.trim() || isSending}
                aria-label="Send question"
                className="grid size-9 shrink-0 place-items-center rounded-lg bg-gold text-[#220421] transition hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Send className="size-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-white/35">
              Automated answers · {siteConfig.email}
            </p>
          </form>
        </>
      )}
    </div>
  );
}
