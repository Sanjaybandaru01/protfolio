import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { projects } from '../data';
import Media from './Media';
import { Fade, Lines } from './Reveal';

export default function Projects() {
  return (
    <section id="projects" className="px-5 py-24 md:px-10 md:py-32 print:hidden">
      <div className="mx-auto max-w-[1400px]">
        <p className="font-mono text-xs uppercase tracking-widest text-mute">
          04 / Projects
        </p>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-6">
          <Lines
            lines={['Selected', 'work_']}
            className="display text-[clamp(3rem,9.5vw,8.5rem)] text-paper"
          />
          <p className="max-w-sm font-mono text-xs leading-relaxed text-mute">
            Full-stack web applications and agentic AI systems built across
            internships and personal engineering projects.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => {
            const isFeatured = index === 0;
            return (
              <Fade
                key={project.id}
                delay={index * 0.05}
                className={`group flex flex-col justify-between rounded-2xl border border-line bg-panel p-5 transition hover:border-lime/50 md:p-7 ${
                  isFeatured ? 'md:col-span-2 md:grid md:grid-cols-12 md:items-center md:gap-8' : ''
                }`}
              >
                <div className={isFeatured ? 'md:col-span-6' : ''}>
                  <div className="overflow-hidden rounded-xl border border-line">
                    <Media
                      src={project.image}
                      alt={`${project.title} architecture preview`}
                      className="aspect-[16/10] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                </div>

                <div className={isFeatured ? 'mt-6 flex flex-col justify-between md:col-span-6 md:mt-0' : 'mt-5 flex flex-1 flex-col justify-between'}>
                  <div>
                    {project.badge && (
                      <span className="inline-block rounded-full border border-cyan/35 bg-cyan/10 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-cyan">
                        {project.badge}
                      </span>
                    )}

                    <div className="mt-3 flex items-start justify-between gap-4">
                      <h3 className="display text-3xl text-paper md:text-4xl">
                        {project.title}
                      </h3>
                      <ArrowUpRight className="mt-1 shrink-0 text-mute transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lime" />
                    </div>

                    <p className="mt-3 leading-relaxed text-mute">{project.desc}</p>

                    {project.highlights && (
                      <ul className="mt-4 space-y-1.5 text-sm text-paper/85">
                        {project.highlights.map((point) => (
                          <li key={point} className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6">
                    <ul className="flex flex-wrap gap-2 font-mono text-[11px]">
                      {project.tech.map((tech) => (
                        <li
                          key={tech}
                          className="rounded-md border border-line bg-ink px-2.5 py-1 text-paper/90"
                        >
                          {tech}
                        </li>
                      ))}
                    </ul>

                    {(project.live || project.github) && (
                      <div className="mt-5 flex flex-wrap gap-3 border-t border-line pt-5">
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2 font-mono text-xs font-semibold text-ink transition hover:bg-paper"
                          >
                            <ExternalLink size={14} />
                            Live Demo
                          </a>
                        )}

                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2 rounded-full border border-line bg-ink px-5 py-2 font-mono text-xs font-medium text-paper transition hover:border-cyan hover:text-cyan"
                          >
                            <Github size={14} />
                            View on GitHub
                          </a>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </Fade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
