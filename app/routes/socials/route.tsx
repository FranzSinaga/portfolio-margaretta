import { MicroBlog1, MicroBlog2, MicroBlog3 } from "~/components/micro-blog";
import { FaMedium } from "react-icons/fa";
import { Mail } from "lucide-react";
import { LuLinkedin } from "react-icons/lu";
import type { MetaFunction } from "react-router";
import { Deal, RiseText } from "~/components/motion";

const videos = [
  { id: "A2YtGaIVw00", si: "DY2rqwhg6yf_VBAi" },
  { id: "ZS3cvS_kXAw", si: "HERLsyiuWL3R4KjY" },
  { id: "4K32cRd7EFE", si: "8msiAMLtG2-IkVkP" },
];

const socials = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/margaretta-r-v-simanjuntak-18261115b/",
    icon: <LuLinkedin size={20} aria-hidden="true" />,
  },
  {
    name: "Email",
    href: "mailto:margaretharuth5@gmail.com",
    icon: <Mail size={20} aria-hidden="true" />,
  },
  {
    name: "Medium",
    href: "https://medium.com/@margaretharuth5",
    icon: <FaMedium size={20} aria-hidden="true" />,
  },
];

export const meta: MetaFunction = () => {
  return [{ title: "Margaretta | Social Media" }];
};

const heading = "mb-4 font-serif text-[28px] font-semibold";
const grid = "grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4";
const frame = "overflow-hidden rounded-[14px] border-[1.5px] border-ink";
const moreTile =
  "flex flex-col items-center justify-center gap-1 rounded-[14px] border-2 border-dashed border-ink font-serif text-lg font-semibold text-ink hover:bg-peach";

export default function Socials() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-8 md:px-10">
      <section>
        <RiseText text="Youtube" className={heading} />
        <div className={grid}>
          {videos.map((v, i) => (
            <Deal key={v.id} index={i} className={frame}>
              <iframe
                className="block aspect-video w-full"
                src={`https://www.youtube.com/embed/${v.id}?si=${v.si}`}
                title="YouTube video player"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </Deal>
          ))}
          <Deal index={3} className="grid">
            <a
              href="https://www.youtube.com/@margarettaruth6004"
              target="_blank"
              rel="noreferrer"
              className={`${moreTile} min-h-[120px]`}
            >
              Lihat channel
            </a>
          </Deal>
        </div>
      </section>

      <section className="mt-10">
        <RiseText text="Instagram" className={heading} />
        <div className={grid}>
          <Deal index={0} className={frame}>
            <MicroBlog1 />
          </Deal>
          <Deal index={1} className={frame}>
            <MicroBlog2 />
          </Deal>
          <Deal index={2} className={frame}>
            <MicroBlog3 />
          </Deal>
          <Deal index={3} className="grid">
            <a
              href="https://www.instagram.com/jaditaubareng/"
              target="_blank"
              rel="noreferrer"
              className={`${moreTile} aspect-square`}
            >
              Lihat semua
              <span className="font-sans text-sm font-medium text-stone-600">
                @jaditaubareng
              </span>
            </a>
          </Deal>
        </div>
      </section>

      <section className="mt-10">
        <RiseText text="Lainnya" className={heading} />
        <ul className="flex flex-wrap gap-3">
          {socials.map((e, i) => (
            <li key={e.name}>
              <Deal index={i}>
                <a
                  href={e.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full bg-ink px-[22px] text-base font-semibold text-white hover:bg-brand-deep"
                >
                  {e.icon}
                  {e.name}
                </a>
              </Deal>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
