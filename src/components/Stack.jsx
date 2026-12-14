import { BrainCircuit, Code2, Cpu, Database, Layout, Server } from 'lucide-react';
import { skills } from '../data';
import { Fade, Lines } from './Reveal';

const iconMap = {
  Layout,
  Server,
  Code2,
  Database,
  BrainCircuit,
  Cpu,
};

export default function Stack() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-y border-line bg-panel/60 px-5 py-24 md:px-10 md:py-28 print:hidden"
    >
      <div className="mx-auto max-w-[1400px]">
        <p className="font-mono text-xs uppercase tracking-widest text-mute">
          03 / Skills
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <Lines
            as="h2"
            lines={['Technical', 'skills_']}
            className="display text-[clamp(2.8rem,8.5vw,7rem)] text-paper"
          />
          <p id="skills-heading" className="max-w-sm font-mono text-xs leading-relaxed text-mute">
            Core languages, web frameworks, databases, AI &amp; ML concepts and
            algorithms, and computer science fundamentals.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, index) => {
            const Icon = iconMap[group.icon] || Code2;
            return (
              <Fade
                key={group.category}
                delay={index * 0.05}
                className="flex flex-col justify-between rounded-2xl border border-line bg-ink p-6 transition hover:border-lime/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 border-b border-line pb-4">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-lime">
                      {group.category}
                    </h3>
                    <span className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-panel text-cyan">
                      <Icon size={17} />
                    </span>
                  </div>

                  {group.summary && (
                    <p className="mt-4 text-xs leading-relaxed text-mute">
                      {group.summary}
                    </p>
                  )}

                  <ul className="mt-5 space-y-2.5">
                    {group.items.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex items-center justify-between gap-3 rounded-xl border border-line bg-panel/70 px-3.5 py-2.5"
                      >
                        <span className="font-mono text-xs font-medium text-paper">
                          {skill.name}
                        </span>
                        <span className="rounded-full border border-cyan/30 bg-cyan/10 px-2.5 py-0.5 font-mono text-[10px] text-cyan">
                          {skill.tag}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Fade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
