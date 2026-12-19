import React from 'react';
import { ArrowRight, Download } from 'lucide-react';
import heroEarthGlobeImg from '../assets/images/hero_earth_globe_1796697926693.webp';
import orbitalGoldImg from '../assets/images/orbital_gold_atmosphere_1796697928431.webp';
import { PROFILE } from '../data/portfolioData';
import { HeroCollageBackground } from './HeroCollageBackground';

interface HeroSectionProps {
  onExploreJourney: () => void;
  onDownloadCV: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreJourney,
  onDownloadCV,
}) => {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-24"
    >
      {/* Continuously moving 3D floating photo collage backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <HeroCollageBackground />

        {/* Directional dark-navy left contrast gradient so typography remains crisp while right-half photo wall stays unobstructed */}
        <div
          className="absolute inset-0 hidden lg:block"
          style={{
            background:
              'linear-gradient(94deg, #060a16 0%, rgba(6,10,22,0.94) 28%, rgba(6,10,22,0.62) 39%, rgba(6,10,22,0.12) 48%, rgba(6,10,22,0) 58%)',
          }}
        />

        {/* Mobile/tablet localized center contrast halo keeping headline/body crisp while perimeter collage photos stay vivid */}
        <div
          className="absolute inset-0 lg:hidden"
          style={{
            background:
              'radial-gradient(ellipse 88% 46% at 42% 43%, rgba(6,10,22,0.86) 0%, rgba(6,10,22,0.62) 52%, rgba(6,10,22,0.14) 100%)',
          }}
        />

        {/* Soft bottom transition into About section */}
        <div
          className="absolute inset-x-0 bottom-0 h-20 sm:h-24"
          style={{
            background: 'linear-gradient(180deg, rgba(6,10,22,0) 0%, #060a16 100%)',
          }}
        />
      </div>

      {/* Upper-left Luminous Wireframe Earth Globe peeking from top-left edge */}
      <div
        className="pointer-events-none absolute -left-48 -top-24 w-[380px] h-[380px] sm:-left-40 sm:-top-28 sm:w-[600px] sm:h-[600px] opacity-30 sm:opacity-48 mix-blend-screen"
        style={{
          maskImage: 'radial-gradient(circle at 46% 48%, black 34%, transparent 70%)',
          WebkitMaskImage: 'radial-gradient(circle at 46% 48%, black 34%, transparent 70%)',
        }}
        aria-hidden="true"
      >
        <img
          src={heroEarthGlobeImg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover brightness-100 contrast-115 scale-[1.08]"
        />
      </div>

      {/* Desktop soft dark halo behind headline & kicker so globe continents never reduce text contrast */}
      <div
        className="pointer-events-none absolute inset-0 hidden lg:block"
        style={{
          background:
            'radial-gradient(ellipse 56% 62% at 26% 42%, rgba(6,10,22,0.84) 0%, rgba(6,10,22,0.38) 58%, rgba(6,10,22,0) 84%)',
        }}
        aria-hidden="true"
      />

      {/* Sweeping champagne-gold orbital light ribbon & warm atmospheric particles along hero transition */}
      <div
        className="pointer-events-none absolute -top-8 left-[6%] sm:left-[26%] w-[440px] sm:w-[760px] h-[520px] sm:h-[640px] opacity-55 sm:opacity-72 mix-blend-screen"
        style={{
          maskImage: 'radial-gradient(ellipse 68% 68% at 50% 50%, black 22%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(ellipse 68% 68% at 50% 50%, black 22%, transparent 72%)',
        }}
        aria-hidden="true"
      >
        <img
          src={orbitalGoldImg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover -rotate-[12deg] brightness-110 contrast-125"
        />
      </div>

      {/* Warm golden spotlight accent right behind the diplomatic photo stream */}
      <div
        className="pointer-events-none absolute right-[4%] sm:right-[8%] top-[12%] sm:top-[10%] w-[280px] sm:w-[440px] h-[280px] sm:h-[440px] rounded-full opacity-25 sm:opacity-35 blur-3xl"
        style={{
          background: 'radial-gradient(circle, rgba(229,189,118,0.45) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Main foreground container */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-6 lg:px-10">
        <div className="max-w-[680px]">
          {/* Kicker with subtle hairline */}
          <div className="mb-4 flex items-center gap-2.5 sm:gap-3">
            <span className="h-[1px] w-5 sm:w-7 shrink-0 bg-[#dfb97a]/75" aria-hidden="true" />
            <p className="text-[10px] sm:text-xs font-medium tracking-[0.14em] sm:tracking-[0.22em] text-[#dfc28d] uppercase whitespace-nowrap drop-shadow-[0_1px_10px_rgba(6,10,22,0.95)]">
              {PROFILE.kicker}
            </p>
          </div>

          {/* Primary Display Title */}
          <h1 className="font-editorial text-[40px] sm:text-5xl lg:text-[60px] font-medium leading-[1.06] tracking-tight text-balance drop-shadow-[0_4px_24px_rgba(6,10,22,0.9)]">
            <span className="text-[#f8f4ec]">{PROFILE.firstName} </span>
            <span className="gold-gradient-text">{PROFILE.lastName}</span>
          </h1>

          {/* Italic Subtitle */}
          <p className="font-editorial italic text-lg sm:text-2xl lg:text-[26px] text-[#f2eadb] mt-3 drop-shadow-[0_2px_16px_rgba(6,10,22,0.85)]">
            {PROFILE.subtitle}
          </p>

          {/* Lead copy */}
          <p className="mt-4 sm:mt-5 max-w-[490px] text-sm sm:text-[15px] leading-relaxed text-[#c6cddc] drop-shadow-[0_2px_14px_rgba(6,10,22,0.9)]">
            {PROFILE.heroDescription}
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onExploreJourney}
              className="gold-btn inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold shadow-[0_10px_28px_-6px_rgba(223,185,122,0.45)] transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f3d7a3]"
            >
              <span>Explore My Journey</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onDownloadCV}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full border border-[#dfb97a]/55 bg-[#091124]/85 backdrop-blur-sm px-6 py-3 text-sm font-medium text-[#f5ede0] transition-all duration-200 hover:border-[#dfb97a] hover:bg-[#141f3d] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a]"
            >
              <span>Download CV</span>
              <Download className="w-4 h-4 text-[#dfb97a]" />
            </button>
          </div>
        </div>
      </div>

      {/* Subtle golden horizon rim closing the Hero bottom */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[1px]"
        style={{
          background:
            'linear-gradient(90deg, transparent 5%, rgba(223,185,122,0.42) 48%, rgba(223,185,122,0.22) 78%, transparent 96%)',
        }}
        aria-hidden="true"
      />
    </section>
  );
};
