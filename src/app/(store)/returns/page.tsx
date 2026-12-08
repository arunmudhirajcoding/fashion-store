import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContentPage } from "@/components/pages/content-page";

export const metadata: Metadata = {
  title: "Returns information",
  description: "Contact Vasavi Shopping Mall for confirmed returns information.",
};

export default function ReturnsPage() {
  return (
    <ContentPage eyebrow="Store information" title="Returns & exchanges" intro="A verified returns policy has not been provided for this preview.">
      <p>Please confirm eligibility, timing, and refund methods with the store before purchase. This website preview does not represent a live order or returns service.</p>
      <Link href="https://www.instagram.com/vasavishoppingmallgdk/" className="inline-flex items-center gap-2 font-semibold text-wine underline underline-offset-4">
        Ask Vasavi on Instagram <ArrowUpRight className="size-4" />
      </Link>
    </ContentPage>
  );
}
