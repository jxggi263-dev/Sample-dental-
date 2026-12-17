export type TreatmentCategory = 'all' | 'preventive' | 'restorative' | 'cosmetic' | 'implants';

export interface Treatment {
  id: string;
  number: string;
  category: Exclude<TreatmentCategory, 'all'>;
  categoryLabel: string;
  title: string;
  summary: string;
  duration: string;
  feeRange: string;
  featured?: boolean;
  leadClinician: string;
  preparationNotes: string[];
  clinicalOutcome: string;
}

export interface Clinician {
  id: string;
  name: string;
  credentials: string;
  role: string;
  education: string;
  experience: string;
  focus: string;
  bio: string;
  imageSrc: string;
  imageAlt: string;
  languages: string;
}

export interface PatientOutcome {
  id: string;
  patientName: string;
  context: string;
  treatmentLabel: string;
  before: string;
  change: string;
  outcome: string;
}

export const CLINIC_IMAGES = {
  heroSuite: '/src/assets/images/hero_dental_suite_1797520076677.jpg',
  cbctScanner: '/src/assets/images/tech_cbct_scanner_1797520075770.jpg',
  drClaireLin: '/src/assets/images/portrait_dr_claire_lin_1797520076115.jpg',
  drEthanThorne: '/src/assets/images/portrait_dr_marcus_vance_1797520073692.jpg',
  drElenaHanson: '/src/assets/images/portrait_dr_elena_rostova_1797520077476.jpg',
} as const;

export const CLINIC_FUNDAMENTALS = [
  {
    label: 'New Patient Exam',
    value: '75 min',
    detail: 'Digital 3D scan, low-dose imaging, and full periodontal mapping.',
  },
  {
    label: 'Urgent Appointments',
    value: 'Same-day',
    detail: 'Reserved daily morning slots for acute toothache or chipped restorations.',
  },
  {
    label: 'Diagnostic Precision',
    value: 'CBCT 3D',
    detail: 'Sub-millimeter cone-beam imaging and optical impressions without putty trays.',
  },
  {
    label: 'Insurance & Billing',
    value: 'Direct',
    detail: 'In-network filing with Delta Dental, Premera, Regence, MetLife, and Cigna.',
  },
] as const;

