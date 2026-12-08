import type { Metadata } from "next";
import { ContentPage } from "@/components/pages/content-page";

export const metadata: Metadata = { title: "Saree product details" };

export default function SizeGuidePage() {
  return (
    <ContentPage eyebrow="Product information" title="Product details" intro="Verified measurements and product attributes are not available in this preview.">
      <p>Real saree listings should state the confirmed length, blouse-piece inclusion, fabric, colour, weave, zari details, care instructions, and any other attributes supplied by the store. None of the generated images on this site should be used as a substitute for those details.</p>
    </ContentPage>
  );
}
