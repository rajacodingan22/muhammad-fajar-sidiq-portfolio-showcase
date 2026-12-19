import React, { useState } from 'react';
import { ArrowRight, Award, ChevronLeft, ChevronRight, Medal, Star, Trophy } from 'lucide-react';
import achievementsBgImg from '../assets/images/achievements_bg_1796700042499.webp';
import { ACHIEVEMENTS, type AchievementItem } from '../data/portfolioData';
import { getWindowItems, nextCarouselStart, prevCarouselStart } from '../utils/carousel';

interface AchievementsSectionProps {
  onSelectAchievement: (achievement: AchievementItem) => void;
  onViewAll: () => void;
}

const ACHIEVEMENT_ICONS = {
  laurel: Award,
  trophy: Trophy,
  star: Star,
  medal: Medal,
};

export const AchievementsSection: React.FC<AchievementsSectionProps> = ({
  onSelectAchievement,
  onViewAll,
}) => {
  const [startIdx, setStartIdx] = useState(0);
  const visibleItems = getWindowItems(ACHIEVEMENTS, startIdx, 5);

  return (
    <section id="achievements" className="relative overflow-hidden py-14 lg:py-18 border-t border-[#dfb97a]/10">
      {/* Subtle dark assembly rotunda & bokeh background */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={achievementsBgImg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-65 mix-blend-screen"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #060a16 0%, rgba(6,10,22,0.16) 28%, rgba(6,10,22,0.16) 72%, #060a16 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Left intro block */}
          <div className="lg:col-span-3">
            <h2 className="font-editorial text-3xl lg:text-[34px] font-medium text-[#dfb97a]">
              Achievements
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#b9c0d1] max-w-[260px]">
              A journey of dedication and impact. Tap any honor to inspect its certificate.
            </p>
            <button
              type="button"
              onClick={onViewAll}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#dfb97a]/45 bg-[#0c1428]/80 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#f3ead8] transition-all duration-200 hover:border-[#dfb97a] hover:bg-[#172344] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a]"
            >
              <span>View All Achievements</span>
              <ArrowRight className="w-4 h-4 text-[#dfb97a]" />
            </button>
          </div>

          {/* Right carousel: native horizontal touch swipe on mobile, 5-up controlled carousel on desktop */}
          <div className="lg:col-span-9 min-w-0">
            {/* Mobile Horizontal Touch Swipe Track */}
            <div className="md:hidden">
              <div
                className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar"
                aria-label="Swipeable achievements list"
              >
                {ACHIEVEMENTS.map((item) => {
                  const Icon = ACHIEVEMENT_ICONS[item.icon];
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => onSelectAchievement(item)}
                      className="luxury-card group flex w-[62vw] max-w-[230px] shrink-0 snap-start flex-col items-center justify-between rounded-xl px-4 py-5 text-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a]"
                    >
                      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#dfb97a]/35 bg-[#121c38]/90 text-[#dfb97a]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3 className="text-sm font-semibold leading-snug text-[#f6f1e6]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#b5bfd3]">{item.event}</p>
                      <p className="mt-1.5 text-xs font-medium text-[#dfb97a] tabular-nums">
                        {item.year} · Tap to view
                      </p>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-center text-[11px] text-[#98a3ba]">
                Swipe horizontally to browse all {ACHIEVEMENTS.length} honors
              </p>
            </div>

            {/* Desktop 5-Card Interactive Carousel */}
            <div className="hidden md:block">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setStartIdx((prev) => prevCarouselStart(prev, ACHIEVEMENTS.length, 5))}
                  aria-label="Previous achievements"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#dfb97a]/25 bg-[#0c1428]/70 text-[#dfb97a] hover:border-[#dfb97a] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a]"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <div className="grid flex-1 md:grid-cols-3 xl:grid-cols-5 gap-3.5">
                  {visibleItems.map((item) => {
                    const Icon = ACHIEVEMENT_ICONS[item.icon];
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => onSelectAchievement(item)}
                        className="luxury-card group flex h-full flex-col items-center justify-between rounded-xl px-4 py-5 text-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a]"
                      >
                        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#dfb97a]/35 bg-[#121c38]/90 text-[#dfb97a] group-hover:scale-105 transition-transform duration-200">
                          <Icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-sm font-semibold leading-snug text-[#f6f1e6]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs text-[#b5bfd3]">{item.event}</p>
                        <p className="mt-1 text-xs font-medium text-[#dfb97a] tabular-nums">
                          {item.year}
                        </p>
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setStartIdx((prev) => nextCarouselStart(prev, ACHIEVEMENTS.length, 5))}
                  aria-label="Next achievements"
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#dfb97a]/25 bg-[#0c1428]/70 text-[#dfb97a] hover:border-[#dfb97a] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a]"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Desktop Pagination Dots */}
              <div className="mt-5 flex items-center justify-center gap-2" role="tablist" aria-label="Achievement pages">
                {ACHIEVEMENTS.map((item, idx) => {
                  const isActive = idx === startIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`Show achievements starting from ${item.title}`}
                      onClick={() => setStartIdx(idx)}
                      className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                        isActive ? 'w-6 bg-[#dfb97a]' : 'w-1.5 bg-[#dfb97a]/35 hover:bg-[#dfb97a]/65'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
