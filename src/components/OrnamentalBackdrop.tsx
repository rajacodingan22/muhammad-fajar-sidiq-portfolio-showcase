import React from 'react';
import orbitalGoldImg from '../assets/images/orbital_gold_atmosphere_1796697928431.webp';

export const OrnamentalBackdrop: React.FC = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Subtle top radial navy glow */}
      <div
        className="absolute -top-40 left-1/4 w-[900px] h-[520px] rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(219, 179, 112, 0.16) 0%, rgba(19, 34, 74, 0.3) 45%, transparent 75%)',
        }}
      />

      {/* Single graceful sweeping gold light arc positioned at the Hero-to-About horizon */}
      <div
        className="absolute left-1/2 -translate-x-1/2 top-[395px] sm:top-[445px] w-[1100px] sm:w-[1520px] h-[300px] sm:h-[360px] flex items-center justify-center opacity-50"
        style={{
          maskImage: 'radial-gradient(ellipse 64% 58% at 50% 50%, black 22%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(ellipse 64% 58% at 50% 50%, black 22%, transparent 72%)',
        }}
      >
        <img
          src={orbitalGoldImg}
          alt=""
          referrerPolicy="no-referrer"
          className="w-[460px] h-[1520px] object-cover mix-blend-screen -rotate-[84deg]"
        />
      </div>
    </div>
  );
};
