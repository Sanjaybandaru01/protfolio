import { Briefcase, GraduationCap, Mail, MapPin, Phone, User } from 'lucide-react';
import { about, profile } from '../data';
import { Fade, Lines } from './Reveal';

const DetailRow = ({ label, children }) => (
  <div className="grid gap-2 border-t border-line py-6 md:grid-cols-[12rem_1fr]">
    <dt className="font-mono text-xs uppercase tracking-wider text-lime">
      {label}
    </dt>
    <dd className="max-w-2xl leading-relaxed text-paper/90">{children}</dd>
  </div>
);

export default function About() {
  const personalInfo = [
    { label: 'Name', value: profile.displayName, icon: User },
    { label: 'Interests', value: profile.role, icon: Briefcase },
    { label: 'Education', value: `${about.degree} · ${about.college}`, icon: GraduationCap },
    { label: 'Location', value: profile.location, icon: MapPin },
    { label: 'Phone', value: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, '')}`, icon: Phone },
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  ];

  return (
    <section
      id="about"
      className="border-t border-line px-5 py-24 md:px-10 md:py-32 print:hidden"
    >
      <div className="mx-auto max-w-[1400px]">
        <p className="font-mono text-xs uppercase tracking-widest text-mute">
          02 / About Me
        </p>
        <Lines
          lines={['A little', 'about me.']}
          className="display mt-4 text-[clamp(3rem,10vw,8.5rem)] text-paper"
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12">
          {/* Personal Information Card */}
          <Fade className="lg:col-span-4">
            <div className="rounded-2xl border border-line bg-panel p-6">
              <h3 className="font-mono text-xs uppercase tracking-wider text-cyan">
                Personal Information
              </h3>
              <dl className="mt-6 space-y-5">
                {personalInfo.map(({ label, value, href, icon: Icon }) => (
                  <div
                    key={label}
                    className="flex items-start gap-3 border-b border-line pb-4 last:border-b-0 last:pb-0"
                  >
                    <Icon size={16} className="mt-1 shrink-0 text-lime" />
                    <div className="min-w-0">
                      <dt className="font-mono text-[11px] uppercase text-mute">
                        {label}
                      </dt>
                      <dd className="mt-0.5 break-words text-sm font-medium text-paper">
                        {href ? (
                          <a href={href} className="transition hover:text-lime">
                            {value}
                          </a>
                        ) : (
                          value
                        )}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </Fade>

          {/* Bio, Background, Interests, Goals, Passion */}
          <Fade delay={0.08} className="lg:col-span-8">
            <p className="max-w-2xl text-2xl leading-snug text-paper md:text-3xl">
              {about.intro}
            </p>

            <dl className="mt-12">
              <DetailRow label="Background">{about.background}</DetailRow>
              <DetailRow label="Interested Roles">
                <ul className="flex flex-wrap gap-2">
                  {about.interests.map((interest) => (
                    <li
                      key={interest}
                      className="rounded-full border border-line bg-panel px-3.5 py-1 font-mono text-xs text-paper transition hover:border-lime hover:text-lime"
                    >
                      {interest}
                    </li>
                  ))}
                </ul>
              </DetailRow>
              <DetailRow label="Career Goals">{about.careerGoals}</DetailRow>
              <DetailRow label="Engineering Mindset">{about.passion}</DetailRow>
            </dl>
          </Fade>
        </div>
      </div>
    </section>
  );
}
