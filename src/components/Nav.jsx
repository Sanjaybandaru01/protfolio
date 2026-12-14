import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { profile } from '../data';

const links = [
  { num: '01', label: 'Home', href: '#top' },
  { num: '02', label: 'About', href: '#about' },
  { num: '03', label: 'Skills', href: '#skills' },
  { num: '04', label: 'Projects', href: '#projects' },
  { num: '05', label: 'Experience', href: '#experience' },
  { num: '06', label: 'Achievements', href: '#achievements' },
  { num: '07', label: 'Contact', href: '#contact' },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/85 backdrop-blur-md print:hidden">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:px-10"
      >
        <a
          href="#top"
          className="font-display text-lg font-black tracking-tight text-lime"
        >
          {profile.handle}_
        </a>

        <ul className="hidden items-center gap-6 font-mono text-[11px] lg:flex">
          {links.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="group relative py-2 uppercase tracking-wide text-mute transition-colors hover:text-paper"
              >
                <span className="mr-1 text-lime/70">{item.num}/</span>
                {item.label}
                <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-lime transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden rounded-full bg-lime px-5 py-2 font-mono text-xs font-medium text-ink transition hover:bg-paper lg:block"
        >
          Contact Me
        </a>

        <button
          type="button"
          className="rounded-lg border border-line bg-panel p-2 text-paper lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <ul className="border-t border-line bg-ink px-5 pb-6 lg:hidden">
          {links.map((item) => (
            <li key={item.label}>
              <a
                onClick={() => setOpen(false)}
                href={item.href}
                className="display flex items-baseline gap-3 border-b border-line py-3.5 text-2xl text-paper transition-colors hover:text-lime sm:text-3xl"
              >
                <span className="font-mono text-xs text-lime">{item.num}</span>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
