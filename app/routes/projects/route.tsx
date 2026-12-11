import { Deal, RiseText } from "~/components/motion";
import {
  ImageCardSkeleton,
  LoadingStatus,
  cardGrid,
} from "~/components/skeleton";
import { useState } from "react";
import { ProjectDialog, TagList } from "./project-dialog";
import { CMS_API_BASE_URL } from "~/lib/const";
import { EttaProject } from "./projects.type";
import { fetcher } from "~/lib/fetcher";
import { Info } from "lucide-react";
import { Button } from "~/components/ui/button";
import useSWR from "swr";

export default function Projects() {
  const {
    data: projects,
    isLoading,
    error,
    mutate,
    isValidating,
  } = useSWR<{ docs: EttaProject[] }>(
    `${CMS_API_BASE_URL}/api/etta-projects?depth=1&where[active][equals]=true&limit=100`,
    fetcher,
    {
      revalidateIfStale: false,
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
    },
  );

  const project = projects?.docs;

  const [open, setOpen] = useState<boolean>(false);
  const [data, setData] = useState<EttaProject | null>(null);
  const loading = isLoading || isValidating;

  const sectionProps = {
    loading,
    openDialog: (e: boolean) => setOpen(e),
    setData: (data: EttaProject) => setData(data),
  };

  // The same sections render while loading, so the "Website" heading rises once and stays.
  return (
    <div className="px-4 py-8 md:px-10">
      <ProjectDialog data={data} open={open} setOpen={(e) => setOpen(e)} />
      <div className="mx-auto max-w-[1200px]">
        {!loading && (error || !project) ? (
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
          <>
            <ProjectSection
              title="Website"
              showSkeleton
              data={project?.filter((e) => e.projectType === "Website") ?? []}
              {...sectionProps}
            />
            <ProjectSection
              title="Aplikasi Mobile"
              data={project?.filter((e) => e.projectType === "Mobile") ?? []}
              {...sectionProps}
            />
          </>
        )}
      </div>
    </div>
  );
}

type SectionProps = {
  title: string;
  data: EttaProject[];
  loading: boolean;
  showSkeleton?: boolean;
  openDialog: (e: boolean) => void;
  setData: (data: EttaProject) => void;
};

const ProjectSection = ({
  title,
  data,
  loading,
  showSkeleton,
  openDialog,
  setData,
}: SectionProps) => {
  if (loading ? !showSkeleton : data.length === 0) return null;
  return (
    <section className="mb-12">
      <RiseText
        text={title}
        className="mb-5 font-serif text-[32px] font-semibold"
      />
      {loading ? (
        <LoadingStatus label="Memuat proyek" className={cardGrid}>
          {[0, 1, 2].map((i) => (
            <ImageCardSkeleton key={i} imageClass="aspect-[16/10]" />
          ))}
        </LoadingStatus>
      ) : (
        <div className={cardGrid}>
          {data.map((e, key) => (
            <Deal key={e.id} index={key} className="h-full">
              <ProjectCard
                data={e}
                onOpen={() => {
                  setData(e);
                  openDialog(true);
                }}
              />
            </Deal>
          ))}
        </div>
      )}
    </section>
  );
};

const ProjectCard = ({
  data,
  onOpen,
}: {
  data: EttaProject;
  onOpen: () => void;
}) => {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-[18px] border-[1.5px] border-ink bg-white">
      <img
        src={`${CMS_API_BASE_URL}${data.image?.url}`}
        alt={String(data.image?.alt)}
        className="aspect-[16/10] w-full border-b-[1.5px] border-ink bg-[#f1eee9] object-cover object-top"
      />
      <div className="flex flex-1 flex-col gap-2.5 px-[22px] pt-5 pb-[22px]">
        <h3 className="font-serif text-xl leading-tight font-semibold">
          {data.projectName}
        </h3>
        <p className="text-sm">
          <span className="font-bold">Role:</span> {data.role}
        </p>
        <TagList tags={data.tags} />
        <p className="text-[15px] leading-relaxed text-stone-700">
          {data.description}
        </p>
        {/* The button's ::after covers the whole card, so the card stays clickable. */}
        <button
          type="button"
          onClick={onOpen}
          className="mt-auto inline-flex min-h-10 items-center self-start rounded-full border-[1.5px] border-ink px-[18px] font-serif text-[15px] font-medium text-ink after:absolute after:inset-0 hover:bg-peach"
        >
          Lihat detail
          <span className="sr-only"> {data.projectName}</span>
        </button>
      </div>
    </article>
  );
};
