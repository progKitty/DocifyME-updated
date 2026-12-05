import doctorFemaleSpecialistImg from '../assets/images/doctor_female_specialist_1796484245611.jpg';
import doctorMaleSpecialistImg from '../assets/images/doctor_male_specialist_1796484244813.jpg';
import doctorFemaleObgynImg from '../assets/images/doctor_female_obgyn_1796484244868.jpg';

export type Language = 'en' | 'bn';

export type AppTab =
  | 'overview'
  | 'voice-demo'
  | 'booking'
  | 'care-loop'
  | 'specialists'
  | 'hospital-outbreak';

export interface ProblemLayer {
  id: string;
  layerEn: string;
  layerBn: string;
  affectedGroupEn: string;
  affectedGroupBn: string;
  failureModeEn: string;
  failureModeBn: string;
  resolutionEn: string;
  resolutionBn: string;
}

export interface VoiceStepChoice {
  id: string;
  labelEn: string;
  labelBn: string;
  nextStepId: string;
  callerTranscriptEn: string;
  callerTranscriptBn: string;
  extractedPatch: {
    symptomSummaryEn?: string;
    symptomSummaryBn?: string;
    upazila?: string;
    duration?: string;
    redFlagStatusEn?: string;
    redFlagStatusBn?: string;
    confidenceScore?: number;
    nurseHandoff?: boolean;
  };
}

export interface VoiceDemoStep {
  id: string;
  assistantPromptEn: string;
  assistantPromptBn: string;
  choices: VoiceStepChoice[];
}

export interface VoiceScenarioResult {
  recommendedDepartmentEn: string;
  recommendedDepartmentBn: string;
  facilityLevelEn: string;
  facilityLevelBn: string;
  facilityNameEn: string;
  facilityNameBn: string;
  urgencyEn: 'Routine / Same-Day OPD' | 'Urgent Emergency Referral';
  urgencyBn: string;
  isUrgent: boolean;
  nextStepEn: string;
  nextStepBn: string;
  smsSummaryEn: string;
  smsSummaryBn: string;
  deskNoteEn: string;
  deskNoteBn: string;
}

export interface VoiceCallScenario {
  id: string;
  titleEn: string;
  titleBn: string;
  categoryEn: string;
  categoryBn: string;
  callerProfileEn: string;
  callerProfileBn: string;
  initialDialect: string;
  steps: Record<string, VoiceDemoStep>;
  startStepId: string;
  results: Record<string, VoiceScenarioResult>;
}

export interface TriageScenario {
  id: string;
  labelEn: string;
  labelBn: string;
  patientInput: string;
  followUpQuestion: string;
  patientClarification: string;
  isEmergency: boolean;
  recommendedSpecialty: string;
  careTier: string;
  facilityName: string;
  reasoning: string;
  structuredSummary: {
    chiefComplaint: string;
    duration: string;
    severity: string;
    redFlagsChecked: string;
    suggestedAction: string;
  };
  hospitalPreAlert?: string;
}

export interface SpecialistProfile {
  id: string;
  name: string;
  avatar: string;
  specialty: string;
  qualifications: string;
  facility: string;
  location: string;
  feeBdt: number;
  isPublicSubsidized: boolean;
  risingSpecialist: boolean;
  recoveryWithinThreeVisitsRate: number;
  complexityPeerGroup: string;
  conditionExperience: string[];
  nextAvailableSlot: string;
  waitlistCount: number;
  slotsAvailable: number;
  privateFeedbackSamples: {
    date: string;
    note: string;
  }[];
}

export interface MedicationReminder {
  id: string;
  drugName: string;
  dosage: string;
  timing: string;
  channel: 'Bangla Voice Call' | 'SMS Alert';
  dietaryNote: string;
  takenToday: boolean;
}

export interface RehabExercise {
  id: string;
  title: string;
  prescribedFor: string;
  durationSec: number;
  postureCueBangla: string;
  postureCueEnglish: string;
  targetAccuracy: number;
}

export interface MedicalHistoryEntry {
  id: string;
  date: string;
  facility: string;
  doctor: string;
  diagnosis: string;
  prescribedRx: string;
  followUpStatus: string;
}

export interface OutbreakUpazila {
  id: string;
  upazila: string;
  district: string;
  syndrome: 'High Fever & Arthralgia (Dengue Signal)' | 'Acute Watery Diarrhea' | 'Persistent Cough & Fever';
  reports24h: number;
  historicalBaseline: number;
  deduplicatedHouseholds: number;
  alertLevel: 'High Surge' | 'Elevated Watch' | 'Baseline';
  dghsAction: string;
  hospitalPrep: string;
}

export interface EmergencyPreAlert {
  id: string;
  etaMinutes: number;
  incidentType: string;
  originUpazila: string;
  receivingFacility: string;
  requiredLogistics: string;
  stockStatus: 'Ready at Bay' | 'Sourcing Nearby';
}

export interface SlotAllocationRow {
  department: string;
  totalSlots: number;
  bookedSlots: number;
  waitlistReallocated: number;
  noShowRatePercent: number;
}

