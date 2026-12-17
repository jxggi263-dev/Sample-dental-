import {CLINIC_IMAGES, PATIENT_OUTCOMES, TECHNOLOGY_METRICS} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

export function TechnologyAndProof() {
  return (
    <section id="technology" className="border-y border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <div className="h-72 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:h-96 lg:h-full">
              <ClinicImage
                src={CLINIC_IMAGES.cbctScanner}
                alt="3D intraoral optical dental scanner and digital diagnostics display on a stone counter"
                fallbackTitle="3D Digital Diagnostics Suite"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-teal-800">Diagnostics &amp; Precision</p>
              <h2 className="mt-2 text-balance font-display text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
                Optical 3D scanning replaces putty trays and guesswork.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Every treatment plan starts with high-resolution digital models and low-dose
                cone-beam imaging. You see what your clinician sees in real time on chairside
                displays before deciding on care.
              </p>
            </div>

            <div className="mt-8 divide-y divide-slate-200 border-t border-slate-200">
              {TECHNOLOGY_METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <div className="font-display text-2xl font-semibold tracking-tight text-slate-950 tabular-nums sm:col-span-3">
                    {metric.value}
                  </div>
                  <div className="sm:col-span-9">
                    <p className="text-sm font-semibold text-slate-900">{metric.label}</p>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">{metric.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div id="patients" className="mt-16 border-t border-slate-200 pt-14 lg:mt-20 lg:pt-16">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-teal-800">Patient Outcomes</p>
            <h3 className="mt-2 text-balance font-display text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
              Documented clinical cases from our Ballard practice.
            </h3>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PATIENT_OUTCOMES.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFB] p-6"
              >
                <div>
                  <p className="text-xs font-medium text-slate-500">{item.treatmentLabel}</p>
                  <h4 className="mt-1.5 font-display text-lg font-semibold text-slate-950">
                    {item.patientName}
                  </h4>
                  <p className="text-xs text-slate-500">{item.context}</p>

                  <dl className="mt-5 space-y-3 border-t border-slate-200 pt-4 text-sm leading-relaxed">
                    <div>
                      <dt className="text-xs font-semibold text-slate-500">Initial Presentation</dt>
                      <dd className="mt-0.5 text-slate-700">{item.before}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-slate-500">Clinical Approach</dt>
                      <dd className="mt-0.5 text-slate-700">{item.change}</dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-teal-800">Measured Outcome</dt>
                      <dd className="mt-0.5 font-medium text-slate-900">{item.outcome}</dd>
                    </div>
                  </dl>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
