import type { Metadata } from "next";
import { ContentPage } from "@/components/pages/content-page";

export const metadata: Metadata = { title: "Ordering information", robots: { index: false } };

export default function CheckoutPage() {
  return (
    <ContentPage eyebrow="Vasavi Shopping Mall" title="Checkout is not enabled" intro="This preview does not accept orders or payments.">
      <p>Prices, availability, delivery, payment, and return details must be confirmed by the store before online ordering can be switched on.</p>
    </ContentPage>
  );
}