export const PROBLEM_LAYERS: ProblemLayer[] = [
  {
    id: 'nav',
    layerEn: '01. Navigation Gap',
    layerBn: '১. সঠিক জায়গায় পৌঁছাতে না পারা',
    affectedGroupEn: 'Rural & low-literacy patients',
    affectedGroupBn: 'গ্রামের ও সাধারণ রোগীরা',
    failureModeEn: 'Families travel to the wrong hospital tier, losing daily wages or delaying urgent treatment.',
    failureModeBn: 'কোন অসুখে উপজেলা হাসপাতাল আর কোনটায় জেলা বা ঢাকায় যেতে হবে তা না জানায় সময়, টাকা আর চিকিৎসা—সবই নষ্ট হয়।',
    resolutionEn: 'Bangla voice triage guides callers straight to Upazila, District, or specialized care.',
    resolutionBn: 'বাংলায় কথা শুনেই বলে দেওয়া হয় কোথায় গেলে সবচেয়ে দ্রুত ও সঠিক চিকিৎসা পাওয়া যাবে।',
  },
  {
    id: 'exploit',
    layerEn: '02. Corridor & Cost Confusion',
    layerBn: '২. মধ্যস্বত্বভোগী ও বাড়তি খরচের ঝামেলা',
    affectedGroupEn: 'First-time hospital visitors',
    affectedGroupBn: 'নতুন আসা রোগী ও পরিবার',
    failureModeEn: 'Without clear guidance, patients pay informal intermediaries or get steered into unnecessary private tests.',
    failureModeBn: 'সরকারি হাসপাতালের কোথায় ফ্রি বা স্বল্পমূল্যের সেবা পাওয়া যায় তা না জানায় অনেকেই অযথা বাড়তি টাকা খরচ করে ফেলেন।',
    resolutionEn: 'Follow-up SMS specifies the exact department, visit time, documents needed, and subsidized care details.',
    resolutionBn: 'এসএমএসে স্পষ্ট লেখা থাকে কোন বিভাগে যাবেন, কী কাগজ নেবেন এবং কোথায় সরকারি সেবা বিনামূল্যে পাওয়া যায়।',
  },
  {
    id: 'stigma',
    layerEn: '03. Stigma & Privacy Gap',
    layerBn: '৩. সংকোচ ও গোপনীয়তার ভয়',
    affectedGroupEn: 'Teenagers, women, mental health callers',
    affectedGroupBn: 'কিশোর-কিশোরী, নারী ও মানসিক স্বাস্থ্যসেবা প্রার্থী',
    failureModeEn: 'People delay care or self-medicate out of fear that family or neighbors will find out.',
    failureModeBn: 'লজ্জা বা পরিবারের লোক জেনে যাওয়ার ভয়ে অনেকেই কাউকে না বলে চুপ থাকেন বা ভুল ওষুধ খান।',
    resolutionEn: 'Anonymous Privacy Mode with optional female or male doctor preference and no family record.',
    resolutionBn: 'প্রাইভেসি মোডে নাম গোপন রেখে নারী বা পুরুষ ডাক্তার বেছে নেওয়া যায়, আর কোনো তথ্য পরিবারে যায় না।',
  },
  {
    id: 'congestion',
    layerEn: '04. Hospital Line Congestion',
    layerBn: '৪. হাসপাতালের ভিড় ও অসম্পূর্ণ বুকিং',
    affectedGroupEn: 'Busy doctors and clinics',
    affectedGroupBn: 'ব্যস্ত ডাক্তার ও হাসপাতাল',
    failureModeEn: 'Single reception phone lines jam within minutes while cancelled slots remain empty.',
    failureModeBn: 'একটা ফোন লাইনে সকালেই সব সিরিয়াল শেষ হয়ে যায়, আবার কেউ না এলে সেই সময়টা খালি পড়ে থাকে।',
    resolutionEn: 'Smart booking, 24-hour waitlist reallocation, and outcome-ranked rising specialist matching.',
    resolutionBn: 'সহজ অনলাইন বুকিং, ২৪ ঘণ্টার ওয়েটলিস্ট আর ফলাফলভিত্তিক নতুন বিশেষজ্ঞ ডাক্তারের পরামর্শ।',
  },
];

