import { useState } from "react";
import { Link, NavLink } from "react-router";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./ui/sheet";
import { Mail, MenuIcon } from "lucide-react";
import { cn } from "~/lib/utils";

const menu = [
  { name: "Beranda", href: "/" },
  { name: "Pendidikan", href: "/education" },
  { name: "Pengalaman Kerja", href: "/work-experience" },
  { name: "Kursus dan Eksplorasi", href: "/course" },
  { name: "Proyek", href: "/projects" },
  { name: "Media Sosial", href: "/socials" },
];

const itemClass = (isActive: boolean) =>
  cn(
    "inline-flex min-h-11 items-center rounded-xl border-2 font-serif",
    isActive
      ? "border-ink bg-peach font-semibold text-ink shadow-[2px_2px_0_var(--color-ink)]"
      : "border-transparent font-normal text-stone-700 hover:bg-peach/60",
  );

export const Menu = () => {
  return (
    <header className="relative flex flex-none items-center justify-between gap-x-5 gap-y-3 border-b-2 border-ink bg-white px-4 py-3 lg:px-7 lg:py-3.5">
      <Link
        to="/"
        aria-label="Margaretta, ke Beranda"
        className="inline-flex min-h-11 items-center gap-2.5 text-ink"
      >
        <span
          aria-hidden="true"
          className="inline-flex size-10 -rotate-4 items-center justify-center rounded-xl border-2 border-ink bg-rose-300 font-serif text-[17px] font-bold shadow-[2px_2px_0_var(--color-ink)]"
        >
          MR
        </span>
        <span className="font-serif text-xl font-semibold tracking-tight">
          Margaretta<span className="text-brand">.</span>
        </span>
      </Link>

      <DesktopMenu />

      <div className="flex items-center gap-2">
        <a
          href="mailto:margaretharuth5@gmail.com"
          className="hidden min-h-11 items-center gap-2 rounded-full border-2 border-ink bg-brand px-[18px] font-serif text-base font-semibold text-white shadow-[2px_2px_0_var(--color-ink)] hover:bg-brand-deep sm:inline-flex"
        >
          <Mail size={16} aria-hidden="true" />
          Hubungi
        </a>
        <div className="xl:hidden">
          <MobileMenu />
        </div>
      </div>
    </header>
  );
};

export const DesktopMenu = () => {
  return (
    <nav aria-label="Menu utama" className="hidden xl:block">
      <ul className="flex gap-1">
        {menu.map((e) => (
          <li key={e.name}>
            <NavLink
              to={e.href}
              className={({ isActive }) =>
                cn(itemClass(isActive), "px-3 text-[15px] 2xl:px-4 2xl:text-base")
              }
            >
              {e.name}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export const MobileMenu = () => {
  // Controlled, because SheetClose asChild would flatten NavLink's className function.
  const [open, setOpen] = useState(false);
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Buka menu"
          className="inline-flex size-11 items-center justify-center rounded-xl border-2 border-ink bg-white text-ink hover:bg-peach"
        >
          <MenuIcon size={20} />
        </button>
      </SheetTrigger>
      <SheetContent className="border-l-2 border-ink bg-paper">
        <SheetHeader>
          <SheetTitle className="text-left font-serif text-2xl font-semibold text-ink">
            Margaretta<span className="text-brand">.</span>
          </SheetTitle>
        </SheetHeader>
        <nav aria-label="Menu utama" className="mt-8">
          <ul className="flex flex-col gap-2">
            {menu.map((e) => (
              <li key={e.name}>
                <NavLink
                  to={e.href}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(itemClass(isActive), "w-full px-4 text-base")
                  }
                >
                  {e.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <a
          href="mailto:margaretharuth5@gmail.com"
          className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full border-2 border-ink bg-brand px-5 font-serif text-base font-semibold text-white shadow-[2px_2px_0_var(--color-ink)]"
        >
          <Mail size={16} aria-hidden="true" />
          Hubungi saya
        </a>
      </SheetContent>
    </Sheet>
  );
};
