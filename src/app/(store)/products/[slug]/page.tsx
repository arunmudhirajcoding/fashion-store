import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/pages/content-page";

const PREVIEW_SLUG = "saree-catalog-preview";

export const dynamicParams = false;

export function generateStaticParams() {
  return [{ slug: PREVIEW_SLUG }];
}

export async function generateMetadata(props: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  if (slug !== PREVIEW_SLUG) return {};
  return {
    title: "Saree catalog preview",
    description: "Verified saree products and purchase details have not yet been provided.",
  };
}

export default async function ProductPage(props: PageProps<"/products/[slug]">) {
  const { slug } = await props.params;
  if (slug !== PREVIEW_SLUG) notFound();

  return (
    <ContentPage eyebrow="Product information" title="Catalog preview" intro="Verified saree listings are not available yet.">
      <p>This visual preview does not publish products, prices, stock, fabric specifications, or purchase options. Please contact Vasavi Shopping Mall directly for current inventory.</p>
    </ContentPage>
  );
}
