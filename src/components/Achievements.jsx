import { Award, Briefcase, GraduationCap, Trophy } from 'lucide-react';
import { achievements } from '../data';
import { Fade, Lines } from './Reveal';

const badgeIcons = {
  Achievement: Trophy,
  Internship: Briefcase,
  Academic: GraduationCap,
  Certification: Award,
};

export default function Achievements() {
  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="border-t border-line bg-panel/40 px-5 py-24 md:px-10 md:py-32 print:hidden"
    >
      <div className="mx-auto max-w-[1400px]">
        <p className="font-mono text-xs uppercase tracking-widest text-mute">
          06 / Achievements &amp; Milestones
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <Lines
            as="h2"
            lines={['Awards &', 'milestones_']}
            className="display text-[clamp(2.8rem,8.5vw,7rem)] text-paper"
          />
          <p
            id="achievements-heading"
            className="max-w-sm font-mono text-xs text-mute"
          >
            Project expo recognition, internship completion, and academic
            distinctions.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {achievements.map((item, index) => {
            const Icon = badgeIcons[item.kind] || Award;
            return (
              <Fade
                key={`${item.title}-${index}`}
                delay={index * 0.05}
                className="flex flex-col justify-between rounded-2xl border border-line bg-ink p-6 transition hover:border-amber/60"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-panel px-3 py-1 font-mono text-[11px] text-amber">
                      <Icon size={13} />
                      {item.kind}
                    </span>
                    <span className="font-mono text-xs text-mute">
                      {item.date}
                    </span>
                  </div>

                  <h3 className="display mt-5 text-2xl text-paper md:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-cyan">
                    {item.issuer}
                  </p>
                  <p className="mt-4 leading-relaxed text-mute">{item.desc}</p>
                </div>
              </Fade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
