import { motion, useReducedMotion } from 'framer-motion';

const lineContainer = {
  hidden: {},
  visible: (delay = 0) => ({
    transition: {
      staggerChildren: 0.09,
      delayChildren: delay,
    },
  }),
};

const lineItem = {
  hidden: { y: '105%' },
  visible: {
    y: 0,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
};

export function Lines({ lines, className = '', delay = 0, as: Tag = 'h2' }) {
  const reduced = useReducedMotion();
  const MotionTag = motion[Tag] || motion.h2;

  if (reduced) {
    return (
      <Tag className={className}>
        {lines.map((line, index) => (
          <span key={index} className="block pb-[0.06em]">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <MotionTag
      className={className}
      variants={lineContainer}
      custom={delay}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-[0.06em]">
          <motion.span className="block" variants={lineItem}>
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

export function Fade({ children, className = '', delay = 0 }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduced ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.65, delay }}
    >
      {children}
    </motion.div>
  );
}
