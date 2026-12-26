import React, { useMemo, useRef, useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { db, OperationType, handleFirestoreError } from '../lib/firebase';
import { useData } from '../lib/dataContext';
import {
  EMAIL_REGEX,
  FIELD_LIMITS,
  isPlaceholderValue,
} from '../lib/validation';

export function ContactPage() {
  const { settings } = useData();
  const openedAtRef = useRef<number>(Date.now());
  const challenge = useMemo(() => {
    const a = 3 + Math.floor(Math.random() * 5);
    const b = 2 + Math.floor(Math.random() * 4);
    return { a, b, answer: a + b };
  }, []);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState(''); // Honeypot
  const [humanCheck, setHumanCheck] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentId, setSentId] = useState<string | null>(null);

  const mapSearchQuery = (settings.mapQuery || (!isPlaceholderValue(settings.address) ? settings.address : '')).trim();
  const mapUrl = mapSearchQuery
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapSearchQuery)}`
    : null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (website.trim() !== '') {
      setError('Submission blocked by spam protection.');
      return;
    }
    if (Date.now() - openedAtRef.current < 1500) {
      setError('Please take a moment before submitting your message.');
      return;
    }
    if (Number(humanCheck.trim()) !== challenge.answer) {
      setError(`Please solve the verification question: ${challenge.a} + ${challenge.b}.`);
      return;
    }

    const nm = name.trim();
    const em = email.trim();
    const ph = phone.trim();
    const subj = subject.trim();
    const msg = message.trim();

    if (nm.length < FIELD_LIMITS.name.min || nm.length > FIELD_LIMITS.name.max) {
      setError('Please enter your name (2–120 characters).');
      return;
    }
    if (!EMAIL_REGEX.test(em) || em.length > FIELD_LIMITS.email.max) {
      setError('Please enter a valid email address.');
      return;
    }
    if (subj.length < FIELD_LIMITS.subject.min || subj.length > FIELD_LIMITS.subject.max) {
      setError('Please enter a brief subject.');
      return;
    }
    if (msg.length < FIELD_LIMITS.contactMessage.min || msg.length > FIELD_LIMITS.contactMessage.max) {
      setError('Please write a message (at least 5 characters).');
      return;
    }

    setSubmitting(true);
    try {
      const ref = await addDoc(collection(db, 'contactMessages'), {
        name: nm,
        email: em,
        phone: ph.slice(0, FIELD_LIMITS.phone.max),
        subject: subj,
        message: msg,
        website: '',
        status: 'new',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setSentId(ref.id);
      setName('');
      setEmail('');
      setPhone('');
      setSubject('');
      setMessage('');
      setHumanCheck('');
    } catch (err) {
      try {
        handleFirestoreError(err, OperationType.CREATE, 'contactMessages');
      } catch {
        setError('Unable to send message right now. Please try again shortly.');
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-canvas">
      <section className="bg-navy text-white py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-wider text-gold-bright mb-3">
            Reach the Campus
          </p>
          <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-white max-w-2xl leading-tight">
            Contact Us
          </h1>
          <p className="mt-4 text-base text-white/80 max-w-2xl leading-relaxed">
            Questions about admissions, academics, or campus visits? Send us a message or use the official contact details below.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Contact Info & Map */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-line rounded-xl p-7 space-y-6">
            <h2 className="font-serif-display text-2xl font-semibold text-navy">
              Campus Details
            </h2>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-navy">Phone</p>
                  {isPlaceholderValue(settings.phone) ? (
                    <p className="text-ink-muted italic">{settings.phone}</p>
                  ) : (
                    <a
                      href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}
                      className="text-ink-muted hover:text-navy hover:underline tabular-nums"
                    >
                      {settings.phone}
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-navy">Email</p>
                  {isPlaceholderValue(settings.email) ? (
                    <p className="text-ink-muted italic break-all">{settings.email}</p>
                  ) : (
                    <a
                      href={`mailto:${encodeURIComponent(settings.email.trim())}`}
                      className="text-ink-muted hover:text-navy hover:underline break-all"
                    >
                      {settings.email}
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-navy">Campuses</p>
                  <p className={isPlaceholderValue(settings.address) ? 'text-ink-muted italic' : 'text-ink-muted'}>
                    {settings.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-navy">Office Hours</p>
                  <p className={isPlaceholderValue(settings.officeHours) ? 'text-ink-muted italic' : 'text-ink-muted'}>
                    {settings.officeHours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-line rounded-xl p-7 space-y-4">
            <h2 className="font-serif-display text-2xl font-semibold text-navy">
              Campus Locations
            </h2>
            <div className="rounded-lg bg-canvas border border-dashed border-line-strong flex flex-col items-center justify-center p-6 text-center space-y-3">
              <MapPin className="w-8 h-8 text-navy/40" aria-hidden="true" />
              {mapUrl ? (
                <>
                  <p className="text-sm text-navy font-medium max-w-xs">
                    {mapSearchQuery}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                    {(['Islamabad', 'Rawalpindi', 'Lahore'] as const).map((city) => (
                      <a
                        key={city}
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                          `${city}, Pakistan`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 bg-navy text-white px-3.5 py-2 rounded-md text-xs font-semibold hover:bg-navy-soft transition-colors whitespace-nowrap"
                      >
                        {city}
                        <ExternalLink className="w-3 h-3" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <p className="text-sm font-medium text-navy">Map Location Placeholder</p>
                  <p className="text-xs text-ink-muted max-w-xs leading-relaxed">
                    Add your campus address or Google Maps search query in Admin Settings to link directly to directions.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 bg-white border border-line rounded-xl p-7 sm:p-10">
          <h2 className="font-serif-display text-2xl sm:text-3xl font-semibold text-navy mb-2">
            Send a Message
          </h2>
          <p className="text-sm text-ink-muted mb-8">
            Messages are saved securely and viewable only by authorized administrators.
          </p>

          {sentId ? (
            <div className="rounded-lg bg-[#ECFDF3] border border-[#BBF7D0] p-6 space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <h3 className="text-lg font-semibold text-[#14532D] font-sans">
                    Message sent
                  </h3>
                  <p className="text-sm text-[#166534] mt-1 leading-relaxed">
                    Thank you for reaching out. Your message has been recorded under reference{' '}
                    <span className="font-mono text-xs tabular-nums">{sentId.slice(0, 10)}</span>.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setSentId(null);
                  openedAtRef.current = Date.now();
                }}
                className="inline-flex items-center px-4 py-2 rounded-md text-sm font-medium border border-[#86EFAC] text-[#14532D] hover:bg-white transition-colors cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-md bg-[#FEF2F2] border border-[#FECACA] text-sm text-[#991B1B]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contactName" className="block text-sm font-medium text-navy mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="contactName"
                    type="text"
                    required
                    maxLength={FIELD_LIMITS.name.max}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-line-strong text-sm bg-white focus:border-navy focus:outline-none"
                    placeholder="Full name"
                  />
                </div>
                <div>
                  <label htmlFor="contactEmail" className="block text-sm font-medium text-navy mb-1.5">
                    Email Address *
                  </label>
                  <input
                    id="contactEmail"
                    type="email"
                    required
                    maxLength={FIELD_LIMITS.email.max}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-line-strong text-sm bg-white focus:border-navy focus:outline-none"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contactPhone" className="block text-sm font-medium text-navy mb-1.5">
                    Phone Number (optional)
                  </label>
                  <input
                    id="contactPhone"
                    type="tel"
                    maxLength={FIELD_LIMITS.phone.max}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-line-strong text-sm bg-white focus:border-navy focus:outline-none tabular-nums"
                    placeholder="Optional phone number"
                  />
                </div>
                <div>
                  <label htmlFor="contactSubject" className="block text-sm font-medium text-navy mb-1.5">
                    Subject *
                  </label>
                  <input
                    id="contactSubject"
                    type="text"
                    required
                    maxLength={FIELD_LIMITS.subject.max}
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-md border border-line-strong text-sm bg-white focus:border-navy focus:outline-none"
                    placeholder="Reason for contacting"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contactMessage" className="block text-sm font-medium text-navy mb-1.5">
                  Message *
                </label>
                <textarea
                  id="contactMessage"
                  rows={5}
                  required
                  maxLength={FIELD_LIMITS.contactMessage.max}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-line-strong text-sm bg-white focus:border-navy focus:outline-none resize-y"
                  placeholder="Write your question or request..."
                />
              </div>

              {/* Honeypot anti-spam */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contactWebsite">Leave blank</label>
                <input
                  id="contactWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div className="max-w-xs">
                <label htmlFor="contactCheck" className="block text-sm font-medium text-navy mb-1.5">
                  Quick Verification: What is {challenge.a} + {challenge.b}? *
                </label>
                <input
                  id="contactCheck"
                  type="number"
                  required
                  value={humanCheck}
                  onChange={(e) => setHumanCheck(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-md border border-line-strong text-sm bg-white focus:border-navy focus:outline-none tabular-nums"
                  placeholder="Enter answer"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-soft disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-md transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
