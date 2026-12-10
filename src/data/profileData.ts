export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  institution: string;
  responsibilities: string;
  initiatives: string;
}

export interface QualificationItem {
  id: string;
  degree: string;
  specialization: string;
  university: string;
  year: string;
  distinction: string;
}

export interface PublicationItem {
  id: string;
  category: 'Journal' | 'Conference' | 'Workshop';
  year: string;
  title: string;
  authors: string;
  venue: string;
  citationDetails: string;
  url: string;
}

export interface RecognitionItem {
  id: string;
  type: 'Award' | 'Membership' | 'Keynote';
  year: string;
  title: string;
  conferringBody: string;
  scope: string;
}

export interface InstitutionalContributionItem {
  id: string;
  index: string;
  title: string;
  area: string;
  description: string;
  outcome: string;
}

export interface GalleryPhoto {
  id: string;
  figNumber: string;
  src: string;
  alt: string;
  title: string;
  category: string;
  dateAndVenue: string;
  caption: string;
  featured?: boolean;
}

export interface AcademicProfile {
  fullName: string;
  initials: string;
  designation: string;
  department: string;
  institution: string;
  institutionLocation: string;
  headline: string;
  introSummary: string;
  portraitUrl: string;
  portraitCaption: string;
  vercelProjectSlug: string;
  metrics: {
    leadershipYears: string;
    leadershipLabel: string;
    publicationsCount: string;
    publicationsLabel: string;
    scholarsCount: string;
    scholarsLabel: string;
    accreditationStatus: string;
    accreditationLabel: string;
  };
  about: {
    academicBackground: string;
    professionalJourney: string;
    teachingPhilosophy: string;
    leadershipVision: string;
    pullQuote: string;
    coreValues: string[];
    educationalMission: string;
  };
  experience: ExperienceItem[];
  qualifications: {
    degrees: QualificationItem[];
    certifications: string[];
    distinctions: string[];
  };
  teachingAndResearch: {
    subjectsTaught: string[];
    researchInterests: string[];
    booksAndChapters: { title: string; publisher: string; year: string; role: string }[];
    patents: { title: string; patentNumber: string; status: string }[];
    researchProjects: { title: string; fundingAgency: string; duration: string; role: string }[];
    collaborations: string[];
  };
  recognitions: RecognitionItem[];
  publications: PublicationItem[];
  institutionalContributions: InstitutionalContributionItem[];
  gallery: GalleryPhoto[];
  contact: {
    officialEmail: string;
    officePhone: string;
    institutionAddress: string;
    officeHours: string;
    linkedinUrl: string;
    googleScholarUrl: string;
    researchGateUrl: string;
    orcidUrl: string;
  };
}

