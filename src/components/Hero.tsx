"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Factory, Zap, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { defaultHomeContent, type HomeContent } from "@/lib/home-content";
import { safeHref, safeId } from "@/lib/buttons";

const statIcons = [Zap, Users, Factory];

function Counter({ end, duration = 2000 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);

  return <>{count}</>;
}

// The original banner is an 824 KB PNG photo (and is what the saved admin content points to);
// serve the same picture as a ~250 KB WebP, since images are no longer optimized by Vercel.
const optimizedHeroSrc = (src: string) => (src === "/Amco-Banner.png" ? "/Amco-Banner.webp" : src);

export function Hero({ content = defaultHomeContent.hero }: { content?: HomeContent["hero"] }) {
  // Background photo (editable in the admin). Only site paths are rendered; anything else would break next/image.
  const background = content.background.src.startsWith("/") ? content.background : defaultHomeContent.hero.background;
  const heroImage = background.src ? { imageUrl: optimizedHeroSrc(background.src), description: background.alt, imageHint: background.hint } : null;

  return (
    <section className="relative min-h-[100svh] md:h-[850px] flex items-center pt-24 md:pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-white/95 via-white/70 md:via-white/60 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-3xl animate-fade-in opacity-0" style={{ animationDelay: '0.2s' }}>
          <div className="inline-flex items-center gap-2 bg-secondary/10 border border-secondary/20 text-secondary px-4 py-2 rounded-full mb-6 md:mb-8">
            <ShieldCheck className="size-5 md:size-[18px]" />
            <span className="text-[10px] md:text-xs font-bold tracking-[0.1em] uppercase">{content.badge}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-[65px] font-bold text-primary leading-[1.1] md:leading-[1.05] mb-6 md:mb-8">
            {content.titleLine1} <br className="hidden md:block" /> {content.titleLine2} <br className="hidden md:block" /> <span className="text-secondary">{content.titleHighlight}</span>
          </h1>
          
          <div className="text-base md:text-xl text-[#000000] mb-4 md:text-lg lg:text-xl md:mb-8 max-w-2xl leading-relaxed whitespace-pre-line">
            {content.subtitle}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-4 md:mb-4">
            <Button variant="secondary" size="lg" className="h-12 md:h-14 px-8 md:px-10 text-base md:text-lg rounded-xl font-bold" asChild>
              <Link href={safeHref(content.primaryButton.href, "#products")} id={safeId(content.primaryButton.id)}>
                {content.primaryButton.label} <ArrowRight className="size-6 ml-2" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="h-12 md:h-14 px-8 md:px-10 text-base md:text-lg bg-white border-none text-primary hover:bg-white hover:text-secondary hover:shadow-lg transition-all rounded-xl font-bold shadow-sm" asChild>
              <Link href={safeHref(content.secondaryButton.href, "#about")} id={safeId(content.secondaryButton.id)}>{content.secondaryButton.label}</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 pt-8 md:pt-12 pb-12 md:pb-0 border-t border-black/5">
            {content.stats.map((item, i) => ({ ...item, icon: statIcons[i % statIcons.length] })).map((stat, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center text-secondary">
                  <stat.icon className="size-11 md:size-9" />
                </div>
                <div className="flex flex-col">
                  <span className="text-primary font-bold text-2xl md:text-3xl leading-none mb-1">
                    <Counter end={stat.end} />+
                  </span>
                  <p className="text-[#000000] text-xs md:text-sm font-medium">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
