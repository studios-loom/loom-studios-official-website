import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, ChevronDown, Copy } from 'lucide-react';

const TARGET_EMAIL = 'connect.loomstudios@gmail.com';
const TARGET_WHATSAPP_RAW = '919336432570';
const TARGET_WHATSAPP_DISPLAY = '+91 9336432570';

const SCOPE_OPTIONS = [
  { value: 'MVP Build', label: 'MVP Build (~4–6 weeks)' },
  { value: 'Design + Frontend', label: 'Design + Frontend (~2–4 weeks)' },
  { value: 'White-Label Partner', label: 'White-Label Partner' },
  { value: 'Android App Development', label: 'Android App Development (~4–6 weeks)' },
];

const MESSAGE_STARTERS = [
  {
    id: 'new-mvp',
    label: 'New MVP',
    text: "Hi Rayyan, I'm looking to build a web MVP for [idea/product]. Target launch is around [timeline]. Would love to discuss scope and next steps.",
  },
  {
    id: 'android-app',
    label: 'Android App',
    text: "Hi Rayyan, we need a custom Android app with [core features/purpose]. Let's talk about timeline and how Loom Studios can help.",
  },
  {
    id: 'redesign-frontend',
    label: 'Redesign / Frontend',
    text: "Hi Rayyan, I have an existing site/design and need a clean, fast frontend rebuild. Here's the current link: [link].",
  },
  {
    id: 'white-label-partner',
    label: 'White-Label Partner',
    text: "Hi Rayyan, I run a design/marketing team and we're looking for a reliable dev partner for upcoming client builds.",
  },
];

interface FormValues {
  name: string;
  email: string;
  scope: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  scope: 'MVP Build',
  message: '',
};

interface InquiryFooterProps {
  selectedScope?: string;
  onScopeChange?: (scope: string) => void;
}

function formatInquirySummary(data: FormValues): {
  subject: string;
  body: string;
} {
  const name = data.name.trim();
  const email = data.email.trim();
  const message = data.message.trim();
  const subject = `Loom Studios Inquiry: ${data.scope} - ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Scope: ${data.scope}`,
    `Source: studios-loom`,
    '',
    'Brief Message:',
    message,
  ].join('\n');

  return { subject, body };
}

