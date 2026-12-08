import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { FOOTER_NAV } from "@/lib/navigation";
import { Logo } from "@/components/ui/logo";
import { InstagramIcon } from "@/components/ui/social-icons";

const INSTAGRAM_URL = "https://www.instagram.com/vasavishoppingmallgdk/";

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-paper">
      <div className="container-page grid gap-10 py-12 sm:py-16 lg:grid-cols-12 lg:gap-8 lg:py-20">
        <div className="lg:col-span-5">
          <Logo inverse className="items-start" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-paper/65">
            A saree style destination from Godavarikhani, Telangana. Visit us in person or follow our official Instagram for current store updates.
          </p>
          <p className="mt-5 flex items-center gap-2 text-sm text-paper/70">
            <MapPin className="size-4 text-accent" aria-hidden="true" /> Godavarikhani, Telangana, India
          </p>
          <Link href={INSTAGRAM_URL} className="mt-6 inline-flex items-center gap-2 border border-paper/20 px-4 py-3 text-xs font-semibold tracking-[0.12em] uppercase transition-colors hover:border-accent hover:text-accent">
            <InstagramIcon className="size-4" /> Instagram <ArrowUpRight className="size-4" />
          </Link>
        </div>

        {FOOTER_NAV.map((group) => (
          <div key={group.title} className="lg:col-span-2">
            <p className="eyebrow mb-4 text-paper/50">{group.title}</p>
            <ul className="flex flex-col gap-3">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-paper/75 transition-colors hover:text-paper">{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-paper/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Vasavi Shopping Mall</p>
          <p>AI-generated editorial imagery is illustrative and not product photography.</p>
        </div>
      </div>
    </footer>
  );
}
