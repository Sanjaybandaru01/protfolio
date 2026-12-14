import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data';
import Media from './Media';
import { Lines } from './Reveal';
import ResumeModal from './ResumeModal';

function Clock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    if (!profile.timezone) return;
    const update = () =>
      setTime(
        new Intl.DateTimeFormat('en-IN', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
          timeZone: profile.timezone,
        }).format(new Date())
      );
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return <span>{time} IST</span>;
}

export default function Hero() {
  const [resumeOpen, setResumeOpen] = useState(false);

  const handleResumeAction = async () => {
    try {
      const response = await fetch(profile.resume.path, { method: 'HEAD' });
      const contentType = response.headers.get('content-type') || '';
      if (response.ok && contentType.includes('pdf')) {
        const anchor = document.createElement('a');
        anchor.href = profile.resume.path;
        anchor.download = profile.resume.downloadName;
        document.body.appendChild(anchor);
        anchor.click();
        anchor.remove();
        return;
      }
    } catch {
      // Fallback to built-in printable resume sheet
    }
    setResumeOpen(true);
  };

  const socialItems = [
    { key: 'github', label: 'GitHub', url: profile.socials.github, icon: Github },
    { key: 'linkedin', label: 'LinkedIn', url: profile.socials.linkedin, icon: Linkedin },
  ].filter((item) => Boolean(item.url));

  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 pb-20 pt-28 md:px-10 md:pb-28 md:pt-32 print:hidden"
    >
      <div className="grid-bg absolute inset-0" />
      <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-cyan/15 blur-3xl" />
      <div className="pointer-events-none absolute -right-24 top-10 h-80 w-80 rounded-full bg-amber/15 blur-3xl" />

      <div className="relative mx-auto grid max-w-[1400px] items-start gap-12 md:grid-cols-12">
        <div className="md:col-span-8 md:pt-8">
          <p className="font-mono text-xs uppercase tracking-widest text-mute">
            PORTFOLIO · 2026 // {profile.location}
          </p>

          <Lines
            as="h1"
            lines={[
              "Hi, I'm",
              <span key="name" className="text-lime">
                {profile.firstName} {profile.lastName}_
              </span>,
            ]}
            className="display mt-7 text-[clamp(2.85rem,8.4vw,7.4rem)] text-paper"
          />

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.65 }}
            className="mt-8 max-w-2xl text-base leading-relaxed text-mute md:mt-10 md:text-lg"
          >
            <span className="font-medium text-lime">{profile.role}</span> —{' '}
            {profile.tagline}
          </motion.p>

          {/* Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.65 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-6 py-3 font-mono text-xs font-semibold text-ink transition hover:bg-paper"
            >
              View My Work
              <ArrowDownRight size={15} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-6 py-3 font-mono text-xs font-medium text-paper transition hover:border-lime hover:text-lime"
            >
              <Mail size={14} />
              Contact Me
            </a>

            <button
              type="button"
              onClick={handleResumeAction}
              className="inline-flex items-center gap-2 rounded-full border border-cyan/50 bg-cyan/10 px-6 py-3 font-mono text-xs font-medium text-cyan transition hover:bg-cyan hover:text-ink"
            >
              <FileText size={14} />
              View / Save Resume
            </button>
          </motion.div>

          {/* Social Links & Key Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.65 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <span className="font-mono text-[11px] uppercase tracking-wider text-mute">
              Connect:
            </span>
            {socialItems.map(({ key, label, url, icon: Icon }) => (
              <a
                key={key}
                href={url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-4 py-2 font-mono text-xs text-paper transition hover:border-lime hover:text-lime"
              >
                <Icon size={14} />
                {label}
              </a>
            ))}
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.62, duration: 0.65 }}
            className="mt-10 grid max-w-2xl gap-4 border-t border-line pt-6 sm:grid-cols-3"
          >
            {profile.quickStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-line bg-panel/70 px-4 py-3"
              >
                <dt className="font-mono text-[10px] uppercase tracking-wider text-mute">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-mono text-sm font-semibold text-paper">
                  {stat.value}
                </dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <aside className="flex flex-col gap-5 md:col-span-4 md:items-end">
          <motion.div
            initial={{ clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="group relative w-3/4 max-w-[320px] md:w-full"
          >
            <div className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-cyan/20 via-transparent to-lime/15 opacity-75 blur-2xl transition duration-500 group-hover:opacity-100" />
            <div className="relative rounded-2xl border border-line bg-panel/90 p-2.5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.9)] transition duration-500 group-hover:border-lime/40">
              <Media
                src={profile.portrait}
                alt={`${profile.displayName} portrait`}
                loading="eager"
                className="grain aspect-[4/5] rounded-xl bg-ink ring-1 ring-inset ring-white/10"
                imgClassName="origin-[50%_75%] scale-[1.12] object-center brightness-[0.92] contrast-[1.07] saturate-[0.86] transition duration-700 ease-out group-hover:scale-[1.15] group-hover:brightness-[0.97] group-hover:saturate-[0.95]"
              >
                {/* Radial edge vignette so the warm hallway background sinks into #080808 */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(ellipse at 50% 40%, transparent 38%, rgba(8, 8, 8, 0.45) 72%, rgba(8, 8, 8, 0.92) 100%)',
                  }}
                />
                {/* Top & bottom gradients to tame ceiling lights and blend the lower torso */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-ink/70 via-ink/25 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink via-ink/60 to-transparent" />
                {/* Subtle cyan/lime atmospheric color sync matching hero ambient lights */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-cyan/20 via-transparent to-lime/15 mix-blend-soft-light" />
                {/* Minimal editorial frame details */}
                <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-paper/80">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-lime shadow-[0_0_8px_#C6FF24]" />
                    {profile.handle} // 2026
                  </span>
                  <span className="text-cyan/90">HYD · IN</span>
                </div>
              </Media>
            </div>
          </motion.div>

          <div className="flex items-center gap-3 font-mono text-[11px]">
            <span className="h-px w-10 bg-line" />
            <span className="grid h-9 w-16 place-items-center border border-line text-lime">
              AI · DEV
            </span>
            <span className="h-px w-10 bg-line" />
          </div>

          <div className="flex flex-col gap-3 font-mono text-xs md:items-end md:text-right">
            {profile.available && (
              <p className="inline-flex items-center gap-2 rounded-full border border-lime/25 bg-[#1a2108] px-3.5 py-1.5 text-lime">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-lime" />
                {profile.availabilityText}
              </p>
            )}
            <p className="text-mute">
              {profile.location}
              {profile.timezone ? (
                <>
                  {' · '}
                  <Clock />
                </>
              ) : null}
            </p>
          </div>
        </aside>
      </div>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </section>
  );
}
