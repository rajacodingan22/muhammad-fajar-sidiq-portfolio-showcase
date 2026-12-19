import React, { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, Globe2, Handshake, Lightbulb } from 'lucide-react';
import aboutWorldMapImg from '../assets/images/about_world_map_1796697927467.webp';
import { CORE_PILLARS, GALLERY_ITEMS, PROFILE } from '../data/portfolioData';
import { LaurelBranchLeft, LaurelBranchRight } from './LaurelEmblem';

interface AboutSectionProps {
  onWatchJourney: () => void;
  onLearnMore: () => void;
}

const PILLAR_ICONS = {
  globe: Globe2,
  handshake: Handshake,
  bulb: Lightbulb,
  book: BookOpen,
};

export const AboutSection: React.FC<AboutSectionProps> = ({ onWatchJourney, onLearnMore }) => {
  const [slideIdx, setSlideIdx] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % GALLERY_ITEMS.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = GALLERY_ITEMS[slideIdx];

  return (
    <section id="about" className="relative overflow-hidden py-16 lg:py-22">
      {/* Detailed dotted world map behind the right pillar column */}
      <div
        className="pointer-events-none absolute -right-12 -top-6 w-[680px] h-[380px] opacity-85 hidden md:block"
        style={{
          maskImage: 'radial-gradient(ellipse 68% 68% at 58% 48%, black 35%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse 68% 68% at 58% 48%, black 35%, transparent 78%)',
        }}
        aria-hidden="true"
      >
        <img
          src={aboutWorldMapImg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover mix-blend-screen"
        />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-12">
          {/* Column 1: Lush Gold Laurel-Framed Automatic MUN Slideshow */}
          <div className="lg:col-span-5 flex items-center justify-center">
            <div className="relative flex items-center justify-center w-full max-w-[490px] px-8 sm:px-14 py-3">
              <LaurelBranchLeft className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-24 h-[116%] sm:w-36" />

              <button
                type="button"
                onClick={onWatchJourney}
                aria-label="Open full MUN conference photo reel"
                className="group relative z-20 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#dfb97a]/55 bg-[#0d152b] shadow-[0_24px_55px_-14px_rgba(0,0,0,0.9)] transition-all duration-200 hover:border-[#f1d39d] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1d39d]"
              >
                {/* Automatic smooth horizontal slide track */}
                <div
                  className="flex h-full w-full transition-transform duration-700 ease-out"
                  style={{ transform: `translateX(-${slideIdx * 100}%)` }}
                >
                  {GALLERY_ITEMS.map((item) => {
                    const isComcecPlacard = item.id === 'gal-comcec-placard';
                    const isPortrait =
                      item.id === 'gal-irest-double-award' ||
                      item.id === 'gal-canadian-embassy-award' ||
                      item.id === 'gal-pakistani-embassy-token' ||
                      item.id === 'gal-amnesty-intern-2023';
                    return (
                      <div key={item.id} className="relative h-full w-full shrink-0 overflow-hidden">
                        <img
                          src={item.imageSrc}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className={`h-full w-full object-cover ${
                            isComcecPlacard
                              ? 'object-[50%_46%] scale-[1.24]'
                              : isPortrait
                              ? 'object-[50%_20%]'
                              : 'object-center'
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>

                {/* Readability scrim only along bottom caption bar */}
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(6,10,22,0.03) 45%, rgba(6,10,22,0.9) 100%)',
                  }}
                />

                {/* Bottom slide title & clean progress bar */}
                <div className="pointer-events-none absolute inset-x-3.5 sm:inset-x-4 bottom-2.5 sm:bottom-3 flex items-end justify-between gap-3">
                  <div className="min-w-0 text-left">
                    <p className="text-xs sm:text-sm font-medium text-[#f7f3eb] whitespace-nowrap">
                      Watch My Diplomacy and Career Journey
                    </p>
                    <p className="text-[10px] sm:text-[11px] text-[#e2c693] truncate">
                      {currentSlide.event}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1 shrink-0 pb-0.5" aria-hidden="true">
                    <span className="text-[10px] font-medium text-[#f1d39d] tabular-nums">
                      {slideIdx + 1} / {GALLERY_ITEMS.length}
                    </span>
                    <div className="h-1 w-14 overflow-hidden rounded-full bg-white/25">
                      <div
                        className="h-full rounded-full bg-[#dfb97a] transition-all duration-300"
                        style={{ width: `${((slideIdx + 1) / GALLERY_ITEMS.length) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              </button>

              <LaurelBranchRight className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 w-24 h-[116%] sm:w-36" />
            </div>
          </div>

          {/* Column 2: Editorial About Copy */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-4 mb-3">
              <span className="font-editorial text-xl text-[#dfb97a] whitespace-nowrap">
                About Me
              </span>
              <span
                className="h-[1px] flex-1 bg-gradient-to-r from-[#dfb97a]/55 to-transparent"
                aria-hidden="true"
              />
            </div>

            <h2 className="font-editorial text-3xl lg:text-[34px] font-medium leading-[1.16] text-[#f7f3eb] text-balance">
              {PROFILE.aboutHeading}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#b9c0d1]">
              {PROFILE.aboutBio}
            </p>

            <button
              type="button"
              onClick={onLearnMore}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#dfb97a]/45 bg-[#0d162c]/80 px-5 py-2.5 text-sm font-medium text-[#f5efe4] transition-all duration-200 hover:border-[#dfb97a] hover:bg-[#172344] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a]"
            >
              <span>Learn More</span>
              <ArrowRight className="w-4 h-4 text-[#dfb97a]" />
            </button>
          </div>

          {/* Column 3: 4 Diplomatic Pillars */}
          <div className="lg:col-span-3 space-y-5">
            {CORE_PILLARS.map((pillar) => {
              const Icon = PILLAR_ICONS[pillar.icon];
              return (
                <div key={pillar.id} className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#dfb97a]/35 bg-[#101933]/85 text-[#dfb97a] shadow-inner">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#f5efe4]">{pillar.title}</h3>
                    <p className="text-xs text-[#a2acc2] mt-0.5">{pillar.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