export const VOICE_CALL_SCENARIOS: VoiceCallScenario[] = [
  {
    id: 'rural-specialist',
    titleEn: 'Rural Patient Seeking Right Specialist',
    titleBn: 'গ্রামের রোগী সঠিক ডাক্তার খুঁজছেন',
    categoryEn: 'Tiered Care Routing',
    categoryBn: 'সঠিক হাসপাতাল ও বিভাগ নির্ধারণ',
    callerProfileEn: 'Sample Caller: Rahim Mia (52), Farmer · Dhamrai',
    callerProfileBn: 'নমুনা কলার: রহিম মিয়া (৫২), কৃষক · ধামরাই',
    initialDialect: 'Dhaka Rural Bangla',
    startStepId: 'step-1',
    steps: {
      'step-1': {
        id: 'step-1',
        assistantPromptEn:
          'Welcome to DocifyME Voice Demo. Please tell us in your own words what discomfort you are having today.',
        assistantPromptBn:
          'ডসিফাই-মি ভয়েস ডেমোতে স্বাগতম। আপনার আজ শরীরের কোথায় কী সমস্যা হচ্ছে, সহজ ভাষায় বলুন।',
        choices: [
          {
            id: 'c-knee',
            labelEn: '"My right knee hurts when walking for 3 weeks"',
            labelBn: '"৩ সপ্তাহ ধরে হাঁটতে গেলে ডান হাঁটুতে বেশ ব্যথা করে"',
            nextStepId: 'step-2-ortho',
            callerTranscriptEn: 'My right knee has hurt for 3 weeks when I walk in the field. I do not know if I need to travel to Dhaka.',
            callerTranscriptBn: '৩ সপ্তাহ ধরে জমিতে হাঁটার সময় ডান হাঁটুতে ব্যথা করে। বুঝতে পারছি না এর জন্য ঢাকায় যাওয়া লাগবে কি না।',
            extractedPatch: {
              symptomSummaryEn: 'Right knee pain on walking (3 weeks)',
              symptomSummaryBn: '৩ সপ্তাহ ধরে হাঁটার সময় ডান হাঁটুতে ব্যথা',
              upazila: 'Dhamrai, Dhaka',
              duration: '3 weeks',
              confidenceScore: 94,
            },
          },
          {
            id: 'c-stomach',
            labelEn: '"Burning upper stomach pain after meals for 10 days"',
            labelBn: '"১০ দিন ধরে খাওয়ার পর পেটের উপরের দিকে জ্বালাপোড়া করে"',
            nextStepId: 'step-2-med',
            callerTranscriptEn: 'After meals my upper stomach burns for 10 days. Local pharmacy pills did not help.',
            callerTranscriptBn: 'গত ১০ দিন ধরে খাওয়ার পর পেটের উপরের দিক জ্বলে। ফার্মেসি থেকে ওষুধ নিয়েছিলাম, কাজ হয়নি।',
            extractedPatch: {
              symptomSummaryEn: 'Upper abdominal burning after meals (10 days)',
              symptomSummaryBn: '১০ দিন ধরে খাওয়ার পর পেটের উপরের দিকে জ্বালাপোড়া',
              upazila: 'Dhamrai, Dhaka',
              duration: '10 days',
              confidenceScore: 91,
            },
          },
        ],
      },
      'step-2-ortho': {
        id: 'step-2-ortho',
        assistantPromptEn:
          'Thank you. Did you have a sudden fall or fever with swelling, or did the pain come on gradually?',
        assistantPromptBn:
          'বুঝেছি। আপনি কি সম্প্রতি কোথাও পড়ে গিয়েছিলেন বা জ্বরের সাথে হাঁটু ফুলেছে, নাকি ব্যথাটা ধীরে ধীরে শুরু হয়েছে?',
        choices: [
          {
            id: 'c-gradual',
            labelEn: '"Gradual pain, no fever or recent fall"',
            labelBn: '"না, পড়ে যাইনি বা জ্বরও নেই—ব্যথাটা ধীরে ধীরে বেড়েছে"',
            nextStepId: 'result-ortho',
            callerTranscriptEn: 'No fall and no fever. It started gradually and feels stiff in the morning.',
            callerTranscriptBn: 'পড়ে যাইনি, জ্বরও নেই। সকালে ঘুম থেকে উঠলে হাঁটু একটু শক্ত হয়ে থাকে।',
            extractedPatch: {
              redFlagStatusEn: 'No trauma or acute infection signs',
              redFlagStatusBn: 'কোনো জরুরি আঘাত বা সংক্রমণের লক্ষণ নেই',
              confidenceScore: 95,
              nurseHandoff: false,
            },
          },
        ],
      },
      'step-2-med': {
        id: 'step-2-med',
        assistantPromptEn:
          'Got it. Have you noticed any black stools, repeated vomiting, or severe chest discomfort?',
        assistantPromptBn:
          'আচ্ছা। এর সাথে কি কালো পায়খানা, বারবার বমি বা বুকে চাপ ধরা ব্যথা হচ্ছে?',
        choices: [
          {
            id: 'c-no-bleed',
            labelEn: '"No vomiting or black stools, just burning after eating"',
            labelBn: '"না, বমি বা কালো পায়খানা নেই—শুধু খাওয়ার পর অস্বস্তি হয়"',
            nextStepId: 'result-med',
            callerTranscriptEn: 'No vomiting or black stool, just discomfort after eating.',
            callerTranscriptBn: 'বমি বা কালো পায়খানা নেই, শুধু খাওয়ার পর পেটে অস্বস্তি লাগে।',
            extractedPatch: {
              redFlagStatusEn: 'No bleeding or cardiac warning signs',
              redFlagStatusBn: 'কোনো জরুরি বিপদ চিহ্ন নেই',
              confidenceScore: 92,
              nurseHandoff: false,
            },
          },
        ],
      },
    },
    results: {
      'result-ortho': {
        recommendedDepartmentEn: 'Orthopedics & Rehabilitation',
        recommendedDepartmentBn: 'অর্থোপেডিকস (হাড় ও জোড়া) বিভাগ',
        facilityLevelEn: 'Nearby Specialized Clinic (No Dhaka Travel Needed)',
        facilityLevelBn: 'কাছের বিশেষায়িত ক্লিনিক (ঢাকায় যাওয়ার দরকার নেই)',
        facilityNameEn: 'Savar Civic Specialized Clinic (Sample Facility)',
        facilityNameBn: 'সাভার সিভিক স্পেশালাইজড ক্লিনিক (নমুনা কেন্দ্র)',
        urgencyEn: 'Routine / Same-Day OPD',
        urgencyBn: 'নিয়মিত / আজকের মধ্যেই দেখানো যাবে',
        isUrgent: false,
        nextStepEn: 'Save travel time and cost—you do not need a Dhaka hospital yet. Visit a nearby Orthopedic specialist (sample fee ৳500) or your Upazila Health Complex.',
        nextStepBn: 'অযথা খরচ করে ঢাকায় যাওয়ার দরকার নেই। কাছের সাভার সিভিক ক্লিনিকে অর্থোপেডিক ডাক্তার দেখান অথবা উপজেলা স্বাস্থ্য কমপ্লেক্সে যান।',
        smsSummaryEn: 'Demo Guidance #DM-201 · Orthopedics · Savar Civic Clinic · Today 5:15 PM · Official consultation fee: ৳500.',
        smsSummaryBn: 'নমুনা এসএমএস #DM-201 · অর্থোপেডিকস বিভাগ · সাভার সিভিক ক্লিনিক · আজ বিকাল ৫:১৫ · নির্ধারিত ভিজিট: ৫০০ টাকা।',
        deskNoteEn: 'Routed locally to save ~4 hours of unnecessary travel to Dhaka.',
        deskNoteBn: 'ঢাকায় অপ্রয়োজনীয় যাতায়াত বাঁচিয়ে রোগীকে কাছের সঠিক বিশেষজ্ঞের কাছে পাঠানো হয়েছে।',
      },
      'result-med': {
        recommendedDepartmentEn: 'Internal Medicine OPD',
        recommendedDepartmentBn: 'মেডিসিন বিভাগ',
        facilityLevelEn: 'Upazila Health Complex (Government Subsidized)',
        facilityLevelBn: 'উপজেলা স্বাস্থ্য কমপ্লেক্স (সরকারি সেবা)',
        facilityNameEn: 'Dhamrai Upazila Health Complex (Sample Facility)',
        facilityNameBn: 'ধামরাই উপজেলা স্বাস্থ্য কমপ্লেক্স (নমুনা কেন্দ্র)',
        urgencyEn: 'Routine / Same-Day OPD',
        urgencyBn: 'নিয়মিত / সকালের বহির্বিভাগ',
        isUrgent: false,
        nextStepEn: 'Avoid unverified pharmacy pills. Visit Dhamrai Upazila Medicine OPD tomorrow morning for proper evaluation at subsidized government rates.',
        nextStepBn: 'ফার্মেসির অনুমাননির্ভর ওষুধ না খেয়ে আগামীকাল সকালে ধামরাই উপজেলা স্বাস্থ্য কমপ্লেক্সের মেডিসিন বিভাগে দেখান।',
        smsSummaryEn: 'Demo Guidance #DM-204 · Medicine OPD · Dhamrai UHC · Morning 9:30 AM · Government-subsidized service.',
        smsSummaryBn: 'নমুনা এসএমএস #DM-204 · মেডিসিন বিভাগ · ধামরাই উপজেলা স্বাস্থ্য কমপ্লেক্স · সকাল ৯:৩০ · সরকারি ও স্বল্পমূল্যের সেবা।',
        deskNoteEn: 'Directed away from informal pharmacy guesswork to Upazila Medicine OPD.',
        deskNoteBn: 'ফার্মেসির ভুল ওষুধ বাদ দিয়ে উপজেলা হাসপাতালের মেডিসিন বিভাগে দিকনির্দেশনা দেওয়া হয়েছে।',
      },
    },
  },
  {
    id: 'govt-navigation',
    titleEn: 'Government Healthcare & Privacy Navigation',
    titleBn: 'সরকারি হাসপাতালে সেবা ও নারী ডাক্তার খোঁজা',
    categoryEn: 'Public Hospital Guidance',
    categoryBn: 'সরকারি হাসপাতাল দিকনির্দেশনা',
    callerProfileEn: 'Sample Caller: Amena Begum (29), Expecting Mother · Gazipur',
    callerProfileBn: 'নমুনা কলার: আমেনা বেগম (২৯), গর্ভবতী মা · গাজীপুর',
    initialDialect: 'Gazipur Bangla',
    startStepId: 'step-1',
    steps: {
      'step-1': {
        id: 'step-1',
        assistantPromptEn:
          'Welcome to DocifyME. Tell us what government health service you need today and whether you prefer a female or male doctor.',
        assistantPromptBn:
          'ডসিফাই-মিতে স্বাগতম। আজ কোন ধরনের সরকারি চিকিৎসা বা চেকআপ খুঁজছেন, আর নারী না পুরুষ ডাক্তার দেখাতে চান তা বলুন।',
        choices: [
          {
            id: 'c-anc',
            labelEn: '"6-month pregnancy check-up; prefer a female doctor at govt hospital"',
            labelBn: '"৬ মাসের গর্ভকালীন চেকআপ দরকার; সরকারি হাসপাতালে নারী ডাক্তার দেখাতে চাই"',
            nextStepId: 'step-2-anc',
            callerTranscriptEn: 'I am 6 months pregnant and want a check-up at the government hospital with a female doctor, without getting confused at the gate.',
            callerTranscriptBn: 'আমি ৬ মাসের গর্ভবতী। সরকারি হাসপাতালে একজন নারী ডাক্তার দেখাতে চাই, কিন্তু কোথায় কোন কক্ষে যেতে হবে বুঝতে পারছি না।',
            extractedPatch: {
              symptomSummaryEn: '6-month routine antenatal check-up · Female doctor preference',
              symptomSummaryBn: '৬ মাসের নিয়মিত গর্ভকালীন চেকআপ · নারী ডাক্তারের অনুরোধ',
              upazila: 'Gazipur Sadar',
              duration: 'Routine ANC',
              confidenceScore: 96,
            },
          },
        ],
      },
      'step-2-anc': {
        id: 'step-2-anc',
        assistantPromptEn:
          'Thank you. Are you having any severe headache, blurred vision, bleeding, or reduced baby movement right now?',
        assistantPromptBn:
          'ধন্যবাদ। এই মুহূর্তে কি আপনার তীব্র মাথাব্যথা, চোখে ঝাপসা দেখা, রক্তপাত বা বাচ্চার নড়াচড়া কম মনে হচ্ছে?',
        choices: [
          {
            id: 'c-anc-stable',
            labelEn: '"No warning signs; just a regular check-up"',
            labelBn: '"না, কোনো সমস্যা নেই—শুধু নিয়মিত চেকআপ করাতে চাই"',
            nextStepId: 'result-govt',
            callerTranscriptEn: 'No warning signs, I feel fine and just need the regular check-up room details.',
            callerTranscriptBn: 'কোনো অসুবিধা নেই, আমি ভালো আছি। শুধু কোন কক্ষে যাব তা জানতে চাই।',
            extractedPatch: {
              redFlagStatusEn: 'No obstetric danger signs · Female doctor matched',
              redFlagStatusBn: 'কোনো বিপদ চিহ্ন নেই · নারী ডাক্তার নির্ধারিত',
              confidenceScore: 97,
              nurseHandoff: false,
            },
          },
        ],
      },
    },
    results: {
      'result-govt': {
        recommendedDepartmentEn: 'Antenatal Care (ANC) · Female Specialist',
        recommendedDepartmentBn: 'মাতৃস্বাস্থ্য ও গর্ভকালীন সেবা (নারী ডাক্তার)',
        facilityLevelEn: 'Government Maternal & Child Hospital (Public Service)',
        facilityLevelBn: 'সরকারি মা ও শিশু হাসপাতাল (বিনামূল্যে / ভর্তুকিযুক্ত)',
        facilityNameEn: 'Gazipur Maternal & Child Hospital — Room 204 (Sample)',
        facilityNameBn: 'গাজীপুর মা ও শিশু হাসপাতাল — কক্ষ ২০৪ (নমুনা)',
        urgencyEn: 'Routine / Same-Day OPD',
        urgencyBn: 'নিয়মিত চেকআপ',
        isUrgent: false,
        nextStepEn: 'Go directly to Room 204 at Gazipur Maternal & Child Hospital. Your follow-up SMS lists the room, time, and documents to bring so you do not need any intermediary.',
        nextStepBn: 'গাজীপুর মা ও শিশু হাসপাতালের কক্ষ ২০৪-এ সরাসরি চলে যান। এসএমএসে সময়, কক্ষ নম্বর আর সাথে কী আনতে হবে সব দেওয়া থাকবে—বাইরের কারো সাহায্যের দরকার নেই।',
        smsSummaryEn: 'Demo Guidance #DM-310 · Room 204 (Female OBGYN) · Gazipur Maternal Hospital · Bring prior ANC card. Service is government-subsidized.',
        smsSummaryBn: 'নমুনা এসএমএস #DM-310 · কক্ষ ২০৪ (নারী ডাক্তার) · গাজীপুর মা ও শিশু হাসপাতাল · আগের কার্ড সাথে আনুন। এটি সরকারি ভর্তুকিযুক্ত সেবা।',
        deskNoteEn: 'Matched with female OBGYN at public facility; clear room & document SMS prepared.',
        deskNoteBn: 'সরকারি হাসপাতালে নারী ডাক্তারের কক্ষ ও প্রয়োজনীয় কাগজপত্রের স্পষ্ট এসএমএস তৈরি হয়েছে।',
      },
    },
  },
  {
    id: 'urgent-referral',
    titleEn: 'Urgent Referral Scenario (Snakebite Bypass)',
    titleBn: 'জরুরি রেফারেল (সাপের কামড় — সরাসরি হাসপাতাল)',
    categoryEn: 'Emergency Safety Override',
    categoryBn: 'জরুরি সতর্কতা ও দ্রুত হাসপাতাল',
    callerProfileEn: 'Sample Caller: Kamal Hossain (34), Family Member · Saturia',
    callerProfileBn: 'নমুনা কলার: কামাল হোসেন (৩৪), রোগীর ভাই · সাটুরিয়া',
    initialDialect: 'Manikganj Bangla',
    startStepId: 'step-1',
    steps: {
      'step-1': {
        id: 'step-1',
        assistantPromptEn:
          'DocifyME Emergency Triage Demo. Tell us what happened so we can immediately direct you to the right emergency hospital.',
        assistantPromptBn:
          'ডসিফাই-মি জরুরি সহায়তা ডেমো। কী হয়েছে তাড়াতাড়ি বলুন যেন আমরা এখনই সঠিক জরুরি হাসপাতালের পথ দেখাতে পারি।',
        choices: [
          {
            id: 'c-snakebite',
            labelEn: '"Snake bit my brother in the field — should we call a local healer?"',
            labelBn: '"মাঠে কাজ করার সময় ভাইকে সাপে কামড়েছে — ওঝা ডাকব নাকি হাসপাতালে নেব?"',
            nextStepId: 'step-2-urgent',
            callerTranscriptEn: 'A snake bit my brother on his foot 20 minutes ago in Saturia. Neighbors are suggesting a local healer (ojha).',
            callerTranscriptBn: '২০ মিনিট আগে সাটুরিয়ার মাঠে আমার ভাইয়ের পায়ে সাপে কামড়েছে। আশেপাশের লোকজন ওঝা ডাকতে বলছে।',
            extractedPatch: {
              symptomSummaryEn: 'Reported snakebite on foot (20 min ago) · Delay risk',
              symptomSummaryBn: '২০ মিনিট আগে পায়ে সাপের কামড় · দেরি হওয়ার ঝুঁকি',
              upazila: 'Saturia, Manikganj',
              duration: '20 minutes',
              redFlagStatusEn: 'CRITICAL OVERRIDE: Immediate Hospital Referral',
              redFlagStatusBn: 'জরুরি সতর্কতা: এখনই হাসপাতালে নেওয়া প্রয়োজন',
              confidenceScore: 86,
              nurseHandoff: true,
            },
          },
        ],
      },
      'step-2-urgent': {
        id: 'step-2-urgent',
        assistantPromptEn:
          'URGENT: Do NOT delay with a local healer (ojha) or pharmacy. Confirm your location so we can route you straight to a hospital equipped with antivenom.',
        assistantPromptBn:
          'জরুরি নির্দেশনা: ওঝা বা ঝাড়ফুঁকে একদম সময় নষ্ট করবেন না। অ্যান্টিভেনম আছে এমন হাসপাতালে পাঠাতে আপনার বর্তমান অবস্থান জানান।',
        choices: [
          {
            id: 'c-confirm-loc',
            labelEn: '"We are in Saturia, heading to the main road now"',
            labelBn: '"আমরা সাটুরিয়ায় আছি, এখনই গাড়ি নিয়ে হাসপাতালের পথে রওনা দিচ্ছি"',
            nextStepId: 'result-urgent',
            callerTranscriptEn: 'We are leaving Saturia by auto-rickshaw right now toward the District Hospital.',
            callerTranscriptBn: 'আমরা এখনই অটোরিকশা নিয়ে মানিকগঞ্জ জেলা হাসপাতালের দিকে রওনা হয়েছি।',
            extractedPatch: {
              upazila: 'Saturia -> Manikganj Sadar',
              redFlagStatusEn: 'Urgent Transfer Active · Hospital pre-alert queued',
              redFlagStatusBn: 'জরুরি যাত্রা শুরু · হাসপাতালে আগাম বার্তা পাঠানো হয়েছে',
              confidenceScore: 91,
              nurseHandoff: true,
            },
          },
        ],
      },
    },
    results: {
      'result-urgent': {
        recommendedDepartmentEn: 'Emergency Bay · Antivenom & Toxicology Unit',
        recommendedDepartmentBn: 'জরুরি বিভাগ · অ্যান্টিভেনম ইউনিট',
        facilityLevelEn: 'District Hospital Emergency (Bypass Informal Healers)',
        facilityLevelBn: 'জেলা সদর হাসপাতাল জরুরি বিভাগ (ওঝা বা ফার্মেসি এড়িয়ে)',
        facilityNameEn: 'Manikganj 250-Bed District Hospital — Emergency Bay (Sample)',
        facilityNameBn: 'মানিকগঞ্জ ২৫০ শয্যা জেলা হাসপাতাল — জরুরি বিভাগ (নমুনা)',
        urgencyEn: 'Urgent Emergency Referral',
        urgencyBn: 'অতি জরুরি — দেরি করা যাবে না',
        isUrgent: true,
        nextStepEn: 'Urgent Referral Path: Go directly to Manikganj District Hospital Emergency. Do not wait for traditional healers. In production, this alerts the hospital emergency team ahead of arrival to check antivenom stock and connects a trained nurse.',
        nextStepBn: 'জরুরি নির্দেশনা: সরাসরি মানিকগঞ্জ জেলা সদর হাসপাতালের জরুরি বিভাগে যান—ওঝা বা ফার্মেসিতে দেরি করবেন না। পূর্ণাঙ্গ সিস্টেমে রোগী পৌঁছানোর আগেই হাসপাতালকে অ্যান্টিভেনম প্রস্তুত রাখার সতর্কবার্তা পাঠানো হয়।',
        smsSummaryEn: 'DEMO URGENT REFERRAL #EMG-904 · Destination: Manikganj District Hospital Emergency · Priority: Immediate transfer.',
        smsSummaryBn: 'জরুরি রেফারেল ডেমো #EMG-904 · গন্তব্য: মানিকগঞ্জ জেলা সদর হাসপাতাল জরুরি বিভাগ · দ্রুত পৌঁছে যান।',
        deskNoteEn: 'Safety override halted routine booking; human nurse handoff and simulated hospital pre-arrival alert queued.',
        deskNoteBn: 'সাধারণ বুকিং বন্ধ করে জরুরি ব্যবস্থা চালু হয়েছে; নার্স সহায়তা ও হাসপাতালের আগাম প্রস্তুতি সতর্কবার্তা যুক্ত হয়েছে।',
      },
    },
  },
];

