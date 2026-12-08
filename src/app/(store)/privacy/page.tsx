import type { Metadata } from "next";
import { ContentPage } from "@/components/pages/content-page";

export const metadata: Metadata = { title: "Privacy information" };

export default function PrivacyPage() {
  return (
    <ContentPage eyebrow="Vasavi Shopping Mall" title="Privacy information" intro="A verified privacy notice has not yet been provided for this preview.">
      <p>Before this site is used to accept orders, signups, or customer enquiries, the store should publish a notice that accurately explains what information is collected, how it is used, where it is stored, and how customers can contact the business about their data.</p>
      <p>This visual concept does not claim to be a complete privacy policy for Vasavi Shopping Mall.</p>
    </ContentPage>
  );
}
