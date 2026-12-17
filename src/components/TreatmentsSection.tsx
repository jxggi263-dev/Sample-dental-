import {ArrowUpRight, X} from 'lucide-react';
import {useEffect, useState} from 'react';
import {TREATMENTS, type Treatment, type TreatmentCategory} from '../data/clinicData';

interface TreatmentsSectionProps {
  onSelectTreatmentForBooking: (treatment: Treatment) => void;
}

const FILTER_OPTIONS: {id: TreatmentCategory; label: string}[] = [
  {id: 'all', label: 'All Care'},
  {id: 'preventive', label: 'Preventive'},
  {id: 'restorative', label: 'Restorative'},
  {id: 'cosmetic', label: 'Cosmetic'},
  {id: 'implants', label: 'Implants'},
];

export function TreatmentsSection({onSelectTreatmentForBooking}: TreatmentsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('all');
  const [selectedTreatment, setSelectedTreatment] = useState<Treatment | null>(null);

  const visibleTreatments =
    activeCategory === 'all'
      ? TREATMENTS
      : TREATMENTS.filter((item) => item.category === activeCategory);

  useEffect(() => {
    if (!selectedTreatment) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedTreatment(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedTreatment]);

  return (
    <section id="treatments" className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
      <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-teal-800">Clinical Capabilities</p>
          <h2 className="mt-2 text-balance font-display text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Preventive hygiene, biomimetic repairs, and guided implants under one roof.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter dental treatments by specialty"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-100/90 p-1 self-start lg:self-auto"
        >
          {FILTER_OPTIONS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`min-h-[36px] cursor-pointer rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {visibleTreatments.map((treatment) => {
          const spanClass =
            activeCategory === 'all' && treatment.featured ? 'lg:col-span-2' : 'lg:col-span-1';

          return (
            <button
              key={treatment.id}
              type="button"
              onClick={() => setSelectedTreatment(treatment)}
              className={`group flex cursor-pointer flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 text-left transition-colors duration-150 hover:border-teal-700/50 ${spanClass}`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 text-xs text-slate-500">
                  <div className="flex items-center gap-2">
                    <span>{treatment.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{treatment.duration}</span>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-teal-800"
                    aria-hidden="true"
                  />
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-slate-950">
                  {treatment.number}. {treatment.title}
                </h3>

                <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-slate-600">
                  {treatment.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-100 pt-4 text-xs">
                <span className="font-medium text-slate-700">{treatment.leadClinician}</span>
                <span className="font-mono font-medium text-slate-900 tabular-nums">
                  {treatment.feeRange}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {selectedTreatment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="treatment-drawer-title"
          className="fixed inset-0 z-50 flex justify-end bg-slate-950/35 backdrop-blur-[1px]"
          onClick={() => setSelectedTreatment(null)}
        >
          <div
            className="flex h-full w-full max-w-lg flex-col justify-between overflow-y-auto bg-white p-6 shadow-xl sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <div>
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <span>{selectedTreatment.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{selectedTreatment.duration}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums text-slate-700">
                      {selectedTreatment.feeRange}
                    </span>
                  </div>
                  <h3
                    id="treatment-drawer-title"
                    className="mt-2 font-display text-2xl font-semibold tracking-tight text-slate-950"
                  >
                    {selectedTreatment.number}. {selectedTreatment.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedTreatment(null)}
                  aria-label="Close treatment details"
                  className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-950"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-6">
                <div>
                  <h4 className="text-xs font-semibold tracking-wide text-slate-500">
                    Overview &amp; Lead Clinician
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {selectedTreatment.summary}
                  </p>
                  <p className="mt-2 text-sm font-medium text-slate-900">
                    Supervised by {selectedTreatment.leadClinician}
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-5">
                  <h4 className="text-xs font-semibold tracking-wide text-slate-500">
                    Clinical Outcome
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {selectedTreatment.clinicalOutcome}
                  </p>
                </div>

                <div className="border-t border-slate-200 pt-5">
                  <h4 className="text-xs font-semibold tracking-wide text-slate-500">
                    What to Expect &amp; Preparation
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-700">
                    {selectedTreatment.preparationNotes.map((note, index) => (
                      <li key={note} className="flex gap-3">
                        <span className="font-mono text-xs text-teal-800 tabular-nums pt-0.5">
                          0{index + 1}.
                        </span>
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between gap-4 border-t border-slate-200 pt-5">
              <button
                type="button"
                onClick={() => setSelectedTreatment(null)}
                className="min-h-[44px] cursor-pointer rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-950"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const chosen = selectedTreatment;
                  setSelectedTreatment(null);
                  onSelectTreatmentForBooking(chosen);
                }}
                className="min-h-[44px] cursor-pointer rounded-lg bg-teal-800 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-900 whitespace-nowrap shrink-0"
              >
                Schedule This Care
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