export const TRIAGE_SCENARIOS: TriageScenario[] = [
  {
    id: 'fever-joint',
    labelEn: 'Persistent Fever & Joint Pain',
    labelBn: 'টানা জ্বর ও গায়ে ব্যথা',
    patientInput: '৩ দিন ধরে অনেক জ্বর আর শরীরে প্রচণ্ড ব্যথা, বুঝতে পারছি না কোন ডাক্তার দেখাব।',
    followUpQuestion: 'চোখের পেছনে ব্যথা, বমি বা শরীরে কোনো লাল দাগ দেখা দিয়েছে কি? আর আপনি কোন এলাকা থেকে বলছেন?',
    patientClarification: 'হালকা বমি ভাব আছে, তবে লাল দাগ নেই। আমি সাভার থেকে বলছি।',
    isEmergency: false,
    recommendedSpecialty: 'Internal Medicine',
    careTier: 'Upazila Health Complex (Sample Tier)',
    facilityName: 'Savar Upazila Health Complex — Medicine OPD (Sample)',
    reasoning: '3-day febrile illness with body ache without bleeding warning signs is routed to Upazila Medicine OPD rather than an unnecessary Dhaka trip.',
    structuredSummary: {
      chiefComplaint: '3-day high fever with generalized body ache and mild nausea',
      duration: '72 hours',
      severity: 'Moderate — no bleeding or postural dizziness reported',
      redFlagsChecked: 'Passed (no shock, persistent vomiting, or hemorrhage)',
      suggestedAction: 'Demo OPD slot booking + clinician evaluation',
    },
  },
  {
    id: 'chest-redflag',
    labelEn: 'Chest Tightness (Red-Flag Override)',
    labelBn: 'বুকে চাপ ও ব্যথা (জরুরি সতর্কতা)',
    patientInput: 'বাবার সকাল থেকে বুকের মাঝখানে চাপ লাগছে আর বাঁ হাতে ব্যথা ছড়াচ্ছে, সাথে ঘাম হচ্ছে।',
    followUpQuestion: 'দয়া করে এই অবস্থায় সাধারণ সিরিয়ালের জন্য অপেক্ষা করবেন না। শ্বাস নিতে কি কষ্ট হচ্ছে?',
    patientClarification: 'হ্যাঁ, শ্বাস নিতে কষ্ট হচ্ছে আর হাত-পা ঠান্ডা হয়ে আসছে।',
    isEmergency: true,
    recommendedSpecialty: 'Emergency & Cardiology',
    careTier: 'Immediate Emergency Referral Override',
    facilityName: 'Nearest Cardiac / District Emergency Gate (Sample Referral)',
    reasoning: 'Deterministic safety rules immediately halt standard appointment booking upon detecting chest pressure with left arm radiation and sweating.',
    structuredSummary: {
      chiefComplaint: 'Substernal chest pressure radiating to left arm with sweating and shortness of breath',
      duration: '3 hours (acute onset)',
      severity: 'Critical Red Flag — Immediate Emergency Referral',
      redFlagsChecked: 'TRIGGERED: Acute cardiac warning signs',
      suggestedAction: 'Immediate transfer to nearest emergency hospital (demo alert only)',
    },
    hospitalPreAlert: 'Demo Pre-Arrival Alert: Emergency cardiology triage bay notified (simulated).',
  },
  {
    id: 'snakebite-rural',
    labelEn: 'Snakebite (Urgent Referral Path)',
    labelBn: 'সাপের কামড় (জরুরি হাসপাতাল নির্দেশনা)',
    patientInput: 'মাঠে কাজ করার সময় পায়ে সাপে কামড়েছে, এলাকার ওঝা ডাকব নাকি হাসপাতালে নেব?',
    followUpQuestion: 'ওঝার কাছে একদমই যাবেন না। দয়া করে আপনার এলাকা জানান যাতে অ্যান্টিভেনম আছে এমন জেলা হাসপাতালে পাঠানো যায়।',
    patientClarification: 'পা ফুলে গেছে, কথা বলতে একটু জড়িয়ে যাচ্ছে। আমাদের এলাকা মানিকগঞ্জ সদর।',
    isEmergency: true,
    recommendedSpecialty: 'Emergency Toxicology',
    careTier: 'District Hospital Antivenom Unit (Urgent Referral)',
    facilityName: 'Manikganj 250-Bed District Hospital — Emergency Bay (Sample)',
    reasoning: 'Urgent referral path triggered immediately to bypass local pharmacy or traditional healer delays and direct the family to a hospital with antivenom capacity.',
    structuredSummary: {
      chiefComplaint: 'Reported snakebite on lower limb with swelling and slurred speech',
      duration: '25 minutes post-bite',
      severity: 'Critical Emergency — Immediate Hospital Referral',
      redFlagsChecked: 'TRIGGERED: Urgent envenomation referral override',
      suggestedAction: 'Immediate transport to District Hospital Emergency; no ojha/pharmacy delay',
    },
    hospitalPreAlert: 'Demo Pre-Arrival Alert: District Hospital emergency notified to verify polyvalent antivenom stock (simulated).',
  },
];

