import type { MetaFunction } from "react-router";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check, LoaderCircle, Mail, X } from "lucide-react";
import { cn } from "~/lib/utils";
import { useIntroReady } from "~/components/intro";
import { RiseText, ease } from "~/components/motion";

export const meta: MetaFunction = () => {
  return [
    { title: "Margaretta" },
    {
      name: "description",
      content:
        "Hi, My Name is Margaretta Ruth Verawati Simanjuntak. I am an experienced professional in Technical Writing, Quality Assurance, and Quality Control, with a strong ability to create clear technical documentation and ensure product excellence through meticulous testing and quality inspection.",
    },
  ];
};

// Quiet fade-up for the supporting text; the name and the cards carry the entrance.
// `go` stays false while the site intro covers the page, so nothing plays unseen.
const rise = (go: boolean, delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: go ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
  transition: { duration: 0.6, delay, ease },
});

export default function Index() {
  const go = useIntroReady();
  return (
    <div className="flex min-h-full items-center justify-center px-5 py-8 md:px-14">
      <div className="flex w-full max-w-[1100px] items-center justify-between gap-12">
        <div className="max-w-[580px]">
          <motion.p
            {...rise(go, 0.1)}
            className="font-serif text-[22px] text-stone-600 italic"
          >
            Hai, perkenalkan saya
          </motion.p>
          <RiseText
            as="h1"
            text="Margaretta Ruth Verawati Simanjuntak"
            delay={0.2}
            className="mt-2.5 font-serif text-[clamp(2.5rem,4.6vw,3.875rem)] leading-[1.02] font-semibold tracking-[-0.02em]"
          />
          <motion.p
            {...rise(go, 0.6)}
            className="mt-4 flex flex-col gap-x-2.5 font-serif text-[clamp(1.25rem,1.8vw,1.5rem)] font-semibold text-brand sm:flex-row sm:items-center"
          >
            <span>Quality Assurance</span>
            <span
              aria-hidden="true"
              className="hidden size-[7px] rounded-full bg-ink sm:block"
            />
            <span>Technical Writer</span>
          </motion.p>
          <motion.p
            {...rise(go, 0.75)}
            className="mt-5 max-w-[34em] text-[17px] leading-[1.7] text-stone-700"
          >
            Saya adalah seorang profesional berpengalaman dalam Penulisan Teknis
            dan Jaminan Kualitas, dengan kemampuan kuat untuk membuat
            dokumentasi teknis yang jelas dan memastikan keunggulan produk
            melalui pengujian dan pemeriksaan kualitas yang cermat.
          </motion.p>
          <motion.div {...rise(go, 0.9)} className="mt-8 flex flex-wrap gap-3">
            <a
              href="mailto:margaretharuth5@gmail.com"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-ink bg-brand px-6 font-serif text-[17px] font-semibold text-white shadow-[3px_3px_0_var(--color-ink)] hover:bg-brand-deep"
            >
              <Mail size={18} aria-hidden="true" />
              Hubungi saya
            </a>
            <Link
              to="/projects"
              className="inline-flex min-h-12 items-center rounded-full border-2 border-ink px-6 font-serif text-[17px] font-medium text-ink hover:bg-peach"
            >
              Lihat proyek
            </Link>
          </motion.div>
        </div>
        <div className="hidden md:block">
          <TestRun go={go} />
        </div>
      </div>
    </div>
  );
}

const steps = [
  { label: "Login dengan data valid", result: "pass" },
  { label: "Simulasi kredit 12 bulan", result: "pass" },
  { label: "Simpan pengajuan", result: "fail" },
  { label: "Regression test", result: "todo" },
] as const;
const runnable = 3; // "Regression test" is not run yet
const stepTimes = [1.3, 1.75, 2.2, 2.65]; // seconds: start, then each step finishing

type Status = "todo" | "running" | "pass" | "fail";

const lines = (widths: string[]) =>
  widths.map((w) => (
    <div key={w} className="h-2 rounded bg-orange-300" style={{ width: w }} />
  ));

const deal = (go: boolean, rotate: number, delay: number) => {
  const away = { opacity: 0, x: 140, y: 40, rotate: rotate + 14 };
  return {
    initial: away,
    animate: go ? { opacity: 1, x: 0, y: 0, rotate } : away,
    transition: {
      type: "spring" as const,
      stiffness: 120,
      damping: 16,
      delay,
      opacity: { duration: 0.3, delay },
    },
  };
};

