import React from 'react';
import { Instagram, Linkedin, Mail } from 'lucide-react';
import { DiplomaticEmblem } from './LaurelEmblem';
import { PROFILE } from '../data/portfolioData';

interface FooterProps {
  onNavigate: (id: string) => void;
  onOpenConnect: () => void;
}

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
];

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenConnect }) => {
  return (
    <footer className="relative z-10 border-t border-[#dfb97a]/15 bg-[#050812]/95">
      <div className="mx-auto max-w-[1320px] px-6 py-10 lg:px-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          {/* Brand */}
          <div className="flex items-center gap-3.5">
            <DiplomaticEmblem className="w-11 h-11 shrink-0" />
            <div>
              <p className="font-editorial text-lg font-medium text-[#f7f3eb]">
                {PROFILE.fullName}
              </p>
              <p className="text-xs text-[#9ea8bf] mt-0.5">{PROFILE.tagline}</p>
            </div>
          </div>

          {/* Footer Links */}
          <nav
            className="grid grid-cols-3 gap-x-8 gap-y-3 w-full sm:w-auto sm:flex sm:flex-wrap sm:items-center md:gap-6"
            aria-label="Footer navigation"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(link.id);
                }}
                className="text-xs sm:text-sm text-[#c6cddc] hover:text-[#f1d39d] transition-colors whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action / Contact Icons: Email, Instagram, LinkedIn only */}
          <div className="flex items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label={`Email ${PROFILE.fullName}`}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfb97a]/25 bg-[#0c1326] text-[#dfb97a] hover:border-[#dfb97a] hover:bg-[#162140] transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${PROFILE.instagramHandle}`}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfb97a]/25 bg-[#0c1326] text-[#dfb97a] hover:border-[#dfb97a] hover:bg-[#162140] transition-colors"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`LinkedIn ${PROFILE.fullName}`}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#dfb97a]/25 bg-[#0c1326] text-[#dfb97a] hover:border-[#dfb97a] hover:bg-[#162140] transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Legal & Motto Row */}
        <div className="mt-8 pt-6 border-t border-[#dfb97a]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8f99b2]">
          <p>© 2026 {PROFILE.fullName}. All rights reserved.</p>
          <p className="text-[#c2b293]">Dream. Negotiate. Create a Better Tomorrow.</p>
        </div>
      </div>
    </footer>
  );
};
