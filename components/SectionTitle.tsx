"use client";

import { motion } from "framer-motion";
import type { Cor } from "@/lib/content";
import { SPRING_BOUNCY, SPRING_GENTLE, VIEWPORT } from "./Motion";

export default function SectionTitle({
  n,
  cor,
  id,
  children,
}: {
  n: number;
  cor: Cor;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="section-title">
      <motion.span
        className="section-num block block-sm c-yellow"
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.65, y: 14 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={VIEWPORT}
        transition={SPRING_BOUNCY}
      >
        {n}
      </motion.span>
      <motion.h2
        id={id}
        className={`display block tilt c-${cor}`}
        initial={{ opacity: 0, x: -18, y: 12, rotate: -2 }}
        whileInView={{ opacity: 1, x: 0, y: 0, rotate: -2 }}
        viewport={VIEWPORT}
        transition={{ ...SPRING_GENTLE, delay: 0.06 }}
      >
        <span className="sr-only">{n}. </span>
        {children}
      </motion.h2>
    </div>
  );
}