export const SPECIALISTS: SpecialistProfile[] = [
  {
    id: 'doc-farhana',
    name: 'Dr. Farhana Rahman (Sample)',
    avatar: doctorFemaleSpecialistImg,
    specialty: 'Internal Medicine',
    qualifications: 'MBBS, FCPS (Medicine)',
    facility: 'Green Crescent Community Hospital, Dhanmondi (Sample)',
    location: 'Dhaka',
    feeBdt: 600,
    isPublicSubsidized: false,
    risingSpecialist: true,
    recoveryWithinThreeVisitsRate: 91,
    complexityPeerGroup: 'Acute & Vector-Borne Febrile Care',
    conditionExperience: ['Dengue & Viral Fever', 'Typhoid Management', 'Hypertension', 'Diabetes'],
    nextAvailableSlot: 'Today, 4:30 PM',
    waitlistCount: 0,
    slotsAvailable: 4,
    privateFeedbackSamples: [
      {
        date: '2 days ago',
        note: 'Explained the oral hydration steps clearly in simple Bangla; follow-up SMS timing was helpful.',
      },
      {
        date: '1 week ago',
        note: 'Took time to check prior fever records before adjusting medicine.',
      },
    ],
  },
  {
    id: 'doc-tanvir',
    name: 'Dr. Tanvir Ahmed (Sample)',
    avatar: doctorMaleSpecialistImg,
    specialty: 'Orthopedics & Rehab',
    qualifications: 'MBBS, MS (Ortho)',
    facility: 'Savar Civic Specialized Clinic (Sample)',
    location: 'Savar, Dhaka',
    feeBdt: 500,
    isPublicSubsidized: false,
    risingSpecialist: true,
    recoveryWithinThreeVisitsRate: 88,
    complexityPeerGroup: 'Musculoskeletal & Post-Fracture Rehab',
    conditionExperience: ['Knee Osteoarthritis', 'Post-Fracture Physio', 'Lower Back Pain', 'Ligament Injury'],
    nextAvailableSlot: 'Today, 5:15 PM',
    waitlistCount: 1,
    slotsAvailable: 2,
    privateFeedbackSamples: [
      {
        date: '3 days ago',
        note: 'Guided knee extension schedule reduced unnecessary clinic visits.',
      },
    ],
  },
  {
    id: 'doc-nusrat',
    name: 'Dr. Nusrat Jahan (Sample)',
    avatar: doctorFemaleObgynImg,
    specialty: 'Obstetrics & Gynecology',
    qualifications: 'MBBS, FCPS (OBGYN)',
    facility: 'Gazipur Maternal & Child Hospital (Sample Public)',
    location: 'Gazipur',
    feeBdt: 0,
    isPublicSubsidized: true,
    risingSpecialist: false,
    recoveryWithinThreeVisitsRate: 93,
    complexityPeerGroup: 'High-Risk Maternal & Antenatal Care',
    conditionExperience: ['Antenatal Screening', 'Gestational Diabetes', 'PCOS', 'Adolescent Privacy Care'],
    nextAvailableSlot: 'Waitlist Only (Next 24h)',
    waitlistCount: 3,
    slotsAvailable: 0,
    privateFeedbackSamples: [
      {
        date: 'Yesterday',
        note: 'Appreciated the private consultation room and calm explanation during first visit.',
      },
    ],
  },
];

