import { useState } from 'react';
import { Check, Copy, Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { profile } from '../data';
import { Lines } from './Reveal';

const initialForm = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: '', text: '' });
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = () => {
    const next = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!emailRegex.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please enter a short subject (at least 3 characters).';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please enter a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatus({
        type: 'error',
        text: 'Clipboard access unavailable. You can copy the email manually.',
      });
    }
  };

  const web3FormsKey = import.meta.env.VITE_WEB3FORMS_KEY?.trim();

  const openMailClientFallback = (senderName, senderEmail, messageSubject, messageBody) => {
    const mailtoUrl = `mailto:${profile.email}?subject=${encodeURIComponent(
      `${messageSubject} — from ${senderName}`
    )}&body=${encodeURIComponent(
      `${messageBody}\n\nFrom: ${senderName} (${senderEmail})`
    )}`;
    window.location.href = mailtoUrl;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;

    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setStatus({
        type: 'error',
        text: 'Please fix the highlighted form fields before sending.',
      });
      return;
    }

    setErrors({});
    setStatus({ type: '', text: '' });

    const senderName = form.fullName.trim();
    const senderEmail = form.email.trim();
    const messageSubject = form.subject.trim();
    const messageBody = form.message.trim();

    if (!web3FormsKey) {
      openMailClientFallback(senderName, senderEmail, messageSubject, messageBody);
      setStatus({
        type: 'success',
        text: 'Your email app has been opened with a prefilled draft — click Send there to deliver it.',
      });
      setForm(initialForm);
      return;
    }

    setSending(true);
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12000);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: web3FormsKey,
          name: senderName,
          email: senderEmail,
          subject: `Portfolio Message: ${messageSubject} — from ${senderName}`,
          message: messageBody,
          from_name: senderName,
          botcheck: false,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok || !data.success) {
        throw new Error(data.message || 'Unable to send message right now.');
      }

      setStatus({
        type: 'success',
        text: 'Message sent! It has been delivered directly to my inbox.',
      });
      setForm(initialForm);
    } catch {
      setStatus({
        type: 'error',
        text: `Could not send automatically right now. Please email ${profile.email} directly.`,
      });
    } finally {
      clearTimeout(timeoutId);
      setSending(false);
    }
  };

  const socialItems = [
    { key: 'github', label: 'GitHub', url: profile.socials.github, icon: Github },
    { key: 'linkedin', label: 'LinkedIn', url: profile.socials.linkedin, icon: Linkedin },
  ].filter((item) => Boolean(item.url));

  return (
    <section
      id="contact"
      className="relative border-t border-line bg-panel px-5 pt-24 md:px-10 md:pt-32 print:hidden"
    >
      <div className="mx-auto max-w-[1400px]">
        <p className="font-mono text-xs uppercase tracking-widest text-mute">
          07 / Contact Me
        </p>
        <Lines
          lines={['Have a role or project in mind?']}
          className="display mt-4 text-[clamp(1.6rem,4vw,3.5rem)] text-mute"
        />
        <Lines
          lines={["Let's build", 'something.']}
          delay={0.12}
          className="display text-[clamp(3.2rem,12vw,10.5rem)] text-lime"
        />

        <div className="mt-16 grid gap-14 lg:grid-cols-2">
          <div className="space-y-8">
            <p className="max-w-md text-lg leading-relaxed text-mute">
              I&apos;m actively seeking AI Engineering, Data Engineering, and
              Full-Stack Development opportunities. Reach out directly by email
              or phone, or send a message using the form.
            </p>

            <ul className="space-y-4 text-base">
              <li className="flex flex-wrap items-center gap-3">
                <a
                  className="inline-flex items-center gap-3 rounded-xl border border-line bg-ink px-4 py-3 text-paper transition hover:border-lime hover:text-lime"
                  href={`mailto:${profile.email}`}
                >
                  <Mail size={18} className="text-lime" />
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-line bg-ink px-3.5 py-3 font-mono text-xs text-mute transition hover:border-lime hover:text-lime"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </li>

              <li>
                <a
                  href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-3 rounded-xl border border-line bg-ink px-4 py-3 text-paper transition hover:border-cyan hover:text-cyan"
                >
                  <Phone size={18} className="text-cyan" />
                  {profile.phone}
                </a>
              </li>

              <li>
                <span className="inline-flex items-center gap-3 rounded-xl border border-line bg-ink px-4 py-3 text-paper">
                  <MapPin size={18} className="text-amber" />
                  {profile.location}
                </span>
              </li>
            </ul>

            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-mute">
                Social Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {socialItems.map(({ key, label, url, icon: Icon }) => (
                  <a
                    key={key}
                    href={url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line bg-ink px-4 py-2 font-mono text-xs text-paper transition hover:border-lime hover:text-lime"
                  >
                    <Icon size={15} />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <form
            noValidate
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl border border-line bg-ink p-6 md:p-8"
          >
            <div>
              <label className="block">
                <span className="font-mono text-xs uppercase tracking-wide text-mute">
                  Full Name
                </span>
                <input
                  name="fullName"
                  type="text"
                  value={form.fullName}
                  onChange={handleChange('fullName')}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.fullName)}
                  className="mt-2 w-full border-b border-line bg-transparent py-3 text-base text-paper outline-none transition focus:border-lime"
                />
              </label>
              {errors.fullName && (
                <p role="alert" className="mt-1.5 font-mono text-xs text-amber">
                  {errors.fullName}
                </p>
              )}
            </div>

            <div>
              <label className="block">
                <span className="font-mono text-xs uppercase tracking-wide text-mute">
                  Email Address
                </span>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange('email')}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  className="mt-2 w-full border-b border-line bg-transparent py-3 text-base text-paper outline-none transition focus:border-lime"
                />
              </label>
              {errors.email && (
                <p role="alert" className="mt-1.5 font-mono text-xs text-amber">
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label className="block">
                <span className="font-mono text-xs uppercase tracking-wide text-mute">
                  Subject
                </span>
                <input
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange('subject')}
                  placeholder="Internship opportunity or collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  className="mt-2 w-full border-b border-line bg-transparent py-3 text-base text-paper outline-none transition focus:border-lime"
                />
              </label>
              {errors.subject && (
                <p role="alert" className="mt-1.5 font-mono text-xs text-amber">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label className="block">
                <span className="font-mono text-xs uppercase tracking-wide text-mute">
                  Message
                </span>
                <textarea
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange('message')}
                  placeholder="Write your message..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-2 w-full resize-none border-b border-line bg-transparent py-3 text-base text-paper outline-none transition focus:border-lime"
                />
              </label>
              {errors.message && (
                <p role="alert" className="mt-1.5 font-mono text-xs text-amber">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={sending}
              className="rounded-full bg-lime px-8 py-3 font-mono text-sm font-semibold text-ink transition hover:bg-paper disabled:cursor-not-allowed disabled:opacity-60"
            >
              {sending ? 'Sending...' : 'Send Message'}
            </button>

            {status.text && (
              <p
                role="status"
                className={`rounded-xl border px-4 py-3 font-mono text-xs ${
                  status.type === 'success'
                    ? 'border-lime/40 bg-lime/10 text-lime'
                    : 'border-amber/40 bg-amber/10 text-amber'
                }`}
              >
                {status.text}
              </p>
            )}
          </form>
        </div>

        <footer className="mt-24 flex flex-wrap justify-between gap-4 border-t border-line py-8 font-mono text-xs text-mute">
          <span>© 2026 {profile.displayName}</span>
          <a href="#top" className="hover:text-lime">
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}
