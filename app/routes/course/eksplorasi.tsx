import useSWR from "swr";
import { CMS_API_BASE_URL } from "~/lib/const";
import { fetcher } from "~/lib/fetcher";
import { Info } from "lucide-react";
import { Button } from "~/components/ui/button";
import { EttaExploration } from "./course.type";
import { Deal, RiseText } from "~/components/motion";
import {
  ImageCardSkeleton,
  LoadingStatus,
  cardGrid,
} from "~/components/skeleton";
import { ResultLinks } from "./course";

export const EksplorasiComponents = () => {
  const { data, isLoading, error, mutate, isValidating } = useSWR<{
    docs: EttaExploration[];
  }>(
    `${CMS_API_BASE_URL}/api/etta-exploration?depth=1&where[active][equals]=true&limit=100`,
    fetcher,
    {
      revalidateIfStale: false,
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    },
  );

  const eksplorasi = data?.docs;
  const loading = isLoading || isValidating;
  if (!loading && !error && eksplorasi?.length === 0) return null;

  // One section in every state, so the heading rises once and stays while the cards load.
  return (
    <section>
      <RiseText
        text="Eksplorasi"
        className="mb-5 font-serif text-[32px] font-semibold"
      />
      {loading ? (
        <LoadingStatus label="Memuat eksplorasi" className={cardGrid}>
          {[0, 1, 2].map((i) => (
            <ImageCardSkeleton key={i} imageClass="aspect-video" />
          ))}
        </LoadingStatus>
      ) : error || !eksplorasi ? (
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
          {eksplorasi.map((e, key) => (
            <Deal key={e.id} index={key} className="h-full">
              <article className="flex h-full flex-col overflow-hidden rounded-[18px] border-[1.5px] border-ink bg-white">
                <a
                  href={e.appLink}
                  target="_blank"
                  rel="noreferrer"
                  className="block border-b-[1.5px] border-ink"
                >
                  <img
                    src={`${CMS_API_BASE_URL}${e.image.url}`}
                    alt={e.image.alt}
                    className="aspect-video w-full object-cover object-top"
                  />
                </a>
                <div className="flex flex-1 flex-col gap-2.5 px-[22px] pt-5 pb-[22px]">
                  <h3 className="font-serif text-xl font-semibold">
                    <a
                      href={e.appLink}
                      target="_blank"
                      rel="noreferrer"
                      className="text-xl text-ink hover:text-brand"
                    >
                      {e.name}
                    </a>
                  </h3>
                  <p className="text-[15px] leading-relaxed">{e.description}</p>
                  <ResultLinks links={e.links} />
                </div>
              </article>
            </Deal>
          ))}
        </div>
      )}
    </section>
  );
};
