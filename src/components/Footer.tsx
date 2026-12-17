export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFB]">
      <div className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#top" className="font-display text-lg font-bold tracking-tight text-slate-950">
              Linden Dental
            </a>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-slate-600">
              Preventive, restorative, and implant dentistry in Ballard, Seattle.
            </p>
            <p className="mt-3 font-mono text-xs text-slate-600 tabular-nums">
              (206) 555-0192 · care@lindendental.example
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold text-slate-900">Practice Location</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              5418 Ballard Ave NW, Suite 210
              <br />
              Seattle, WA 98107
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold text-slate-900">Navigation</p>
            <ul className="mt-2 space-y-1.5 text-sm text-slate-600">
              <li>
                <a href="#treatments" className="hover:text-slate-950 hover:underline">
                  Treatments
                </a>
              </li>
              <li>
                <a href="#technology" className="hover:text-slate-950 hover:underline">
                  Diagnostics &amp; Outcomes
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-slate-950 hover:underline">
                  Clinical Team
                </a>
              </li>
              <li>
                <a href="#book" className="hover:text-slate-950 hover:underline">
                  Request Appointment
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Linden Dental PLLC. All rights reserved.</p>
          <p>Sample dental clinic website · Wheelchair accessible · HIPAA privacy standards</p>
        </div>
      </div>
    </footer>
  );
}
