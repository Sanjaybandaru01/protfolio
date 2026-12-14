import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { about, achievements, profile, projects, skills, timeline } from '../data';

export default function ResumeModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Bandaru Sanjay Resume"
      className="fixed inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/80 px-4 py-8 backdrop-blur-sm print:static print:bg-white print:p-0"
    >
      <div className="relative w-full max-w-4xl rounded-2xl border border-line bg-panel text-paper shadow-2xl print:border-0 print:bg-white print:text-black print:shadow-none">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4 print:hidden">
          <p className="font-mono text-xs uppercase tracking-wider text-lime">
            Resume Preview // {profile.displayName}
          </p>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-full bg-lime px-4 py-2 font-mono text-xs font-semibold text-ink transition hover:bg-paper"
            >
              <Printer size={14} />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="rounded-full border border-line bg-ink p-2 text-mute transition hover:border-lime hover:text-lime"
            >
              <X size={16} />
            </button>
          </div>
        </div>

        <div className="space-y-6 p-6 text-sm leading-relaxed md:p-10 print:p-0">
          <header className="border-b border-line pb-5 print:border-neutral-300">
            <h2 className="font-display text-3xl font-black tracking-tight text-paper print:text-black">
              {profile.name}
            </h2>
            <p className="mt-1 font-medium text-lime print:text-neutral-700">
              {profile.role}
            </p>
            <p className="mt-2 font-mono text-xs text-mute print:text-neutral-600">
              {profile.location} · {profile.phone} · {profile.email} ·{' '}
              <a
                href={profile.socials.github}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-lime"
              >
                GitHub
              </a>{' '}
              ·{' '}
              <a
                href={profile.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="underline hover:text-lime"
              >
                LinkedIn
              </a>
            </p>
          </header>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan print:text-neutral-800">
              Professional Summary
            </h3>
            <p className="mt-2 text-paper/90 print:text-neutral-800">
              {about.intro} {about.background}
            </p>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan print:text-neutral-800">
              Experience
            </h3>
            {timeline
              .filter((item) => item.kind === 'Experience')
              .map((exp) => (
                <div key={exp.role} className="mt-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-paper print:text-black">
                      {exp.org} — {exp.role}
                    </p>
                    <span className="font-mono text-xs text-mute print:text-neutral-600">
                      {exp.date}
                    </span>
                  </div>
                  {exp.points && (
                    <ul className="mt-2 list-disc space-y-1 pl-5 text-paper/85 print:text-neutral-800">
                      {exp.points.map((pt) => (
                        <li key={pt}>{pt}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan print:text-neutral-800">
              Projects
            </h3>
            <div className="mt-2 space-y-4">
              {projects.map((proj) => (
                <div key={proj.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-paper print:text-black">
                      {proj.title}
                    </p>
                    <span className="font-mono text-xs text-lime print:text-neutral-600">
                      {proj.tech.join(' · ')}
                    </span>
                  </div>
                  <p className="mt-1 text-paper/85 print:text-neutral-800">
                    {proj.desc}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan print:text-neutral-800">
              Technical Skills
            </h3>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {skills.map((group) => (
                <p key={group.category} className="text-paper/85 print:text-neutral-800">
                  <span className="font-semibold text-paper print:text-black">
                    {group.category}:{' '}
                  </span>
                  {group.items.map((item) => item.name).join(', ')}
                </p>
              ))}
            </div>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan print:text-neutral-800">
              Education
            </h3>
            <div className="mt-2 space-y-2">
              {timeline
                .filter((item) => item.kind === 'Education')
                .map((edu) => (
                  <div
                    key={edu.role}
                    className="flex flex-wrap items-baseline justify-between gap-2"
                  >
                    <div>
                      <p className="font-semibold text-paper print:text-black">
                        {edu.org}
                      </p>
                      <p className="text-xs text-paper/80 print:text-neutral-700">
                        {edu.role}
                      </p>
                    </div>
                    <span className="font-mono text-xs text-mute print:text-neutral-600">
                      {edu.date}
                    </span>
                  </div>
                ))}
            </div>
          </section>

          <section>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-cyan print:text-neutral-800">
              Achievements
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-paper/85 print:text-neutral-800">
              {achievements.map((item) => (
                <li key={item.title}>
                  <span className="font-medium text-paper print:text-black">
                    {item.title}
                  </span>{' '}
                  — {item.issuer}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
