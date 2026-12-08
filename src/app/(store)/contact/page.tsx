import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";
import { InstagramIcon } from "@/components/ui/social-icons";
import { ContentPage } from "@/components/pages/content-page";

export const metadata: Metadata = {
  title: "Contact Vasavi Shopping Mall",
  description: "Contact Vasavi Shopping Mall in Godavarikhani, Telangana, through its official Instagram profile.",
};

export default function ContactPage() {
  return (
    <ContentPage eyebrow="Vasavi Shopping Mall" title="Let’s connect" intro="For real product availability and store details, contact the team directly." wide>
      <div className="mx-auto grid max-w-4xl gap-8 border-y border-line py-8 sm:grid-cols-2 sm:gap-12 sm:py-12">
        <div>
          <MapPin className="size-5 text-accent" aria-hidden="true" />
          <h2 className="mt-4 font-serif text-2xl text-ink">Find us</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">Godavarikhani, Telangana, India. A street address and opening hours have not been confirmed for this preview.</p>
        </div>
        <div>
          <InstagramIcon className="size-5 text-accent" aria-hidden="true" />
          <h2 className="mt-4 font-serif text-2xl text-ink">Instagram</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">Use the official Vasavi Shopping Mall profile for current store updates and product enquiries.</p>
          <Link href="https://www.instagram.com/vasavishoppingmallgdk/" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-wine underline underline-offset-4">
            @vasavishoppingmallgdk <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </ContentPage>
  );
}
