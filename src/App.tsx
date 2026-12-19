import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import {
  CertificateModal,
  ConnectModal,
  CvModal,
  DirectoryModal,
  JourneyReelModal,
} from './components/Modals';
import { Navbar } from './components/Navbar';
import { OrnamentalBackdrop } from './components/OrnamentalBackdrop';
import { SkillsSection } from './components/SkillsSection';
import {
  CERTIFICATES,
  type AchievementItem,
  type CertificateItem,
  type GalleryItem,
} from './data/portfolioData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [reelModalOpen, setReelModalOpen] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);
  const [directoryTab, setDirectoryTab] = useState<'certificates' | 'achievements' | 'journey' | null>(null);
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [connectModalOpen, setConnectModalOpen] = useState(false);

  const navigateToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const sections = [
      'home',
      'about',
      'skills',
      'experience',
      'achievements',
      'certificates',
      'gallery',
      'journey',
      'contact',
    ];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectAchievement = (achievement: AchievementItem) => {
    const matched = CERTIFICATES.find((c) => c.id === achievement.certificateId);
    if (matched) {
      setSelectedCert(matched);
    } else {
      setDirectoryTab('achievements');
    }
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#060a16] text-[#f3efe6]">
      <OrnamentalBackdrop />

      <Navbar
        activeSection={activeSection}
        onNavigate={navigateToSection}
        onOpenConnect={() => setConnectModalOpen(true)}
      />

      <main className="relative">
        <HeroSection
          onExploreJourney={() => navigateToSection('journey')}
          onDownloadCV={() => setCvModalOpen(true)}
        />

        <AboutSection
          onWatchJourney={() => {
            setSelectedPhoto(null);
            setReelModalOpen(true);
          }}
          onLearnMore={() => setDirectoryTab('journey')}
        />

        <SkillsSection />

        <ExperienceSection onOpenCv={() => setCvModalOpen(true)} />

        <AchievementsSection
          onSelectAchievement={handleSelectAchievement}
          onViewAll={() => setDirectoryTab('achievements')}
        />

        <CertificatesSection
          onSelectCertificate={(cert) => setSelectedCert(cert)}
          onViewAll={() => setDirectoryTab('certificates')}
        />

        <GallerySection
          onSelectPhoto={(photo) => {
            setSelectedPhoto(photo);
            setReelModalOpen(true);
          }}
        />

        <JourneySection onViewFullJourney={() => setDirectoryTab('journey')} />

        <ContactSection
          onOpenConnect={() => setConnectModalOpen(true)}
          onOpenCv={() => setCvModalOpen(true)}
        />
      </main>

      <Footer
        onNavigate={navigateToSection}
        onOpenConnect={() => setConnectModalOpen(true)}
      />

      {reelModalOpen && (
        <JourneyReelModal
          initialPhoto={selectedPhoto}
          onClose={() => {
            setReelModalOpen(false);
            setSelectedPhoto(null);
          }}
        />
      )}

      {selectedCert && (
        <CertificateModal
          certificate={selectedCert}
          onClose={() => setSelectedCert(null)}
        />
      )}

      {directoryTab && (
        <DirectoryModal
          initialTab={directoryTab}
          onSelectCertificate={(cert) => {
            setDirectoryTab(null);
            setSelectedCert(cert);
          }}
          onClose={() => setDirectoryTab(null)}
        />
      )}

      {cvModalOpen && <CvModal onClose={() => setCvModalOpen(false)} />}

      {connectModalOpen && <ConnectModal onClose={() => setConnectModalOpen(false)} />}
    </div>
  );
}
