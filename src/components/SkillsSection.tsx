import React, { useState } from 'react';
import {
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Globe,
  Languages,
  Lightbulb,
  Mic,
  Users,
} from 'lucide-react';
import skillsSpaceEarthImg from '../assets/images/skills_space_earth_1796697927259.webp';
import { SKILLS, type SkillItem } from '../data/portfolioData';
import { nextCarouselStart, prevCarouselStart, getWindowItems } from '../utils/carousel';

const SKILL_ICONS = {
  globe: Globe,
  mic: Mic,
  users: Users,
  chart: BarChart3,
  languages: Languages,
  bulb: Lightbulb,
};

export const SkillsSection: React.FC = () => {
  const [startIdx, setStartIdx] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const visibleSkills = getWindowItems(SKILLS, startIdx, 6);

  return (
    <section id="skills" className="relative py-14 lg:py-20">
      {/* Photorealistic Earth horizon from space on the right side matching reference */}
      <div
        className="pointer-events-none absolute -right-24 top-24 w-[400px] h-[225px] opacity-45 sm:-right-8 sm:-top-20 sm:w-[780px] sm:h-[440px] sm:opacity-90"
        style={{
          maskImage: 'radial-gradient(ellipse 66% 74% at 72% 52%, black 42%, transparent 82%)',
          WebkitMaskImage: 'radial-gradient(ellipse 66% 74% at 72% 52%, black 42%, transparent 82%)',
        }}
        aria-hidden="true"
      >
        <img
          src={skillsSpaceEarthImg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover mix-blend-screen"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 lg:px-10">
        {/* Centered Header with flanking gold rules */}
        <div className="text-center max-w-2xl mx-auto mb-9">
          <div className="flex items-center justify-center gap-3 sm:gap-5">
            <span
              className="h-[1px] w-12 sm:w-40 bg-gradient-to-l from-[#dfb97a]/55 to-transparent"
              aria-hidden="true"
            />
            <h2 className="font-editorial text-3xl sm:text-[34px] font-medium text-[#dfb97a] whitespace-nowrap">
              My Skills
            </h2>
            <span
              className="h-[1px] w-12 sm:w-40 bg-gradient-to-r from-[#dfb97a]/55 to-transparent"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 mx-auto max-w-[300px] sm:max-w-xl text-sm text-[#b9c0d1] text-balance">
            A diverse set of skills to contribute in the global arena.{' '}
            <span className="text-[#dfb97a]">Select any card to view applied evidence.</span>
          </p>
        </div>

        {/* 6-Card Grid (shows carousel controls only when more than 6 skills exist) */}
        <div className="relative flex items-center gap-3">
          {SKILLS.length > 6 && (
            <button
              type="button"
              onClick={() => setStartIdx((prev) => prevCarouselStart(prev, SKILLS.length, 6))}
              aria-label="Previous skills"
              className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#dfb97a]/75 hover:bg-[#dfb97a]/10 hover:text-[#f3d7a3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}

          <div className="grid flex-1 grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
            {visibleSkills.map((skill) => {
              const Icon = SKILL_ICONS[skill.icon];
              const isSelected = selectedSkill?.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  onClick={() =>
                    setSelectedSkill((prev) => (prev?.id === skill.id ? null : skill))
                  }
                  aria-expanded={isSelected}
                  className={`luxury-card group flex min-h-[146px] sm:min-h-[156px] flex-col items-center justify-between rounded-xl px-3.5 sm:px-4 py-4 sm:py-5 text-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a] ${
                    isSelected ? 'border-[#dfb97a] bg-[#131e3c]' : ''
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div className="mb-3 flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#dfb97a]/35 bg-[#121c38]/90 text-[#dfb97a] transition-transform duration-200 group-hover:scale-105">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs sm:text-[13px] font-medium leading-snug text-[#f2ece0]">
                      {skill.title}
                    </span>
                  </div>
                  <span
                    className={`mt-2 text-[11px] font-medium transition-colors ${
                      isSelected ? 'text-[#f1d39d]' : 'text-[#8e9ab4] group-hover:text-[#dfb97a]'
                    }`}
                  >
                    {isSelected ? 'Evidence open' : 'View evidence'}
                  </span>
                </button>
              );
            })}
          </div>

          {SKILLS.length > 6 && (
            <button
              type="button"
              onClick={() => setStartIdx((prev) => nextCarouselStart(prev, SKILLS.length, 6))}
              aria-label="Next skills"
              className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[#dfb97a]/75 hover:bg-[#dfb97a]/10 hover:text-[#f3d7a3] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Inline Skill Evidence Bar when a skill is clicked */}
        {selectedSkill && (
          <div className="mt-5 mx-auto max-w-3xl rounded-xl border border-[#dfb97a]/35 bg-[#0c1429]/90 px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-[#f1d39d]">{selectedSkill.title}</p>
              <p className="text-xs sm:text-sm text-[#cbd2e1] mt-1">{selectedSkill.summary}</p>
              <p className="text-xs text-[#9fa9c0] mt-1">{selectedSkill.evidence}</p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedSkill(null)}
              className="self-start sm:self-center text-xs text-[#dfb97a] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
