import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  Quote,
  Send,
} from 'lucide-react';
import { PROFILE, TESTIMONIALS, WRITING_ARTICLES } from '../data/portfolio';
import { LUX_EASE, MagneticWrapper, SpotlightCard } from './MotionPrimitives';

interface ContactSectionProps {
  onCopyEmail: () => void;
  onOpenCmd: () => void;
}

const isFilled = (val: string) => Boolean(val && !val.includes('{{'));

export const ContactSection: React.FC<ContactSectionProps> = ({ onCopyEmail, onOpenCmd }) => {
  const [istTime, setIstTime] = useState('--:--:--');
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);
  const [msgCopied, setMsgCopied] = useState(false);
  const [draftUrls, setDraftUrls] = useState<{ gmail: string; mailto: string; rawText: string } | null>(null);
  const [status, setStatus] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    const updateClock = () => {
      setIstTime(
        new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date())
      );
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  const handleCopy = () => {
    onCopyEmail();
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (cleanName.length < 2) {
      setStatus({ kind: 'err', text: 'Please enter your name (at least 2 characters).' });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setStatus({ kind: 'err', text: 'Please enter a valid email address.' });
      return;
    }
    if (cleanMsg.length < 3) {
      setStatus({ kind: 'err', text: 'Please enter a message before sending.' });
      return;
    }

    const subject = `Portfolio contact from ${cleanName}`;
    const body = `${cleanMsg}\n\n— ${cleanName} (${cleanEmail})`;
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setDraftUrls({
      gmail: gmailUrl,
      mailto: mailtoUrl,
      rawText: `To: ${PROFILE.email}\nSubject: ${subject}\n\n${body}`,
    });
    setSending(true);
    setStatus(null);

    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 5000);
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          message: cleanMsg,
          _subject: subject,
        }),
        signal: ctrl.signal,
      });
      clearTimeout(timer);

      if (res.ok) {
        setStatus({
          kind: 'ok',
          text: `Message delivered to ${PROFILE.email}. (If this is your very first submission, check your inbox once to activate FormSubmit.)`,
        });
        setName('');
        setEmail('');
        setMessage('');
        setSending(false);
        return;
      }
    } catch {
      // Fallback handled cleanly below
    }

    setSending(false);
    setStatus({
      kind: 'ok',
      text: 'Direct delivery was blocked or offline — choose Gmail, Mail App, or Copy below to send right away.',
    });
  };

  const handleCopyMessage = async () => {
    if (!draftUrls) return;
    try {
      await navigator.clipboard.writeText(draftUrls.rawText);
      setMsgCopied(true);
      setTimeout(() => setMsgCopied(false), 2200);
    } catch {
      // ignore
    }
  };

  const filledArticles = WRITING_ARTICLES.filter((a) => isFilled(a.title));
  const filledTestimonials = TESTIMONIALS.filter((t) => isFilled(t.quote));

  return (
    <section id="contact" className="relative pt-24 pb-12 px-5 sm:px-8 lg:px-12 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full bg-[radial-gradient(circle,rgba(128,85,232,0.18),rgba(84,217,232,0.07)_45%,transparent_70%)] blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl space-y-16">
        {/* Render Writing & Testimonials cleanly only when filled */}
        {(filledArticles.length > 0 || filledTestimonials.length > 0) && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {filledArticles.length > 0 && (
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[#54D9E8]">
                  <BookOpen className="w-4 h-4" />
                  <span>Writing &amp; Engineering Notes</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {filledArticles.map((article) => (
                    <a
                      key={article.id}
                      href={article.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block group"
                    >
                      <SpotlightCard className="h-full rounded-2xl p-5 flex flex-col justify-between gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-[11px] font-mono-code text-[#F5F5FA]/60">
                            <span>{article.date}</span>
                            <span>{article.readTime}</span>
                          </div>
                          <h3 className="text-base font-semibold text-[#F5F5FA] group-hover:text-[#54D9E8] transition-colors">
                            {article.title}
                          </h3>
                          <p className="text-xs text-[#F5F5FA]/70 leading-relaxed">{article.summary}</p>
                        </div>
                        <span className="inline-flex items-center gap-1 text-xs font-mono-code text-[#54D9E8]">
                          Read Article <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </SpotlightCard>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {filledTestimonials.length > 0 && (
              <div className="lg:col-span-5 space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono-code uppercase tracking-wider text-[#8055E8]">
                  <Quote className="w-4 h-4" />
                  <span>Mentor Endorsement</span>
                </div>
                {filledTestimonials.map((t) => (
                  <SpotlightCard key={t.author} className="rounded-2xl p-6 space-y-4">
                    <p className="text-sm sm:text-base text-[#F5F5FA]/85 italic leading-relaxed">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                    <div className="pt-3 border-t border-[#F5F5FA]/10">
                      <div className="font-mono-code text-xs font-semibold text-[#54D9E8]">{t.author}</div>
                      <div className="font-mono-code text-[11px] text-[#F5F5FA]/60">{t.role}</div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Editorial Closing Headline */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: LUX_EASE }}
            className="max-w-3xl mb-12"
          >
            <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#54D9E8]">
              08 · Connect
            </span>
            <h2 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#F5F5FA] leading-[1.08]">
              Let&apos;s Build Something{' '}
              <span className="bg-gradient-to-r from-[#54D9E8] via-[#4A8DFF] to-[#8055E8] bg-clip-text text-transparent">
                That Matters.
              </span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#F5F5FA]/75">
              Have an idea, opportunity, or interesting challenge? I&apos;d love to connect.
            </p>
            {isFilled(PROFILE.calendlyUrl) && (
              <div className="mt-6">
                <a
                  href={PROFILE.calendlyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full text-sm font-semibold text-[#080810] bg-[#54D9E8] hover:bg-[#F5F5FA] transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book a 15-min chat</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            )}
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact Channels */}
            <div className="lg:col-span-5 grid gap-4">
              <SpotlightCard className="rounded-2xl p-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span className="grid place-items-center w-10 h-10 rounded-xl bg-[#8055E8]/15 border border-[#8055E8]/35 text-[#8055E8] shrink-0">
                    <Mail className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono-code text-[11px] uppercase tracking-wider text-[#F5F5FA]/60">
                      Email
                    </span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block truncate text-sm sm:text-base font-medium text-[#F5F5FA] hover:text-[#54D9E8] transition-colors"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono-code bg-[#080810] border border-[#F5F5FA]/14 text-[#54D9E8] hover:border-[#54D9E8] shrink-0 cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </SpotlightCard>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <SpotlightCard className="rounded-2xl p-5 flex items-center justify-between gap-4 group-hover:border-[#4A8DFF]/50">
                    <div className="flex items-center gap-3.5">
                      <span className="grid place-items-center w-10 h-10 rounded-xl bg-[#4A8DFF]/15 border border-[#4A8DFF]/35 text-[#4A8DFF]">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                        </svg>
                      </span>
                      <div>
                        <span className="block font-mono-code text-[11px] uppercase tracking-wider text-[#F5F5FA]/60">
                          LinkedIn
                        </span>
                        <span className="text-sm font-medium text-[#F5F5FA]">
                          in/reshma-t-125b63355
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#F5F5FA]/50 group-hover:text-[#54D9E8]" />
                  </SpotlightCard>
                </a>

                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group"
                >
                  <SpotlightCard className="rounded-2xl p-5 flex items-center justify-between gap-4 group-hover:border-[#54D9E8]/50">
                    <div className="flex items-center gap-3.5">
                      <span className="grid place-items-center w-10 h-10 rounded-xl bg-[#54D9E8]/15 border border-[#54D9E8]/35 text-[#54D9E8]">
                        <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                          <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
                        </svg>
                      </span>
                      <div>
                        <span className="block font-mono-code text-[11px] uppercase tracking-wider text-[#F5F5FA]/60">
                          GitHub
                        </span>
                        <span className="text-sm font-medium text-[#F5F5FA]">
                          github.com/Reshma230207
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#F5F5FA]/50 group-hover:text-[#54D9E8]" />
                  </SpotlightCard>
                </a>
              </div>

              <SpotlightCard className="rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#8055E8] shrink-0" />
                  <div>
                    <span className="block font-mono-code text-[10px] uppercase tracking-wider text-[#F5F5FA]/55">
                      Campus &amp; City
                    </span>
                    <span className="text-xs sm:text-sm text-[#F5F5FA]/85">SRET · Chennai, India</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#54D9E8] shrink-0" />
                  <div>
                    <span className="block font-mono-code text-[10px] uppercase tracking-wider text-[#F5F5FA]/55">
                      Local Time (IST)
                    </span>
                    <span className="font-mono-code text-xs sm:text-sm text-[#54D9E8]">{istTime}</span>
                  </div>
                </div>
              </SpotlightCard>
            </div>

            {/* Direct Message Form */}
            <SpotlightCard className="lg:col-span-7 rounded-3xl p-6 sm:p-8">
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-2">
                    <span className="font-mono-code text-xs uppercase tracking-wider text-[#F5F5FA]/70">
                      Your Name
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your full name"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[#080810]/85 border border-[#F5F5FA]/14 text-sm text-[#F5F5FA] placeholder:text-[#F5F5FA]/45 focus:outline-none focus:border-[#54D9E8]/60 transition-colors"
                    />
                  </label>

                  <label className="block space-y-2">
                    <span className="font-mono-code text-xs uppercase tracking-wider text-[#F5F5FA]/70">
                      Email Address
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-[#080810]/85 border border-[#F5F5FA]/14 text-sm text-[#F5F5FA] placeholder:text-[#F5F5FA]/45 focus:outline-none focus:border-[#54D9E8]/60 transition-colors"
                    />
                  </label>
                </div>

                <label className="block space-y-2">
                  <span className="font-mono-code text-xs uppercase tracking-wider text-[#F5F5FA]/70">
                    Message
                  </span>
                  <textarea
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details about an internship, AI engineering role, or collaboration…"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-[#080810]/85 border border-[#F5F5FA]/14 text-sm text-[#F5F5FA] placeholder:text-[#F5F5FA]/45 focus:outline-none focus:border-[#54D9E8]/60 transition-colors resize-none"
                  />
                </label>

                <div className="space-y-4 pt-1">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <MagneticWrapper>
                      <button
                        type="submit"
                        disabled={sending}
                        className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold text-[#F5F5FA] bg-gradient-to-r from-[#8055E8] to-[#4A8DFF] shadow-[0_12px_34px_rgba(128,85,232,0.34)] hover:shadow-[0_16px_42px_rgba(84,217,232,0.3)] disabled:opacity-60 transition-shadow cursor-pointer"
                      >
                        <span>{sending ? 'Sending…' : 'Send Message'}</span>
                        <Send className="w-4 h-4" />
                      </button>
                    </MagneticWrapper>

                    {status && (
                      <p
                        role="status"
                        className={`text-xs sm:text-sm ${
                          status.kind === 'ok' ? 'text-[#54D9E8]' : 'text-rose-400'
                        }`}
                      >
                        {status.text}
                      </p>
                    )}
                  </div>

                  {draftUrls && (
                    <div className="rounded-2xl bg-[#080810]/85 border border-[#54D9E8]/30 p-4 flex flex-wrap items-center gap-2.5">
                      <a
                        href={draftUrls.gmail}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#54D9E8] text-[#080810] hover:bg-[#F5F5FA] transition-colors"
                      >
                        <span>Open in Gmail</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                      <a
                        href={draftUrls.mailto}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-[#101226] border border-[#F5F5FA]/15 text-[#F5F5FA] hover:border-[#54D9E8] transition-colors"
                      >
                        <span>Open Mail App</span>
                        <Mail className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyMessage}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-[#101226] border border-[#F5F5FA]/15 text-[#54D9E8] hover:border-[#54D9E8] transition-colors cursor-pointer"
                      >
                        {msgCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{msgCopied ? 'Message Copied' : 'Copy Message'}</span>
                      </button>
                    </div>
                  )}
                </div>
              </form>
            </SpotlightCard>
          </div>
        </div>

        {/* Studio Footer */}
        <footer className="pt-8 border-t border-[#F5F5FA]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5F5FA]/65">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="font-display font-semibold text-[#F5F5FA]">Reshma T</span>
            <span>·</span>
            <span>© 2026 · {PROFILE.college} ({PROFILE.shortCollege})</span>
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onOpenCmd}
              className="font-mono-code hover:text-[#54D9E8] transition-colors cursor-pointer"
            >
              Ctrl K · Quick Jump
            </button>
            <a href="#home" className="hover:text-[#54D9E8] transition-colors">
              Back to Top ↑
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
};
