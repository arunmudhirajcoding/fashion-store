import type { Metadata } from "next";
import { ContentPage } from "@/components/pages/content-page";

export const metadata: Metadata = { title: "Terms information" };

export default function TermsPage() {
  return (
    <ContentPage eyebrow="Vasavi Shopping Mall" title="Terms information" intro="Verified terms for online sales have not been supplied for this preview.">
      <p>This website currently presents AI-generated saree styling concepts only. It does not establish prices, product specifications, stock, delivery promises, payment methods, or a contract to sell goods.</p>
      <p>Before enabling checkout, the business should publish its approved terms, pricing, tax, delivery, cancellation, and consumer protection information.</p>
    </ContentPage>
  );
}
