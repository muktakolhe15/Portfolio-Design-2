import { AcademicProfile } from '../data/profileData';

interface EditorialSectionsProps {
  profile: AcademicProfile;
}

export function EditorialSections({ profile }: EditorialSectionsProps) {
  return (
    <>
      {/* Section 2: About & Professional Profile */}
      <section id="about" className="bg-[#FBF9F5] border-b border-[#E2DFD7] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12 pb-5 border-b border-[#E2DFD7] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#A8843E] mb-2">
                01. Executive Biography
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#0B1F3A]">
                About &amp; Professional Profile
              </h2>
            </div>
            <p className="text-sm text-[#475569]">
              {profile.fullName} · {profile.institution}
            </p>
          </div>

          {/* 70/30 Asymmetric Reading Canvas */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            <div className="lg:col-span-8 space-y-8 max-w-[70ch]">
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-3">
                  Academic Background &amp; Professional Journey
                </h3>
                <p className="text-base leading-[1.78] text-[#334155] first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:text-[#0B1F3A] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none">
                  {profile.about.academicBackground}
                </p>
                <p className="text-base leading-[1.78] text-[#334155] mt-4">
                  {profile.about.professionalJourney}
                </p>
              </div>

              <div className="pt-6 border-t border-[#E2DFD7] grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#0B1F3A] mb-2.5">
                    Teaching Philosophy
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-[#334155]">
                    {profile.about.teachingPhilosophy}
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#0B1F3A] mb-2.5">
                    Leadership Vision
                  </h3>
                  <p className="text-[15px] leading-[1.7] text-[#334155]">
                    {profile.about.leadershipVision}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Margin Sidebar: Pull Quote, Core Values & Mission */}
            <aside className="lg:col-span-4 space-y-8">
              <blockquote className="py-6 border-y border-[#C5A059]">
                <p className="font-serif italic text-xl leading-relaxed text-[#0B1F3A]">
                  {profile.about.pullQuote}
                </p>
                <footer className="mt-3 text-xs tracking-wide text-[#475569]">
                  — {profile.fullName}
                </footer>
              </blockquote>

              <div className="bg-[#FFFFFF] border border-[#E2DFD7] p-6 space-y-5">
                <div>
                  <h3 className="font-serif text-lg font-semibold text-[#0B1F3A] mb-3">
                    Core Academic Values
                  </h3>
                  <ul className="space-y-2.5 text-sm text-[#334155]">
                    {profile.about.coreValues.map((value, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="font-serif text-[#A8843E] font-semibold tabular-nums shrink-0">
                          0{idx + 1}.
                        </span>
                        <span>{value}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#E2DFD7]">
                  <h4 className="font-serif text-base font-semibold text-[#0B1F3A] mb-2">
                    Educational Mission
                  </h4>
                  <p className="text-sm leading-relaxed text-[#475569]">
                    {profile.about.educationalMission}
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Section 3: Leadership & Administrative Experience */}
      <section id="leadership" className="bg-[#FFFFFF] border-b border-[#E2DFD7] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12 pb-5 border-b border-[#E2DFD7] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#A8843E] mb-2">
                02. Academic Governance
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#0B1F3A]">
                Leadership &amp; Administrative Experience
              </h2>
            </div>
            <p className="text-sm font-bold text-[#1E3A8A] tabular-nums">
              {profile.metrics.leadershipYears} of Institutional Stewardship
            </p>
          </div>

          <div className="divide-y divide-[#E2DFD7]">
            {profile.experience.map((item) => (
              <article
                key={item.id}
                className="py-8 first:pt-0 last:pb-0 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <p className="text-xs font-bold tracking-wider uppercase text-[#A8843E] tabular-nums mb-1.5">
                    {item.period}
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#0B1F3A]">
                    {item.role}
                  </h3>
                  <p className="text-sm font-bold text-[#1E3A8A] mt-1">
                    {item.institution}
                  </p>
                </div>

                <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-xs font-bold tracking-wider uppercase text-[#64748B] mb-2">
                      Administrative Responsibilities
                    </h4>
                    <p className="text-[15px] leading-[1.7] text-[#334155]">
                      {item.responsibilities}
                    </p>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold tracking-wider uppercase text-[#64748B] mb-2">
                      Institutional Development Initiatives
                    </h4>
                    <p className="text-[15px] leading-[1.7] text-[#334155]">
                      {item.initiatives}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Academic Qualifications */}
      <section id="qualifications" className="bg-[#F5F2EB] border-b border-[#E2DFD7] py-16 lg:py-24">
        <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
          <div className="mb-12 pb-5 border-b border-[#D6D0C4] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#A8843E] mb-2">
                03. Scholarly Credentials
              </p>
              <h2 className="font-serif text-3xl lg:text-4xl font-semibold text-[#0B1F3A]">
                Academic Qualifications
              </h2>
            </div>
            <p className="text-sm text-[#475569]">
              Degrees, Specializations &amp; Academic Distinctions
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Degrees Catalog */}
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E2DFD7] p-6 sm:p-8">
              <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-6 pb-3 border-b border-[#E2DFD7]">
                University Degrees &amp; Specializations
              </h3>
              <dl className="divide-y divide-[#E2DFD7]">
                {profile.qualifications.degrees.map((deg) => (
                  <div key={deg.id} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <dt className="font-serif text-lg font-semibold text-[#0B1F3A]">
                        {deg.degree}
                      </dt>
                      <span className="text-xs font-bold text-[#A8843E] tabular-nums">
                        {deg.year}
                      </span>
                    </div>
                    <dd className="mt-1.5 text-sm text-[#1E3A8A] font-bold">
                      {deg.specialization}
                    </dd>
                    <dd className="mt-1 text-sm text-[#475569]">
                      {deg.university} <span aria-hidden="true">·</span> {deg.distinction}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Certifications & Distinctions */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-[#FFFFFF] border border-[#E2DFD7] p-6 sm:p-8 flex-1">
                <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-4 pb-3 border-b border-[#E2DFD7]">
                  Professional Certifications
                </h3>
                <ul className="space-y-3 text-sm leading-relaxed text-[#334155]">
                  {profile.qualifications.certifications.map((cert, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-[#C5A059] font-bold shrink-0" aria-hidden="true">
                        —
                      </span>
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-[#FFFFFF] border border-[#E2DFD7] p-6 sm:p-8 flex-1">
                <h3 className="font-serif text-xl font-semibold text-[#0B1F3A] mb-4 pb-3 border-b border-[#E2DFD7]">
                  Academic Distinctions
                </h3>
                <ul className="space-y-3 text-sm leading-relaxed text-[#334155]">
                  {profile.qualifications.distinctions.map((dist, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-[#C5A059] font-bold shrink-0" aria-hidden="true">
                        —
                      </span>
                      <span>{dist}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