export const MEDICATION_REMINDERS: MedicationReminder[] = [
  {
    id: 'med-1',
    drugName: 'Sample Regimen A (Fever Support)',
    dosage: 'Demo schedule: 3 times daily after meal',
    timing: '8:00 AM · 4:00 PM · 11:00 PM',
    channel: 'Bangla Voice Call',
    dietaryNote: 'Demo dietary reminder: Drink adequate clean water / oral rehydration.',
    takenToday: true,
  },
  {
    id: 'med-2',
    drugName: 'Sample Regimen B (Gastric Protection)',
    dosage: 'Demo schedule: Once daily before breakfast',
    timing: '7:30 AM (30 min before breakfast)',
    channel: 'SMS Alert',
    dietaryNote: 'Demo reminder: Avoid spicy meals for 5 days.',
    takenToday: true,
  },
  {
    id: 'med-3',
    drugName: 'Sample Follow-Up Check (72h Repeat)',
    dosage: 'Automated voice check-in',
    timing: '2:00 PM · 7:00 PM',
    channel: 'Bangla Voice Call',
    dietaryNote: 'Prompts patient to confirm recovery or book repeat clinic review.',
    takenToday: false,
  },
];

export const REHAB_EXERCISES: RehabExercise[] = [
  {
    id: 'rehab-1',
    title: 'Seated Knee Extension Hold',
    prescribedFor: 'Sample Rehab Plan · Dr. Tanvir Ahmed',
    durationSec: 45,
    postureCueBangla: 'চেয়ারে পিঠ সোজা করে বসুন, ডান পা ধীরে ধীরে সোজা করে ৫ সেকেন্ড ধরে রাখুন। ব্যথা লাগলে সাথে সাথে থেমে যান।',
    postureCueEnglish: 'Sit upright, slowly extend right knee, hold 5 seconds without hip lift. Stop immediately if pain occurs.',
    targetAccuracy: 92,
  },
  {
    id: 'rehab-2',
    title: 'Wall Scapular Retraction',
    prescribedFor: 'Sample Rehab Plan · Dr. Tanvir Ahmed',
    durationSec: 60,
    postureCueBangla: 'দেয়ালের সাথে পিঠ লাগিয়ে দাঁড়ান, তারপর ধীরে ধীরে কাঁধ পেছনে টেনে ধরে শ্বাস ছাড়ুন।',
    postureCueEnglish: 'Keep back neutral against wall, draw shoulder blades gently down and back.',
    targetAccuracy: 89,
  },
];

