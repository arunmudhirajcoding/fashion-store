import type { Metadata } from "next";
import { ContentPage } from "@/components/pages/content-page";

export const metadata: Metadata = { title: "Account information", robots: { index: false } };

export default function AccountRoute() {
  return (
    <ContentPage eyebrow="Vasavi Shopping Mall" title="Account access is not enabled" intro="This visual preview does not create customer accounts or store order history.">
      <p>Contact the store directly for current product and service information.</p>
    </ContentPage>
  );
}
