import React, { useState } from 'react';
import { Briefcase, ChevronDown, ChevronUp, FileText } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';

interface ExperienceSectionProps {
  onOpenCv: () => void;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ onOpenCv }) => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="relative py-14 lg:py-20 border-t border-[#dfb97a]/10">
      <div className="relative z-10 mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-9">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] text-[#dfb97a] uppercase mb-2">
              Teaching · Diplomacy · Organizing
            </p>
            <h2 className="font-editorial text-3xl lg:text-[34px] font-medium text-[#f7f3eb]">
              Professional Experience
            </h2>
            <p className="mt-1.5 text-sm text-[#b9c0d1] max-w-xl">
              Educator, club founder, and international community organizer across schools, NGOs, and MUN forums.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCv}
            className="self-start sm:self-auto inline-flex items-center gap-2 rounded-full border border-[#dfb97a]/45 bg-[#0c1428]/85 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#f3ead8] transition-all duration-200 hover:border-[#dfb97a] hover:bg-[#172344] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a]"
          >
            <FileText className="w-4 h-4 text-[#dfb97a]" />
            <span>View Full CV</span>
          </button>
        </div>

        {/* 2-Column Editorial Experience Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {EXPERIENCE_ITEMS.map((exp) => {
            const isExpanded = Boolean(expandedIds[exp.id]);
            const visibleBullets = isExpanded ? exp.bullets : exp.bullets.slice(0, 2);
            const hasMore = exp.bullets.length > 2;

            return (
              <article
                key={exp.id}
                className="luxury-card rounded-xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-200"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dfb97a]/35 bg-[#121c38] text-[#dfb97a]">
                        <Briefcase className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold text-[#f7f3eb] leading-snug">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-xs text-[#b9c0d1]">
                          <span className="font-medium text-[#dfb97a]">{exp.organization}</span>
                          <span className="mx-1.5 text-[#66718a]" aria-hidden="true">·</span>
                          <span className="tabular-nums text-[#aeb8ce]">{exp.period}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2 text-xs sm:text-[13px] leading-relaxed text-[#c6cddc]">
                    {visibleBullets.map((bullet, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1 w-1 rounded-full bg-[#dfb97a] shrink-0" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {hasMore && (
                  <div className="mt-4 pt-3 border-t border-[#dfb97a]/12 flex items-center justify-between">
                    <span className="text-[11px] text-[#8d98b0] tabular-nums">
                      {exp.bullets.length} responsibilities
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleExpand(exp.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#dfb97a] hover:text-[#f3d7a3] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a] rounded"
                    >
                      <span>{isExpanded ? 'Show less' : `Show all (${exp.bullets.length})`}</span>
                      {isExpanded ? (
                        <ChevronUp className="w-3.5 h-3.5" />
                      ) : (
                        <ChevronDown className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