export const MEDICAL_HISTORY: MedicalHistoryEntry[] = [
  {
    id: 'hist-1',
    date: '18 Nov 2026',
    facility: 'Savar Upazila Health Complex (Sample)',
    doctor: 'Dr. Farhana Rahman (Sample)',
    diagnosis: 'Sample Record: Undifferentiated viral fever',
    prescribedRx: 'Sample supportive care & 72h follow-up check',
    followUpStatus: 'Completed · Recovered in 2 visits',
  },
  {
    id: 'hist-2',
    date: '04 Sep 2026',
    facility: 'Savar Civic Specialized Clinic (Sample)',
    doctor: 'Dr. Tanvir Ahmed (Sample)',
    diagnosis: 'Sample Record: Mild knee ligament strain',
    prescribedRx: 'Sample 4-week guided physiotherapy plan',
    followUpStatus: 'Active Rehab Loop · 91% adherence',
  },
  {
    id: 'hist-3',
    date: '12 May 2026',
    facility: 'Gazipur Maternal & Child Hospital (Sample)',
    doctor: 'Dr. Nusrat Jahan (Sample)',
    diagnosis: 'Sample Record: Routine antenatal iron screening',
    prescribedRx: 'Sample 60-day supplement schedule',
    followUpStatus: 'Resolved · Follow-up complete',
  },
];

