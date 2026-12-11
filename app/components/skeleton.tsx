import { cn } from "~/lib/utils";

// A grey placeholder block. Size and shape come from className.
export const Bone = ({ className }: { className?: string }) => (
  <div className={cn("rounded-md bg-stone-200", className)} />
);

// Wraps a skeleton so screen readers hear the label and the blocks pulse.
export const LoadingStatus = ({
  label,
  className,
  children,
}: {
  label: string;
  className?: string;
  children: React.ReactNode;
}) => (
  <div
    role="status"
    className={cn("animate-skeleton motion-reduce:animate-none", className)}
  >
    <span className="sr-only">{label}</span>
    {children}
  </div>
);

// Card with a cover image on top, as on Eksplorasi and Proyek.
export const ImageCardSkeleton = ({ imageClass }: { imageClass: string }) => (
  <div className="overflow-hidden rounded-[18px] border-[1.5px] border-stone-300 bg-white">
    <Bone className={cn("w-full rounded-none", imageClass)} />
    <div className="flex flex-col gap-3 px-[22px] pt-5 pb-[22px]">
      <Bone className="h-5 w-3/4" />
      <Bone className="h-3.5 w-1/3" />
      <div className="flex gap-1.5">
        <Bone className="h-6 w-14 rounded-full" />
        <Bone className="h-6 w-16 rounded-full" />
        <Bone className="h-6 w-12 rounded-full" />
      </div>
      <Bone className="h-3.5 w-full" />
      <Bone className="h-3.5 w-5/6" />
    </div>
  </div>
);

export const cardGrid = "grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3";
