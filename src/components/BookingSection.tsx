import {CheckCircle2, Trash2} from 'lucide-react';
import {useEffect, useState, type FormEvent} from 'react';
import {
  CLINIC_HOURS,
  CLINICIANS,
  INSURANCE_PARTNERS,
  TREATMENTS,
} from '../data/clinicData';

export interface AppointmentRequest {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  visitReason: string;
  clinicianName: string;
  preferredDate: string;
  timeWindow: string;
  insurance: string;
  notes: string;
  submittedAt: string;
}

interface BookingSectionProps {
  preselectedTreatmentTitle: string;
  preselectedClinicianName: string;
}

const STORAGE_KEY = 'linden_dental_appointments_v1';

const TIME_WINDOWS = [
  'Early Morning (07:30 – 10:00)',
  'Midday (10:00 – 13:30)',
  'Afternoon (13:30 – 17:00)',
  'Saturday Morning (08:30 – 12:30)',
] as const;

function getDefaultDate(): string {
  const date = new Date();
  date.setDate(date.getDate() + 3);
  return date.toISOString().split('T')[0];
}

function getTodayDate(): string {
  return new Date().toISOString().split('T')[0];
}

function loadSavedRequests(): AppointmentRequest[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AppointmentRequest[]) : [];
  } catch {
    return [];
  }
}

