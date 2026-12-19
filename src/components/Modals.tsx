import React, { useEffect, useState } from 'react';
import {
  Award,
  Briefcase,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  ExternalLink,
  GraduationCap,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Printer,
  Send,
  X,
} from 'lucide-react';
import {
  ACHIEVEMENTS,
  CERTIFICATES,
  CHAIRING_EXPERIENCE,
  CV_SKILL_GROUPS,
  DELEGATE_EXPERIENCE,
  EXPERIENCE_ITEMS,
  GALLERY_ITEMS,
  JOURNEY_MILESTONES,
  PROFILE,
  type CertificateItem,
  type GalleryItem,
} from '../data/portfolioData';
import { filterCertificatesByCategory, validateContactForm } from '../utils/carousel';
import { copyTextToClipboard } from '../utils/clipboard';

interface ModalShellProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  maxWidthClass?: string;
}

const ModalShell: React.FC<ModalShellProps> = ({
  title,
  onClose,
  children,
  maxWidthClass = 'max-w-4xl',
}) => {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`relative w-full ${maxWidthClass} max-h-[90vh] overflow-y-auto rounded-2xl border border-[#dfb97a]/40 bg-[#090f22] text-[#f5efe4] shadow-[0_28px_70px_rgba(0,0,0,0.85)]`}
      >
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 border-b border-[#dfb97a]/20 bg-[#090f22]/95 backdrop-blur-md px-6 py-4">
          <h2 className="font-editorial text-xl sm:text-2xl font-medium text-[#f1d39d]">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${title}`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#dfb97a]/35 bg-[#101933] text-[#f5efe4] hover:border-[#dfb97a] hover:text-[#f1d39d] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

/* 1. MUN Journey Reel & Photo Lightbox Modal */
interface JourneyReelModalProps {
  initialPhoto: GalleryItem | null;
  onClose: () => void;
}

export const JourneyReelModal: React.FC<JourneyReelModalProps> = ({ initialPhoto, onClose }) => {
  const initialIndex = initialPhoto
    ? Math.max(0, GALLERY_ITEMS.findIndex((g) => g.id === initialPhoto.id))
    : 0;
  const [idx, setIdx] = useState(initialIndex);
  const [autoPlay, setAutoPlay] = useState(!initialPhoto);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = window.setInterval(() => {
      setIdx((prev) => (prev + 1) % GALLERY_ITEMS.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [autoPlay]);

  useEffect(() => {
    const handleArrows = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setAutoPlay(false);
        setIdx((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setAutoPlay(false);
        setIdx((prev) => (prev + 1) % GALLERY_ITEMS.length);
      }
    };
    window.addEventListener('keydown', handleArrows);
    return () => window.removeEventListener('keydown', handleArrows);
  }, []);

  const current = GALLERY_ITEMS[idx];

  return (
    <ModalShell title="MUN Journey Showcase" onClose={onClose} maxWidthClass="max-w-4xl">
      <div className="relative overflow-hidden rounded-xl border border-[#dfb97a]/30 bg-[#050812]">
        <img
          src={current.imageSrc}
          alt={current.title}
          referrerPolicy="no-referrer"
          className="w-full max-h-[55vh] object-contain mx-auto"
        />

        <button
          type="button"
          onClick={() => {
            setAutoPlay(false);
            setIdx((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
          }}
          aria-label="Previous photograph"
          className="absolute left-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#dfb97a]/40 bg-[#060a16]/80 text-[#f5efe4] hover:border-[#dfb97a] cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => {
            setAutoPlay(false);
            setIdx((prev) => (prev + 1) % GALLERY_ITEMS.length);
          }}
          aria-label="Next photograph"
          className="absolute right-3 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#dfb97a]/40 bg-[#060a16]/80 text-[#f5efe4] hover:border-[#dfb97a] cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-[#dfb97a] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            <span>
              {current.event} · {current.date} · {current.location}
            </span>
          </p>
          <h3 className="mt-1 font-editorial text-xl text-[#f7f3eb]">{current.title}</h3>
          <p className="mt-1 text-sm text-[#b9c0d1]">{current.caption}</p>
        </div>

        <button
          type="button"
          onClick={() => setAutoPlay((p) => !p)}
          className="self-start inline-flex items-center gap-2 rounded-full border border-[#dfb97a]/45 bg-[#101933] px-4 py-2 text-xs font-medium text-[#f5efe4] hover:border-[#dfb97a] whitespace-nowrap shrink-0 cursor-pointer"
        >
          {autoPlay ? <Pause className="w-3.5 h-3.5 text-[#dfb97a]" /> : <Play className="w-3.5 h-3.5 text-[#dfb97a]" />}
          <span>{autoPlay ? 'Pause Reel' : 'Play Reel'}</span>
        </button>
      </div>

      {/* Thumbnail strip */}
      <div className="mt-5 flex items-center justify-between text-xs text-[#9fa9c0] mb-2">
        <span>All Field Photographs</span>
        <span className="tabular-nums text-[#dfb97a]">
          {idx + 1} / {GALLERY_ITEMS.length}
        </span>
      </div>
      <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-2 max-h-36 overflow-y-auto pr-1">
        {GALLERY_ITEMS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setAutoPlay(false);
              setIdx(i);
            }}
            aria-label={`View ${item.title}`}
            className={`aspect-[4/3] overflow-hidden rounded-lg border transition-all cursor-pointer ${
              i === idx ? 'border-[#dfb97a] ring-1 ring-[#dfb97a]' : 'border-white/10 opacity-60 hover:opacity-100'
            }`}
          >
            <img
              src={item.imageSrc}
              alt={item.title}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[50%_25%]"
            />
          </button>
        ))}
      </div>
    </ModalShell>
  );
};

/* 2. Certificate Lightbox Modal */
interface CertificateModalProps {
  certificate: CertificateItem;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  return (
    <ModalShell title={certificate.title} onClose={onClose} maxWidthClass="max-w-4xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 overflow-hidden rounded-xl border border-[#dfb97a]/35 bg-[#060a16] p-2">
          <img
            src={certificate.imageSrc}
            alt={certificate.title}
            referrerPolicy="no-referrer"
            className="w-full h-auto rounded-lg object-contain"
          />
        </div>

        <div className="lg:col-span-5 space-y-4">
          <div>
            <p className="text-xs font-medium text-[#dfb97a]">{certificate.category} Credential</p>
            <h3 className="mt-1 font-editorial text-2xl text-[#f7f3eb]">{certificate.subtitle}</h3>
          </div>

          <dl className="space-y-3 border-t border-[#dfb97a]/15 pt-4 text-sm">
            <div>
              <dt className="text-xs text-[#94a0b8]">Issuing Organization</dt>
              <dd className="font-medium text-[#f1ece2] mt-0.5">{certificate.issuer}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#94a0b8]">Role / Delegation</dt>
              <dd className="font-medium text-[#f1ece2] mt-0.5">{certificate.role}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#94a0b8]">Committee / Topic</dt>
              <dd className="text-[#d2d7e4] mt-0.5">{certificate.topic}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#94a0b8]">Date Issued</dt>
              <dd className="text-[#f1ece2] mt-0.5 tabular-nums">{certificate.date}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#94a0b8]">Reference / Certificate ID</dt>
              <dd className="font-mono text-xs text-[#dfb97a] mt-0.5">{certificate.certificateNumber}</dd>
            </div>
          </dl>

          <div className="pt-2 flex flex-wrap gap-3">
            <a
              href={certificate.pdfSrc || certificate.imageSrc}
              download={`${certificate.id}.${certificate.pdfSrc ? 'pdf' : 'webp'}`}
              className="gold-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold"
            >
              <Download className="w-4 h-4" />
              <span>{certificate.pdfSrc ? 'Download Original PDF' : 'Download Certificate'}</span>
            </a>
            {certificate.pdfSrc && (
              <a
                href={certificate.pdfSrc}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#dfb97a]/45 bg-[#101933] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#f5efe4] hover:border-[#dfb97a]"
              >
                <ExternalLink className="w-4 h-4 text-[#dfb97a]" />
                <span>Open PDF</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </ModalShell>
  );
};

/* 3. All Certificates, Achievements & Journey Directory Modal */
interface DirectoryModalProps {
  initialTab: 'certificates' | 'achievements' | 'journey';
  onSelectCertificate: (cert: CertificateItem) => void;
  onClose: () => void;
}

export const DirectoryModal: React.FC<DirectoryModalProps> = ({
  initialTab,
  onSelectCertificate,
  onClose,
}) => {
  const [tab, setTab] = useState<'certificates' | 'achievements' | 'journey'>(initialTab);
  const [certFilter, setCertFilter] = useState<'All' | CertificateItem['category']>('All');

  const filteredCertificates = filterCertificatesByCategory(CERTIFICATES, certFilter);

  return (
    <ModalShell title="Diplomatic Dossier & Credentials" onClose={onClose} maxWidthClass="max-w-5xl">
      {/* Main Section Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#dfb97a]/20 pb-4 mb-6">
        {[
          { id: 'certificates' as const, label: `Certificates (${CERTIFICATES.length})` },
          { id: 'achievements' as const, label: `Awards & MUN (${ACHIEVEMENTS.length})` },
          { id: 'journey' as const, label: 'Experience & Timeline' },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
              tab === item.id
                ? 'gold-btn'
                : 'border border-[#dfb97a]/30 bg-[#101933] text-[#cbd2e1] hover:border-[#dfb97a]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'certificates' && (
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-5">
            {(['All', 'Award', 'Leadership', 'Education'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCertFilter(cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                  certFilter === cat
                    ? 'bg-[#dfb97a]/20 text-[#f1d39d] border border-[#dfb97a]/50'
                    : 'bg-[#0e162c] text-[#a5b0c7] border border-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredCertificates.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => onSelectCertificate(cert)}
                className="luxury-card rounded-xl p-3 text-left transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <div className="aspect-[1.41/1] overflow-hidden rounded-lg bg-[#050812]">
                  <img
                    src={cert.imageSrc}
                    alt={cert.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-contain"
                  />
                </div>
                <p className="mt-3 text-sm font-semibold text-[#f7f3eb]">{cert.title}</p>
                <p className="mt-1 text-xs text-[#aeb8ce]">{cert.issuer}</p>
                <p className="mt-1 text-xs text-[#dfb97a] tabular-nums">
                  {cert.role} · {cert.date}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === 'achievements' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ACHIEVEMENTS.map((ach) => {
              const linkedCert = CERTIFICATES.find((c) => c.id === ach.certificateId);
              return (
                <div key={ach.id} className="luxury-card rounded-xl p-5 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#dfb97a] tabular-nums">
                      {ach.category} · {ach.year}
                    </p>
                    <h3 className="mt-1 font-editorial text-xl text-[#f7f3eb]">{ach.title}</h3>
                    <p className="text-sm text-[#cbd2e1] mt-1">{ach.event}</p>
                    <p className="text-xs text-[#9aa5bd] mt-1">{ach.role}</p>
                  </div>
                  {linkedCert && (
                    <button
                      type="button"
                      onClick={() => onSelectCertificate(linkedCert)}
                      className="shrink-0 rounded-full border border-[#dfb97a]/45 px-3.5 py-1.5 text-xs font-medium text-[#f1d39d] hover:bg-[#dfb97a]/15 cursor-pointer"
                    >
                      View Proof
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-[#dfb97a]/15 pt-5">
            <div className="rounded-xl border border-[#dfb97a]/20 bg-[#0c1428] p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#dfb97a]">
                Chairing Experience
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm text-[#d4dae7]">
                {CHAIRING_EXPERIENCE.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-[#dfb97a]/20 bg-[#0c1428] p-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#dfb97a]">
                Delegate Experience
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm text-[#d4dae7]">
                {DELEGATE_EXPERIENCE.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {tab === 'journey' && (
        <div className="space-y-6">
          <div className="rounded-xl border border-[#dfb97a]/25 bg-[#0c1428] p-5 flex flex-col sm:flex-row items-center gap-5">
            <img
              src={PROFILE.headshotSrc}
              alt={PROFILE.fullName}
              referrerPolicy="no-referrer"
              className="h-24 w-24 rounded-xl object-cover border border-[#dfb97a]/50 shrink-0"
            />
            <div>
              <h3 className="font-editorial text-2xl text-[#f7f3eb]">{PROFILE.fullName}</h3>
              <p className="text-xs text-[#dfb97a] mt-0.5">{PROFILE.cvTitle}</p>
              <p className="text-sm text-[#c4cbd9] mt-2 leading-relaxed">{PROFILE.professionalSummary}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {JOURNEY_MILESTONES.map((step) => (
              <div key={step.id} className="luxury-card rounded-xl p-5">
                <p className="text-xs font-semibold text-[#dfb97a] tabular-nums">
                  {step.title} {step.period}
                </p>
                <h4 className="mt-1 font-editorial text-lg text-[#f7f3eb]">{step.subtitle}</h4>
                <p className="mt-2 text-sm text-[#b9c0d1] leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="space-y-4 border-t border-[#dfb97a]/15 pt-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#dfb97a]">
              Professional Experience
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {EXPERIENCE_ITEMS.map((exp) => (
                <div key={exp.id} className="rounded-xl border border-[#dfb97a]/20 bg-[#0c1428] p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h5 className="text-sm font-semibold text-[#f7f3eb]">{exp.role}</h5>
                      <p className="text-xs text-[#dfb97a] mt-0.5">{exp.organization}</p>
                    </div>
                    <span className="text-[11px] text-[#9aa5bd] tabular-nums whitespace-nowrap">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-2.5 space-y-1.5 text-xs text-[#b9c0d1] leading-relaxed">
                    {exp.bullets.slice(0, 3).map((b, i) => (
                      <li key={i}>• {b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </ModalShell>
  );
};

/* 4. Complete Curriculum Vitae Modal */
export const CvModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [downloaded, setDownloaded] = useState(false);

  const handleDownloadPdf = () => {
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 2400);
  };

  const handlePrint = () => {
    try {
      window.print();
    } catch {
      // Fallback: trigger direct PDF link if browser print is restricted
      const anchor = document.createElement('a');
      anchor.href = '/assets/Muhammad_Fajar_Sidiq_CV.pdf';
      anchor.download = 'Muhammad_Fajar_Sidiq_CV.pdf';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
      handleDownloadPdf();
    }
  };

  return (
    <ModalShell title="Curriculum Vitae — Muhammad Fajar Sidiq" onClose={onClose} maxWidthClass="max-w-4xl">
      <div className="space-y-6">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#dfb97a]/20 pb-5">
          <div className="flex items-center gap-4">
            <img
              src={PROFILE.headshotSrc}
              alt={PROFILE.fullName}
              referrerPolicy="no-referrer"
              className="h-18 w-18 rounded-xl object-cover border border-[#dfb97a]/50 shrink-0"
            />
            <div>
              <h3 className="font-editorial text-2xl text-[#f7f3eb]">{PROFILE.fullName}</h3>
              <p className="text-xs text-[#dfb97a] mt-0.5">{PROFILE.cvTitle}</p>
              <p className="text-xs text-[#9fa9c0] mt-1">
                {PROFILE.location} · {PROFILE.phone} · {PROFILE.email} · {PROFILE.linkedinHandle}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href="/assets/Muhammad_Fajar_Sidiq_CV.pdf"
              download="Muhammad_Fajar_Sidiq_CV.pdf"
              onClick={handleDownloadPdf}
              className="gold-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold whitespace-nowrap cursor-pointer"
            >
              {downloaded ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
              <span>{downloaded ? 'PDF Downloaded' : 'Download CV (PDF)'}</span>
            </a>
            <a
              href="/assets/Muhammad_Fajar_Sidiq_CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#dfb97a]/45 bg-[#101933] px-4 py-2 text-xs font-medium text-[#f5efe4] hover:border-[#dfb97a] whitespace-nowrap"
            >
              <ExternalLink className="w-3.5 h-3.5 text-[#dfb97a]" />
              <span>Open PDF</span>
            </a>
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 rounded-full border border-[#dfb97a]/45 bg-[#101933] px-4 py-2 text-xs font-medium text-[#f5efe4] hover:border-[#dfb97a] whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#dfb97a]" />
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Professional Summary */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#dfb97a]">
            Professional Summary
          </h4>
          <p className="mt-2 text-sm text-[#c7cede] leading-relaxed">
            {PROFILE.professionalSummary}
          </p>
        </div>

        {/* Professional Experience */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-[#dfb97a] flex items-center gap-2">
            <Briefcase className="w-3.5 h-3.5" />
            <span>Professional Experience</span>
          </h4>
          <div className="mt-3 space-y-4">
            {EXPERIENCE_ITEMS.map((exp) => (
              <div
                key={exp.id}
                className="rounded-xl border border-[#dfb97a]/20 bg-[#0c1428] p-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h5 className="text-sm font-semibold text-[#f7f3eb]">{exp.role}</h5>
                    <p className="text-xs font-medium text-[#dfb97a]">{exp.organization}</p>
                  </div>
                  <span className="text-xs text-[#9fa9c0] tabular-nums">{exp.period}</span>
                </div>
                <ul className="mt-2.5 space-y-1.5 text-xs sm:text-[13px] text-[#c4cbd9] leading-relaxed">
                  {exp.bullets.map((bullet, idx) => (
                    <li key={idx}>• {bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* MUN, Chairing Experience, and Awards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#dfb97a]/20 bg-[#0c1428] p-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#dfb97a] flex items-center gap-2">
              <Award className="w-3.5 h-3.5" />
              <span>MUN Awards</span>
            </h4>
            <ul className="space-y-2 text-xs sm:text-[13px] text-[#d2d8e6]">
              <li>• Honorable Mention, IREST MUN 2022 – Representing USA at UNHRC</li>
              <li>• Best Position Paper, IREST MUN 2022 – Representing USA at UNHRC</li>
              <li>• Best Position Paper, PPID MUN 2024 – Representing Russian Federation at WTO</li>
              <li>
                • Honorable Mention, Model OIC Conference 2025 – Representing Lebanon at Council of
                Foreign Ministers (CFM), OIC Youth Indonesia x Ministry of Foreign Affairs RI
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#dfb97a]/20 bg-[#0c1428] p-4 space-y-4">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#dfb97a]">
                Chairing Experience
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs sm:text-[13px] text-[#d2d8e6]">
                {CHAIRING_EXPERIENCE.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#dfb97a]">
                Delegate Experience
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs sm:text-[13px] text-[#d2d8e6]">
                {DELEGATE_EXPERIENCE.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Education, Skills & Languages */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-[#dfb97a]/15 pt-4">
          <div className="rounded-xl border border-[#dfb97a]/20 bg-[#0c1428] p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#dfb97a] flex items-center gap-2">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Education</span>
            </h4>
            <p className="mt-2 text-sm font-semibold text-[#f7f3eb]">{PROFILE.education.degree}</p>
            <p className="text-xs text-[#dfb97a] mt-0.5">{PROFILE.education.institution}</p>
            <p className="text-xs text-[#9fa9c0] mt-0.5 tabular-nums">
              Class of {PROFILE.education.graduationYear}
            </p>
            <div className="mt-4 pt-3 border-t border-[#dfb97a]/15">
              <h5 className="text-xs font-semibold uppercase tracking-wider text-[#dfb97a]">
                Languages
              </h5>
              <ul className="mt-1.5 space-y-1 text-xs text-[#d2d8e6]">
                {PROFILE.languages.map((lang) => (
                  <li key={lang.name}>
                    {lang.name} — <span className="text-[#9fa9c0]">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="md:col-span-2 rounded-xl border border-[#dfb97a]/20 bg-[#0c1428] p-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#dfb97a]">
              Skills &amp; Tools
            </h4>
            <dl className="mt-2.5 space-y-2 text-xs sm:text-[13px]">
              {CV_SKILL_GROUPS.map((group) => (
                <div key={group.label}>
                  <dt className="inline font-semibold text-[#f7f3eb]">{group.label}: </dt>
                  <dd className="inline text-[#c4cbd9]">{group.items}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </ModalShell>
  );
};

/* 5. Let's Connect Contact Modal */
export const ConnectModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'message' | null>(null);

  const triggerCopy = async (text: string, field: 'email' | 'phone' | 'message') => {
    await copyTextToClipboard(text);
    setCopiedField(field);
    window.setTimeout(() => {
      setCopiedField((prev) => (prev === field ? null : prev));
    }, 2200);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm({ name, email, subject, message });
    if (!validation.valid) {
      setErrors(validation.errors as Record<string, string>);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const formattedBody = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(formattedBody)}`;
  const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(PROFILE.email)}&su=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(formattedBody)}`;
  const whatsappText = `Hello Muhammad Fajar Sidiq, I am ${name.trim()} (${email.trim()}).\n\nSubject: ${subject.trim()}\n\n${message.trim()}`;
  const whatsappHref = `https://wa.me/${PROFILE.phone.replace(/\D/g, '')}?text=${encodeURIComponent(whatsappText)}`;

  return (
    <ModalShell title="Let's Connect" onClose={onClose} maxWidthClass="max-w-xl">
      {/* Direct Email, Phone / WhatsApp, Instagram & LinkedIn Card */}
      <div className="mb-6 space-y-3 rounded-xl border border-[#dfb97a]/25 bg-[#0d152c] p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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
            onClick={() => triggerCopy(PROFILE.email, 'email')}
            className="self-start sm:self-center inline-flex items-center gap-1.5 rounded-full border border-[#dfb97a]/40 px-3.5 py-1.5 text-xs font-medium text-[#f1d39d] hover:bg-[#dfb97a]/15 shrink-0 cursor-pointer"
          >
            {copiedField === 'email' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedField === 'email' ? 'Copied' : 'Copy'}</span>
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2.5 border-t border-[#dfb97a]/15">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#dfb97a]/35 bg-[#121c38] text-[#dfb97a]">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs text-[#9ca7bf]">Phone / WhatsApp · {PROFILE.location}</p>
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
              className="inline-flex items-center gap-1.5 rounded-full border border-[#dfb97a]/40 bg-[#121c38] px-3 py-1.5 text-xs font-medium text-[#f1d39d] hover:border-[#dfb97a] hover:bg-[#1a284d]"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => triggerCopy(PROFILE.phone, 'phone')}
              aria-label="Copy phone number"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#dfb97a]/40 px-3 py-1.5 text-xs font-medium text-[#f1d39d] hover:bg-[#dfb97a]/15 cursor-pointer"
            >
              {copiedField === 'phone' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedField === 'phone' ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2.5 border-t border-[#dfb97a]/15">
          <a
            href={PROFILE.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between gap-2.5 rounded-lg border border-[#dfb97a]/25 bg-[#0a1124] px-3.5 py-2.5 hover:border-[#dfb97a] hover:bg-[#141f3d] transition-colors"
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
            className="flex items-center justify-between gap-2.5 rounded-lg border border-[#dfb97a]/25 bg-[#0a1124] px-3.5 py-2.5 hover:border-[#dfb97a] hover:bg-[#141f3d] transition-colors"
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

      {submitted ? (
        <div className="rounded-xl border border-[#dfb97a]/40 bg-[#0d162e] p-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#dfb97a]/50 bg-[#dfb97a]/15 text-[#f1d39d]">
            <Check className="w-6 h-6" />
          </div>
          <h3 className="font-editorial text-2xl text-[#f7f3eb]">Inquiry Ready to Send</h3>
          <p className="mt-2 text-sm text-[#b9c0d1]">
            Thank you, {name.trim()}. Choose how you would like to deliver &ldquo;{subject.trim()}&rdquo; directly to {PROFILE.fullName}:
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <a
              href={gmailHref}
              target="_blank"
              rel="noopener noreferrer"
              className="gold-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold"
            >
              <Mail className="w-4 h-4" />
              <span>Send via Gmail</span>
            </a>
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-full border border-[#dfb97a]/45 bg-[#101933] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#f5efe4] hover:border-[#dfb97a]"
            >
              <ExternalLink className="w-4 h-4 text-[#dfb97a]" />
              <span>Open Email App</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#dfb97a]/45 bg-[#101933] px-4 py-2.5 text-xs sm:text-sm font-medium text-[#f5efe4] hover:border-[#dfb97a]"
            >
              <MessageCircle className="w-4 h-4 text-[#dfb97a]" />
              <span>Send via WhatsApp</span>
            </a>
          </div>
          <div className="mt-4 flex flex-wrap justify-center gap-3 pt-3 border-t border-[#dfb97a]/15">
            <button
              type="button"
              onClick={() => triggerCopy(`Subject: ${subject.trim()}\n\n${formattedBody}`, 'message')}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#dfb97a]/35 px-4 py-1.5 text-xs text-[#f1d39d] hover:bg-[#dfb97a]/15 cursor-pointer"
            >
              {copiedField === 'message' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedField === 'message' ? 'Message Copied' : 'Copy Full Message'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName('');
                setEmail('');
                setSubject('');
                setMessage('');
              }}
              className="rounded-full border border-[#dfb97a]/35 px-4 py-1.5 text-xs text-[#cfd5e3] hover:text-white cursor-pointer"
            >
              Send Another
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-name" className="block text-xs font-medium text-[#cfd5e3] mb-1.5">
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Nadia Kusuma"
                className="w-full rounded-lg border border-[#dfb97a]/25 bg-[#060a16] px-3.5 py-2.5 text-sm text-[#f7f3eb] placeholder:text-[#66718a] focus:border-[#dfb97a] focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs text-amber-300">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-medium text-[#cfd5e3] mb-1.5">
                Email Address
              </label>
              <input
                id="contact-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@organization.org"
                className="w-full rounded-lg border border-[#dfb97a]/25 bg-[#060a16] px-3.5 py-2.5 text-sm text-[#f7f3eb] placeholder:text-[#66718a] focus:border-[#dfb97a] focus:outline-none"
              />
              {errors.email && <p className="mt-1 text-xs text-amber-300">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="contact-subject" className="block text-xs font-medium text-[#cfd5e3] mb-1.5">
              Subject
            </label>
            <input
              id="contact-subject"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="MUN Invitation, Collaboration, or Lexora Academy"
              className="w-full rounded-lg border border-[#dfb97a]/25 bg-[#060a16] px-3.5 py-2.5 text-sm text-[#f7f3eb] placeholder:text-[#66718a] focus:border-[#dfb97a] focus:outline-none"
            />
            {errors.subject && <p className="mt-1 text-xs text-amber-300">{errors.subject}</p>}
          </div>

          <div>
            <label htmlFor="contact-message" className="block text-xs font-medium text-[#cfd5e3] mb-1.5">
              Message
            </label>
            <textarea
              id="contact-message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your invitation or message here..."
              className="w-full rounded-lg border border-[#dfb97a]/25 bg-[#060a16] px-3.5 py-2.5 text-sm text-[#f7f3eb] placeholder:text-[#66718a] focus:border-[#dfb97a] focus:outline-none"
            />
            {errors.message && <p className="mt-1 text-xs text-amber-300">{errors.message}</p>}
          </div>

          <button
            type="submit"
            className="gold-btn w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold cursor-pointer"
          >
            <Send className="w-4 h-4" />
            <span>Continue to Send Inquiry</span>
          </button>
          <p className="text-center text-[11px] text-[#98a3ba]">
            Next step opens Gmail, your email app, or WhatsApp with your message pre-filled.
          </p>
        </form>
      )}
    </ModalShell>
  );
};
