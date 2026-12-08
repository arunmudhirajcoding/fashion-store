import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AccordionItem } from "@/components/ui/accordion";
import { ContentPage } from "@/components/pages/content-page";

export const metadata: Metadata = {
  title: "Frequently asked questions",
  description: "Answers about Vasavi Shopping Mall's saree style preview and product enquiries.",
};

const FAQS = [
  ["Are these sarees available to buy?", "No. The images and style entries are AI-generated editorial concepts, not product listings or proof of stock."],
  ["Are prices, fabric, or weave details verified?", "No. This preview does not publish prices, inventory counts, fabric specifications, or weaving-origin claims."],
  ["How do I ask about real products?", "Contact Vasavi Shopping Mall through its official Instagram profile for current store information."],
  ["Where is the store?", "The store location context provided for this project is Godavarikhani, Telangana, India. A street address and hours have not been confirmed."],
] as const;

export default function FaqPage() {
  return (
    <ContentPage eyebrow="Vasavi Shopping Mall" title="Questions, answered" intro="This preview is an editorial showcase, not a live product catalog.">
      <div className="border-t border-line">
        {FAQS.map(([question, answer]) => (
          <AccordionItem key={question} title={question}>{answer}</AccordionItem>
        ))}
      </div>
      <p className="mt-6">Need current product information? <Link href="https://www.instagram.com/vasavishoppingmallgdk/" className="inline-flex items-center gap-1 font-semibold text-wine underline underline-offset-4">Visit the official Instagram <ArrowUpRight className="size-4" /></Link>.</p>
    </ContentPage>
  );
}