export function BookingSection({
  preselectedTreatmentTitle,
  preselectedClinicianName,
}: BookingSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [visitReason, setVisitReason] = useState(
    preselectedTreatmentTitle || 'New Patient Exam & 3D Scan (75 min)',
  );
  const [clinicianName, setClinicianName] = useState(
    preselectedClinicianName || 'First Available Clinician',
  );
  const [preferredDate, setPreferredDate] = useState(getDefaultDate);
  const [timeWindow, setTimeWindow] = useState<string>(TIME_WINDOWS[0]);
  const [insurance, setInsurance] = useState('');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedRequests, setSavedRequests] = useState<AppointmentRequest[]>(loadSavedRequests);
  const [latestConfirmation, setLatestConfirmation] = useState<AppointmentRequest | null>(null);

  useEffect(() => {
    if (preselectedTreatmentTitle) {
      setVisitReason(preselectedTreatmentTitle);
      setLatestConfirmation(null);
    }
  }, [preselectedTreatmentTitle]);

  useEffect(() => {
    if (preselectedClinicianName) {
      setClinicianName(preselectedClinicianName);
      setLatestConfirmation(null);
    }
  }, [preselectedClinicianName]);

  const validateForm = (): Record<string, string> => {
    const nextErrors: Record<string, string> = {};

    if (!fullName.trim() || fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      nextErrors.phone = 'Please enter a valid 10-digit phone number.';
    }

    if (!preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred date.';
    }

    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const newRequest: AppointmentRequest = {
      id: `LD-${Math.floor(1000 + Math.random() * 9000)}`,
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      visitReason,
      clinicianName,
      preferredDate,
      timeWindow,
      insurance: insurance.trim() || 'Self-Pay / Out-of-Network',
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    const updated = [newRequest, ...savedRequests].slice(0, 5);
    setSavedRequests(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues in restricted browsing modes
    }

    setLatestConfirmation(newRequest);
    setFullName('');
    setEmail('');
    setPhone('');
    setInsurance('');
    setNotes('');
    setErrors({});
  };

  const handleRemoveSavedRequest = (id: string) => {
    const updated = savedRequests.filter((item) => item.id !== id);
    setSavedRequests(updated);
    if (latestConfirmation?.id === id) {
      setLatestConfirmation(null);
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage quota issues
    }
  };

  const visitOptions = [
    'New Patient Exam & 3D Scan (75 min)',
    'Same-Day Urgent Toothache / Repair',
    ...TREATMENTS.map((item) => item.title),
  ];

  return (
    <section id="book" className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 py-16 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-teal-800">Appointments &amp; Insurance</p>
            <h2 className="mt-2 text-balance font-display text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Request your visit online.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Our care coordinator confirms your exact appointment time by email or text within two
              business hours and verifies insurance benefits prior to your arrival.
            </p>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <h3 className="text-sm font-semibold text-slate-900">Accepted Dental Plans</h3>
              <ul className="mt-3 grid grid-cols-1 gap-2 text-sm text-slate-600 sm:grid-cols-2 lg:grid-cols-1">
                {INSURANCE_PARTNERS.map((partner) => (
                  <li key={partner} className="border-b border-slate-100 pb-2 last:border-b-0">
                    {partner}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 border-t border-slate-200 pt-6">
              <h3 className="text-sm font-semibold text-slate-900">Clinic Hours · Ballard</h3>
              <dl className="mt-3 space-y-2 text-sm">
                {CLINIC_HOURS.map((row) => (
                  <div key={row.day} className="flex items-center justify-between gap-4">
                    <dt className="text-slate-600">{row.day}</dt>
                    <dd className="font-mono text-xs font-medium text-slate-900 tabular-nums">
                      {row.hours}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                5418 Ballard Ave NW, Suite 210, Seattle, WA 98107 · Validated garage parking and
                step-free elevator access on NW Market St.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFB] p-6 sm:p-8">
              {latestConfirmation ? (
                <div className="space-y-6">
                  <div className="flex items-start gap-3 border-b border-slate-200 pb-5">
                    <CheckCircle2
                      className="mt-0.5 h-6 w-6 shrink-0 text-teal-800"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-mono text-xs font-medium text-teal-800 tabular-nums">
                        Request Logged · {latestConfirmation.id}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-slate-950">
                        We have received your request, {latestConfirmation.fullName}.
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">
                        Confirmation details will be sent to{' '}
                        <span className="font-medium text-slate-900">
                          {latestConfirmation.email}
                        </span>
                        .
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-slate-500">Reason for Visit</dt>
                      <dd className="mt-1 font-medium text-slate-900">
                        {latestConfirmation.visitReason}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Preferred Clinician</dt>
                      <dd className="mt-1 font-medium text-slate-900">
                        {latestConfirmation.clinicianName}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Preferred Date &amp; Window</dt>
                      <dd className="mt-1 font-medium text-slate-900 tabular-nums">
                        {latestConfirmation.preferredDate} · {latestConfirmation.timeWindow}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500">Insurance / Coverage</dt>
                      <dd className="mt-1 font-medium text-slate-900">
                        {latestConfirmation.insurance}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-4 border-t border-slate-200 pt-5">
                    <button
                      type="button"
                      onClick={() => setLatestConfirmation(null)}
                      className="min-h-[44px] cursor-pointer rounded-lg bg-teal-800 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-teal-900"
                    >
                      Submit Another Request
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemoveSavedRequest(latestConfirmation.id)}
                      className="min-h-[44px] cursor-pointer rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-950"
                    >
                      Cancel Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-visit-reason"
                        className="block text-xs font-medium text-slate-700"
                      >
                        Reason for Visit
                      </label>
                      <select
                        id="booking-visit-reason"
                        value={visitReason}
                        onChange={(event) => setVisitReason(event.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-teal-800 focus:outline-none"
                      >
                        {visitOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="booking-clinician"
                        className="block text-xs font-medium text-slate-700"
                      >
                        Preferred Clinician
                      </label>
                      <select
                        id="booking-clinician"
                        value={clinicianName}
                        onChange={(event) => setClinicianName(event.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-teal-800 focus:outline-none"
                      >
                        <option value="First Available Clinician">First Available Clinician</option>
                        {CLINICIANS.map((doc) => (
                          <option key={doc.id} value={doc.name}>
                            {doc.name} ({doc.role})
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-date"
                        className="block text-xs font-medium text-slate-700"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="booking-date"
                        type="date"
                        min={getTodayDate()}
                        value={preferredDate}
                        onChange={(event) => setPreferredDate(event.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 tabular-nums focus:border-teal-800 focus:outline-none"
                      />
                      {errors.preferredDate && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-window"
                        className="block text-xs font-medium text-slate-700"
                      >
                        Preferred Time Window
                      </label>
                      <select
                        id="booking-window"
                        value={timeWindow}
                        onChange={(event) => setTimeWindow(event.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 focus:border-teal-800 focus:outline-none"
                      >
                        {TIME_WINDOWS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-name"
                        className="block text-xs font-medium text-slate-700"
                      >
                        Patient Full Name
                      </label>
                      <input
                        id="booking-name"
                        type="text"
                        autoComplete="name"
                        placeholder="Jordan Alvarez"
                        value={fullName}
                        onChange={(event) => setFullName(event.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-800 focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-phone"
                        className="block text-xs font-medium text-slate-700"
                      >
                        Mobile Phone
                      </label>
                      <input
                        id="booking-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="(206) 555-0148"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        aria-invalid={Boolean(errors.phone)}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-teal-800 focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="booking-email"
                        className="block text-xs font-medium text-slate-700"
                      >
                        Email Address
                      </label>
                      <input
                        id="booking-email"
                        type="email"
                        autoComplete="email"
                        placeholder="jordan@example.com"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-800 focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs text-red-700" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="booking-insurance"
                        className="block text-xs font-medium text-slate-700"
                      >
                        Dental Insurance Provider (Optional)
                      </label>
                      <input
                        id="booking-insurance"
                        type="text"
                        placeholder="e.g. Delta Dental PPO"
                        value={insurance}
                        onChange={(event) => setInsurance(event.target.value)}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-800 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-xs font-medium text-slate-700"
                    >
                      Comfort Preferences or Clinical Notes (Optional)
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      placeholder="Share sensitivity concerns, urgent symptoms, or accessibility needs."
                      value={notes}
                      onChange={(event) => setNotes(event.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-teal-800 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col justify-between gap-4 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
                    <p className="text-xs text-slate-500">
                      No payment due today. Written estimate provided before treatment.
                    </p>
                    <button
                      type="submit"
                      className="min-h-[44px] cursor-pointer rounded-lg bg-teal-800 px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-teal-900 whitespace-nowrap shrink-0"
                    >
                      Request Appointment
                    </button>
                  </div>
                </form>
              )}

              {savedRequests.length > 0 && !latestConfirmation && (
                <div className="mt-6 border-t border-slate-200 pt-5">
                  <p className="text-xs font-semibold text-slate-700">
                    Your Recent Requests ({savedRequests.length})
                  </p>
                  <ul className="mt-3 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
                    {savedRequests.map((req) => (
                      <li
                        key={req.id}
                        className="flex items-center justify-between gap-4 px-4 py-3 text-xs"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-medium text-slate-900">
                            {req.visitReason} · {req.clinicianName}
                          </p>
                          <p className="mt-0.5 text-slate-500 tabular-nums">
                            {req.id} · Requested for {req.preferredDate} ({req.timeWindow})
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveSavedRequest(req.id)}
                          aria-label={`Cancel request ${req.id}`}
                          className="inline-flex min-h-[36px] min-w-[36px] shrink-0 cursor-pointer items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-red-700"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
