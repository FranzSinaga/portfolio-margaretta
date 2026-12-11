import { LottiePlayer } from "~/components/LottiePlayer";
import type { MetaFunction } from "react-router";
import lottie from "~/assets/Homepage.json";
import { motion } from "framer-motion";
import { RiseText, ease, useReveal } from "~/components/motion";
import { cn } from "~/lib/utils";

export const meta: MetaFunction = () => {
  return [{ title: "Margaretta | Education" }];
};

const education = [
  {
    periode: "September 2016 – September 2020",
    school: "Institut Teknologi Del",
    program: "D-IV Teknologi Rekayasa Perangkat Lunak",
    location: "Sumatera Utara",
  },
  {
    periode: "2013 – 2016",
    school: "SMA Negeri 1 Balige",
    program: "Jurusan IPA",
  },
];

// The line draws down the timeline; each dot pops in as the line reaches it.
const LINE = { delay: 0.35, duration: 0.9 };
const reach = (i: number) =>
  LINE.delay + (LINE.duration * (i + 0.15)) / education.length;

export default function Education() {
  const [ref, show] = useReveal<HTMLOListElement>();
  const [artRef, showArt] = useReveal<HTMLDivElement>();
  return (
    <div className="flex min-h-full items-center justify-center px-5 py-8 md:px-14">
      <div className="flex w-full max-w-[1100px] items-center justify-center gap-14">
        <motion.div
          ref={artRef}
          className="hidden w-[30dvw] max-w-[430px] md:block"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={
            showArt ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }
          }
          transition={{ duration: 0.8, delay: 0.15, ease }}
        >
          <LottiePlayer src={lottie} autoplay loop speed={1} />
        </motion.div>
        <div className="max-w-[560px]">
          <RiseText
            text="Pendidikan"
            className="mb-7 font-serif text-[34px] font-semibold tracking-[-0.01em]"
          />
          {/* The transparent border keeps the dots' geometry; the drawn line sits over it. */}
          <ol
            ref={ref}
            className="relative ml-1.5 flex flex-col gap-8 border-l-2 border-transparent"
          >
            <motion.span
              aria-hidden="true"
              className="absolute top-0 bottom-0 -left-0.5 w-0.5 origin-top bg-ink"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: show ? 1 : 0 }}
              transition={{ ...LINE, ease: [0.65, 0, 0.35, 1] }}
            />
            {education.map((e, key) => (
              <motion.li
                className="relative pl-7"
                key={e.school}
                initial={{ opacity: 0, x: -16 }}
                animate={show ? { opacity: 1, x: 0 } : { opacity: 0, x: -16 }}
                transition={{ duration: 0.6, delay: reach(key) + 0.05, ease }}
              >
                <motion.span
                  aria-hidden="true"
                  className={cn(
                    "absolute top-1.5 -left-[9px] size-4 rounded-full border-2 border-ink",
                    key === 0 ? "bg-brand" : "bg-paper",
                  )}
                  initial={{ scale: 0 }}
                  animate={{ scale: show ? 1 : 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 500,
                    damping: 15,
                    delay: reach(key),
                  }}
                />
                <time className="text-sm text-stone-600 italic">
                  {e.periode}
                </time>
                <h3 className="mt-1 font-serif text-2xl font-semibold">
                  {e.school}
                </h3>
                <p className="mt-0.5">{e.program}</p>
                {e.location && (
                  <p className="mt-2">
                    <span className="inline-flex items-center rounded-full bg-blush px-2.5 py-0.5 text-[13px] font-semibold text-brand-deep">
                      {e.location}
                    </span>
                  </p>
                )}
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
