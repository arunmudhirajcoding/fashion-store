import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SareeShowroom } from "@/components/home/saree-showroom";
import { getSareeStories } from "@/lib/cms";

const STORY_COLLECTION = "saree-stories";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ handle: STORY_COLLECTION }];
}

export async function generateMetadata(props: PageProps<"/collections/[handle]">): Promise<Metadata> {
  const { handle } = await props.params;
  if (handle !== STORY_COLLECTION) return {};
  return {
    title: "Saree style stories",
    description: "AI-generated saree styling concepts from Vasavi Shopping Mall. Images are illustrative, not product listings.",
  };
}

export default async function CollectionPage(props: PageProps<"/collections/[handle]">) {
  const { handle } = await props.params;
  if (handle !== STORY_COLLECTION) notFound();
  return <SareeShowroom stories={await getSareeStories()} />;
}
