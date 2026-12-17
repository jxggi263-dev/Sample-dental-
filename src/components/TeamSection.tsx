import {ChevronDown, ChevronUp} from 'lucide-react';
import {useState} from 'react';
import {CLINICIANS, type Clinician} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

interface TeamSectionProps {
  onBookWithClinician: (clinician: Clinician) => void;
}

export function TeamSection({onBookWithClinician}: TeamSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleDetails = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="team" className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
      <div className="max-w-2xl">
        <p className="text-sm font-medium text-teal-800">Clinical Team</p>
        <h2 className="mt-2 text-balance font-display text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
          Dedicated clinicians who manage your care from diagnosis through follow-up.
        </h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          You see the same dentist at each milestone—never rotated through high-volume corporate
          schedules.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
        {CLINICIANS.map((clinician) => {
          const isExpanded = expandedId === clinician.id;

          return (
            <article
              key={clinician.id}
              className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white"
            >
              <div>
                <div className="aspect-[3/4] overflow-hidden border-b border-slate-200 bg-slate-100">
                  <ClinicImage
                    src={clinician.imageSrc}
                    alt={clinician.imageAlt}
                    fallbackTitle={clinician.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                    <span>{clinician.credentials}</span>
                    <span aria-hidden="true">·</span>
                    <span>{clinician.experience}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-slate-950">
                    {clinician.name}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-teal-800">{clinician.role}</p>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{clinician.bio}</p>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => toggleDetails(clinician.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-xs font-medium text-slate-700 underline-offset-4 hover:text-slate-950 hover:underline"
                    >
                      <span>{isExpanded ? 'Hide credentials' : 'Training & clinical focus'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                      )}
                    </button>

                    {isExpanded && (
                      <dl className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-xs leading-relaxed text-slate-600">
                        <div>
                          <dt className="font-semibold text-slate-800">Education &amp; Residency</dt>
                          <dd>{clinician.education}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-slate-800">Primary Focus</dt>
                          <dd>{clinician.focus}</dd>
                        </div>
                        <div>
                          <dt className="font-semibold text-slate-800">Languages</dt>
                          <dd>{clinician.languages}</dd>
                        </div>
                      </dl>
                    )}
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-100 px-6 py-4">
                <button
                  type="button"
                  onClick={() => onBookWithClinician(clinician)}
                  className="min-h-[40px] w-full cursor-pointer rounded-lg border border-slate-200 bg-[#F8FAFB] px-4 py-2 text-xs font-medium text-slate-900 transition-colors duration-150 hover:border-teal-800 hover:bg-teal-800 hover:text-white whitespace-nowrap"
                >
                  Request Visit with {clinician.name}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
