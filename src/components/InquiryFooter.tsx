import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

const TARGET_EMAIL = 'connect.loomstudios@gmail.com';

const SCOPE_OPTIONS = ['Web', 'Mobile', 'Backend Integration'] as const;

const MESSAGE_STARTERS = [
  {
    id: 'web',
    label: 'Web',
    text: "Hi Loom Studios, I'm looking to build a custom website. Here's a quick idea of what I need: [details].",
  },
  {
    id: 'mobile',
    label: 'Mobile',
    text: "Hi Loom Studios, we need a mobile app with [core features/purpose]. Let's discuss scope and next steps.",
  },
  {
    id: 'backend-integration',
    label: 'Backend Integration',
    text: "Hi Loom Studios, I need backend/API integration for [project/app]. Let's talk about what needs to be connected.",
  },
  {
    id: 'full-combo',
    label: 'Full Combo',
    text: "Hi Loom Studios, we're looking for Web, Mobile, and Backend Integration for [product/idea]. Would love to connect.",
  },
];

interface FormValues {
  name: string;
  email: string;
  scopes: string[];
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  scopes?: string;
  message?: string;
}

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  scopes: ['Web'],
  message: '',
};

interface InquiryFooterProps {
  selectedScopes?: string[];
  onScopesChange?: (scopes: string[]) => void;
}

function formatInquirySummary(data: FormValues): {
  subject: string;
  body: string;
} {
  const name = data.name.trim();
  const email = data.email.trim();
  const message = data.message.trim();
  const scopeList = data.scopes.join(', ');
  const subject = `Loom Studios Inquiry: ${scopeList} - ${name}`;
  const body = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Scope: ${scopeList}`,
    '',
    'Brief Message:',
    message,
  ].join('\n');

  return { subject, body };
}

export function InquiryFooter({
  selectedScopes,
  onScopesChange,
}: InquiryFooterProps = {}) {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [preparedEmail, setPreparedEmail] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'summary' | 'email' | null>(null);
  const [activeStarterId, setActiveStarterId] = useState<string | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (selectedScopes) {
      setValues((v) => ({ ...v, scopes: selectedScopes }));
      setPreparedEmail(false);
      if (selectedScopes.length > 0) {
        setErrors((err) => ({ ...err, scopes: undefined }));
      }
    }
  }, [selectedScopes]);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const copyText = async (text: string, key: 'summary' | 'email') => {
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

  const toggleScope = (scope: string) => {
    const exists = values.scopes.includes(scope);
    const nextScopes = exists
      ? values.scopes.filter((s) => s !== scope)
      : [...values.scopes, scope];

    // Keep deterministic display order matching SCOPE_OPTIONS
    const ordered = SCOPE_OPTIONS.filter((opt) => nextScopes.includes(opt));

    setValues((v) => ({ ...v, scopes: ordered }));
    onScopesChange?.(ordered);
    if (ordered.length > 0 && errors.scopes) {
      setErrors((err) => ({ ...err, scopes: undefined }));
    }
    if (preparedEmail) setPreparedEmail(false);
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
    if (data.scopes.length === 0) {
      next.scopes = 'Please select at least one scope option.';
    }
    if (data.message.trim().length < 12) {
      next.message = 'Share at least a short sentence about what you want to build.';
    }
    return next;
  };

  const handleSendEmail = () => {
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setPreparedEmail(false);
      return;
    }

    const { subject, body } = formatInquirySummary(values);
    const mailtoUrl = `mailto:${TARGET_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
    setPreparedEmail(true);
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
    if (preparedEmail) {
      setPreparedEmail(false);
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
    if (preparedEmail) {
      setPreparedEmail(false);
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
                Direct reply from Loom Studios within one business day. No sales handoffs.
              </p>
            </div>

            <div className="mt-8 lg:mt-12 border-t border-stone/60 pt-5 space-y-3 font-mono text-[12px] text-cream/90">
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
                  handleSendEmail();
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
                        if (preparedEmail) setPreparedEmail(false);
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
                        if (preparedEmail) setPreparedEmail(false);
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

                {/* Project Scope Multi-Select Checkbox/Toggle Group */}
                <fieldset>
                  <legend className="block font-mono text-[11px] uppercase tracking-[0.08em] text-cream mb-2.5">
                    Project Scope *
                  </legend>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {SCOPE_OPTIONS.map((scope) => {
                      const isChecked = values.scopes.includes(scope);
                      return (
                        <button
                          key={scope}
                          type="button"
                          role="checkbox"
                          aria-checked={isChecked}
                          onClick={() => toggleScope(scope)}
                          className={[
                            'flex min-h-[46px] items-center gap-2.5 rounded-[1px] border px-3.5 py-2.5 text-left font-mono text-[11.5px] leading-snug transition-colors cursor-pointer',
                            isChecked
                              ? 'border-accent bg-accent/15 text-cream font-semibold'
                              : 'border-stone bg-ink text-cream hover:border-accent',
                          ].join(' ')}
                        >
                          <span
                            aria-hidden="true"
                            className={[
                              'inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[1px] border transition-colors',
                              isChecked
                                ? 'border-accent bg-accent text-ink'
                                : 'border-stone bg-transparent',
                            ].join(' ')}
                          >
                            {isChecked && <Check className="h-3 w-3" strokeWidth={2.5} />}
                          </span>
                          <span>{scope}</span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.scopes && (
                    <p className="mt-2 border-l-2 border-accent pl-2 font-mono text-[11.5px] text-cream">
                      {errors.scopes}
                    </p>
                  )}
                </fieldset>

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
                      if (preparedEmail) setPreparedEmail(false);
                    }}
                    placeholder="What are we building and any links to share?"
                    aria-invalid={Boolean(errors.message)}
                    className="w-full rounded-[1px] border border-stone bg-ink p-3.5 text-[16px] leading-[1.5] text-cream placeholder:text-stone focus:border-accent focus:outline-none resize-y min-h-[116px]"
                  />
                  {errors.message && (
                    <p className="mt-1.5 border-l-2 border-accent pl-2 font-mono text-[11.5px] text-cream">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Single Email action button */}
                <div className="pt-1">
                  <button
                    type="submit"
                    className="studio-btn-inverted inline-flex min-h-[48px] h-12 w-full sm:w-auto sm:min-w-[220px] items-center justify-center gap-1.5 px-7 text-[0.9375rem] font-semibold tracking-[0.01em] cursor-pointer"
                  >
                    <span>Send via Email</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                  </button>
                </div>

                {/* Inline confirmation line + one-click Copy summary */}
                {preparedEmail && (
                  <motion.div
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    role="status"
                    aria-live="polite"
                    className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border border-accent bg-ink px-4 py-3"
                  >
                    <p className="font-mono text-[11.5px] leading-snug text-cream">
                      Prepared your brief for Email ({TARGET_EMAIL}).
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

        {/* Bottom bar (no GitHub link) */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 font-mono text-[11.5px] text-cream/80">
          <p>&copy; 2026 Loom Studios</p>
          <p>Lucknow, India &middot; Remote Worldwide</p>
        </div>
      </div>
    </footer>
  );
}