export const defaultProfileData: AcademicProfile = {
  fullName: '[Client Full Name]',
  initials: 'CN',
  designation: '[Designation — e.g., Director / Principal / Dean / Professor]',
  department: '[Department / School Name]',
  institution: '[Institution / University Name]',
  institutionLocation: '[City, Country]',
  headline: 'Leading Education. Inspiring Innovation. Shaping the Future.',
  introSummary:
    '[Brief executive introduction summarizing years of academic leadership, institutional stewardship, scholarly research impact, and commitment to higher education excellence.]',
  portraitUrl: '/src/assets/images/hero_academic_portrait_1796911627591.jpg',
  portraitCaption: 'Executive Academic Portrait · [Client Full Name], [Academic Designation]',
  vercelProjectSlug: 'design-2-portfolio',
  metrics: {
    leadershipYears: '[XX+ Years]',
    leadershipLabel: 'Academic & Administrative Leadership',
    publicationsCount: '[XX+ Works]',
    publicationsLabel: 'Peer-Reviewed Journals & Books',
    scholarsCount: '[XX+ Mentored]',
    scholarsLabel: 'Doctoral & Postgraduate Scholars',
    accreditationStatus: '[NAAC / NBA / Global]',
    accreditationLabel: 'Accreditation & Quality Frameworks',
  },
  about: {
    academicBackground:
      '[Editable Placeholder: Provide an overview of the client’s foundational academic training, doctoral research focus, and scholarly discipline across higher education institutions.]',
    professionalJourney:
      '[Editable Placeholder: Detail the progression from faculty appointments and departmental chairmanship to executive institutional leadership as Dean, Principal, or Director.]',
    teachingPhilosophy:
      '[Editable Placeholder: Describe the pedagogical approach—combining rigorous theoretical foundations, interdisciplinary inquiry, critical mentorship, and real-world research application.]',
    leadershipVision:
      '[Editable Placeholder: Articulate the strategic vision for academic governance, faculty empowerment, global research partnerships, and student-centered institutional growth.]',
    pullQuote:
      '“Higher education flourishes where rigorous scholarship meets compassionate governance and enduring institutional purpose.”',
    coreValues: [
      '[Core Value 01 — e.g., Academic Integrity & Scholarly Rigor]',
      '[Core Value 02 — e.g., Inclusive Student Mentorship]',
      '[Core Value 03 — e.g., Transparent Institutional Governance]',
      '[Core Value 04 — e.g., Interdisciplinary Research Innovation]',
    ],
    educationalMission:
      '[Editable Placeholder: Summarize the overarching educational mission guiding curriculum reform, accreditation benchmarks, and community outreach.]',
  },
  experience: [
    {
      id: 'exp-1',
      period: '[YYYY – Present]',
      role: '[Current Executive Role — e.g., Director / Principal / Dean]',
      institution: '[Current Institution Name, Location]',
      responsibilities:
        '[Editable Placeholder: Overseeing academic strategy, institutional accreditation, faculty recruitment, statutory board governance, and budget stewardship.]',
      initiatives:
        '[Editable Placeholder: Key institutional milestones, centers of excellence established, or global academic partnerships initiated.]',
    },
    {
      id: 'exp-2',
      period: '[YYYY – YYYY]',
      role: '[Prior Leadership Role — e.g., Dean of Academics / Head of Department]',
      institution: '[Institution Served, Location]',
      responsibilities:
        '[Editable Placeholder: Leading departmental curriculum modernization, research output expansion, and postgraduate program administration.]',
      initiatives:
        '[Editable Placeholder: Outcome-based education implementation, laboratory modernization, or interdisciplinary degree launches.]',
    },
    {
      id: 'exp-3',
      period: '[YYYY – YYYY]',
      role: '[Faculty Role — e.g., Professor / Associate Professor]',
      institution: '[Institution Served, Location]',
      responsibilities:
        '[Editable Placeholder: Delivering core graduate and undergraduate lectures, supervising doctoral theses, and leading sponsored research labs.]',
      initiatives:
        '[Editable Placeholder: Industry-academic colloquia, student research fellowships, and scholarly publication series.]',
    },
  ],
  qualifications: {
    degrees: [
      {
        id: 'deg-1',
        degree: '[Doctoral Degree — e.g., Ph.D.]',
        specialization: '[Specialization / Research Domain]',
        university: '[Awarding University Name]',
        year: '[Year]',
        distinction: '[Thesis Topic or Academic Distinction Placeholder]',
      },
      {
        id: 'deg-2',
        degree: '[Postgraduate Degree — e.g., M.Tech / M.A. / M.Sc.]',
        specialization: '[Specialization / Major]',
        university: '[Awarding University Name]',
        year: '[Year]',
        distinction: '[Honors / Merit Rank Placeholder]',
      },
      {
        id: 'deg-3',
        degree: '[Undergraduate Degree — e.g., B.E. / B.A. / B.Sc.]',
        specialization: '[Discipline]',
        university: '[Awarding University Name]',
        year: '[Year]',
        distinction: '[Class / Distinction Placeholder]',
      },
    ],
    certifications: [
      '[Executive Leadership Certification — e.g., Academic Leadership Program, Issuing Body, Year]',
      '[Quality Assurance / Accreditation Assessor Certification — e.g., NAAC / NBA / ISO, Year]',
      '[Postdoctoral Fellowship or Specialized Teaching Credential — Institution, Year]',
    ],
    distinctions: [
      '[University Gold Medal / First Rank Distinction — Year]',
      '[Doctoral Research Fellowship or Merit Scholarship — Granting Body]',
      '[Honorary Academic Citation or Distinguished Alumnus Recognition]',
    ],
  },
  teachingAndResearch: {
    subjectsTaught: [
      '[Course 01 — e.g., Advanced Core Theory & Methodology]',
      '[Course 02 — e.g., Research Design & Academic Writing]',
      '[Course 03 — e.g., Postgraduate Seminar in Specialization]',
      '[Course 04 — e.g., Institutional Policy & Applied Systems]',
    ],
    researchInterests: [
      '[Research Domain 01 — Primary Scholarly Area]',
      '[Research Domain 02 — Interdisciplinary Focus]',
      '[Research Domain 03 — Emerging Technology / Policy]',
      '[Research Domain 04 — Pedagogical & Curricular Innovation]',
    ],
    booksAndChapters: [
      {
        title: '[Book or Edited Volume Title Placeholder]',
        publisher: '[Academic Publisher Name]',
        year: '[Year]',
        role: '[Author / Co-Editor]',
      },
      {
        title: '[Book Chapter Title Placeholder]',
        publisher: '[Publisher / Edited Monograph Name]',
        year: '[Year]',
        role: '[Contributing Author]',
      },
    ],
    patents: [
      {
        title: '[Patent / Intellectual Property Filing Title Placeholder]',
        patentNumber: '[Application / Grant No.]',
        status: '[Granted / Published — Year]',
      },
    ],
    researchProjects: [
      {
        title: '[Sponsored Research Project Title Placeholder]',
        fundingAgency: '[National / International Funding Council]',
        duration: '[YYYY – YYYY]',
        role: '[Principal Investigator]',
      },
      {
        title: '[Institutional Collaborative Grant Title Placeholder]',
        fundingAgency: '[Funding Body / Industry Partner]',
        duration: '[YYYY – YYYY]',
        role: '[Co-Principal Investigator]',
      },
    ],
    collaborations: [
      '[International University Partner — Joint Research & Faculty Exchange]',
      '[National Research Laboratory or Council Collaboration]',
      '[Industry Center of Excellence & Applied R&D Consortium]',
    ],
  },
  recognitions: [
    {
      id: 'rec-1',
      type: 'Award',
      year: '[Year]',
      title: '[National / International Academic Excellence Award Placeholder]',
      conferringBody: '[Conferring Institution / Ministry / Society]',
      scope: 'National Recognition',
    },
    {
      id: 'rec-2',
      type: 'Award',
      year: '[Year]',
      title: '[Distinguished Leadership / Best Educator Honor Placeholder]',
      conferringBody: '[Professional Association / University]',
      scope: 'Institutional Excellence',
    },
    {
      id: 'rec-3',
      type: 'Membership',
      year: '[Active]',
      title: '[Fellow / Senior Member — Prestigious Academic Body]',
      conferringBody: '[Professional Society Name]',
      scope: 'Professional Membership',
    },
    {
      id: 'rec-4',
      type: 'Membership',
      year: '[Active]',
      title: '[Editorial Board Member / Peer Reviewer]',
      conferringBody: '[Indexed International Journal Name]',
      scope: 'Editorial Service',
    },
    {
      id: 'rec-5',
      type: 'Keynote',
      year: '[Year]',
      title: '[Keynote Address: Conference Theme Placeholder]',
      conferringBody: '[International Summit / Host University]',
      scope: 'Keynote Lecture',
    },
    {
      id: 'rec-6',
      type: 'Keynote',
      year: '[Year]',
      title: '[Invited Plenary Lecture & Convocation Address Placeholder]',
      conferringBody: '[Host Institution / Academic Forum]',
      scope: 'Invited Lecture',
    },
  ],
  publications: [
    {
      id: 'pub-1',
      category: 'Journal',
      year: '[YYYY]',
      title: '[Peer-Reviewed Journal Article Title Placeholder — Primary Research Study]',
      authors: '[Client Name], [Co-Author Name(s)]',
      venue: '[Indexed International Journal Name]',
      citationDetails: 'Vol. [X], Issue [Y], pp. [XX–XX] · DOI: [10.xxxx/placeholder]',
      url: 'https://scholar.google.com',
    },
    {
      id: 'pub-2',
      category: 'Journal',
      year: '[YYYY]',
      title: '[Peer-Reviewed Journal Article Title Placeholder — Interdisciplinary Investigation]',
      authors: '[Client Name], [Co-Author Name(s)]',
      venue: '[Academic Journal Name]',
      citationDetails: 'Vol. [X], Issue [Y], pp. [XX–XX] · DOI: [10.xxxx/placeholder]',
      url: 'https://scholar.google.com',
    },
    {
      id: 'pub-3',
      category: 'Conference',
      year: '[YYYY]',
      title: '[International Conference Paper Title Placeholder]',
      authors: '[Client Name], [Co-Author Name(s)]',
      venue: '[Proceedings of International Conference Name, City]',
      citationDetails: 'pp. [XX–XX] · Indexed Proceedings',
      url: 'https://scholar.google.com',
    },
    {
      id: 'pub-4',
      category: 'Conference',
      year: '[YYYY]',
      title: '[National Symposium Research Presentation Placeholder]',
      authors: '[Client Name]',
      venue: '[Annual Academic Symposium / Host Institution]',
      citationDetails: 'Peer-Reviewed Abstract & Full Paper',
      url: 'https://scholar.google.com',
    },
    {
      id: 'pub-5',
      category: 'Workshop',
      year: '[YYYY]',
      title: '[Faculty Development Program (FDP) & Curriculum Design Workshop]',
      authors: 'Convenor & Resource Person: [Client Name]',
      venue: '[Host University / Academic Staff College]',
      citationDetails: '[X-Day National Workshop on Outcome-Based Education & Research]',
      url: 'https://scholar.google.com',
    },
    {
      id: 'pub-6',
      category: 'Workshop',
      year: '[YYYY]',
      title: '[Executive Seminar on Accreditation & Institutional Quality Assurance]',
      authors: 'Lead Facilitator: [Client Name]',
      venue: '[Higher Education Forum / Institution]',
      citationDetails: 'Invited Seminar for Academic Deans & Department Heads',
      url: 'https://scholar.google.com',
    },
  ],
  institutionalContributions: [
    {
      id: 'inst-1',
      index: '01',
      title: 'Accreditation & Quality Initiatives',
      area: 'NAAC · NBA · IQAC Governance',
      description:
        '[Editable Placeholder: Spearheading institutional self-study reports, quality assurance audits, and national/international accreditation cycles.]',
      outcome: '[Accreditation Grade / Benchmark Placeholder]',
    },
    {
      id: 'inst-2',
      index: '02',
      title: 'Curriculum Development',
      area: 'Board of Studies · Academic Council',
      description:
        '[Editable Placeholder: Architecting outcome-based, interdisciplinary curricula aligned with national education policies and global standards.]',
      outcome: '[Programs & Syllabi Revised Placeholder]',
    },
    {
      id: 'inst-3',
      index: '03',
      title: 'Faculty Development',
      area: 'Pedagogy · Research Capacity',
      description:
        '[Editable Placeholder: Organizing structured Faculty Development Programs, research grant clinics, and teaching excellence workshops.]',
      outcome: '[Faculty & Workshops Conducted Placeholder]',
    },
    {
      id: 'inst-4',
      index: '04',
      title: 'Student Mentoring',
      area: 'Doctoral & Undergraduate Guidance',
      description:
        '[Editable Placeholder: Supervising Ph.D. dissertations, postgraduate theses, and student innovation cohorts toward scholarly fellowships.]',
      outcome: '[Scholars Supervised Placeholder]',
    },
    {
      id: 'inst-5',
      index: '05',
      title: 'Industry & Academic Collaborations',
      area: 'MoUs · Global Exchanges',
      description:
        '[Editable Placeholder: Establishing strategic Memoranda of Understanding with international universities, research councils, and industry partners.]',
      outcome: '[Active MoUs & Partnerships Placeholder]',
    },
    {
      id: 'inst-6',
      index: '06',
      title: 'Institutional Infrastructure',
      area: 'Centers of Excellence · Libraries',
      description:
        '[Editable Placeholder: Developing modern research laboratories, digital learning repositories, and interdisciplinary academic centers.]',
      outcome: '[Centers & Facilities Established Placeholder]',
    },
  ],
  gallery: [
    {
      id: 'gal-1',
      figNumber: 'Fig. 01',
      src: '/src/assets/images/gallery_campus_architecture_1796911627437.jpg',
      alt: 'Heritage university campus quadrangle and limestone colonnades at golden hour',
      title: 'Institutional Campus & Academic Heritage',
      category: 'Campus Architecture',
      dateAndVenue: '[Institution Campus · Placeholder Year]',
      caption:
        '[Editable Caption: Main academic quadrangle and administrative wing representing institutional continuity and scholarly environment.]',
      featured: true,
    },
    {
      id: 'gal-2',
      figNumber: 'Fig. 02',
      src: '/src/assets/images/gallery_convocation_keynote_1796911627344.jpg',
      alt: 'Senior academic leader delivering a keynote lecture at a university auditorium podium',
      title: 'International Convocation Keynote Address',
      category: 'Keynote & Convocation',
      dateAndVenue: '[University Auditorium · Placeholder Date]',
      caption:
        '[Editable Caption: Delivering the keynote address on global academic innovation and institutional leadership.]',
    },
    {
      id: 'gal-3',
      figNumber: 'Fig. 03',
      src: '/src/assets/images/gallery_research_symposium_1796911627771.jpg',
      alt: 'Academic scholars collaborating during an international research symposium roundtable',
      title: 'International Research Symposium Roundtable',
      category: 'Research Conference',
      dateAndVenue: '[Symposium Hall · Placeholder Date]',
      caption:
        '[Editable Caption: Inter-institutional faculty roundtable reviewing collaborative research initiatives and curriculum frameworks.]',
    },
    {
      id: 'gal-4',
      figNumber: 'Fig. 04',
      src: '/src/assets/images/gallery_award_ceremony_1796911628573.jpg',
      alt: 'Academic excellence medallion resting on a cloth-bound university monograph',
      title: 'Academic Excellence Medallion & Monograph',
      category: 'Awards & Honors',
      dateAndVenue: '[Annual Honors Ceremony · Placeholder Date]',
      caption:
        '[Editable Caption: Commemorative academic distinction and published scholarly monograph honored for institutional service.]',
    },
    {
      id: 'gal-5',
      figNumber: 'Fig. 05',
      src: '/src/assets/images/gallery_mentoring_seminar_1796911629016.jpg',
      alt: 'Senior professor mentoring graduate fellows in a wood-paneled university library',
      title: 'Doctoral & Graduate Research Seminar',
      category: 'Mentorship & Teaching',
      dateAndVenue: '[Central Research Library · Placeholder Date]',
      caption:
        '[Editable Caption: Guiding doctoral fellows and postgraduate scholars through primary archival and experimental research.]',
    },
  ],
  contact: {
    officialEmail: '[director.office@institution.edu]',
    officePhone: '[+XX (0) XXX-XXX-XXXX]',
    institutionAddress: '[Office of the Director / Dean, Institution Name, Street Address, City, Postal Code]',
    officeHours: 'Monday – Friday · 09:30 AM – 05:00 PM (By Prior Appointment)',
    linkedinUrl: 'https://www.linkedin.com',
    googleScholarUrl: 'https://scholar.google.com',
    researchGateUrl: 'https://www.researchgate.net',
    orcidUrl: 'https://orcid.org',
  },
};

