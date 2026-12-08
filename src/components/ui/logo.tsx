import Link from "next/link";
import { cn } from "@/lib/cn";

export function Logo({ className, inverse = false }: { className?: string; inverse?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Vasavi Shopping Mall home"
      className={cn("inline-flex flex-col items-center leading-none", inverse ? "text-paper" : "text-ink", className)}
    >
      <span className="font-serif text-[25px] font-semibold tracking-[0.07em] sm:text-[28px]">
        VASAVI<span className="text-accent">.</span>
      </span>
      <span className="mt-1 text-[8px] font-semibold tracking-[0.28em] uppercase sm:text-[9px]">
        Shopping Mall
      </span>
    </Link>
  );
}
