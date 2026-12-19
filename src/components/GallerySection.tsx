import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Expand, MapPin } from 'lucide-react';
import galleryBgImg from '../assets/images/gallery_bg_1796700043896.webp';
import { GALLERY_ITEMS, type GalleryItem } from '../data/portfolioData';

interface GallerySectionProps {
  onSelectPhoto: (item: GalleryItem) => void;
}

const PORTRAIT_FOCUS_IDS = new Set([
  'gal-irest-double-award',
  'gal-canadian-embassy-award',
  'gal-pakistani-embassy-token',
  'gal-amnesty-intern-2023',
]);

export const GallerySection: React.FC<GallerySectionProps> = ({ onSelectPhoto }) => {
  const [showAll, setShowAll] = useState(false);
  const displayedItems = showAll ? GALLERY_ITEMS : GALLERY_ITEMS.slice(0, 7);

  return (
    <section id="gallery" className="relative overflow-hidden py-14 lg:py-18">
      {/* Grand diplomatic hall evening ambiance */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={galleryBgImg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-55 mix-blend-screen"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #060a16 0%, rgba(6,10,22,0.2) 26%, rgba(6,10,22,0.2) 74%, #060a16 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-editorial text-3xl lg:text-[34px] font-medium text-[#dfb97a]">
              Conference Gallery
            </h2>
            <p className="mt-1.5 text-sm text-[#b9c0d1]">
              Moments from embassy visits, Model OIC, IRESTMUN, and international sessions.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <p className="text-xs text-[#cbb082] tabular-nums whitespace-nowrap">
              {GALLERY_ITEMS.length} Verified Field Photographs
            </p>
            {GALLERY_ITEMS.length > 7 && (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                aria-expanded={showAll}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#dfb97a]/45 bg-[#0c1428]/80 px-4 py-2 text-xs font-medium text-[#f3ead8] hover:border-[#dfb97a] hover:bg-[#172344] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a]"
              >
                <span>{showAll ? 'Show Featured (7)' : `View All (${GALLERY_ITEMS.length})`}</span>
                {showAll ? (
                  <ChevronUp className="w-3.5 h-3.5 text-[#dfb97a]" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5 text-[#dfb97a]" />
                )}
              </button>
            )}
          </div>
        </div>

        {/* Balanced Bento-inspired Editorial Grid with zero empty cells */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {displayedItems.map((item, idx) => {
            const isHeroTile = idx === 0;
            const isBottomWideTile = idx === 5 || idx === 6;
            const isComcecPlacard = item.id === 'gal-comcec-placard';
            const hasPortraitFocus = PORTRAIT_FOCUS_IDS.has(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPhoto(item)}
                aria-label={`Open conference photo: ${item.title}`}
                className={`group relative overflow-hidden rounded-xl border border-[#dfb97a]/25 bg-[#0c1429] text-left transition-all duration-200 hover:border-[#dfb97a]/65 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a] ${
                  isHeroTile
                    ? 'col-span-2 lg:row-span-2 aspect-[16/10] lg:aspect-auto lg:min-h-[280px]'
                    : isBottomWideTile
                    ? 'col-span-1 lg:col-span-2 aspect-[4/3] lg:aspect-[16/9]'
                    : 'col-span-1 aspect-[4/3]'
                }`}
              >
                <img
                  src={item.imageSrc}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className={`h-full w-full object-cover transition-transform duration-300 ${
                    isComcecPlacard
                      ? 'object-[50%_46%] scale-[1.24] group-hover:scale-[1.28]'
                      : hasPortraitFocus
                      ? 'object-[50%_20%] group-hover:scale-[1.04]'
                      : 'object-center group-hover:scale-[1.04]'
                  }`}
                />
                {/* Scrim for high contrast captions */}
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, rgba(6,10,22,0.04) 28%, rgba(6,10,22,0.92) 100%)',
                  }}
                />
                <span className="hidden sm:flex absolute right-3 top-3 h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-[#060a16]/65 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Expand className="w-3.5 h-3.5" />
                </span>
                <div className="absolute inset-x-2.5 sm:inset-x-4 bottom-2.5 sm:bottom-3.5">
                  <p className="text-[10px] sm:text-[11px] font-medium text-[#e5c489] flex items-center gap-1 truncate">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="truncate">
                      {item.event}
                      <span className="hidden sm:inline"> · {item.date}</span>
                    </span>
                  </p>
                  <h3 className="mt-0.5 text-xs sm:text-sm font-semibold leading-snug text-[#f8f4ec] line-clamp-2">
                    {item.title}
                  </h3>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
