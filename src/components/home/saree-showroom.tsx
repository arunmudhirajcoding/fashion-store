"use client";

import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { Hero3D } from "@/components/home/hero-3d/hero-3d";
import { ImageReveal } from "@/components/motion/reveal";
import { Marquee } from "@/components/motion/marquee";
import { InstagramIcon } from "@/components/ui/social-icons";
import { SmartImage as Image } from "@/components/ui/smart-image";
import { LinkButton } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";

export interface SareeStory {
  slug: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  themeLabel: string;
}

const INSTAGRAM_URL = "https://www.instagram.com/vasavishoppingmallgdk/";

export function SareeShowroom({ stories }: { stories: SareeStory[] }) {
  return (
    <>
      <Hero3D stories={stories} />
      <Marquee
        tone="accent"
        speed={38}
        items={["Saree style inspiration", "Godavarikhani · Telangana", "AI-generated editorial concepts", "Not product photography"]}
      />

      <section id="saree-stories" className="container-page scroll-mt-28 py-16 sm:py-20 lg:py-28">
        <div className="mb-8 flex flex-col gap-5 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between lg:mb-12">
          <div className="max-w-2xl">
            <p className="eyebrow mb-3 text-accent">A visual collection · concept imagery</p>
            <h2 className="font-serif text-4xl leading-[0.95] tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Saree stories, <em className="text-wine">reimagined.</em>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted sm:text-right">
            These AI-generated styling concepts are for visual inspiration only. They are not Vasavi products and do not show current stock, prices, fabric specifications, or availability.
          </p>
        </div>

        {stories.length > 0 ? (
          <ul className="grid grid-cols-1 gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-7 lg:gap-y-14">
            {stories.map((story, index) => (
              <li key={story.slug} className={index === 1 ? "sm:mt-12" : undefined}>
                <article>
                  <ImageReveal className="relative block aspect-[4/5] overflow-hidden bg-soft">
                    <div className="absolute inset-0">
                      <Image
                        src={story.image}
                        alt={story.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                        priority={index === 0}
                        className="object-cover transition-transform duration-700 ease-out hover:scale-[1.025]"
                      />
                    </div>
                  </ImageReveal>
                  <div className="mt-4 flex items-start justify-between gap-4">
                    <div>
                      <p className="eyebrow text-rose">{story.themeLabel} · AI concept</p>
                      <h3 className="mt-1 font-serif text-2xl leading-tight text-ink sm:text-3xl">{story.title}</h3>
                      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{story.description}</p>
                    </div>
                    <span aria-hidden="true" className="mt-1 grid size-9 shrink-0 place-items-center rounded-full border border-line text-wine">
                      <ArrowDownRight className="size-4" />
                    </span>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        ) : (
          <p className="border border-line p-8 text-sm text-muted">Saree stories are being prepared.</p>
        )}
      </section>

      <section className="bg-wine text-paper">
        <div className="container-page grid gap-10 py-16 sm:py-20 lg:grid-cols-[1fr_auto] lg:items-end lg:py-28">
          <div className="max-w-3xl">
            <p className="eyebrow text-accent">Visit Vasavi Shopping Mall</p>
            <h2 className="mt-4 font-serif text-4xl leading-[0.94] tracking-tight sm:text-5xl lg:text-7xl">
              Tradition, found close to home.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-paper/75 sm:text-base">
              Find Vasavi Shopping Mall in Godavarikhani, Telangana. For real products, current availability, and store details, connect with the team directly.
            </p>
            <p className="mt-5 flex items-center gap-2 text-sm text-paper/70">
              <MapPin className="size-4 text-accent" aria-hidden="true" /> Godavarikhani, Telangana, India
            </p>
          </div>
          <Magnetic>
            <LinkButton href={INSTAGRAM_URL} variant="inverse" size="lg" className="gap-2">
              <InstagramIcon className="size-4" /> Visit Instagram <ArrowUpRight className="size-4" />
            </LinkButton>
          </Magnetic>
        </div>
      </section>
    </>
  );
}
