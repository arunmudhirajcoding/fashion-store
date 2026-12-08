import type { Metadata } from "next";
import { ContentPage } from "@/components/pages/content-page";

export const metadata: Metadata = { title: "Catalog information", robots: { index: false } };

export default function SearchRoute() {
  return (
    <ContentPage eyebrow="Vasavi Shopping Mall" title="Catalog information" intro="Product search will be available when verified inventory is added.">
      <p>For current product availability, contact Vasavi Shopping Mall through its official Instagram profile.</p>
    </ContentPage>
  );
}
