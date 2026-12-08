import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContentPage } from "@/components/pages/content-page";

export const metadata: Metadata = {
  title: "Delivery information",
  description: "Contact Vasavi Shopping Mall for confirmed delivery information.",
};

export default function ShippingPage() {
  return (
    <ContentPage eyebrow="Store information" title="Delivery information" intro="Delivery fees, service areas, and timing have not been confirmed for this preview.">
      <p>For current delivery options, please contact Vasavi Shopping Mall directly before placing an order.</p>
      <Link href="https://www.instagram.com/vasavishoppingmallgdk/" className="inline-flex items-center gap-2 font-semibold text-wine underline underline-offset-4">
        Ask Vasavi on Instagram <ArrowUpRight className="size-4" />
      </Link>
    </ContentPage>
  );
}
