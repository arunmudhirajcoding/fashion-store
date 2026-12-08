"use client";

import { ArrowDown, MoveHorizontal } from "lucide-react";
import dynamic from "next/dynamic";
import { Component, type ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { gsap, prefersReducedMotion, SplitText, useGSAP } from "@/lib/motion";
import { LinkButton } from "@/components/ui/button";
import { Magnetic } from "@/components/motion/magnetic";
import { SmartImage as Image } from "@/components/ui/smart-image";
import type { SareeStory } from "@/components/home/saree-showroom";
import { useUI } from "@/lib/store/ui";

const RingScene = dynamic(() => import("./ring-scene"), { ssr: false });

class WebGLErrorBoundary extends Component<{ children: ReactNode; onError: () => void }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

// A short set of editorial stills makes the original fabric-ripple ring a visual story, not a product selector.
const MAX_SCENE_RESTARTS = 3;
let webglSupport: boolean | undefined;

function detectWebGL(): boolean {
  if (webglSupport !== undefined) return webglSupport;
  if (prefersReducedMotion()) return (webglSupport = false);
  // Automated browsers can expose a WebGL context but still fail renderer allocation; use the stable still-image fallback there.
  if (typeof navigator !== "undefined" && navigator.webdriver) return (webglSupport = false);
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    webglSupport = Boolean(gl);
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

function useWebGL(): boolean | null {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setSupported(detectWebGL()));
    return () => cancelAnimationFrame(frame);
  }, []);

  return supported;
}

export function Hero3D({ stories }: { stories: SareeStory[] }) {
  const intro = useUI((s) => s.introDone);
  const webgl = useWebGL();
  const section = useRef<HTMLElement>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [visible, setVisible] = useState(true);
  const [sceneKey, setSceneKey] = useState(0);
  const sceneFailed = sceneKey >= MAX_SCENE_RESTARTS;
  const items = useMemo(
    () => stories.map((story) => ({ id: story.slug, texture: story.image })),
    [stories],
  );

  useEffect(() => {
    const el = section.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useGSAP(
    () => {
      if (!intro || prefersReducedMotion()) return;
      const split = SplitText.create("[data-hero-title]", { type: "lines,words", mask: "lines" });
      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from("[data-hero-bg] span", { yPercent: 100, opacity: 0, duration: 1.6, stagger: 0.12 })
        .from(split.lines, { yPercent: 110, duration: 1.2, stagger: 0.1 }, 0.25)
        .from("[data-hero-fade]", { y: 24, opacity: 0, duration: 1, stagger: 0.08 }, 0.6);
      return () => split.revert();
    },
    { scope: section, dependencies: [intro] },
  );

  const active = hovered === null ? null : stories[hovered];

  return (
    <section
      ref={section}
      aria-label="Saree style inspiration"
      className="relative min-h-[680px] overflow-hidden bg-ink text-paper sm:min-h-[560px] lg:h-[calc(100svh-106px)] lg:min-h-[560px]"
    >
      <div data-hero-bg aria-hidden="true" className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center font-serif leading-[0.72] tracking-tight select-none">
        <span className="block text-[21vw] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.18)] sm:text-[15vw]">VASAVI</span>
        <span className="block text-[19vw] text-paper/[0.05] sm:text-[13vw]">SAREES</span>
      </div>

      <div className="absolute inset-0" data-cursor="drag" aria-hidden="true">
        {webgl && !sceneFailed ? (
          <WebGLErrorBoundary onError={() => setSceneKey(MAX_SCENE_RESTARTS)}>
            <RingScene
              key={sceneKey}
              onContextLost={() => setTimeout(() => setSceneKey((key) => key + 1), 300)}
              items={items}
              intro={intro}
              active={visible}
              onHover={setHovered}
              onSelect={setHovered}
            />
          </WebGLErrorBoundary>
        ) : webgl === false || sceneFailed ? (
          <div className="absolute inset-x-0 top-[36%] flex -translate-y-1/2 justify-center gap-3 px-4">
            {stories.slice(0, 5).map((story, index) => (
              <div
                key={story.slug}
                className={cn("relative aspect-[3/4] w-[20vw] max-w-44 overflow-hidden", index % 2 ? "translate-y-5" : "-translate-y-5", index > 2 && "hidden sm:block")}
              >
                <Image src={story.image} alt="" fill sizes="20vw" className="object-cover" />
              </div>
            ))}
          </div>
        ) : null}
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-ink via-ink/75 to-transparent" />

      <div className="pointer-events-none relative z-10 flex min-h-[680px] flex-col justify-between sm:min-h-[560px] lg:h-full lg:min-h-0">
        <div className="container-page flex justify-between pt-6 text-[11px] font-semibold tracking-[0.2em] text-paper/70 uppercase">
          <span data-hero-fade>Vasavi Shopping Mall</span>
          <span data-hero-fade className="hidden sm:inline">Godavarikhani · Telangana</span>
        </div>

        <div className="container-page grid gap-6 pb-10 sm:pb-12 lg:grid-cols-[1fr_auto_1fr] lg:items-end">
          <div className="pointer-events-auto max-w-xl">
            <p data-hero-fade className="eyebrow mb-3 text-accent">A saree style study</p>
            <h1 data-hero-title className="font-serif text-5xl leading-[0.9] tracking-tight text-paper sm:text-6xl lg:text-7xl">
              Elegance woven
              <br />
              in every thread.
            </h1>
            <p data-hero-fade className="mt-4 max-w-md text-sm leading-relaxed text-paper/75 sm:text-base">
              Explore saree styling through AI-generated editorial concepts. These images are inspiration only—not verified products, prices, or available stock.
            </p>
            <div data-hero-fade className="mt-6 flex flex-wrap gap-3">
              <Magnetic>
                <LinkButton href="#saree-stories" variant="inverse" size="lg">Explore the stories</LinkButton>
              </Magnetic>
              <Magnetic>
                <LinkButton href="https://www.instagram.com/vasavishoppingmallgdk/" variant="outline" size="lg" className="border-paper/60 text-paper hover:bg-paper hover:text-ink">
                  Visit Instagram
                </LinkButton>
              </Magnetic>
            </div>
          </div>

          <p data-hero-fade className="hidden items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-paper/60 uppercase lg:flex">
            <MoveHorizontal className="size-4" /> Drag to explore
          </p>

          <div className="hidden min-h-24 justify-end lg:flex">
            <div className={cn("w-64 border border-paper/20 bg-ink/70 p-4 backdrop-blur transition-all duration-500", active ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0")} aria-live="polite">
              {active && (
                <>
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-accent uppercase">Illustrative concept</p>
                  <p className="mt-1 font-serif text-xl">{active.title}</p>
                  <p className="mt-1 text-xs text-paper/65">Not an item for sale</p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      <a href="#saree-stories" aria-label="Scroll to saree stories" className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 animate-bounce text-paper/70 sm:block lg:hidden">
        <ArrowDown className="size-5" />
      </a>
    </section>
  );
}
