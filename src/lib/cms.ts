import { createCms } from "v0-cms";
import config from "../../v0-cms.config";
import type { SareeStory } from "@/components/home/saree-showroom";

export const cms = createCms({ config });

export async function getSareeStories(): Promise<SareeStory[]> {
  const entries = await cms.getEntries("saree-stories");

  return entries
    .filter((entry) => entry.data.status === "published" && entry.data.conceptOnly)
    .sort((a, b) => a.data.order - b.data.order)
    .map((entry) => ({
      slug: entry.slug,
      title: entry.title,
      description: entry.data.description ?? "",
      image: entry.data.image,
      imageAlt: entry.data.imageAlt,
      themeLabel: entry.data.themeLabel,
    }));
}
