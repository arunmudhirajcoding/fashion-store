import type { Metadata } from "next";
import { ContentPage } from "@/components/pages/content-page";

export const metadata: Metadata = { title: "Wishlist information", robots: { index: false } };

export default function WishlistRoute() {
  return (
    <ContentPage eyebrow="Vasavi Shopping Mall" title="Saree catalog preview" intro="A verified, purchasable saree catalog has not been provided yet.">
      <p>The imagery on this site represents AI-generated visual concepts, not products to save or order.</p>
    </ContentPage>
  );
}
