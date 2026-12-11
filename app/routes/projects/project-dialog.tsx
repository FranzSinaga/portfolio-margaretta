import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "~/components/ui/dialog";
import { EttaProject } from "./projects.type";
import { CMS_API_BASE_URL } from "~/lib/const";
import { RichTextUI } from "~/components/RichTextUI";

interface ProjectDialogProps {
  open: boolean;
  setOpen: (e: boolean) => void;
  data: EttaProject | null;
}

export const TagList = ({ tags }: { tags?: EttaProject["tags"] }) => {
  if (!tags || tags.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-1.5">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border-[1.5px] border-ink bg-white px-2.5 py-0.5 text-xs font-semibold"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
};

export const ProjectDialog = ({ open, setOpen, data }: ProjectDialogProps) => {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-4xl gap-0 rounded-[18px] border-2 border-ink p-0 text-ink shadow-[6px_6px_0_var(--color-ink)] sm:rounded-[18px]">
        <div className="max-h-[85dvh] scrollbar-thin overflow-auto p-5 sm:p-9">
          <DialogTitle className="mr-14 font-serif text-[clamp(1.625rem,3vw,2.125rem)] leading-tight font-semibold tracking-[-0.01em]">
            {data && data.projectName}
          </DialogTitle>
          {data && (
            <>
              <div className="mt-3.5 flex flex-wrap gap-2">
                <span className="rounded-full bg-blush px-2.5 py-0.5 text-[13px] font-semibold text-brand-deep">
                  {data.projectType}
                </span>
                <span className="rounded-full bg-peach px-2.5 py-0.5 text-[13px] font-semibold text-orange-800">
                  Role: {data.role}
                </span>
              </div>
              <img
                src={`${CMS_API_BASE_URL}${data.image?.url}`}
                alt={String(data.image?.alt)}
                className="mt-5 aspect-[8/3] w-full rounded-xl border-[1.5px] border-ink object-cover object-top"
              />
              <div className="mt-4">
                <TagList tags={data.tags} />
              </div>
              {data.detail && (
                <DialogDescription
                  asChild
                  className="mt-2 text-base leading-relaxed text-ink [&_h3]:mt-6 [&_h3]:font-serif [&_h3]:text-[22px] [&_h3]:font-semibold [&_li]:mt-2"
                >
                  <div>
                    <RichTextUI data={data.detail} />
                  </div>
                </DialogDescription>
              )}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
