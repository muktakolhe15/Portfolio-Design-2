import { useEffect, useState } from 'react';
import {
  AcademicProfile,
  computeInitials,
  defaultProfileData,
  downloadFormattedCv,
} from './data/profileData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { EditorialSections } from './components/EditorialSections';
import { ResearchAndRecognition } from './components/ResearchAndRecognition';
import { GalleryAndContact } from './components/GalleryAndContact';
import { PersonalizeDrawer } from './components/PersonalizeDrawer';

const STORAGE_KEY = 'design_2_portfolio_profile_v1';

export function Design2Portfolio() {
  const [profile, setProfile] = useState<AcademicProfile>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return { ...defaultProfileData, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors
    }
    return defaultProfileData;
  });

  const [personalizeOpen, setPersonalizeOpen] = useState(false);

  const initials = computeInitials(profile.fullName, profile.initials);

  useEffect(() => {
    const cleanName = profile.fullName.replace(/\[|\]/g, '').trim();
    const isPlaceholder = profile.fullName.includes('[') || !cleanName;
    document.title = isPlaceholder
      ? 'Design 2 Portfolio — Executive Academic Portfolio'
      : `${cleanName} — ${profile.designation.replace(/\[|\]/g, '')}`;
  }, [profile.fullName, profile.designation]);

  const handleSaveProfile = (updated: AcademicProfile) => {
    setProfile(updated);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues
    }
  };

  const handleResetProfile = () => {
    setProfile(defaultProfileData);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const handleDownloadCv = () => {
    downloadFormattedCv(profile);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] text-[#1E293B]">
      <Header
        fullName={profile.fullName}
        initials={initials}
        onDownloadCv={handleDownloadCv}
      />

      <main className="flex-1">
        <HeroSection
          profile={profile}
          onDownloadCv={handleDownloadCv}
          onOpenPersonalize={() => setPersonalizeOpen(true)}
        />

        <EditorialSections profile={profile} />

        <ResearchAndRecognition profile={profile} />

        <GalleryAndContact
          profile={profile}
          initials={initials}
          onDownloadCv={handleDownloadCv}
          onOpenPersonalize={() => setPersonalizeOpen(true)}
        />
      </main>

      <PersonalizeDrawer
        key={personalizeOpen ? 'open' : 'closed'}
        isOpen={personalizeOpen}
        profile={profile}
        onClose={() => setPersonalizeOpen(false)}
        onSave={handleSaveProfile}
        onReset={handleResetProfile}
      />
    </div>
  );
}

export default Design2Portfolio;
