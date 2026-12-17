import {ArrowRight} from 'lucide-react';
import {CLINIC_FUNDAMENTALS, CLINIC_IMAGES} from '../data/clinicData';
import {ClinicImage} from './ClinicImage';

interface HeroProps {
  onBookFirstVisit: () => void;
}

export function Hero({onBookFirstVisit}: HeroProps) {
  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-12 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-teal-800">
                Ballard, Seattle · General, Restorative &amp; Implant Dentistry
              </p>

              <h1 className="mt-4 max-w-xl text-balance font-display text-[clamp(2.25rem,4vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-slate-950">
                Calm, transparent dental care built around long-term enamel health.
              </h1>

              <p className="mt-6 max-w-lg text-base leading-relaxed text-slate-600 md:text-[17px]">
                At Linden Dental, every new patient exam starts with low-dose 3D imaging and an
                unhurried screen-side review with your dentist—clear treatment options, written fee
                estimates upfront, and zero surprise billing.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 pt-2">
              <button
                type="button"
                onClick={onBookFirstVisit}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-teal-800 px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-teal-900 whitespace-nowrap shrink-0"
              >
                <span>Book First Visit</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href="#treatments"
                className="inline-flex min-h-[44px] items-center text-sm font-medium text-slate-700 underline-offset-4 transition-colors duration-150 hover:text-slate-950 hover:underline whitespace-nowrap shrink-0"
              >
                Explore Treatments
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-72 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:h-96 lg:h-full lg:min-h-[440px]">
              <ClinicImage
                src={CLINIC_IMAGES.heroSuite}
                alt="Sunlit dental treatment suite at Linden Dental with ergonomic chair, pale oak cabinetry, and evergreen trees outside"
                fallbackTitle="Linden Dental Treatment Suite"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 divide-y divide-slate-200 border-t border-slate-200 pt-8 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {CLINIC_FUNDAMENTALS.map((item, idx) => (
            <div
              key={item.label}
              className={`py-4 sm:py-3 ${idx > 0 ? 'lg:pl-7' : ''} ${idx < 3 ? 'lg:pr-7' : ''}`}
            >
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <p className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-slate-950 tabular-nums">
                {item.value}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
