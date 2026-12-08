import type { Metadata } from "next";
import { SareeShowroom } from "@/components/home/saree-showroom";
import { getSareeStories } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Saree style stories",
  description: "AI-generated saree styling concepts from Vasavi Shopping Mall. Images are illustrative, not product listings.",
};

export default async function LookbookPage() {
  const stories = await getSareeStories();
  return <SareeShowroom stories={stories} />;
}
