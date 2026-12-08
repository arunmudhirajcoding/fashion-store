import { Preloader } from "@/components/motion/preloader";
import { SareeShowroom } from "@/components/home/saree-showroom";
import { getSareeStories } from "@/lib/cms";

export default async function HomePage() {
  const stories = await getSareeStories();

  return (
    <>
      <Preloader />
      <SareeShowroom stories={stories} />
    </>
  );
}
