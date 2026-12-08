import type { Metadata } from "next";
import { ContentPage } from "@/components/pages/content-page";

export const metadata: Metadata = { title: "Ordering information", robots: { index: false } };

export default function CartPage() {
  return (
    <ContentPage eyebrow="Vasavi Shopping Mall" title="Online ordering is not enabled" intro="This preview does not have verified products, prices, or stock to add to a bag.">
      <p>AI-generated editorial imagery is for inspiration only and is not available for purchase. Contact the store directly for current saree inventory.</p>
    </ContentPage>
  );
}
