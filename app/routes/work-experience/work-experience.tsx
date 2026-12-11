import useSWR from "swr";
import { EttaWorkExperience } from "./work-experience.type";
import { CMS_API_BASE_URL } from "~/lib/const";
import { fetcher } from "~/lib/fetcher";
import { Info, Calendar, MapPin } from "lucide-react";
import { Button } from "~/components/ui/button";

import { LuBuilding2 } from "react-icons/lu";
import { motion } from "framer-motion";
import { Deal, useReveal } from "~/components/motion";
import { Bone, LoadingStatus } from "~/components/skeleton";
import dayjs from "dayjs";

export const WorkExperienceComponents = () => {
  const {
    data: posts,
    isLoading,
    error,
    mutate,
    isValidating,
  } = useSWR<{ docs: EttaWorkExperience[] }>(
    `${CMS_API_BASE_URL}/api/etta-work-experience?depth=1&where[active][equals]=true`,
    fetcher,
    {
      revalidateIfStale: false,
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    },
  );

  const wo = posts?.docs;

  if (isLoading || isValidating)
    return (
      <LoadingStatus
        label="Memuat pengalaman kerja"
        className="flex flex-col gap-5"
      >
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="flex flex-col gap-5 rounded-[18px] border-[1.5px] border-stone-300 bg-white p-6 md:flex-row md:gap-8 md:p-7"
          >
            <div className="shrink-0 md:w-[152px]">
              <Bone className="h-[72px] w-[120px] rounded-[14px]" />
            </div>
            <div className="flex flex-1 flex-col gap-3">
              <Bone className="h-6 w-1/2" />
              <Bone className="h-4 w-1/3" />
              <Bone className="mt-2 h-3.5 w-11/12" />
              <Bone className="h-3.5 w-4/5" />
              <Bone className="h-3.5 w-5/6" />
            </div>
            <div className="flex shrink-0 flex-col gap-2 md:w-[200px]">
              <Bone className="h-6 w-40 rounded-full" />
              <Bone className="h-3.5 w-28" />
            </div>
          </div>
        ))}
      </LoadingStatus>
    );
  if (error || !wo)
    return (
      <div className="flex justify-between rounded-sm bg-accent p-2 drop-shadow-xs">
        <div className="flex items-center gap-x-2">
          <Info size={18} />
          <p className="font-mono">Something wrong unexpected</p>
        </div>
        <Button variant={"default"} size={"sm"} onClick={() => mutate()}>
          Reload
        </Button>
      </div>
    );

  return (
    <>
      {wo.map((e, idx) => (
        <Deal key={e.id} index={idx}>
          <article className="flex flex-col gap-5 rounded-[18px] border-[1.5px] border-ink bg-white p-6 md:flex-row md:gap-8 md:p-7">
            {/* Logos keep their own shape (Adira is 2:1), so the column is wider than 72px. */}
            <Stamp className="shrink-0 md:w-[152px]">
              {e.image ? (
                <img
                  src={`${CMS_API_BASE_URL}${e.image.url}`}
                  alt={e.image.alt}
                  className="h-[72px] w-auto max-w-[152px] rounded-[14px] border-[1.5px] border-ink object-contain"
                />
              ) : (
                <div className="flex size-[72px] items-center justify-center rounded-[14px] border-[1.5px] border-ink bg-peach">
                  <LuBuilding2
                    className="text-ink"
                    size={30}
                    aria-hidden="true"
                  />
                </div>
              )}
            </Stamp>
            <div className="min-w-0 flex-1">
              <h2 className="font-serif text-2xl font-semibold">
                {e.position}
              </h2>
              <p className="mt-0.5 text-[17px] font-semibold text-amber-700">
                {e.organization}
              </p>
              {e.responsibilities && e.responsibilities.length > 0 && (
                <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed">
                  {e.responsibilities.map((r, key) => (
                    <li key={r.id ?? key}>{r.textField}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className="flex shrink-0 flex-col items-start gap-2 text-sm md:w-[200px]">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-1 text-[13px] font-semibold text-white">
                <Calendar size={13} aria-hidden="true" />
                {dayjs(String(e.startDate)).format("MMM YYYY")} –{" "}
                {dayjs(String(e.endDate)).format("MMM YYYY")}
              </span>
              {e.location && (
                <span className="flex items-center gap-1 text-stone-600">
                  <MapPin size={14} aria-hidden="true" />
                  {e.location}
                </span>
              )}
            </div>
          </article>
        </Deal>
      ))}
    </>
  );
};

// The company logo lands like a stamp once its card has been dealt.
const Stamp = ({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) => {
  const [ref, show] = useReveal<HTMLDivElement>();
  const away = { opacity: 0, scale: 1.5, rotate: -12 };
  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ transformOrigin: "36px 36px" }}
      initial={away}
      animate={show ? { opacity: 1, scale: 1, rotate: 0 } : away}
      transition={{ type: "spring", stiffness: 380, damping: 16, delay: 0.35 }}
    >
      {children}
    </motion.div>
  );
};
