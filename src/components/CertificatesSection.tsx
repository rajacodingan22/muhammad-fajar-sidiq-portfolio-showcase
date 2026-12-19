import React, { useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, FileCheck2 } from 'lucide-react';
import certificatesBgImg from '../assets/images/certificates_bg_1796700043231.webp';
import { CERTIFICATES, type CertificateItem } from '../data/portfolioData';
import { getWindowItems, nextCarouselStart, prevCarouselStart } from '../utils/carousel';

interface CertificatesSectionProps {
  onSelectCertificate: (certificate: CertificateItem) => void;
  onViewAll: () => void;
}

export const CertificatesSection: React.FC<CertificatesSectionProps> = ({
  onSelectCertificate,
  onViewAll,
}) => {
  const [startIdx, setStartIdx] = useState(0);
  const visibleCertificates = getWindowItems(CERTIFICATES, startIdx, 5);

  return (
    <section id="certificates" className="relative overflow-hidden py-14 lg:py-18">
      {/* Subtle architectural glass archive backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={certificatesBgImg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-60 mix-blend-screen"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #060a16 0%, rgba(6,10,22,0.18) 26%, rgba(6,10,22,0.18) 74%, #060a16 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-editorial text-3xl lg:text-[34px] font-medium text-[#dfb97a]">
              Certificates &amp; Documentation
            </h2>
            <p className="mt-1.5 text-sm text-[#b9c0d1]">
              A collection of my certificates, awards, and MUN documentation.
            </p>
          </div>

          <button
            type="button"
            onClick={onViewAll}
            className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full border border-[#dfb97a]/45 bg-[#0c1428]/80 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#f3ead8] transition-all duration-200 hover:border-[#dfb97a] hover:bg-[#172344] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a]"
          >
            <span>View All ({CERTIFICATES.length})</span>
            <ArrowRight className="w-4 h-4 text-[#dfb97a]" />
          </button>
        </div>

        {/* Mobile Native Horizontal Swipe Track */}
        <div className="md:hidden">
          <div
            className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar"
            aria-label="Swipeable certificates gallery"
          >
            {CERTIFICATES.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => onSelectCertificate(cert)}
                aria-label={`Inspect certificate mobile: ${cert.title}`}
                className="group relative flex w-[78vw] max-w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-xl border border-[#dfb97a]/40 bg-[#0d152c] p-2.5 text-left shadow-[0_18px_40px_-16px_rgba(0,0,0,0.8)] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1d39d]"
              >
                <div className="relative aspect-[1.41/1] w-full overflow-hidden rounded-lg bg-[#0a1020]">
                  <img
                    src={cert.imageSrc}
                    alt={`${cert.title} — ${cert.issuer}`}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="mt-2.5 px-1 pb-0.5">
                  <p className="text-xs font-semibold leading-snug text-[#f3ece0] line-clamp-2">
                    {cert.title}
                  </p>
                  <p className="text-[11px] text-[#a7b1c7] truncate mt-1">
                    {cert.role} · <span className="tabular-nums text-[#dfb97a]">{cert.year}</span>
                  </p>
                </div>
              </button>
            ))}
          </div>
          <p className="mt-2 text-center text-[11px] text-[#98a3ba]">
            Swipe horizontally to view all {CERTIFICATES.length} certificates · Tap to inspect
          </p>
        </div>

        {/* Desktop 5-Frame Certificate Carousel */}
        <div className="hidden md:block">
          <div className="relative flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setStartIdx((prev) => prevCarouselStart(prev, CERTIFICATES.length, 5))}
              aria-label="Previous certificates"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dfb97a]/35 bg-[#0c1428]/85 text-[#dfb97a] hover:border-[#dfb97a] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="grid flex-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {visibleCertificates.map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => onSelectCertificate(cert)}
                  aria-label={`Inspect certificate: ${cert.title}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-[#dfb97a]/40 bg-[#0d152c] p-2.5 text-left shadow-[0_18px_40px_-16px_rgba(0,0,0,0.8)] transition-all duration-200 hover:-translate-y-1 hover:border-[#f1d39d] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1d39d]"
                >
                  {/* Certificate Image Container */}
                  <div className="relative aspect-[1.41/1] w-full overflow-hidden rounded-lg bg-[#0a1020]">
                    <img
                      src={cert.imageSrc}
                      alt={`${cert.title} — ${cert.issuer}`}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    {/* Subtle hover reveal bar */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#060a16]/90 via-[#060a16]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-2.5">
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#f5dfb3]">
                        <FileCheck2 className="w-3.5 h-3.5" />
                        Inspect Credential
                      </span>
                    </div>
                  </div>

                  {/* Clean 2-line caption underneath */}
                  <div className="mt-2.5 px-1 pb-0.5 flex-1 flex flex-col justify-between">
                    <p className="text-xs font-semibold leading-snug text-[#f3ece0] line-clamp-2">
                      {cert.title}
                    </p>
                    <p className="text-[11px] text-[#a7b1c7] truncate mt-1">
                      {cert.role} · <span className="tabular-nums text-[#dfb97a]">{cert.year}</span>
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setStartIdx((prev) => nextCarouselStart(prev, CERTIFICATES.length, 5))}
              aria-label="Next certificates"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dfb97a]/35 bg-[#0c1428]/85 text-[#dfb97a] hover:border-[#dfb97a] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Page-Grouped Pagination Dots */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <div className="flex items-center gap-2" role="tablist" aria-label="Certificate pages">
              {Array.from({ length: Math.ceil(CERTIFICATES.length / 5) }, (_, pageIdx) => {
                const pageStart = pageIdx * 5;
                const isActive = Math.floor(startIdx / 5) === pageIdx;
                return (
                  <button
                    key={pageIdx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show certificate page ${pageIdx + 1}`}
                    onClick={() => setStartIdx(pageStart)}
                    className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                      isActive ? 'w-6 bg-[#dfb97a]' : 'w-1.5 bg-[#dfb97a]/35 hover:bg-[#dfb97a]/65'
                    }`}
                  />
                );
              })}
            </div>
            <span className="text-[11px] text-[#9aa5bd] tabular-nums">
              {startIdx + 1}–{Math.min(startIdx + 5, CERTIFICATES.length)} of {CERTIFICATES.length}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
