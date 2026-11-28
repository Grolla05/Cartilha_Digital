"use client";

import type { ReactNode, CSSProperties } from "react";
import { motion, MotionConfig, type Variants } from "framer-motion";

export const SPRING_GENTLE = {
  type: "spring" as const,
  stiffness: 260,
  damping: 24,
  mass: 0.8,
};

export const SPRING_SNAPPY = {
  type: "spring" as const,
  stiffness: 420,
  damping: 28,
  mass: 0.7,
};

export const SPRING_BOUNCY = {
  type: "spring" as const,
  stiffness: 360,
  damping: 18,
  mass: 0.75,
};

export const VIEWPORT = { once: true, amount: 0.15 } as const;

const staggerContainerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.04,
    },
  },
};

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: SPRING_GENTLE,
  },
};

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

export function Reveal({
  children,
  className,
  style,
  delay = 0,
  y = 24,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ ...SPRING_GENTLE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerGroup({
  children,
  className,
  style,
  as = "div",
  ariaLabel,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "ul" | "ol";
  ariaLabel?: string;
}) {
  const Component = as === "ul" ? motion.ul : as === "ol" ? motion.ol : motion.div;
  return (
    <Component
      className={className}
      style={style}
      aria-label={ariaLabel}
      variants={staggerContainerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({
  children,
  className,
  style,
  as = "div",
  interactive = false,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  as?: "div" | "li" | "article";
  interactive?: boolean;
}) {
  const Component = as === "li" ? motion.li : as === "article" ? motion.article : motion.div;
  return (
    <Component
      className={className}
      style={style}
      variants={staggerItemVariants}
      whileHover={interactive ? { y: -4, scale: 1.01, transition: SPRING_SNAPPY } : undefined}
      whileTap={interactive ? { scale: 0.97, transition: SPRING_SNAPPY } : undefined}
    >
      {children}
    </Component>
  );
}

export function MotionLink({
  children,
  className,
  href,
  onClick,
  style,
}: {
  children: ReactNode;
  className?: string;
  href: string;
  onClick?: () => void;
  style?: CSSProperties;
}) {
  return (
    <motion.a
      href={href}
      className={className}
      style={style}
      onClick={onClick}
      whileHover={{ y: -2, scale: 1.02, transition: SPRING_SNAPPY }}
      whileTap={{ scale: 0.97, transition: SPRING_SNAPPY }}
    >
      {children}
    </motion.a>
  );
}

export function AnimatedBar({
  width,
  className,
  delay = 0,
}: {
  width: string;
  className: string;
  delay?: number;
}) {
  return (
    <motion.span
      className={className}
      style={{ width }}
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={VIEWPORT}
      transition={{ ...SPRING_GENTLE, delay }}
    />
  );
}
