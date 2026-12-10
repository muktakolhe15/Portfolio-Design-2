import { useState } from 'react';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { AcademicProfile, PublicationItem } from '../data/profileData';

interface ResearchAndRecognitionProps {
  profile: AcademicProfile;
}

type PublicationFilter = 'All' | 'Journal' | 'Conference' | 'Workshop';

export function ResearchAndRecognition({ profile }: ResearchAndRecognitionProps) {
  const [activeFilter, setActiveFilter] = useState<PublicationFilter>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPublications =
    activeFilter === 'All'
      ? profile.publications
      : profile.publications.filter((item) => item.category === activeFilter);

  const handleCopyCitation = async (pub: PublicationItem) => {
    const citation = `${pub.authors} (${pub.year}). ${pub.title}. ${pub.venue}. ${pub.citationDetails}`;
    try {
      await navigator.clipboard.writeText(citation);
      setCopiedId(pub.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === pub.id ? null : prev)), 2000);
    } catch {
      // Clipboard fallback not needed if blocked; fail silently without alert
    }
  };

  const awards = profile.recognitions.filter((r) => r.type === 'Award');
  const memberships = profile.recognitions.filter((r) => r.type === 'Membership');
  const keynotes = profile.recognitions.filter((r) => r.type === 'Keynote');

  const filterTabs: { id: PublicationFilter; label: string }[] = [
    { id: 'All', label: 'All Works' },
    { id: 'Journal', label: 'Journal Articles' },
    { id: 'Conference', label: 'Conferences' },
    { id: 'Workshop', label: 'Workshops & FDPs' },
  ];

  return (
    <>
      {/* Section 5: Teaching & Research */}
      <section id="research" className="bg-[#FFFFFF] border-b border-[#E2DFD7] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12 pb-5 border-b border-[#E2DFD7] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#A8843E] mb-2">
                04. Pedagogy &amp; Inquiry
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#0B1F3A]">
                Teaching &amp; Research
              </h2>
            </div>
            <p className="text-sm text-[#475569]">
              Curriculum Instruction, Funded Projects &amp; Scholarly Collaborations
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Subjects Taught & Research Interests */}
            <div className="lg:col-span-5 space-y-10">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-4 pb-2.5 border-b border-[#E2DFD7]">
                  Subjects Taught
                </h3>
                <ul className="divide-y divide-[#E2DFD7]/80">
                  {profile.teachingAndResearch.subjectsTaught.map((subject, idx) => (
                    <li key={idx} className="py-3 text-[15px] text-[#334155] flex items-baseline gap-3">
                      <span className="text-xs font-bold text-[#A8843E] tabular-nums shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{subject}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-4 pb-2.5 border-b border-[#E2DFD7]">
                  Research Interests
                </h3>
                <ul className="divide-y divide-[#E2DFD7]/80">
                  {profile.teachingAndResearch.researchInterests.map((interest, idx) => (
                    <li key={idx} className="py-3 text-[15px] text-[#334155] flex items-baseline gap-3">
                      <span className="text-xs font-bold text-[#1E3A8A] tabular-nums shrink-0">
                        {String.fromCharCode(65 + idx)}.
                      </span>
                      <span>{interest}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-4 pb-2.5 border-b border-[#E2DFD7]">
                  Research Collaborations
                </h3>
                <ul className="space-y-3 text-sm leading-relaxed text-[#334155]">
                  {profile.teachingAndResearch.collaborations.map((collab, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-[#C5A059] font-bold shrink-0" aria-hidden="true">
                        —
                      </span>
                      <span>{collab}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Books, Patents, Funded Research Projects */}
            <div className="lg:col-span-7 space-y-10">
              <div className="bg-[#FBF9F5] border border-[#E2DFD7] p-6 sm:p-8">
                <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-5 pb-3 border-b border-[#E2DFD7]">
                  Books &amp; Edited Book Chapters
                </h3>
                <div className="divide-y divide-[#E2DFD7]">
                  {profile.teachingAndResearch.booksAndChapters.map((book, idx) => (
                    <div key={idx} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-serif text-lg font-semibold text-[#0B1F3A]">
                          {book.title}
                        </h4>
                        <span className="text-xs font-bold text-[#A8843E] tabular-nums">
                          {book.year}
                        </span>
                      </div>
                      <p className="text-sm text-[#475569] mt-1">
                        {book.publisher} <span aria-hidden="true">·</span> {book.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#FBF9F5] border border-[#E2DFD7] p-6 sm:p-8">
                <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-5 pb-3 border-b border-[#E2DFD7]">
                  Sponsored Research Projects &amp; Grants
                </h3>
                <div className="divide-y divide-[#E2DFD7]">
                  {profile.teachingAndResearch.researchProjects.map((proj, idx) => (
                    <div key={idx} className="py-4 first:pt-0 last:pb-0">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h4 className="font-serif text-lg font-semibold text-[#0B1F3A]">
                          {proj.title}
                        </h4>
                        <span className="text-xs font-bold text-[#1E3A8A] tabular-nums">
                          {proj.duration}
                        </span>
                      </div>
                      <p className="text-sm text-[#475569] mt-1">
                        {proj.fundingAgency} <span aria-hidden="true">·</span> {proj.role}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#FFFFFF] border border-[#E2DFD7] p-6 sm:p-8">
                <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-5 pb-3 border-b border-[#E2DFD7]">
                  Patents &amp; Intellectual Property
                </h3>
                <div className="divide-y divide-[#E2DFD7]">
                  {profile.teachingAndResearch.patents.map((pat, idx) => (
                    <div key={idx} className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h4 className="font-serif text-base font-semibold text-[#0B1F3A]">
                          {pat.title}
                        </h4>
                        <p className="text-xs text-[#64748B] mt-0.5 tabular-nums">
                          Ref: {pat.patentNumber}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#A8843E] shrink-0">
                        {pat.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Achievements & Recognition (Deep Navy Institutional Band) */}
      <section id="achievements" className="bg-[#0B1F3A] text-[#FBF9F5] border-b border-[#132D52] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12 pb-5 border-b border-[#FBF9F5]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C5A059] mb-2">
                05. Honors &amp; Distinctions
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#FFFFFF]">
                Achievements &amp; Recognition
              </h2>
            </div>
            <p className="text-sm text-[#CBD5E1]">
              National &amp; International Awards, Memberships &amp; Keynote Lectures
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Awards & Honors */}
            <div className="border border-[#FBF9F5]/15 bg-[#132D52]/55 p-6 sm:p-7">
              <h3 className="font-serif text-xl font-semibold text-[#FFFFFF] mb-5 pb-3 border-b border-[#C5A059]/40">
                Awards &amp; Academic Honors
              </h3>
              <div className="space-y-6">
                {awards.map((item) => (
                  <div key={item.id}>
                    <p className="text-xs font-bold text-[#C5A059] tabular-nums">
                      {item.year} <span aria-hidden="true">·</span> {item.scope}
                    </p>
                    <h4 className="font-serif text-base font-semibold text-[#FFFFFF] mt-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#CBD5E1] mt-1">{item.conferringBody}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Professional Memberships */}
            <div className="border border-[#FBF9F5]/15 bg-[#132D52]/55 p-6 sm:p-7">
              <h3 className="font-serif text-xl font-semibold text-[#FFFFFF] mb-5 pb-3 border-b border-[#C5A059]/40">
                Professional Memberships
              </h3>
              <div className="space-y-6">
                {memberships.map((item) => (
                  <div key={item.id}>
                    <p className="text-xs font-bold text-[#C5A059] tabular-nums">
                      {item.year} <span aria-hidden="true">·</span> {item.scope}
                    </p>
                    <h4 className="font-serif text-base font-semibold text-[#FFFFFF] mt-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#CBD5E1] mt-1">{item.conferringBody}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Invited Lectures & Keynotes */}
            <div className="border border-[#FBF9F5]/15 bg-[#132D52]/55 p-6 sm:p-7">
              <h3 className="font-serif text-xl font-semibold text-[#FFFFFF] mb-5 pb-3 border-b border-[#C5A059]/40">
                Invited Lectures &amp; Keynotes
              </h3>
              <div className="space-y-6">
                {keynotes.map((item) => (
                  <div key={item.id}>
                    <p className="text-xs font-bold text-[#C5A059] tabular-nums">
                      {item.year} <span aria-hidden="true">·</span> {item.scope}
                    </p>
                    <h4 className="font-serif text-base font-semibold text-[#FFFFFF] mt-1">
                      {item.title}
                    </h4>
                    <p className="text-sm text-[#CBD5E1] mt-1">{item.conferringBody}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Publications & Conferences */}
      <section id="publications" className="bg-[#FBF9F5] border-b border-[#E2DFD7] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-10 pb-5 border-b border-[#E2DFD7] flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#A8843E] mb-2">
                06. Scholarly Output
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#0B1F3A]">
                Publications &amp; Conferences
              </h2>
            </div>

            {/* Interactive Filter Tabs */}
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EDEAE1] border border-[#E2DFD7] rounded"
              role="tablist"
              aria-label="Filter academic publications"
            >
              {filterTabs.map((tab) => {
                const isActive = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs font-bold rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${
                      isActive
                        ? 'bg-[#0B1F3A] text-[#FBF9F5]'
                        : 'text-[#334155] hover:text-[#0B1F3A] hover:bg-[#FFFFFF]/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-[#FFFFFF] border border-[#E2DFD7] divide-y divide-[#E2DFD7]">
            {filteredPublications.map((pub) => (
              <article
                key={pub.id}
                className="p-6 sm:p-7 flex flex-col md:flex-row md:items-start justify-between gap-5 hover:bg-[#FBF9F5]/60 transition-colors duration-150"
              >
                <div className="space-y-2 max-w-[74ch]">
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                    <span className="font-bold text-[#A8843E] tabular-nums">{pub.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-bold text-[#1E3A8A]">
                      {pub.category === 'Journal'
                        ? 'Journal Publication'
                        : pub.category === 'Conference'
                          ? 'Conference Presentation'
                          : 'Workshop / FDP'}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{pub.venue}</span>
                  </div>

                  <h3 className="font-serif text-lg sm:text-xl font-semibold text-[#0B1F3A]">
                    <a
                      href={pub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1E3A8A] transition-colors inline-flex items-baseline gap-1.5"
                    >
                      <span>{pub.title}</span>
                    </a>
                  </h3>

                  <p className="text-sm text-[#334155]">{pub.authors}</p>
                  <p className="text-xs text-[#64748B] tabular-nums">{pub.citationDetails}</p>
                </div>

                <div className="flex items-center gap-3 shrink-0 pt-1">
                  <button
                    type="button"
                    onClick={() => handleCopyCitation(pub)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-bold text-[#334155] hover:text-[#0B1F3A] bg-[#FBF9F5] border border-[#E2DFD7] hover:border-[#C5A059] rounded transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
                  >
                    {copiedId === pub.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#1E3A8A]" aria-hidden="true" />
                        <span>Copied Citation</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Cite</span>
                      </>
                    )}
                  </button>

                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#1E3A8A] hover:text-[#0B1F3A] border border-[#1E3A8A]/30 hover:border-[#1E3A8A] rounded transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
                  >
                    <span>View Record</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Institutional Contributions */}
      <section id="contributions" className="bg-[#FFFFFF] border-b border-[#E2DFD7] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12 pb-5 border-b border-[#E2DFD7] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#A8843E] mb-2">
                07. Quality &amp; Governance
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#0B1F3A]">
                Institutional Contributions
              </h2>
            </div>
            <p className="text-sm text-[#475569]">
              Accreditation, Curriculum Reform, Mentoring &amp; Global Partnerships
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {profile.institutionalContributions.map((item) => (
              <article
                key={item.id}
                className="bg-[#FBF9F5] border border-[#E2DFD7] p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 mb-4 pb-3 border-b border-[#E2DFD7]">
                    <span className="font-serif text-lg font-semibold text-[#A8843E] tabular-nums">
                      {item.index}.
                    </span>
                    <span className="text-xs text-[#64748B] truncate">{item.area}</span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#334155]">
                    {item.description}
                  </p>
                </div>

                <p className="mt-6 pt-4 border-t border-[#E2DFD7] text-xs font-bold text-[#1E3A8A]">
                  {item.outcome}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