export function computeInitials(fullName: string, explicitInitials?: string): string {
  const cleanedExplicit = explicitInitials?.trim();
  if (cleanedExplicit && cleanedExplicit.length >= 1 && cleanedExplicit.length <= 3) {
    return cleanedExplicit.toUpperCase();
  }
  const stripped = fullName
    .replace(/\[|\]/g, '')
    .replace(/\b(Dr|Prof|Professor|Mr|Ms|Mrs)\b\.?/gi, '')
    .trim();
  const parts = stripped.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'AP';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function slugifyName(name: string): string {
  const cleaned = name
    .replace(/\[|\]/g, '')
    .replace(/\b(Dr|Prof|Professor)\b\.?/gi, '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned ? `${cleaned}-academic-portfolio` : 'design-2-portfolio';
}

export function downloadFormattedCv(profile: AcademicProfile): void {
  const escapeHtml = (value: string) =>
    value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const htmlContent = `<!DOCTYPE html>
<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" lang="en">
<head>
  <meta charset="utf-8" />
  <title>Curriculum Vitae - ${escapeHtml(profile.fullName)}</title>
  <style>
    body { font-family: Georgia, "Times New Roman", serif; color: #1E293B; max-width: 780px; margin: 40px auto; line-height: 1.55; padding: 0 24px; }
    h1 { color: #0B1F3A; font-size: 26px; margin-bottom: 4px; border-bottom: 2px solid #C5A059; padding-bottom: 8px; }
    .subtitle { font-family: Arial, sans-serif; font-size: 13px; color: #1E3A8A; font-weight: bold; margin-bottom: 4px; }
    .contact { font-family: Arial, sans-serif; font-size: 11px; color: #475569; margin-bottom: 20px; }
    h2 { color: #0B1F3A; font-size: 15px; text-transform: uppercase; letter-spacing: 0.08em; border-bottom: 1px solid #CBD5E1; padding-bottom: 4px; margin-top: 24px; }
    h3 { font-size: 14px; color: #0F172A; margin: 12px 0 2px; }
    .meta { font-family: Arial, sans-serif; font-size: 12px; color: #64748B; margin-bottom: 6px; }
    p, li { font-family: Arial, sans-serif; font-size: 12px; color: #334155; }
    ul { padding-left: 18px; }
  </style>
</head>
<body>
  <h1>${escapeHtml(profile.fullName)}</h1>
  <div class="subtitle">${escapeHtml(profile.designation)} · ${escapeHtml(profile.department)} · ${escapeHtml(profile.institution)}</div>
  <div class="contact">
    Email: ${escapeHtml(profile.contact.officialEmail)} | Phone: ${escapeHtml(profile.contact.officePhone)}<br/>
    Address: ${escapeHtml(profile.contact.institutionAddress)}
  </div>

  <h2>Executive Profile</h2>
  <p>${escapeHtml(profile.introSummary)}</p>
  <p><strong>Academic Background:</strong> ${escapeHtml(profile.about.academicBackground)}</p>
  <p><strong>Leadership Vision:</strong> ${escapeHtml(profile.about.leadershipVision)}</p>

  <h2>Leadership &amp; Administrative Experience</h2>
  ${profile.experience
    .map(
      (exp) => `
    <h3>${escapeHtml(exp.role)} — ${escapeHtml(exp.institution)}</h3>
    <div class="meta">${escapeHtml(exp.period)}</div>
    <p><strong>Responsibilities:</strong> ${escapeHtml(exp.responsibilities)}<br/>
    <strong>Initiatives:</strong> ${escapeHtml(exp.initiatives)}</p>`
    )
    .join('')}

  <h2>Academic Qualifications</h2>
  <ul>
    ${profile.qualifications.degrees
      .map(
        (d) =>
          `<li><strong>${escapeHtml(d.degree)}</strong> (${escapeHtml(d.specialization)}) — ${escapeHtml(d.university)}, ${escapeHtml(d.year)} · ${escapeHtml(d.distinction)}</li>`
      )
      .join('')}
  </ul>
  <p><strong>Certifications:</strong> ${profile.qualifications.certifications.map(escapeHtml).join(' | ')}</p>

  <h2>Teaching &amp; Research</h2>
  <p><strong>Subjects Taught:</strong> ${profile.teachingAndResearch.subjectsTaught.map(escapeHtml).join(', ')}</p>
  <p><strong>Research Interests:</strong> ${profile.teachingAndResearch.researchInterests.map(escapeHtml).join(', ')}</p>

  <h2>Selected Publications &amp; Conferences</h2>
  <ul>
    ${profile.publications
      .map(
        (p) =>
          `<li>[${escapeHtml(p.year)}] <strong>${escapeHtml(p.title)}</strong> — ${escapeHtml(p.authors)}. <em>${escapeHtml(p.venue)}</em> (${escapeHtml(p.citationDetails)}).</li>`
      )
      .join('')}
  </ul>

  <h2>Awards, Memberships &amp; Recognition</h2>
  <ul>
    ${profile.recognitions
      .map(
        (r) =>
          `<li>[${escapeHtml(r.year)}] <strong>${escapeHtml(r.title)}</strong> — ${escapeHtml(r.conferringBody)} (${escapeHtml(r.scope)})</li>`
      )
      .join('')}
  </ul>

  <h2>Institutional Contributions</h2>
  <ul>
    ${profile.institutionalContributions
      .map(
        (c) =>
          `<li><strong>${escapeHtml(c.title)}:</strong> ${escapeHtml(c.description)} (${escapeHtml(c.outcome)})</li>`
      )
      .join('')}
  </ul>
</body>
</html>`;

  const blob = new Blob(['\ufeff', htmlContent], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  const slug =
    profile.fullName === defaultProfileData.fullName
      ? 'design-2-portfolio'
      : slugifyName(profile.fullName);
  anchor.href = url;
  anchor.download = `${slug}.doc`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
