import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function Cursor() {
  const x = useMotionValue(-50);
  const y = useMotionValue(-50);
  const sx = useSpring(x, { stiffness: 600, damping: 40 });
  const sy = useSpring(y, { stiffness: 600, damping: 40 });
  const s = useMotionValue(1);
  const [visible, setVisible] = useState(false);

  const ok =
    typeof window !== 'undefined' &&
    matchMedia('(pointer:fine)').matches &&
    !matchMedia('(prefers-reduced-motion:reduce)').matches;

  useEffect(() => {
    if (!ok) return;
    document.body.classList.add('cur');

    const onMove = (e) => {
      x.set(e.clientX - 6);
      y.set(e.clientY - 6);
      setVisible(true);
      const isInteractive =
        e.target instanceof Element &&
        Boolean(e.target.closest('a,button,input,textarea,label'));
      s.set(isInteractive ? 3 : 1);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.body.classList.remove('cur');
    };
  }, [ok, s, x, y]);

  if (!ok) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy, scale: s, opacity: visible ? 1 : 0 }}
      className="pointer-events-none fixed left-0 top-0 z-[60] h-3 w-3 rounded-full bg-lime mix-blend-difference transition-opacity duration-150"
    />
  );
}
