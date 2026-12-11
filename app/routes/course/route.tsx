import { CourseComponents } from "./course";
import { EksplorasiComponents } from "./eksplorasi";

export default function Projects() {
  return (
    <div className="px-4 py-8 md:px-10">
      <div className="mx-auto max-w-[1200px]">
        <EksplorasiComponents />
        <CourseComponents />
      </div>
    </div>
  );
}
