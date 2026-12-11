import useSWR from "swr";
import { CMS_API_BASE_URL } from "~/lib/const";
import { fetcher } from "~/lib/fetcher";
import { Info, Link2 } from "lucide-react";
import { Button } from "~/components/ui/button";
import { EttaCourse, LinkBlock } from "./course.type";
import { Deal, RiseText } from "~/components/motion";
import { Bone, LoadingStatus, cardGrid } from "~/components/skeleton";

export const CourseComponents = () => {
  const {
    data: courses,
    isLoading,
    error,
    mutate,
    isValidating,
  } = useSWR<{ docs: EttaCourse[] }>(
    `${CMS_API_BASE_URL}/api/etta-course?depth=1&where[active][equals]=true&limit=100`,
    fetcher,
    {
      revalidateIfStale: false,
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    },
  );

  const course = courses?.docs;
  const loading = isLoading || isValidating;
  if (!loading && !error && course?.length === 0) return null;

  // One section in every state, so the heading rises once and stays while the cards load.
  return (
    <section className="mt-12">
      <RiseText
        text="Kursus"
        className="mb-5 font-serif text-[32px] font-semibold"
      />
      {loading ? (
        <LoadingStatus label="Memuat kursus" className={cardGrid}>
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="flex flex-col gap-3 rounded-[18px] border-[1.5px] border-stone-300 bg-white p-6"
            >
              <div className="flex items-center gap-3.5">
                <Bone className="size-[52px] shrink-0 rounded-xl" />
                <div className="flex flex-1 flex-col gap-2">
                  <Bone className="h-5 w-3/4" />
                  <Bone className="h-3.5 w-1/2" />
                </div>
              </div>
              <Bone className="h-6 w-28 rounded-full" />
              <Bone className="h-3.5 w-full" />
              <Bone className="h-3.5 w-5/6" />
              <Bone className="h-3.5 w-2/3" />
            </div>
          ))}
        </LoadingStatus>
      ) : error || !course ? (
        <div className="flex justify-between rounded-sm bg-accent p-2 drop-shadow-xs">
          <div className="flex items-center gap-x-2">
            <Info size={18} />
            <p className="font-mono">Something wrong unexpected</p>
          </div>
          <Button variant={"default"} size={"sm"} onClick={() => mutate()}>
            Reload
          </Button>
        </div>
      ) : (
        <div className={cardGrid}>
          {course.map((e, key) => (
            <Deal key={e.id} index={key} className="h-full">
              <article className="flex h-full flex-col gap-3 rounded-[18px] border-[1.5px] border-ink bg-white p-6">
                <div className="flex items-center gap-3.5">
                  <img
                    src={`${CMS_API_BASE_URL}${e.image.url}`}
                    alt={e.image.alt}
                    className="size-[52px] shrink-0 rounded-xl border-[1.5px] border-ink bg-white object-contain"
                  />
                  <div>
                    <h3 className="font-serif text-[21px] font-semibold">
                      {e.courseName}
                    </h3>
                    {e.periode && (
                      <p className="text-sm text-stone-600">{e.periode}</p>
                    )}
                  </div>
                </div>
                <p>
                  <span className="inline-flex items-center rounded-full bg-blush px-2.5 py-0.5 text-[13px] font-semibold text-brand-deep">
                    {e.courseType}
                  </span>
                </p>
                {e.description && (
                  <p className="text-[15px] leading-relaxed">{e.description}</p>
                )}
                <ResultLinks links={e.links} />
              </article>
            </Deal>
          ))}
        </div>
      )}
    </section>
  );
};

export const ResultLinks = ({ links }: { links?: LinkBlock[] | null }) => {
  if (!links || links.length === 0) return null;
  return (
    <div className="mt-auto space-y-1.5 pt-1">
      <p className="text-sm font-semibold">Hasil</p>
      <ul className="flex flex-col gap-1">
        {links.map((l) => (
          <li key={l.id ?? l.url}>
            <a
              href={l.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-sm font-medium text-brand underline-offset-3 hover:text-brand-deep hover:underline"
            >
              {l.text}
              <Link2 size={13} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
