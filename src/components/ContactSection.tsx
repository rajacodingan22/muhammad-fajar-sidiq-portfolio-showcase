import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  ExternalLink,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { copyTextToClipboard } from '../utils/clipboard';

interface ContactSectionProps {
  onOpenConnect: () => void;
  onOpenCv: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  onOpenConnect,
  onOpenCv,
}) => {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (text: string, field: 'email' | 'phone') => {
    await copyTextToClipboard(text);
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 2200);
  };

  return (
    <section
      id="contact"
      className="relative py-14 lg:py-20 border-t border-[#dfb97a]/12"
    >
      <div className="relative z-10 mx-auto max-w-[1320px] px-6 lg:px-10">
        <div className="luxury-card rounded-2xl p-6 sm:p-9 lg:p-11">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Editorial Invitation */}
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-[0.18em] text-[#dfb97a] uppercase mb-2">
                Invitations · Academic Collaboration · Lexora Academy
              </p>
              <h2 className="font-editorial text-3xl lg:text-[36px] font-medium leading-[1.14] text-[#f7f3eb] text-balance">
                Ready for Diplomatic &amp; Educational Collaboration.
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-[#b9c0d1] max-w-xl">
                Available for Model United Nations chairing, keynote mentoring, English &amp; Diplomacy teaching programs, and curriculum partnerships.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={onOpenConnect}
                  className="gold-btn inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f3d7a3]"
                >
                  <span>Send Diplomatic Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#dfb97a]/45 bg-[#0c1428]/85 px-6 py-3 text-sm font-medium text-[#f5efe4] hover:border-[#dfb97a] hover:bg-[#172344] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#dfb97a]"
                >
                  <Download className="w-4 h-4 text-[#dfb97a]" />
                  <span>Preview &amp; Download CV</span>
                </button>
              </div>
            </div>

            {/* Right Direct Channels (Email, Phone/WhatsApp, Instagram, LinkedIn only) */}
            <div className="lg:col-span-6 space-y-3.5">
              {/* Email Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#dfb97a]/22 bg-[#091024]/90 px-4 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#dfb97a]/35 bg-[#121c38] text-[#dfb97a]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#9ca7bf]">Direct Email</p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="block text-sm font-medium text-[#f7f3eb] hover:text-[#f1d39d] truncate"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  aria-label="Copy direct email"
                  className="self-start sm:self-center inline-flex items-center gap-1.5 rounded-full border border-[#dfb97a]/40 px-3.5 py-1.5 text-xs font-medium text-[#f1d39d] hover:bg-[#dfb97a]/15 shrink-0 whitespace-nowrap cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {/* Phone & WhatsApp Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#dfb97a]/22 bg-[#091024]/90 px-4 py-3.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#dfb97a]/35 bg-[#121c38] text-[#dfb97a]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-[#9ca7bf]">
                      Phone / WhatsApp · {PROFILE.location}
                    </p>
                    <a
                      href={`tel:${PROFILE.phone.replace(/[^+\d]/g, '')}`}
                      className="text-sm font-medium text-[#f7f3eb] hover:text-[#f1d39d] tabular-nums"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                  <a
                    href={`https://wa.me/${PROFILE.phone.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#dfb97a]/40 bg-[#121c38] px-3 py-1.5 text-xs font-medium text-[#f1d39d] hover:border-[#dfb97a] hover:bg-[#1a284d] whitespace-nowrap"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(PROFILE.phone, 'phone')}
                    aria-label="Copy phone number from contact section"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#dfb97a]/40 px-3 py-1.5 text-xs font-medium text-[#f1d39d] hover:bg-[#dfb97a]/15 whitespace-nowrap cursor-pointer"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              {/* Social Links Row: Instagram & LinkedIn only */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={PROFILE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2.5 rounded-xl border border-[#dfb97a]/22 bg-[#091024]/90 px-4 py-3 hover:border-[#dfb97a] hover:bg-[#141f3d] transition-colors"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Instagram className="w-4 h-4 text-[#dfb97a] shrink-0" />
                    <span className="text-xs font-medium text-[#f5efe4] truncate">
                      {PROFILE.instagramHandle}
                    </span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#dfb97a]/80 shrink-0" />
                </a>

                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between gap-2.5 rounded-xl border border-[#dfb97a]/22 bg-[#091024]/90 px-4 py-3 hover:border-[#dfb97a] hover:bg-[#141f3d] transition-colors"
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Linkedin className="w-4 h-4 text-[#dfb97a] shrink-0" />
                    <span className="text-xs font-medium text-[#f5efe4] truncate">
                      fajar-alsaidi12
                    </span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#dfb97a]/80 shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
