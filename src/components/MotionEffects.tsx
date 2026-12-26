import React, { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

/**
 * Top hairline scroll progress bar synchronized with viewport scroll.
 */
export const ScrollProgressLine: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-[var(--accent-primary)] z-50 pointer-events-none"
    />
  );
};

interface SpotlightSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  spotlightColor?: string;
}

/**
 * Pointer-tracking subtle architectural spotlight card/panel.
 */
export const SpotlightSurface: React.FC<SpotlightSurfaceProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(180, 140, 72, 0.11)',
  ...rest
}) => {
  const divRef = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = divRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      className={`relative overflow-hidden ${className}`}
      {...rest}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(520px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 45%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
};

interface AnimatedCounterProps {
  value: number;
  formatter?: (val: number) => string;
  className?: string;
}

/**
 * Smoothly interpolates numeric readouts on slider/input updates.
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  formatter = (v) => Math.round(v).toLocaleString('pt-BR'),
  className = '',
}) => {
  const [display, setDisplay] = useState(value);
  const prevRef = useRef(value);

  useEffect(() => {
    const start = prevRef.current;
    const end = value;
    if (start === end) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      prevRef.current = end;
      setDisplay(end);
      return;
    }

    const duration = 260;
    const t0 = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const next = start + (end - start) * eased;
      setDisplay(next);
      if (p < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        prevRef.current = end;
        setDisplay(end);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value]);

  return <span className={`font-mono-num tabular-nums ${className}`}>{formatter(display)}</span>;
};

interface VelocityMarqueeProps {
  items: string[];
}

/**
 * Architectural horizontal ticker highlighting core real estate and platform pillars.
 */
export const VelocityMarquee: React.FC<VelocityMarqueeProps> = ({ items }) => {
  const repeated = [...items, ...items, ...items];

  return (
    <div className="border-y border-[var(--border-hairline)] bg-[var(--bg-surface)] overflow-hidden py-3.5 select-none">
      <motion.div
        className="flex items-center gap-8 whitespace-nowrap w-max"
        animate={{ x: ['0%', '-33.333%'] }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: 34,
        }}
      >
        {repeated.map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8">
            <span className="text-xs sm:text-sm font-medium tracking-wide text-[var(--text-secondary)]">
              {label}
            </span>
            <span aria-hidden="true" className="text-[var(--accent-primary)] opacity-60">
              ·
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
};
