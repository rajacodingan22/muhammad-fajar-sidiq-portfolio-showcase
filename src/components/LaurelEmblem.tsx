import React from 'react';
import diplomaticCrestImg from '../assets/images/diplomatic_gold_crest_1796700043653.webp';
import laurelWingImg from '../assets/images/laurel_wing_gold_1796700043519.webp';

interface EmblemProps {
  className?: string;
}

export const DiplomaticEmblem: React.FC<EmblemProps> = ({ className = 'w-10 h-10' }) => (
  <div
    className={`relative overflow-hidden rounded-full ${className}`}
    style={{
      maskImage: 'radial-gradient(circle at center, black 55%, transparent 74%)',
      WebkitMaskImage: 'radial-gradient(circle at center, black 55%, transparent 74%)',
    }}
    aria-hidden="true"
  >
    <img
      src={diplomaticCrestImg}
      alt=""
      referrerPolicy="no-referrer"
      className="h-full w-full object-cover scale-[1.22] mix-blend-screen brightness-[0.82] contrast-[1.45]"
    />
  </div>
);

export const LaurelBranchLeft: React.FC<{ className?: string }> = ({ className = '' }) => (
  <img
    src={laurelWingImg}
    alt=""
    aria-hidden="true"
    referrerPolicy="no-referrer"
    className={`pointer-events-none select-none object-contain object-left mix-blend-screen brightness-[0.58] contrast-[2.15] saturate-[1.15] ${className}`}
  />
);

export const LaurelBranchRight: React.FC<{ className?: string }> = ({ className = '' }) => (
  <img
    src={laurelWingImg}
    alt=""
    aria-hidden="true"
    referrerPolicy="no-referrer"
    className={`pointer-events-none select-none object-contain object-left mix-blend-screen brightness-[0.58] contrast-[2.15] saturate-[1.15] -scale-x-100 ${className}`}
  />
);
