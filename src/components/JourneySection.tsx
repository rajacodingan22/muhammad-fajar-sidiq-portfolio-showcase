import React from 'react';
import { ArrowRight, Globe2, Sprout, Trophy, Users } from 'lucide-react';
import journeyUnSkylineImg from '../assets/images/journey_un_skyline_1796697928187.webp';
import { JOURNEY_MILESTONES } from '../data/portfolioData';

interface JourneySectionProps {
  onViewFullJourney: () => void;
}

const MILESTONE_ICONS = {
  sprout: Sprout,
  users: Users,
  trophy: Trophy,
  globe: Globe2,
};

export const JourneySection: React.FC<JourneySectionProps> = ({ onViewFullJourney }) => {
  return (
    <section id="journey" className="relative overflow-hidden py-16 lg:py-24 border-t border-[#dfb97a]/10">
      {/* Twilight diplomatic sunset sky & UN Secretariat + flags avenue image matching reference */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <img
          src={journeyUnSkylineImg}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[78%_68%] opacity-75"
        />
        {/* Left & top deep midnight navy readability scrim so text contrast stays high */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #060a16 0%, rgba(6,10,22,0.92) 28%, rgba(6,10,22,0.58) 62%, rgba(6,10,22,0.28) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #060a16 0%, rgba(6,10,22,0.35) 28%, rgba(6,10,22,0.22) 72%, #060a16 100%)',
          }}
        />
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background: 'rgba(6, 10, 22, 0.42)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          {/* Left column */}
          <div className="lg:col-span-3">
            <h2 className="font-editorial text-3xl lg:text-[34px] font-medium text-[#dfb97a]">
              My MUN Journey
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#b9c0d1] max-w-[250px]">
              From a curious student to an international delegate, club president, and global educator.
            </p>
            <button
              type="button"
              onClick={onViewFullJourney}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#dfb97a]/45 bg-[#0c1428]/80 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#f3ead8] transition-all duration-200 hover:border-[#dfb97a] hover:bg-[#172344] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a]"
            >
              <span>View Full Journey</span>
              <ArrowRight className="w-4 h-4 text-[#dfb97a]" />
            </button>
          </div>

          {/* Right horizontal connected timeline */}
          <div className="lg:col-span-9 relative">
            {/* Connecting horizontal golden line on desktop */}
            <div
              className="hidden md:block absolute top-6 left-[12%] right-[12%] h-[1px] bg-gradient-to-r from-[#dfb97a]/15 via-[#dfb97a]/55 to-[#dfb97a]/15"
              aria-hidden="true"
            />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 relative z-10">
              {JOURNEY_MILESTONES.map((step) => {
                const Icon = MILESTONE_ICONS[step.icon];
                return (
                  <div key={step.id} className="flex flex-col items-center text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#dfb97a]/50 bg-[#0d152c] text-[#f1d39d] shadow-[0_0_24px_rgba(223,185,122,0.2)]">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="mt-4 text-sm font-semibold text-[#f7f3eb]">
                      {step.title}
                    </h3>
                    <p className="text-xs font-medium text-[#dfb97a] tabular-nums mt-0.5">
                      {step.period}
                    </p>
                    <p className="mt-1.5 text-xs text-[#aeb8ce] leading-relaxed max-w-[200px]">
                      {step.subtitle}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
