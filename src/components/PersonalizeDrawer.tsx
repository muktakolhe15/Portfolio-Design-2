import { useState, ChangeEvent } from 'react';
import { RotateCcw, Save, Upload, X } from 'lucide-react';
import { AcademicProfile, computeInitials, slugifyName } from '../data/profileData';

interface PersonalizeDrawerProps {
  isOpen: boolean;
  profile: AcademicProfile;
  onClose: () => void;
  onSave: (updated: AcademicProfile) => void;
  onReset: () => void;
}

export function PersonalizeDrawer({
  isOpen,
  profile,
  onClose,
  onSave,
  onReset,
}: PersonalizeDrawerProps) {
  const [draft, setDraft] = useState<AcademicProfile>(profile);

  if (!isOpen) return null;

  const handlePortraitUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDraft((prev) => ({ ...prev, portraitUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFullNameChange = (value: string) => {
    setDraft((prev) => ({
      ...prev,
      fullName: value,
      initials: computeInitials(value),
      vercelProjectSlug: slugifyName(value),
      portraitCaption: `Executive Academic Portrait · ${value}, ${prev.designation}`,
    }));
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#071426]/65 flex justify-end no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Personalize Client Academic Profile"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-[#FFFFFF] h-full overflow-y-auto border-l border-[#C5A059]/60 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 bg-[#0B1F3A] text-[#FBF9F5] px-6 py-4 flex items-center justify-between border-b border-[#C5A059]/40">
          <div>
            <h2 className="font-serif text-lg font-semibold text-[#FFFFFF]">
              Personalize Client Credentials
            </h2>
            <p className="text-xs text-[#CBD5E1]">
              Replace placeholder fields with verified academic details
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center text-[#FBF9F5] hover:bg-[#132D52] rounded cursor-pointer"
            aria-label="Close personalization panel"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 flex-1">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-[#0B1F3A] mb-1">
                Client Full Name
              </label>
              <input
                type="text"
                value={draft.fullName}
                onChange={(e) => handleFullNameChange(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B1F3A] mb-1">
                Logo Initials
              </label>
              <input
                type="text"
                maxLength={3}
                value={draft.initials}
                onChange={(e) =>
                  setDraft({ ...draft, initials: e.target.value.toUpperCase() })
                }
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded focus:border-[#1E3A8A] focus:outline-none uppercase"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0B1F3A] mb-1">
                Academic Designation
              </label>
              <input
                type="text"
                value={draft.designation}
                onChange={(e) => setDraft({ ...draft, designation: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B1F3A] mb-1">
                Department / School
              </label>
              <input
                type="text"
                value={draft.department}
                onChange={(e) => setDraft({ ...draft, department: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0B1F3A] mb-1">
                Institution Name
              </label>
              <input
                type="text"
                value={draft.institution}
                onChange={(e) => setDraft({ ...draft, institution: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B1F3A] mb-1">
                City, Country
              </label>
              <input
                type="text"
                value={draft.institutionLocation}
                onChange={(e) =>
                  setDraft({ ...draft, institutionLocation: e.target.value })
                }
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1F3A] mb-1">
              Executive Headline
            </label>
            <input
              type="text"
              value={draft.headline}
              onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded focus:border-[#1E3A8A] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1F3A] mb-1">
              Short Leadership Introduction
            </label>
            <textarea
              rows={3}
              value={draft.introSummary}
              onChange={(e) => setDraft({ ...draft, introSummary: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded focus:border-[#1E3A8A] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1F3A] mb-1.5">
              Client Portrait Photograph
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <label className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-[#0B1F3A] bg-[#FBF9F5] border border-[#C5A059] rounded cursor-pointer hover:bg-[#F5F2EB]">
                <Upload className="w-3.5 h-3.5 text-[#A8843E]" aria-hidden="true" />
                <span>Upload Portrait Image</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handlePortraitUpload}
                  className="sr-only"
                />
              </label>
              <span className="text-xs text-[#64748B]">
                Or paste image URL below
              </span>
            </div>
            <input
              type="url"
              value={draft.portraitUrl}
              onChange={(e) => setDraft({ ...draft, portraitUrl: e.target.value })}
              className="mt-2 w-full px-3 py-2 text-xs border border-[#CBD5E1] rounded focus:border-[#1E3A8A] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0B1F3A] mb-1">
                Official Email
              </label>
              <input
                type="email"
                value={draft.contact.officialEmail}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, officialEmail: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B1F3A] mb-1">
                Office Phone
              </label>
              <input
                type="text"
                value={draft.contact.officePhone}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, officePhone: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1F3A] mb-1">
              Institution Address
            </label>
            <input
              type="text"
              value={draft.contact.institutionAddress}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  contact: { ...draft.contact, institutionAddress: e.target.value },
                })
              }
              className="w-full px-3 py-2 text-sm border border-[#CBD5E1] rounded focus:border-[#1E3A8A] focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#0B1F3A] mb-1">
                LinkedIn URL
              </label>
              <input
                type="url"
                value={draft.contact.linkedinUrl}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, linkedinUrl: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs border border-[#CBD5E1] rounded focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B1F3A] mb-1">
                Google Scholar URL
              </label>
              <input
                type="url"
                value={draft.contact.googleScholarUrl}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, googleScholarUrl: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs border border-[#CBD5E1] rounded focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#0B1F3A] mb-1">
                ResearchGate URL
              </label>
              <input
                type="url"
                value={draft.contact.researchGateUrl}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contact: { ...draft.contact, researchGateUrl: e.target.value },
                  })
                }
                className="w-full px-3 py-2 text-xs border border-[#CBD5E1] rounded focus:border-[#1E3A8A] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#0B1F3A] mb-1">
              Vercel Project Slug Preview
            </label>
            <div className="flex items-center border border-[#CBD5E1] rounded overflow-hidden">
              <input
                type="text"
                value={draft.vercelProjectSlug}
                onChange={(e) => setDraft({ ...draft, vercelProjectSlug: e.target.value })}
                className="flex-1 px-3 py-2 text-xs focus:outline-none"
              />
              <span className="px-3 py-2 text-xs bg-[#F5F2EB] text-[#475569] border-l border-[#CBD5E1]">
                .vercel.app
              </span>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-[#FBF9F5] px-6 py-4 border-t border-[#E2DFD7] flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              onReset();
              onClose();
            }}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#475569] hover:text-[#0B1F3A] border border-[#E2DFD7] bg-[#FFFFFF] rounded cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Reset Placeholders</span>
          </button>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-bold text-[#334155] hover:text-[#0B1F3A] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onSave(draft);
                onClose();
              }}
              className="inline-flex items-center gap-1.5 px-5 py-2 text-xs font-bold text-[#FBF9F5] bg-[#0B1F3A] hover:bg-[#132D52] rounded cursor-pointer"
            >
              <Save className="w-3.5 h-3.5 text-[#C5A059]" aria-hidden="true" />
              <span>Apply Changes</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
