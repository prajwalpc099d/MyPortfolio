import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

/* =========================
   TextReveal (block reveal)
   ========================= */

interface TextRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

const TextReveal = ({
  children,
  delay = 0,
  className = "",
}: TextRevealProps) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <span className={`inline-block overflow-hidden ${className}`}>
      <motion.span
        initial={{ y: shouldReduceMotion ? 0 : "100%" }}
        animate={{ y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0.25 : 0.8,
          delay,
          ease: [0.25, 0.1, 0.25, 1],
        }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
};

/* =========================
   LetterByLetter (TYPEWRITER)
   ========================= */

interface LetterByLetterProps {
  text: string;
  delay?: number;
  speed?: number; // typing speed
  className?: string;
}

export const LetterByLetter = ({
  text,
  delay = 0,
  speed = 0.06,
  className = "",
}: LetterByLetterProps) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <span className={`inline-flex ${className}`}>
      {text.split("").map((char, index) => (
        <motion.span
          key={`${char}-${index}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: shouldReduceMotion ? 0 : delay + index * speed,
            duration: 0.01, // instant appearance (typing feel)
          }}
          className="
            inline-block
            bg-gradient-to-r
            from-primary
            via-secondary
            to-primary
            bg-clip-text
            text-transparent
          "
          style={{
            whiteSpace: char === " " ? "pre" : "normal",
          }}
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
};

export default TextReveal;