export const TREATMENTS: Treatment[] = [
  {
    id: 'comprehensive-preventive',
    number: '01',
    category: 'preventive',
    categoryLabel: 'Preventive Care',
    title: 'Comprehensive Hygiene & Biofilm Therapy',
    summary:
      'Guided ultrasonic scaling with warm water irrigation, digital caries screening, and individualized enamel remineralization plans.',
    duration: '60 min',
    feeRange: '$185 – $240',
    featured: true,
    leadClinician: 'Dr. Claire Lin, DDS',
    preparationNotes: [
      'No fasting or special preparation required prior to hygiene visits.',
      'Bring a current list of daily medications or supplements for chart review.',
      'Topical desensitizing gel is applied automatically for sensitive root surfaces.',
    ],
    clinicalOutcome:
      'Reduces gingival bleeding indices within 14 days while preserving natural enamel thickness without abrasive polishing pastes.',
  },
  {
    id: 'ceramic-restorations',
    number: '02',
    category: 'restorative',
    categoryLabel: 'Restorative',
    title: 'Single-Visit Ceramic Crowns & Onlays',
    summary:
      'Metal-free lithium disilicate restorations designed from optical scans and milled to match natural translucency and bite force.',
    duration: '90 min',
    feeRange: '$1,320 – $1,580',
    featured: false,
    leadClinician: 'Dr. Ethan Thorne, DMD',
    preparationNotes: [
      'Completed in one appointment—no temporary acrylic crown or second numbing required.',
      'Optical 3D scan replaces traditional alginate impression trays.',
      'Local anesthetic buffered to neutral pH for gentle onset.',
    ],
    clinicalOutcome:
      'Marginal fit verified under 20x magnification to prevent recurrent micro-leakage and restore full chewing comfort immediately.',
  },
  {
    id: 'porcelain-veneers',
    number: '03',
    category: 'cosmetic',
    categoryLabel: 'Cosmetic',
    title: 'Minimal-Prep Porcelain Veneers',
    summary:
      'Ultra-thin hand-layered ceramic facings engineered from digital smile simulations to balance tooth proportion and shade naturally.',
    duration: '2 visits · 90 min',
    feeRange: '$1,450 / tooth',
    featured: false,
    leadClinician: 'Dr. Elena Hanson, DDS',
    preparationNotes: [
      'Includes a reversible 3D trial smile mock-up before any enamel is touched.',
      'Custom shade mapping conducted under calibrated daylight lamps.',
      'Nighttime protective occlusal guard recommended after placement.',
    ],
    clinicalOutcome:
      'Conserves up to 85% of underlying natural enamel while correcting worn incisal edges, spacing, and intrinsic discoloration.',
  },
  {
    id: 'guided-implants',
    number: '04',
    category: 'implants',
    categoryLabel: 'Implantology',
    title: '3D-Guided Single & Multi-Tooth Implants',
    summary:
      'Computer-guided titanium and zirconia root replacements planned directly from CBCT bone density scans for predictable healing.',
    duration: '75 min placement',
    feeRange: '$3,400 – $4,150',
    featured: true,
    leadClinician: 'Dr. Ethan Thorne, DMD',
    preparationNotes: [
      '3D surgical stent printed prior to surgery eliminates exploratory incisions.',
      'Soft-food recovery plan and 48-hour clinician check-in included.',
      'Custom ceramic abutment and crown placed once osseointegration stabilizes.',
    ],
    clinicalOutcome:
      'Achieves sub-degree angulation accuracy near sinus and nerve pathways, shortening post-procedure swelling to 48–72 hours.',
  },
  {
    id: 'clear-aligners',
    number: '05',
    category: 'cosmetic',
    categoryLabel: 'Cosmetic',
    title: 'Clinician-Monitored Clear Aligners',
    summary:
      'Staged orthodontic tooth movement tracked with quarterly 3D scan overlays to align crowding and stabilize bite wear.',
    duration: '6 – 14 months',
    feeRange: '$4,200 – $5,600',
    featured: false,
    leadClinician: 'Dr. Elena Hanson, DDS',
    preparationNotes: [
      'Includes full digital bite analysis and post-treatment Vivera retainers.',
      'Wear schedule requires 20–22 hours daily with aligner trays swapped weekly.',
      'Remote photo check-ins paired with in-clinic 8-week progress scans.',
    ],
    clinicalOutcome:
      'Resolves anterior crowding and deep overbites while reducing uneven enamel attrition and jaw tension.',
  },
  {
    id: 'biomimetic-fillings',
    number: '06',
    category: 'restorative',
    categoryLabel: 'Restorative',
    title: 'BPA-Free Composite & Biomimetic Bonding',
    summary:
      'Layered tooth-colored resin restorations bonded under rubber-dam isolation to mimic the natural flex of dentin and enamel.',
    duration: '45 min',
    feeRange: '$240 – $410',
    featured: false,
    leadClinician: 'Dr. Claire Lin, DDS',
    preparationNotes: [
      'Isolated using latex-free moisture barriers for maximum bond longevity.',
      'Old leaking amalgam fillings safely removed with high-volume filtration.',
      'Eat and drink normally immediately after numbness wears off.',
    ],
    clinicalOutcome:
      'Reinforces fractured cusps without aggressive drilling, preserving healthy tooth structure for decades.',
  },
];

