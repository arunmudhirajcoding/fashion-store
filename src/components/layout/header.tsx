"use client";

import { ArrowUpRight, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useUI } from "@/lib/store/ui";
import { MAIN_NAV } from "@/lib/navigation";
import { Logo } from "@/components/ui/logo";
import { Magnetic } from "@/components/motion/magnetic";

const INSTAGRAM_URL = "https://www.instagram.com/vasavishoppingmallgdk/";

export function Header() {
  const pathname = usePathname();
  const setMenuOpen = useUI((state) => state.setMenuOpen);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur supports-[backdrop-filter]:bg-paper/90">
      <div className="container-page grid h-[72px] grid-cols-[1fr_auto_1fr] items-center gap-3 lg:h-20">
        <button
          type="button"
          className="-ml-2 grid size-11 place-items-center text-ink transition-colors hover:text-accent lg:hidden"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          data-menu-button
        >
          <Menu className="size-5" />
        </button>
        <div className="hidden items-center lg:flex">
          <span className="text-xs tracking-[0.12em] text-muted">GODAVARIKHANI · TELANGANA</span>
        </div>

        <Logo className="justify-self-center" />

        <nav aria-label="Main" className="hidden justify-self-center lg:block">
          <ul className="flex items-center gap-8">
            {MAIN_NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={item.href === "/" && pathname === "/" ? "page" : undefined}
                  className="relative py-3 text-[11px] font-semibold tracking-[0.14em] text-ink uppercase transition-colors hover:text-wine after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-accent after:transition-transform hover:after:scale-x-100"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex justify-end">
          <Magnetic strength={0.3}>
            <Link
              href={INSTAGRAM_URL}
              className="inline-flex items-center gap-2 border border-line px-3 py-2 text-[10px] font-semibold tracking-[0.12em] text-ink uppercase transition-colors hover:border-accent hover:text-wine sm:px-4 sm:text-[11px]"
              aria-label="Visit Vasavi Shopping Mall on Instagram"
            >
              <span className="hidden sm:inline">Instagram</span>
              <ArrowUpRight className="size-4" />
            </Link>
          </Magnetic>
        </div>
      </div>
    </header>
  );
}
