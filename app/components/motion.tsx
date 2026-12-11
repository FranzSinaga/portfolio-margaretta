import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { useIntroReady } from "~/components/intro";

export const ease = [0.22, 1, 0.36, 1] as const;

// True once the site intro has lifted AND the element has scrolled into view; stays true.
export function useReveal<T extends Element>() {
  const ref = useRef<T>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const go = useIntroReady();
  return [ref, go && inView] as const;
}

// A heading whose words rise out of their own clipped line, as the name does on Beranda.
export function RiseText({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
}: {
  text: string;
  as?: "h1" | "h2";
  className?: string;
  delay?: number;
}) {
  const [ref, show] = useReveal<HTMLHeadingElement>();
  return (
    <Tag ref={ref} className={className}>
      {text.split(" ").map((word, i) => (
        <span key={i}>
          {/* Padding keeps descenders (g, j) inside the clip. */}
          <span className="-my-[0.12em] inline-block overflow-hidden py-[0.12em] align-top">
            <motion.span
              className="inline-block"
              initial={{ y: "110%" }}
              animate={{ y: show ? 0 : "110%" }}
              transition={{ duration: 0.75, delay: delay + i * 0.08, ease }}
            >
              {word}
            </motion.span>
          </span>{" "}
        </span>
      ))}
    </Tag>
  );
}

// A card dealt onto the table: it lands tilted and settles straight, as the Beranda cards do.
// `index` alternates the tilt and staggers cards across a row of three.
export function Deal({
  index = 0,
  className,
  children,
}: {
  index?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const [ref, show] = useReveal<HTMLDivElement>();
  const delay = (index % 3) * 0.09;
  const away = { opacity: 0, x: 28, y: 56, rotate: index % 2 ? 3 : -3 };
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={away}
      animate={show ? { opacity: 1, x: 0, y: 0, rotate: 0 } : away}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 17,
        delay,
        opacity: { duration: 0.3, delay },
      }}
    >
      {children}
    </motion.div>
  );
}
