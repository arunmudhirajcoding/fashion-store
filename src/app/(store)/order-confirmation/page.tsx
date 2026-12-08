import type { Metadata } from "next";
import { ContentPage } from "@/components/pages/content-page";

export const metadata: Metadata = { title: "Order information", robots: { index: false } };

export default function OrderConfirmationRoute() {
  return (
    <ContentPage eyebrow="Vasavi Shopping Mall" title="No online order was placed" intro="This preview does not process purchases.">
      <p>For help with an existing purchase made at the store, contact Vasavi Shopping Mall directly.</p>
    </ContentPage>
  );
}
