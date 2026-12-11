import type { LinksFunction } from "react-router";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";
import { MotionConfig } from "framer-motion";
import {
  BookOpen,
  ClipboardCheck,
  Laptop,
  MessageSquare,
  Mic,
  PenLine,
  Search,
} from "lucide-react";
import appStylesHref from "./globals.css?url";
import { ScreenIndicator } from "./components/ScreenIndicator";
import { Menu } from "./components/menu";
import { IntroGate } from "./components/intro";

export const links: LinksFunction = () => [
  { rel: "preconnect", href: "https://fonts.googleapis.com" },
  {
    rel: "preconnect",
    href: "https://fonts.gstatic.com",
    crossOrigin: "anonymous",
  },
  {
    rel: "stylesheet",
    href: "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
  },
  { rel: "stylesheet", href: appStylesHref },
];

// Faint outline icons behind the page content, desktop only.
const decorations = [
  { Icon: PenLine, className: "top-28 left-12 rotate-12", size: 64 },
  { Icon: BookOpen, className: "bottom-16 left-24 -rotate-12", size: 72 },
  { Icon: Laptop, className: "top-[46%] left-8 -rotate-6", size: 56 },
  { Icon: Mic, className: "top-28 right-16 -rotate-12", size: 68 },
  { Icon: ClipboardCheck, className: "right-14 bottom-24 rotate-12", size: 72 },
  { Icon: Search, className: "top-[48%] right-8 rotate-12", size: 56 },
  { Icon: MessageSquare, className: "bottom-9 left-[46%] -rotate-6", size: 56 },
];

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <Meta />
        <Links />
      </head>
      <body>
        <MotionConfig reducedMotion="user">
          <IntroGate>
            <div className="h-dvh bg-linear-to-r/srgb from-orange-300 to-rose-300 p-2 lg:p-5">
              <div className="relative flex h-full flex-col overflow-hidden rounded-[14px] border-2 border-ink bg-paper text-ink shadow-[6px_6px_0_var(--color-ink)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 hidden text-[#e9e3da] lg:block"
                >
                  {decorations.map(({ Icon, className, size }) => (
                    <Icon
                      key={className}
                      size={size}
                      strokeWidth={1.5}
                      className={`absolute ${className}`}
                    />
                  ))}
                </div>
                <Menu />
                <div className="scroll-container relative scrollbar-thin min-h-0 flex-1 overflow-x-hidden overflow-y-auto">
                  {children}
                </div>
              </div>
            </div>
          </IntroGate>
        </MotionConfig>
        <ScrollRestoration />
        {import.meta.env.DEV && <ScreenIndicator />}
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return <Outlet />;
}