export const OUTBREAK_UPAZILAS: OutbreakUpazila[] = [
  {
    id: 'upz-savar',
    upazila: 'Savar (Sample)',
    district: 'Dhaka',
    syndrome: 'High Fever & Arthralgia (Dengue Signal)',
    reports24h: 148,
    historicalBaseline: 42,
    deduplicatedHouseholds: 131,
    alertLevel: 'High Surge',
    dghsAction: 'Demo DGHS Action: Deploy mosquito-control team & rapid testing camp to affected wards.',
    hospitalPrep: 'Demo Hospital Prep: +24 beds, IV fluid buffer, and diagnostic kits staged.',
  },
  {
    id: 'upz-keraniganj',
    upazila: 'Keraniganj (Sample)',
    district: 'Dhaka',
    syndrome: 'Acute Watery Diarrhea',
    reports24h: 94,
    historicalBaseline: 38,
    deduplicatedHouseholds: 84,
    alertLevel: 'Elevated Watch',
    dghsAction: 'Demo DGHS Action: Water-safety check & community awareness SMS.',
    hospitalPrep: 'Demo Hospital Prep: Extra IV saline & zinc supply buffered at UHC.',
  },
  {
    id: 'upz-gazipur',
    upazila: 'Gazipur Sadar (Sample)',
    district: 'Gazipur',
    syndrome: 'High Fever & Arthralgia (Dengue Signal)',
    reports24h: 112,
    historicalBaseline: 45,
    deduplicatedHouseholds: 99,
    alertLevel: 'High Surge',
    dghsAction: 'Demo DGHS Action: Fogging & morning fever desk mobilization.',
    hospitalPrep: 'Demo Hospital Prep: Extended lab rosters & extra fever ward beds.',
  },
  {
    id: 'upz-manikganj',
    upazila: 'Manikganj Sadar (Sample)',
    district: 'Manikganj',
    syndrome: 'Persistent Cough & Fever',
    reports24h: 31,
    historicalBaseline: 29,
    deduplicatedHouseholds: 28,
    alertLevel: 'Baseline',
    dghsAction: 'Demo DGHS Action: Routine seasonal baseline monitoring.',
    hospitalPrep: 'Demo Hospital Prep: Standard OPD readiness maintained.',
  },
];

export const EMERGENCY_PRE_ALERTS: EmergencyPreAlert[] = [
  {
    id: 'DEMO-ALERT-904',
    etaMinutes: 14,
    incidentType: 'Sample Snakebite Referral (Urgent)',
    originUpazila: 'Saturia, Manikganj',
    receivingFacility: 'Manikganj 250-Bed District Hospital (Sample)',
    requiredLogistics: 'Polyvalent Antivenom Check · Airway Bay Readiness',
    stockStatus: 'Ready at Bay',
  },
  {
    id: 'DEMO-ALERT-905',
    etaMinutes: 22,
    incidentType: 'Sample Road Trauma Referral',
    originUpazila: 'Ashulia Highway, Savar',
    receivingFacility: 'Savar Regional Trauma Unit (Sample)',
    requiredLogistics: 'Blood Crossmatch Check · Tetanus Supply · Trauma Bay',
    stockStatus: 'Ready at Bay',
  },
];

export const SLOT_ALLOCATIONS: SlotAllocationRow[] = [
  {
    department: 'Internal Medicine OPD (Sample)',
    totalSlots: 120,
    bookedSlots: 116,
    waitlistReallocated: 19,
    noShowRatePercent: 4.2,
  },
  {
    department: 'Obstetrics & Gynecology (Sample)',
    totalSlots: 80,
    bookedSlots: 80,
    waitlistReallocated: 14,
    noShowRatePercent: 2.5,
  },
  {
    department: 'Orthopedics & Rehab (Sample)',
    totalSlots: 60,
    bookedSlots: 54,
    waitlistReallocated: 8,
    noShowRatePercent: 5.0,
  },
  {
    department: 'Pediatrics OPD (Sample)',
    totalSlots: 90,
    bookedSlots: 86,
    waitlistReallocated: 11,
    noShowRatePercent: 3.3,
  },
];