export const CLINICIANS: Clinician[] = [
  {
    id: 'claire-lin',
    name: 'Dr. Claire Lin',
    credentials: 'DDS, University of Washington',
    role: 'Clinical Director & Preventive Dentist',
    education: 'UW School of Dentistry · General Practice Residency at Swedish Medical Center',
    experience: '13 years clinical practice',
    focus: 'Biomimetic restorative care, periodontal maintenance, and anxious-patient comfort',
    bio: 'Dr. Lin founded Linden Dental with a quiet conviction: patients make better long-term health decisions when every radiograph and scan is reviewed together on screen without pressure.',
    imageSrc: CLINIC_IMAGES.drClaireLin,
    imageAlt: 'Dr. Claire Lin standing in a sunlit dental treatment corridor wearing dark slate scrubs',
    languages: 'English · Mandarin',
  },
  {
    id: 'ethan-thorne',
    name: 'Dr. Ethan Thorne',
    credentials: 'DMD, Oregon Health & Science University',
    role: 'Lead Implant & Prosthodontic Clinician',
    education: 'OHSU School of Dentistry · Kois Center Mentor & Implant Fellowship',
    experience: '16 years clinical practice',
    focus: 'CBCT-guided dental implants, single-visit ceramic crowns, and complex bite rehabilitation',
    bio: 'Dr. Thorne oversees complex restorative sequencing and 3D-guided implant placement. He designs custom occlusal restorations calibrated to eliminate chronic jaw strain and premature crown wear.',
    imageSrc: CLINIC_IMAGES.drEthanThorne,
    imageAlt: 'Dr. Ethan Thorne smiling in navy-slate clinical scrubs inside a bright treatment room',
    languages: 'English',
  },
  {
    id: 'elena-hanson',
    name: 'Dr. Elena Hanson',
    credentials: 'DDS, UCSF School of Dentistry',
    role: 'Cosmetic & Aligner Specialist',
    education: 'UCSF Dentistry · American Academy of Cosmetic Dentistry Accredited Member',
    experience: '9 years clinical practice',
    focus: 'Minimal-prep porcelain veneers, clear aligner orthodontics, and enamel-safe whitening',
    bio: 'Dr. Hanson blends conservative enamel preservation with subtle facial proportion planning, ensuring cosmetic improvements look natural in daylight rather than overly opaque.',
    imageSrc: CLINIC_IMAGES.drElenaHanson,
    imageAlt: 'Dr. Elena Hanson smiling in slate-teal scrubs beside pale wood cabinetry',
    languages: 'English · Spanish',
  },
];

export const TECHNOLOGY_METRICS = [
  {
    value: '20 µm',
    label: 'Optical Scan Tolerance',
    detail: 'Intraoral camera captures 6,000 frames per second for impression-free crowns and aligners.',
  },
  {
    value: '68%',
    label: 'Lower Radiation Dose',
    detail: 'Targeted digital CBCT sensors minimize exposure compared to traditional hospital-grade scans.',
  },
  {
    value: '1 visit',
    label: 'Ceramic Crown Turnaround',
    detail: 'In-house 5-axis milling fabricates permanent lithium disilicate restorations while you relax.',
  },
] as const;

export const PATIENT_OUTCOMES: PatientOutcome[] = [
  {
    id: 'outcome-1',
    patientName: 'Hannah Kowalski',
    context: 'Architect · Ballard, Seattle',
    treatmentLabel: 'Single-Visit Ceramic Crown & Night Guard',
    before: 'Cracked an upper molar on Friday morning with sharp cold sensitivity and an upcoming Monday site trip.',
    change: 'Seen via same-day urgent slot; scanned optically without goopy trays and fitted with a milled ceramic onlay.',
    outcome: 'Pain-free chewing restored in 95 minutes total with zero temporary crown follow-up needed.',
  },
  {
    id: 'outcome-2',
    patientName: 'David Park',
    context: 'Marine Engineer · Fremont, Seattle',
    treatmentLabel: '3D-Guided Implant & Biofilm Hygiene',
    before: 'Avoided dental clinics for six years due to past painful cleanings and an old missing premolar.',
    change: 'Completed warm-water biofilm hygiene followed by a computer-guided implant planned via CBCT imaging.',
    outcome: 'Returned to consistent 6-month cleanings for 3 consecutive years with zero gum bleeding on probing.',
  },
  {
    id: 'outcome-3',
    patientName: 'Miriam Al-Mansoor',
    context: 'Pediatric Nurse · Queen Anne, Seattle',
    treatmentLabel: 'Clear Aligners & Minimal-Prep Veneers',
    before: 'Lower front crowding and chipped upper edges caused uneven bite wear and self-consciousness in photos.',
    change: '9 months of clear aligner alignment followed by two ultra-thin ceramic veneers matched to natural shade.',
    outcome: 'Balanced bite contact verified digitally without removing healthy tooth structure.',
  },
];

export const INSURANCE_PARTNERS = [
  'Delta Dental Premier & PPO',
  'Premera Blue Cross',
  'Regence BlueShield',
  'MetLife PDP Plus',
  'Cigna Total DPPO',
  'Aetna PPO & HSA / FSA',
] as const;

export const CLINIC_HOURS = [
  { day: 'Monday – Thursday', hours: '07:30 – 17:30' },
  { day: 'Friday', hours: '07:30 – 15:00' },
  { day: 'Saturday', hours: '08:30 – 13:00' },
  { day: 'Sunday', hours: 'Closed (Urgent line open)' },
] as const;
