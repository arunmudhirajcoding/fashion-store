import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContentPage } from "@/components/pages/content-page";

export const metadata: Metadata = {
  title: "Order information",
  description: "Contact Vasavi Shopping Mall for information about current orders.",
};

export default function TrackOrderPage() {
  return (
    <ContentPage eyebrow="Store information" title="Order information" intro="Online order tracking is not enabled in this visual preview.">
      <p>For help with an existing store purchase, please contact Vasavi Shopping Mall through its official Instagram profile.</p>
      <Link href="https://www.instagram.com/vasavishoppingmallgdk/" className="inline-flex items-center gap-2 font-semibold text-wine underline underline-offset-4">
        Contact Vasavi <ArrowUpRight className="size-4" />
      </Link>
    </ContentPage>
  );
}
