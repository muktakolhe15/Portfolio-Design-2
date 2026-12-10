import { ArrowDownRight, Download, Edit3, Landmark } from 'lucide-react';
import { AcademicProfile } from '../data/profileData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  profile: AcademicProfile;
  onDownloadCv: () => void;
  onOpenPersonalize: () => void;
}

export function HeroSection({ profile, onDownloadCv, onOpenPersonalize }: HeroSectionProps) {
  const metricItems = [
    { value: profile.metrics.leadershipYears, label: profile.metrics.leadershipLabel },
    { value: profile.metrics.publicationsCount, label: profile.metrics.publicationsLabel },
    { value: profile.metrics.scholarsCount, label: profile.metrics.scholarsLabel },
    { value: profile.metrics.accreditationStatus, label: profile.metrics.accreditationLabel },
  ];

  return (
    <section id="top" className="bg-[#FFFFFF] border-b border-[#E2DFD7]">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8 pt-12 pb-14 lg:pt-16 lg:pb-20">
        {/* Two-column editorial split */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Academic Identity & Executive Headline */}
          <div className="md:col-span-7 flex flex-col justify-between py-1">
            <div>
              {/* Optional Institutional Emblem & Affiliation Line */}
              <div className="flex flex-wrap items-center gap-2.5 text-sm text-[#475569] mb-6">
                <Landmark className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                <span className="font-bold text-[#0B1F3A]">{profile.institution}</span>
                <span aria-hidden="true" className="text-[#C5A059]">·</span>
                <span>{profile.department}</span>
              </div>

              {/* Client Name & Academic Designation */}
              <div className="mb-5">
                <p className="text-xl md:text-2xl font-serif font-semibold text-[#1E3A8A]">
                  {profile.fullName}
                </p>
                <p className="text-sm md:text-base text-[#475569] mt-1">
                  {profile.designation}
                </p>
              </div>

              {/* Executive Display Headline */}
              <h1 className="font-serif text-[clamp(2.15rem,4vw,3.5rem)] leading-[1.12] font-semibold text-[#0B1F3A] tracking-tight mb-6">
                {profile.headline}
              </h1>

              {/* Short Leadership Introduction */}
              <p className="text-base md:text-[17px] leading-[1.7] text-[#334155] max-w-[62ch] mb-9">
                {profile.introSummary}
              </p>
            </div>

            {/* Primary & Secondary Actions */}
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-[#FBF9F5] bg-[#0B1F3A] hover:bg-[#132D52] rounded transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
                >
                  <span>Explore Profile</span>
                  <ArrowDownRight className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onDownloadCv}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-[#0B1F3A] bg-[#FBF9F5] hover:bg-[#F5F2EB] border border-[#C5A059] rounded transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
                >
                  <Download className="w-4 h-4 text-[#A8843E]" aria-hidden="true" />
                  <span>Download CV</span>
                </button>
              </div>

              <div className="pt-2 border-t border-[#E2DFD7] flex flex-wrap items-center justify-between gap-3 text-xs text-[#64748B]">
                <span>{profile.institutionLocation} · Executive Academic Dossier</span>
                <button
                  type="button"
                  onClick={onOpenPersonalize}
                  className="inline-flex items-center gap-1.5 text-[#1E3A8A] hover:text-[#0B1F3A] font-bold transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-sm"
                >
                  <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Personalize Client Details</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Circular Portrait Placeholder beside Name & Information */}
          <div className="md:col-span-5 order-first md:order-last flex flex-col items-center justify-center">
            <figure className="flex flex-col items-center text-center">
              <div className="p-3 rounded-full bg-[#FBF9F5] border border-[#E2DFD7]">
                <div className="relative w-52 h-52 sm:w-60 sm:h-60 lg:w-[340px] lg:h-[340px] rounded-full overflow-hidden bg-[#0B1F3A] border-2 border-[#C5A059]">
                  <ResilientImage
                    src={profile.portraitUrl}
                    alt={`${profile.fullName}, ${profile.designation}`}
                    fallbackTitle={profile.fullName}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
              <figcaption className="mt-4 max-w-[34ch] text-xs font-serif italic text-[#475569]">
                <span>{profile.portraitCaption}</span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Executive Overview Strip below the hero split */}
        <div className="mt-14 pt-8 border-t border-[#E2DFD7] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[#E2DFD7]">
          {metricItems.map((item, idx) => (
            <div key={idx} className="lg:px-8 first:lg:pl-0 last:lg:pr-0">
              <p className="font-serif text-2xl font-semibold text-[#0B1F3A] tabular-nums">
                {item.value}
              </p>
              <p className="text-sm text-[#475569] mt-1">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
