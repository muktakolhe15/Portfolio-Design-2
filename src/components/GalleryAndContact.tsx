import { useEffect, useState, FormEvent } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Edit3,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Printer,
  Send,
  X,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { AcademicProfile, GalleryPhoto, slugifyName } from '../data/profileData';
import { MonogramCrest } from './MonogramCrest';
import { ResilientImage } from './ResilientImage';

interface GalleryAndContactProps {
  profile: AcademicProfile;
  initials: string;
  onDownloadCv: () => void;
  onOpenPersonalize: () => void;
}

export function GalleryAndContact({
  profile,
  initials,
  onDownloadCv,
  onOpenPersonalize,
}: GalleryAndContactProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [formState, setFormState] = useState({
    name: '',
    organization: '',
    email: '',
    subject: 'Academic Collaboration',
    message: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const photos = profile.gallery;

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + photos.length) % photos.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex, photos.length]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setFormError('Please complete your name, institutional email, and message before sending.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formState.email)) {
      setFormError('Please provide a valid email address.');
      return;
    }
    setFormError(null);
    setFormSubmitted(true);
  };

  const activePhoto: GalleryPhoto | null =
    lightboxIndex !== null ? photos[lightboxIndex] ?? null : null;

  const vercelUrlPreview = `${profile.vercelProjectSlug || slugifyName(profile.fullName)}.vercel.app`;

  return (
    <>
      {/* Section 9: Gallery */}
      <section id="gallery" className="bg-[#F4F5F7] border-b border-[#E2DFD7] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12 pb-5 border-b border-[#DCDFE4] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#A8843E] mb-2">
                08. Institutional Archive
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#0B1F3A]">
                Academic &amp; Leadership Gallery
              </h2>
            </div>
            <p className="text-sm text-[#475569]">
              Convocations, Research Symposia, Award Ceremonies &amp; Campus Life
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
            {photos.map((photo, index) => {
              const spanClass = index === 0 ? 'lg:col-span-4' : index === 1 ? 'lg:col-span-2' : 'lg:col-span-2';
              const aspectClass = index === 0 ? 'aspect-[16/10]' : 'aspect-[4/3]';
              return (
                <figure
                  key={photo.id}
                  className={`${spanClass} bg-[#FFFFFF] border border-[#E2DFD7] p-3 flex flex-col`}
                >
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    className={`group relative w-full ${aspectClass} overflow-hidden bg-[#0B1F3A] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]`}
                    aria-label={`Open full view of ${photo.title}`}
                  >
                    <ResilientImage
                      src={photo.src}
                      alt={photo.alt}
                      fallbackTitle={photo.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071426]/85 via-[#071426]/35 to-transparent p-4 text-left">
                      <p className="text-xs text-[#C5A059] font-bold">
                        {photo.figNumber} <span aria-hidden="true">·</span> {photo.category}
                      </p>
                      <p className="font-serif text-base font-semibold text-[#FFFFFF] mt-0.5">
                        {photo.title}
                      </p>
                    </div>
                  </button>
                  <figcaption className="pt-3 px-1 text-xs font-serif italic text-[#475569] leading-relaxed">
                    {photo.caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#071426]/92 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#FFFFFF] border border-[#C5A059]/60 p-4 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-[#E2DFD7]">
              <div>
                <p className="text-xs font-bold text-[#A8843E]">
                  {activePhoto.figNumber} · {activePhoto.category} · {activePhoto.dateAndVenue}
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mt-0.5">
                  {activePhoto.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="w-10 h-10 inline-flex items-center justify-center text-[#0B1F3A] hover:bg-[#F5F2EB] border border-[#E2DFD7] rounded cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
                aria-label="Close lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-[#0B1F3A] max-h-[65vh] min-h-[300px] overflow-hidden flex items-center justify-center">
              <ResilientImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                fallbackTitle={activePhoto.title}
                className="w-full max-h-[65vh] object-contain"
              />
            </div>

            <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-sm font-serif italic text-[#334155]">{activePhoto.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? 0 : (prev - 1 + photos.length) % photos.length
                    )
                  }
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-bold text-[#0B1F3A] border border-[#E2DFD7] hover:bg-[#F5F2EB] rounded cursor-pointer"
                  aria-label="Previous photograph"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev === null ? 0 : (prev + 1) % photos.length))
                  }
                  className="inline-flex items-center gap-1 px-3 py-2 text-xs font-bold text-[#0B1F3A] border border-[#E2DFD7] hover:bg-[#F5F2EB] rounded cursor-pointer"
                  aria-label="Next photograph"
                >
                  <span>Next</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Section 10: Contact */}
      <section id="contact" className="bg-[#FFFFFF] border-b border-[#E2DFD7] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12 pb-5 border-b border-[#E2DFD7] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#A8843E] mb-2">
                09. Correspondence &amp; Profiles
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#0B1F3A]">
                Executive Office &amp; Contact
              </h2>
            </div>
            <p className="text-sm text-[#475569]">
              Academic Inquiries, Keynote Invitations &amp; Institutional Collaborations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Official Contact & Academic Profiles */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-[#FBF9F5] border border-[#E2DFD7] p-6 sm:p-8 space-y-5">
                <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] pb-3 border-b border-[#E2DFD7]">
                  Official Academic Office
                </h3>

                <div className="space-y-4 text-sm text-[#334155]">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#A8843E] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold text-[#64748B]">Official Email</p>
                      <p className="font-bold text-[#0B1F3A] mt-0.5 break-all">
                        {profile.contact.officialEmail}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-4 h-4 text-[#A8843E] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold text-[#64748B]">Office Telephone</p>
                      <p className="font-bold text-[#0B1F3A] mt-0.5 tabular-nums">
                        {profile.contact.officePhone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#A8843E] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold text-[#64748B]">Institution Address</p>
                      <p className="mt-0.5 leading-relaxed">{profile.contact.institutionAddress}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#A8843E] mt-1 shrink-0" aria-hidden="true" />
                    <div>
                      <p className="text-xs font-bold text-[#64748B]">Office Hours</p>
                      <p className="mt-0.5">{profile.contact.officeHours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#FFFFFF] border border-[#E2DFD7] p-6 sm:p-8">
                <h3 className="font-serif text-lg font-semibold text-[#0B1F3A] mb-4">
                  Scholarly &amp; Professional Profiles
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { label: 'LinkedIn Profile', href: profile.contact.linkedinUrl },
                    { label: 'Google Scholar', href: profile.contact.googleScholarUrl },
                    { label: 'ResearchGate', href: profile.contact.researchGateUrl },
                    { label: 'ORCID Registry', href: profile.contact.orcidUrl },
                  ].map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-between gap-2 px-4 py-2.5 text-xs font-bold text-[#0B1F3A] bg-[#FBF9F5] hover:bg-[#F5F2EB] border border-[#E2DFD7] hover:border-[#C5A059] rounded transition-colors whitespace-nowrap"
                    >
                      <span>{social.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 text-[#1E3A8A]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Professional Contact Form */}
            <div className="lg:col-span-7 bg-[#FBF9F5] border border-[#E2DFD7] p-6 sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-[#0B1F3A] mb-2">
                Send an Official Inquiry
              </h3>
              <p className="text-sm text-[#475569] mb-6">
                Direct correspondence for academic governance, keynote lectures, accreditation advisory, or research collaboration.
              </p>

              {formSubmitted ? (
                <div className="bg-[#FFFFFF] border border-[#C5A059] p-6 space-y-4" role="status">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#1E3A8A] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <h4 className="font-serif text-lg font-semibold text-[#0B1F3A]">
                        Inquiry Prepared for Correspondence
                      </h4>
                      <p className="text-sm text-[#334155] mt-1 leading-relaxed">
                        Thank you, {formState.name}. Your message regarding{' '}
                        <span className="font-bold">{formState.subject}</span> has been recorded for{' '}
                        {profile.fullName}&rsquo;s office ({profile.contact.officialEmail}).
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={`mailto:${profile.contact.officialEmail.replace(/\[|\]/g, '')}?subject=${encodeURIComponent(
                        `[${formState.subject}] Inquiry from ${formState.name}`
                      )}&body=${encodeURIComponent(
                        `Name: ${formState.name}\nOrganization: ${formState.organization}\nEmail: ${formState.email}\n\n${formState.message}`
                      )}`}
                      className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-bold text-[#FBF9F5] bg-[#0B1F3A] hover:bg-[#132D52] rounded transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormState({
                          name: '',
                          organization: '',
                          email: '',
                          subject: 'Academic Collaboration',
                          message: '',
                        });
                      }}
                      className="px-4 py-2.5 text-xs font-bold text-[#0B1F3A] border border-[#E2DFD7] bg-[#FBF9F5] hover:bg-[#F5F2EB] rounded transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  {formError && (
                    <div
                      className="p-3.5 text-sm font-bold text-[#9A3412] bg-[#FFFFFF] border border-[#9A3412]/40 rounded"
                      role="alert"
                    >
                      {formError}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
                        Full Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Dr. / Prof. Full Name"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#CBD5E1] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 rounded"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-org" className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
                        Institution / Organization
                      </label>
                      <input
                        id="contact-org"
                        type="text"
                        value={formState.organization}
                        onChange={(e) => setFormState({ ...formState, organization: e.target.value })}
                        placeholder="University or Organization"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#CBD5E1] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 rounded"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
                        Official Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="name@university.edu"
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#CBD5E1] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 rounded"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-subject" className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
                        Inquiry Purpose
                      </label>
                      <select
                        id="contact-subject"
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#CBD5E1] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 rounded"
                      >
                        <option value="Academic Collaboration">Academic Collaboration</option>
                        <option value="Keynote / Invited Lecture">Keynote / Invited Lecture</option>
                        <option value="Accreditation & Governance Advisory">Accreditation &amp; Governance Advisory</option>
                        <option value="Doctoral Mentorship / Research">Doctoral Mentorship / Research</option>
                        <option value="General Executive Correspondence">General Executive Correspondence</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Please share details regarding your invitation, academic proposal, or inquiry..."
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFFFFF] border border-[#CBD5E1] focus:border-[#1E3A8A] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/20 rounded resize-y"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <span className="text-xs text-[#64748B]">
                      All correspondence is directed to the Executive Academic Office.
                    </span>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-[#FBF9F5] bg-[#0B1F3A] hover:bg-[#132D52] rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
                    >
                      <Send className="w-4 h-4 text-[#C5A059]" aria-hidden="true" />
                      <span>Submit Inquiry</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 11: Executive Footer */}
      <footer className="bg-[#0B1F3A] text-[#FBF9F5] py-14 no-print">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#FBF9F5]/15">
            {/* Personalized Initials Logo & Designation */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-3.5">
                <MonogramCrest initials={initials} variant="light" size="lg" />
                <div>
                  <p className="font-serif text-xl font-semibold text-[#FFFFFF]">
                    {profile.fullName}
                  </p>
                  <p className="text-xs text-[#C5A059] mt-0.5">{profile.designation}</p>
                </div>
              </div>
              <p className="text-sm text-[#CBD5E1] leading-relaxed max-w-md">
                {profile.department} · {profile.institution} · {profile.institutionLocation}
              </p>
              <p className="text-xs text-[#94A3B8]">
                Suggested Deployment Slug: <span className="text-[#FBF9F5]">{vercelUrlPreview}</span>
              </p>
            </div>

            {/* Quick Navigation */}
            <div className="md:col-span-4">
              <h3 className="font-serif text-base font-semibold text-[#FFFFFF] mb-4">
                Portfolio Sections
              </h3>
              <div className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-[#CBD5E1]">
                <a href="#about" className="hover:text-[#C5A059] transition-colors">About Profile</a>
                <a href="#leadership" className="hover:text-[#C5A059] transition-colors">Leadership</a>
                <a href="#qualifications" className="hover:text-[#C5A059] transition-colors">Qualifications</a>
                <a href="#research" className="hover:text-[#C5A059] transition-colors">Teaching &amp; Research</a>
                <a href="#achievements" className="hover:text-[#C5A059] transition-colors">Achievements</a>
                <a href="#publications" className="hover:text-[#C5A059] transition-colors">Publications</a>
                <a href="#contributions" className="hover:text-[#C5A059] transition-colors">Institutional Impact</a>
                <a href="#gallery" className="hover:text-[#C5A059] transition-colors">Gallery</a>
              </div>
            </div>

            {/* Actions & Academic Links */}
            <div className="md:col-span-3 space-y-3">
              <h3 className="font-serif text-base font-semibold text-[#FFFFFF] mb-4">
                Dossier &amp; Tools
              </h3>
              <button
                type="button"
                onClick={onDownloadCv}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-[#0B1F3A] bg-[#FBF9F5] hover:bg-[#F5F2EB] rounded transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-[#A8843E]" aria-hidden="true" />
                <span>Download Academic CV</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-[#FBF9F5] border border-[#FBF9F5]/25 hover:border-[#C5A059] rounded transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
                <span>Print Executive Dossier</span>
              </button>
              <button
                type="button"
                onClick={onOpenPersonalize}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-[#C5A059] border border-[#C5A059]/40 hover:bg-[#132D52] rounded transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Personalize Client Details</span>
              </button>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
            <p>
              © {new Date().getFullYear()} {profile.fullName}. Official Academic Portfolio.
            </p>
            <div className="flex items-center gap-5">
              <a
                href={profile.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFFFFF] transition-colors"
              >
                LinkedIn
              </a>
              <a
                href={profile.contact.googleScholarUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFFFFF] transition-colors"
              >
                Google Scholar
              </a>
              <a
                href={profile.contact.researchGateUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#FFFFFF] transition-colors"
              >
                ResearchGate
              </a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