// The intro: two cards are dealt, the test scenario runs, and the failed step files a bug report.
function TestRun({ go }: { go: boolean }) {
  const reduce = useReducedMotion();
  // Steps finished so far; -1 before the run starts.
  const [finished, setFinished] = useState(-1);
  useEffect(() => {
    if (reduce || !go) return;
    const timers = stepTimes.map((t, i) =>
      setTimeout(() => setFinished(i), t * 1000),
    );
    return () => timers.forEach(clearTimeout);
  }, [reduce, go]);

  const done = reduce ? runnable : finished;
  const statusOf = (i: number): Status => {
    const { result } = steps[i];
    if (result === "todo" || done < 0) return "todo";
    if (i < done) return result;
    return i === done ? "running" : "todo";
  };
  const bugFiled = done >= runnable;

  return (
    <div
      aria-hidden="true"
      className="relative h-[420px] w-[clamp(300px,30vw,400px)]"
    >
      <motion.div
        {...deal(go, -9, 0.45)}
        className="absolute top-[34px] left-0 h-[300px] w-[250px] rounded-[14px] border-2 border-ink bg-peach p-[22px]"
      >
        <p className="font-serif text-lg font-semibold">Dokumentasi</p>
        <div className="mt-4 flex flex-col gap-[9px]">
          {lines(["90%", "70%", "80%", "55%"])}
        </div>
      </motion.div>

      <motion.div
        initial={false}
        animate={
          bugFiled
            ? { opacity: 1, x: 0, y: 0, rotate: 5, scale: 1 }
            : { opacity: 0, x: 48, y: 84, rotate: -2, scale: 0.92 }
        }
        transition={{ type: "spring", stiffness: 140, damping: 15 }}
        className="absolute top-2 left-20 h-[300px] w-[250px] rounded-[14px] border-2 border-ink bg-blush p-[22px]"
      >
        <p className="font-serif text-lg font-semibold">Laporan bug</p>
        <p className="mt-3.5 flex items-center gap-2 text-[13px] font-semibold text-brand-deep">
          <span className="size-2.5 rounded-full bg-brand" />
          Tombol simpan tidak aktif
        </p>
        <div className="mt-3 h-2 w-4/5 rounded bg-rose-300" />
      </motion.div>

      <motion.div
        {...deal(go, -2, 0.65)}
        className="absolute top-[92px] left-32 w-[262px] rounded-[14px] border-2 border-ink bg-white p-[22px] shadow-[5px_5px_0_var(--color-ink)]"
      >
        <p className="font-serif text-[19px] font-semibold">Skenario uji</p>
        <ul className="mt-3.5 flex flex-col gap-[11px] text-sm">
          {steps.map((s, i) => (
            <Step key={s.label} status={statusOf(i)}>
              {s.label}
            </Step>
          ))}
        </ul>
        <p className="mt-4 border-t-[1.5px] border-stone-200 pt-3 text-[13px] font-medium text-stone-600">
          {bugFiled ? (
            <>
              2 lulus, <span className="text-brand">1 gagal</span>
            </>
          ) : done < 0 ? (
            "Menyiapkan skenario…"
          ) : (
            `Menjalankan ${done + 1} dari ${runnable}…`
          )}
        </p>
      </motion.div>
    </div>
  );
}

function Step({ status, children }: { status: Status; children: string }) {
  return (
    <motion.li
      className="flex items-center gap-2.5"
      animate={status === "fail" ? { x: [0, -4, 4, -3, 2, 0] } : { x: 0 }}
      transition={{ duration: 0.4 }}
    >
      {status === "todo" && (
        <span className="size-5 rounded-md border-2 border-stone-400" />
      )}
      {status === "running" && (
        <LoaderCircle
          size={20}
          strokeWidth={2.5}
          className="animate-spin text-brand"
        />
      )}
      {(status === "pass" || status === "fail") && (
        <motion.span
          initial={{ scale: 0.4 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 400, damping: 15 }}
          className={cn(
            "inline-flex size-5 items-center justify-center rounded-md text-white",
            status === "pass" ? "bg-green-600" : "bg-brand",
          )}
        >
          {status === "pass" ? (
            <Check size={12} strokeWidth={3.5} />
          ) : (
            <X size={12} strokeWidth={3.5} />
          )}
        </motion.span>
      )}
      <span
        className={cn(
          status === "todo" && "text-stone-500",
          status === "running" && "font-semibold",
        )}
      >
        {children}
      </span>
    </motion.li>
  );
}
