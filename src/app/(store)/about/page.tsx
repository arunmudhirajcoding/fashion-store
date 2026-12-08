import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Vasavi Shopping Mall",
  description: "Saree style inspiration from Vasavi Shopping Mall in Godavarikhani, Telangana.",
};

export default function AboutPage() {
  return (
    <article className="container-page max-w-5xl py-16 sm:py-20 lg:py-28">
      <p className="eyebrow text-accent">Vasavi Shopping Mall</p>
      <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-[0.92] tracking-tight text-ink sm:text-6xl lg:text-8xl">
        A saree story from <em className="text-wine">Godavarikhani.</em>
      </h1>
      <p className="mt-8 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
        Vasavi Shopping Mall is located in Godavarikhani, Telangana. This website is a visual concept for a saree-focused shopping experience; it does not yet contain verified product listings or current store inventory.
      </p>
      <p className="mt-5 flex items-center gap-2 text-sm text-ink/75">
        <MapPin className="size-4 text-accent" aria-hidden="true" /> Godavarikhani, Telangana, India
      </p>
      <Link href="https://www.instagram.com/vasavishoppingmallgdk/" className="mt-8 inline-flex items-center gap-2 border border-wine px-5 py-3 text-xs font-semibold tracking-[0.14em] text-wine uppercase transition-colors hover:bg-wine hover:text-paper">
        Visit official Instagram <ArrowUpRight className="size-4" />
      </Link>
    </article>
  );
}