export function InquiryFooter({
  selectedScope,
  onScopeChange,
}: InquiryFooterProps = {}) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedChannel, setPreparedChannel] = useState<'email' | 'whatsapp' | null>(null);
  const [copiedKey, setCopiedKey] = useState<'summary' | 'email' | 'whatsapp' | null>(null);
  const [activeStarterId, setActiveStarterId] = useState<string | null>(null);
  const [scopeOpen, setScopeOpen] = useState(false);
  const scopeContainerRef = useRef<HTMLDivElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (selectedScope && SCOPE_OPTIONS.some((opt) => opt.value === selectedScope)) {
      setValues((v) => ({ ...v, scope: selectedScope }));
      setPreparedChannel(null);
    }
  }, [selectedScope]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (
        scopeContainerRef.current &&
        !scopeContainerRef.current.contains(e.target as Node)
      ) {
        setScopeOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setScopeOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const selectedScopeLabel =
    SCOPE_OPTIONS.find((opt) => opt.value === values.scope)?.label ??
    SCOPE_OPTIONS[0].label;

  const copyText = async (text: string, key: 'summary' | 'email' | 'whatsapp') => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
      copyTimerRef.current = null;
    }, 2000);
  };

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.name.trim()) {
      next.name = 'Please add your name.';
    }
    if (!data.email.trim()) {
      next.email = 'Please add an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
      next.email = 'That email address does not look valid.';
    }
    if (data.message.trim().length < 12) {
      next.message = 'Share at least a short sentence about what you want to build.';
    }
    return next;
  };

  const handleChannelSend = (channel: 'email' | 'whatsapp') => {
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setPreparedChannel(null);
      return;
    }

    const { subject, body } = formatInquirySummary(values);

    if (channel === 'email') {
      const mailtoUrl = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
        subject
      )}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoUrl;
    } else {
      const whatsappUrl = `https://wa.me/${TARGET_WHATSAPP_RAW}?text=${encodeURIComponent(
        `${subject}\n\n${body}`
      )}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }

    setPreparedChannel(channel);
  };

  const handleCopySummary = () => {
    const { subject, body } = formatInquirySummary(values);
    copyText(`${subject}\n\n${body}`, 'summary');
  };

  const handleApplyStarter = (starter: (typeof MESSAGE_STARTERS)[number]) => {
    const current = values.message.trim();
    const isExactStarter =
      current.length === 0 ||
      MESSAGE_STARTERS.some((s) => s.text.trim() === current);

    const nextMessage = isExactStarter
      ? starter.text
      : `${values.message.trimEnd()}\n\n${starter.text}`;

    setValues((v) => ({ ...v, message: nextMessage }));
    setActiveStarterId(starter.id);
    if (errors.message) {
      setErrors((err) => ({ ...err, message: undefined }));
    }
    if (preparedChannel) {
      setPreparedChannel(null);
    }

    requestAnimationFrame(() => {
      if (messageRef.current) {
        messageRef.current.focus();
        const end = nextMessage.length;
        messageRef.current.setSelectionRange(end, end);
      }
    });
  };

  const handleClearMessage = () => {
    setValues((v) => ({ ...v, message: '' }));
    setActiveStarterId(null);
    if (errors.message) {
      setErrors((err) => ({ ...err, message: undefined }));
    }
    if (preparedChannel) {
      setPreparedChannel(null);
    }
    requestAnimationFrame(() => {
      messageRef.current?.focus();
    });
  };

  return (
    <footer
      id="inquire"
      className="w-full scroll-mt-20 bg-ink text-cream"
      aria-labelledby="inquiry-heading"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10 pt-16 pb-10 sm:pt-20 lg:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-14 lg:pb-20 border-b border-stone/60">
          {/* Left Pitch Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-accent mb-3">
                INQUIRE
              </p>
              <h2
                id="inquiry-heading"
                className="font-display text-[2.5rem] sm:text-[3.25rem] lg:text-[3.75rem] leading-[1.0] text-cream"
              >
                Have a build in mind?
              </h2>
              <p className="mt-5 max-w-[420px] text-[1rem] sm:text-[1.0625rem] leading-[1.6] text-cream/90">
                Direct reply from Rayyan within one business day. No sales handoffs.
              </p>
            </div>

            <div className="mt-8 lg:mt-12 border-t border-stone/60 pt-5 space-y-3 font-mono text-[12px] text-cream/90">
              <div className="flex items-center justify-between gap-3">
                <span className="text-stone uppercase tracking-[0.06em] shrink-0">
                  WhatsApp
                </span>
                <div className="flex items-center gap-2">
                  <a
                    href={`https://wa.me/${TARGET_WHATSAPP_RAW}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="border-b border-stone pb-0.5 text-cream hover:border-accent hover:text-accent transition-colors"
                  >
                    {TARGET_WHATSAPP_DISPLAY}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(TARGET_WHATSAPP_DISPLAY, 'whatsapp')}
                    aria-label="Copy WhatsApp number"
                    title={copiedKey === 'whatsapp' ? 'Copied' : 'Copy WhatsApp number'}
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center border border-stone/70 text-cream hover:border-accent hover:text-accent transition-colors cursor-pointer"
                  >
                    {copiedKey === 'whatsapp' ? (
                      <Check className="h-3 w-3" strokeWidth={2} />
                    ) : (
                      <Copy className="h-3 w-3" strokeWidth={1.75} />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3">
                <span className="text-stone uppercase tracking-[0.06em] shrink-0">
                  Email
                </span>
                <div className="flex items-center gap-2 min-w-0">
                  <a
                    href={`mailto:${TARGET_EMAIL}`}
                    className="truncate border-b border-stone pb-0.5 text-cream hover:border-accent hover:text-accent transition-colors"
                  >
                    {TARGET_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={() => copyText(TARGET_EMAIL, 'email')}
                    aria-label="Copy email address"
                    title={copiedKey === 'email' ? 'Copied' : 'Copy email'}
                    className="inline-flex h-6 w-6 shrink-0 items-center justify-center border border-stone/70 text-cream hover:border-accent hover:text-accent transition-colors cursor-pointer"
                  >
                    {copiedKey === 'email' ? (
                      <Check className="h-3 w-3" strokeWidth={2} />
                    ) : (
                      <Copy className="h-3 w-3" strokeWidth={1.75} />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-stone uppercase tracking-[0.06em] shrink-0">
                  GitHub
                </span>
                <a
                  href="https://github.com/studios-loom"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 border-b border-accent pb-0.5 text-cream hover:text-accent transition-colors"
                >
                  github.com/studios-loom
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </a>
              </div>

              <div className="flex items-center justify-between gap-4">
                <span className="text-stone uppercase tracking-[0.06em] shrink-0">
                  Base
                </span>
                <span className="text-right">Lucknow, India (IST)</span>
              </div>
            </div>
          </div>

          {/* Right Inline Form Column */}
          <div className="lg:col-span-7">
            <div className="border border-stone p-5 sm:p-8 bg-ink">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleChannelSend('email');
                }}
                noValidate
                className="space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block font-mono text-[11px] uppercase tracking-[0.08em] text-cream mb-2"
                    >
                      Name *
                    </label>
                    <input
                      id="inquiry-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, name: e.target.value }));
                        if (errors.name) setErrors((err) => ({ ...err, name: undefined }));
                        if (preparedChannel) setPreparedChannel(null);
                      }}
                      placeholder="Your name"
                      aria-invalid={Boolean(errors.name)}
                      className="w-full h-12 rounded-[1px] border border-stone bg-ink px-3.5 text-[16px] text-cream placeholder:text-stone focus:border-accent focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 border-l-2 border-accent pl-2 font-mono text-[11.5px] text-cream">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="inquiry-email"
                      className="block font-mono text-[11px] uppercase tracking-[0.08em] text-cream mb-2"
                    >
                      Email *
                    </label>
                    <input
                      id="inquiry-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => {
                        setValues((v) => ({ ...v, email: e.target.value }));
                        if (errors.email) setErrors((err) => ({ ...err, email: undefined }));
                        if (preparedChannel) setPreparedChannel(null);
                      }}
                      placeholder="you@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className="w-full h-12 rounded-[1px] border border-stone bg-ink px-3.5 text-[16px] text-cream placeholder:text-stone focus:border-accent focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 border-l-2 border-accent pl-2 font-mono text-[11.5px] text-cream">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Scope Selector */}
                <div ref={scopeContainerRef}>
                  <label
                    id="inquiry-scope-label"
                    htmlFor="inquiry-scope"
                    className="block font-mono text-[11px] uppercase tracking-[0.08em] text-cream mb-2"
                  >
                    Project Scope
                  </label>
                  <div className="relative">
                    <button
                      id="inquiry-scope"
                      type="button"
                      role="combobox"
                      aria-haspopup="listbox"
                      aria-expanded={scopeOpen}
                      aria-labelledby="inquiry-scope-label"
                      onClick={() => setScopeOpen((prev) => !prev)}
                      className="flex w-full h-12 items-center justify-between gap-3 rounded-[1px] border border-stone bg-ink px-3.5 text-left text-[16px] text-cream focus:border-accent focus:outline-none cursor-pointer"
                    >
                      <span className="truncate">{selectedScopeLabel}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-cream transition-transform duration-150 ${
                          scopeOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    </button>

                    {scopeOpen && (
                      <ul
                        role="listbox"
                        aria-labelledby="inquiry-scope-label"
                        className="absolute left-0 right-0 top-[calc(100%+4px)] z-30 border border-stone bg-ink"
                      >
                        {SCOPE_OPTIONS.map((opt) => {
                          const active = opt.value === values.scope;
                          return (
                            <li key={opt.value} role="option" aria-selected={active}>
                              <button
                                type="button"
                                onClick={() => {
                                  setValues((v) => ({ ...v, scope: opt.value }));
                                  onScopeChange?.(opt.value);
                                  setPreparedChannel(null);
                                  setScopeOpen(false);
                                }}
                                className={[
                                  'flex w-full items-center justify-between px-3.5 py-3 text-left text-[16px] transition-colors cursor-pointer border-b border-stone/40 last:border-b-0',
                                  active
                                    ? 'bg-accent text-ink font-medium'
                                    : 'bg-ink text-cream hover:bg-olive/50',
                                ].join(' ')}
                              >
                                <span>{opt.label}</span>
                                {active && (
                                  <Check
                                    className="h-4 w-4 shrink-0"
                                    strokeWidth={2}
                                    aria-hidden="true"
                                  />
                                )}
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </div>
                </div>

                {/* Brief Message */}
                <div>
                  <label
                    htmlFor="inquiry-message"
                    className="block font-mono text-[11px] uppercase tracking-[0.08em] text-cream mb-2.5"
                  >
                    Brief Message *
                  </label>

                  {/* Optional Quick Starters Row */}
                  <div className="mb-3">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-stone">
                        Quick Starters (Optional):
                      </span>
                      {values.message.length > 0 && (
                        <button
                          type="button"
                          onClick={handleClearMessage}
                          className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-cream/80 border-b border-stone pb-0.5 hover:border-accent hover:text-accent transition-colors cursor-pointer"
                        >
                          Clear
                        </button>
                      )}
                    </div>
                    <div
                      className="flex flex-wrap gap-1.5 sm:gap-2"
                      role="group"
                      aria-label="Quick message starters"
                    >
                      {MESSAGE_STARTERS.map((starter) => {
                        const isActive = activeStarterId === starter.id;
                        return (
                          <button
                            key={starter.id}
                            type="button"
                            onClick={() => handleApplyStarter(starter)}
                            aria-pressed={isActive}
                            className={[
                              'inline-flex items-center rounded-[1px] border px-2 sm:px-2.5 py-1.5 font-mono text-[10.5px] sm:text-[11.5px] leading-none whitespace-nowrap transition-colors cursor-pointer',
                              isActive
                                ? 'border-accent bg-accent/20 text-cream font-medium'
                                : 'border-stone bg-ink text-cream hover:border-accent hover:bg-accent/10',
                            ].join(' ')}
                          >
                            {starter.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <textarea
                    ref={messageRef}
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    value={values.message}
                    onChange={(e) => {
                      setValues((v) => ({ ...v, message: e.target.value }));
                      if (errors.message) {
                        setErrors((err) => ({ ...err, message: undefined }));
                      }
                      if (preparedChannel) setPreparedChannel(null);
                    }}
                    placeholder="What are we building, when do you want to launch, and any links to share?"
                    aria-invalid={Boolean(errors.message)}
                    className="w-full rounded-[1px] border border-stone bg-ink p-3.5 text-[16px] leading-[1.5] text-cream placeholder:text-stone focus:border-accent focus:outline-none resize-y min-h-[116px]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 border-l-2 border-accent pl-2 font-mono text-[11.5px] text-cream">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Two side-by-side channel buttons (stacked full-width on mobile, min 48px height) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => handleChannelSend('email')}
                    className="studio-btn-inverted inline-flex min-h-[48px] h-12 w-full items-center justify-center gap-1.5 px-5 text-[0.9375rem] font-semibold tracking-[0.01em] cursor-pointer"
                  >
                    <span>Send via Email</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleChannelSend('whatsapp')}
                    className="inline-flex min-h-[48px] h-12 w-full items-center justify-center gap-1.5 rounded-[1px] border border-stone bg-ink px-5 text-[0.9375rem] font-semibold tracking-[0.01em] text-cream transition-colors hover:border-accent hover:bg-accent hover:text-ink cursor-pointer"
                  >
                    <span>Send via WhatsApp</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>

                {/* Inline confirmation line + one-click Copy summary */}
                {preparedChannel && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    role="status"
                    aria-live="polite"
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border border-accent bg-ink px-4 py-3"
                  >
                    <p className="font-mono text-[11.5px] leading-snug text-cream">
                      {preparedChannel === 'email'
                        ? `Prepared your brief for Email (${TARGET_EMAIL}).`
                        : `Prepared your brief for WhatsApp (${TARGET_WHATSAPP_DISPLAY}).`}
                    </p>
                    <button
                      type="button"
                      onClick={handleCopySummary}
                      className="inline-flex h-8 shrink-0 items-center justify-center gap-1.5 border border-stone bg-paper px-3 font-mono text-[11px] font-semibold uppercase tracking-[0.04em] text-ink hover:bg-accent hover:border-accent transition-colors cursor-pointer"
                    >
                      {copiedKey === 'summary' ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" strokeWidth={1.75} />
                          <span>Copy summary</span>
                        </>
                      )}
                    </button>
                  </motion.div>
                )}
              </form>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 font-mono text-[11.5px] text-cream/80">
          <p>&copy; 2026 Loom Studios</p>
          <p>Lucknow, India &middot; Remote Worldwide</p>
          <a
            href="https://github.com/studios-loom"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 hover:text-accent transition-colors"
          >
            github.com/studios-loom
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
          </a>
        </div>
      </div>
    </footer>
  );
}
