"use client";

import { ArrowUpRight, X } from "lucide-react";
import { InstagramIcon } from "@/components/ui/social-icons";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { getLenis, gsap, prefersReducedMotion } from "@/lib/motion";
import { MAIN_NAV } from "@/lib/navigation";
import { useUI } from "@/lib/store/ui";
import { Logo } from "@/components/ui/logo";

const INSTAGRAM_URL = "https://www.instagram.com/vasavishoppingmallgdk/";

function origin() {
  const button = document.querySelector("[data-menu-button]");
  const rect = button?.getBoundingClientRect();
  return rect ? `${rect.left + rect.width / 2}px ${rect.top + rect.height / 2}px` : "32px 32px";
}

export function MobileMenu() {
  const open = useUI((state) => state.menuOpen);
  const setOpen = useUI((state) => state.setMenuOpen);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const reduced = prefersReducedMotion();
    gsap.killTweensOf(element);

    if (open && !element.open) {
      const at = origin();
      element.dataset.origin = at;
      element.showModal();
      document.documentElement.style.overflow = "hidden";
      getLenis()?.stop();
      if (reduced) return;
      gsap.fromTo(element, { clipPath: `circle(0% at ${at})` }, { clipPath: `circle(150% at ${at})`, duration: 0.75, ease: "power3.inOut", clearProps: "clipPath" });
      gsap.from(element.querySelectorAll("[data-menu-item]"), { yPercent: 110, duration: 0.85, ease: "expo.out", stagger: 0.07, delay: 0.2 });
    }

    if (!open && element.open) {
      const finish = () => {
        element.close();
        document.documentElement.style.overflow = "";
        getLenis()?.start();
      };
      if (reduced) return finish();
      gsap.to(element, { clipPath: `circle(0% at ${element.dataset.origin ?? "32px 32px"})`, duration: 0.5, ease: "power3.in", onComplete: finish });
    }
  }, [open]);

  return (
    <dialog
      ref={dialog}
      aria-label="Navigation menu"
      onCancel={(event) => {
        event.preventDefault();
        setOpen(false);
      }}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto bg-wine p-0 text-paper backdrop:bg-transparent"
    >
      <div className="flex min-h-full flex-col px-5 pt-4 pb-8">
        <div className="flex h-12 items-center justify-between">
          <Logo inverse className="items-start" />
          <button type="button" onClick={() => setOpen(false)} aria-label="Close menu" className="grid size-11 place-items-center rounded-full border border-paper/25 transition-colors hover:bg-paper hover:text-wine">
            <X className="size-5" />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-12">
          <ul>
            {MAIN_NAV.map((item, index) => (
              <li key={item.href} className="overflow-hidden border-b border-paper/15">
                <Link href={item.href} onClick={() => setOpen(false)} data-menu-item className="flex items-center gap-4 py-4 font-serif text-4xl leading-tight sm:text-5xl">
                  <span className="w-8 shrink-0 font-sans text-xs text-paper/45 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  <span className="flex-1">{item.label}</span>
                  <ArrowUpRight className="size-5 text-accent" />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto pt-10">
          <p className="mb-4 text-xs leading-relaxed text-paper/65">Saree style stories from Godavarikhani, Telangana. The images on this site are generated visual concepts, not product listings.</p>
          <Link href={INSTAGRAM_URL} className="inline-flex items-center gap-2 border border-paper/30 px-4 py-3 text-xs font-semibold tracking-[0.14em] uppercase" onClick={() => setOpen(false)}>
            <InstagramIcon className="size-4" /> Vasavi on Instagram <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </dialog>
  );
}
