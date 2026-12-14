import { motion, useReducedMotion } from 'framer-motion';
import { timeline } from '../data';
import { Lines } from './Reveal';

export default function Timeline() {
  const reduced = useReducedMotion();

  return (
    <section
      id="experience"
      aria-labelledby="exp-heading"
      className="border-t border-line px-5 py-24 md:px-10 md:py-32 print:hidden"
    >
      <div className="mx-auto max-w-[1400px]">
        <p className="font-mono text-xs uppercase tracking-widest text-mute">
          05 / Education &amp; Experience
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <Lines
            as="h2"
            lines={['Education &', 'experience_']}
            className="display text-[clamp(2.8rem,8.5vw,7rem)] text-paper"
          />
          <span id="exp-heading" className="font-mono text-xs text-mute">
            Internship delivery &amp; academic record
          </span>
        </div>

        <ol className="relative mt-14 space-y-6 border-l border-line">
          {timeline.map((item, index) => (
            <motion.li
              key={`${item.kind}-${index}`}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: index * 0.06 }}
              className="relative ml-6 grid gap-4 rounded-2xl border border-line bg-panel p-6 md:ml-8 md:grid-cols-[14rem_1fr_1.15fr] md:gap-8"
            >
              <span
                aria-hidden="true"
                className={`absolute -left-[30px] top-8 h-2.5 w-2.5 md:-left-[38px] ${
                  item.kind === 'Experience' ? 'bg-lime' : 'bg-cyan'
                }`}
              />

              <div>
                <span
                  className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[11px] ${
                    item.kind === 'Experience'
                      ? 'border-lime/40 bg-lime/10 text-lime'
                      : 'border-cyan/30 bg-cyan/10 text-cyan'
                  }`}
                >
                  {item.kind}
                </span>
                <p className="mt-2.5 font-mono text-xs text-mute">{item.date}</p>
              </div>

              <div>
                <h3 className="display text-2xl text-paper md:text-3xl">
                  {item.role}
                </h3>
                <p className="mt-2 font-mono text-xs text-lime">{item.org}</p>
              </div>

              <div>
                <p className="leading-relaxed text-mute">{item.text}</p>
                {item.points && (
                  <ul className="mt-3 space-y-1.5 text-sm text-paper/85">
                    {item.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
