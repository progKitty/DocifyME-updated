import React, { useState } from 'react';
import {
  Camera,
  CheckCircle2,
  FileScan,
  Lock,
  PauseCircle,
  Play,
  ShieldAlert,
  Unlock,
  Volume2,
  CalendarClock,
} from 'lucide-react';
import {
  MEDICATION_REMINDERS,
  REHAB_EXERCISES,
  MEDICAL_HISTORY,
  type Language,
  type MedicationReminder,
} from '../data/mockHealthcareData';

interface CareLoopViewProps {
  language: Language;
}

export const CareLoopView: React.FC<CareLoopViewProps> = ({ language }) => {
  const [reminders, setReminders] = useState<MedicationReminder[]>(MEDICATION_REMINDERS);
  const [rxScanned, setRxScanned] = useState(false);
  const [followUpScheduled, setFollowUpScheduled] = useState(false);

  const [selectedExerciseIdx, setSelectedExerciseIdx] = useState(0);
  const [rehabSessionState, setRehabSessionState] = useState<'idle' | 'active' | 'paused-pain' | 'sent-review'>('idle');

  const [historyUnlocked, setHistoryUnlocked] = useState(false);
  const [otpInput, setOtpInput] = useState('');
  const [otpError, setOtpError] = useState<string | null>(null);

  const toggleTaken = (id: string) => {
    setReminders((prev) =>
      prev.map((item) => (item.id === id ? { ...item, takenToday: !item.takenToday } : item))
    );
  };

  const activeExercise = REHAB_EXERCISES[selectedExerciseIdx];

  const handleUnlockWithOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otpInput.trim() === '4829' || otpInput.trim() === '') {
      setHistoryUnlocked(true);
      setOtpError(null);
      setOtpInput('');
    } else {
      setOtpError('Demo OTP is 4829 (or leave blank for 1-Tap Patient Approval).');
    }
  };

  return (
    <div className="space-y-10 pb-16">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-[#14201B]">
          {language === 'bn'
            ? 'চিকিৎসা-পরবর্তী সেবা, ফিজিওথেরাপি ও স্বাস্থ্য রেকর্ড'
            : 'Post-Visit Care Loop, AI Rehab & Unified Health Record'}
        </h1>
        <p className="text-sm text-[#4B5B53] max-w-2xl">
          {language === 'bn'
            ? 'ডাক্তার দেখানোর পর রোগী যেন ওষুধ ও ব্যায়াম ভুলে না যান, প্রেসক্রিপশন বুঝতে পারেন এবং নিজের অনুমতিতে পুরোনো রিপোর্ট নতুন ডাক্তারকে দেখাতে পারেন—তার একটি নমুনা।'
            : 'Frontend demonstration of post-consultation Bangla voice/SMS reminders, prescription scanning, chronic follow-up retention, camera-guided physiotherapy with pain guardrails, and consent-locked records. Sample data only.'}
        </p>
      </div>

      {/* Top Row: Medication Reminders & Prescription Scan + AI Rehab */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Automated Medication, Diet & Prescription OCR + Chronic Retention */}
        <div className="lg:col-span-6 bg-white border border-[#DCE2DC] rounded-xl p-6 space-y-5">
          <div className="flex items-start justify-between gap-4 border-b border-[#EDF1EC] pb-4">
            <div>
              <h2 className="text-base font-bold text-[#14201B]">
                {language === 'bn'
                  ? 'ওষুধ, খাবার ও ফলো-আপ রিমাইন্ডার (নমুনা)'
                  : 'Medication, Diet & Retention Reminders (Sample)'}
              </h2>
              <p className="text-xs text-[#4B5B53]">
                {language === 'bn'
                  ? 'সাধারণ ফোনে বাংলা কল ও এসএমএসের মাধ্যমে মনে করিয়ে দেওয়া হয়'
                  : 'Scheduled Bangla phone calls for feature-phone users and SMS/app alerts'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRxScanned((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#14201B] bg-[#F6F7F5] hover:bg-[#EDF1EC] border border-[#DCE2DC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileScan className="w-3.5 h-3.5 text-[#0F6E54]" />
              <span>
                {language === 'bn'
                  ? rxScanned
                    ? 'স্ক্যান বন্ধ করুন'
                    : 'প্রেসক্রিপশন স্ক্যান দেখুন'
                  : rxScanned
                  ? 'Hide Rx Scan'
                  : 'Scan Handwritten Rx'}
              </span>
            </button>
          </div>

          {rxScanned && (
            <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg p-4 space-y-2 text-xs text-[#065F46]">
              <p className="font-semibold">Simulated Prescription Extraction (Sample Clinic Rx)</p>
              <p>
                Demo OCR extracted 3 structured reminder intervals from a sample handwritten prescription: morning before breakfast, afternoon hydration check, and 72-hour repeat check-up trigger.
              </p>
            </div>
          )}

          <div className="divide-y divide-[#EDF1EC]">
            {reminders.map((item) => (
              <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-bold text-[#14201B]">{item.drugName}</p>
                    <span className="text-xs text-[#4B5B53]">·</span>
                    <span className="text-xs text-[#0F6E54] font-medium">{item.channel}</span>
                  </div>
                  <p className="text-xs text-[#4B5B53] font-mono-tabular">
                    {item.dosage} · {item.timing}
                  </p>
                  <p className="text-xs text-[#4B5B53]">{item.dietaryNote}</p>
                </div>

                <button
                  type="button"
                  onClick={() => toggleTaken(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    item.takenToday
                      ? 'bg-[#0F6E54] text-white border-[#0F6E54]'
                      : 'bg-white text-[#14201B] border-[#DCE2DC] hover:bg-[#F6F7F5]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{item.takenToday ? 'Logged (Demo)' : 'Log Response'}</span>
                </button>
              </div>
            ))}
          </div>

          {/* Chronic Care & Follow-Up Retention Loop */}
          <div className="bg-[#F6F7F5] border border-[#DCE2DC] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5 text-xs">
              <p className="font-bold text-[#14201B] inline-flex items-center gap-1.5">
                <CalendarClock className="w-4 h-4 text-[#0F6E54]" />
                <span>
                  {language === 'bn'
                    ? 'দীর্ঘমেয়াদী রোগ ও ফলো-আপ রিমাইন্ডার'
                    : 'Chronic Care Retention Loop (Sample)'}
                </span>
              </p>
              <p className="text-[#4B5B53]">
                Repeat blood pressure &amp; knee follow-up due in 14 days · Triggers automated reminder.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFollowUpScheduled((v) => !v)}
              className={`px-3 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                followUpScheduled
                  ? 'bg-[#0F6E54] text-white'
                  : 'bg-white border border-[#DCE2DC] text-[#14201B] hover:bg-[#EDF1EC]'
              }`}
            >
              {followUpScheduled ? 'Follow-Up Reminder Queued (Demo)' : 'Queue Follow-Up Reminder'}
            </button>
          </div>
        </div>

        {/* AI-Guided Physical Rehabilitation & Safety Guardrail */}
        <div className="lg:col-span-6 bg-white border border-[#DCE2DC] rounded-xl p-6 space-y-5">
          <div className="flex items-start justify-between gap-4 border-b border-[#EDF1EC] pb-4">
            <div>
              <h2 className="text-base font-bold text-[#14201B]">
                {language === 'bn'
                  ? 'বাড়িতে বসে গাইডেড ফিজিওথেরাপি (ডেমো)'
                  : 'AI-Guided Rehabilitation & Remote Review (Demo)'}
              </h2>
              <p className="text-xs text-[#4B5B53]">
                {language === 'bn'
                  ? 'বাংলায় ব্যায়ামের নির্দেশনা · ডাক্তারের দেখার পর ভিডিও স্বয়ংক্রিয়ভাবে মুছে যায়'
                  : 'Bangla posture cues · Encrypted video auto-deleted after clinical review'}
              </p>
            </div>
            <Camera className="w-5 h-5 text-[#4B5B53] shrink-0" />
          </div>

          {/* Exercise Selector */}
          <div className="flex flex-wrap gap-2">
            {REHAB_EXERCISES.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => {
                  setSelectedExerciseIdx(idx);
                  setRehabSessionState('idle');
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  idx === selectedExerciseIdx
                    ? 'bg-[#14201B] text-white border-[#14201B]'
                    : 'bg-[#F6F7F5] text-[#4B5B53] border-[#DCE2DC] hover:text-[#14201B]'
                }`}
              >
                {ex.title}
              </button>
            ))}
          </div>

          {/* Posture Guidance Viewport Simulation */}
          <div
            className={`rounded-xl border p-5 space-y-4 ${
              rehabSessionState === 'paused-pain'
                ? 'bg-[#FEF2F2] border-[#FECACA]'
                : 'bg-[#F6F7F5] border-[#DCE2DC]'
            }`}
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#4B5B53]">{activeExercise.prescribedFor}</span>
              <span className="font-mono-tabular font-semibold text-[#14201B]">
                {rehabSessionState === 'active'
                  ? `Demo Posture Score: ${activeExercise.targetAccuracy}%`
                  : rehabSessionState === 'paused-pain'
                  ? 'Safety Pause Active'
                  : rehabSessionState === 'sent-review'
                  ? 'Reviewed & Auto-Deleted'
                  : `Target Duration: ${activeExercise.durationSec}s`}
              </span>
            </div>

            <div className="bg-white border border-[#E5EAE5] rounded-lg p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#0F6E54]">
                <Volume2 className="w-4 h-4 shrink-0" />
                <span>Bangla Voice Posture Cue (Sample)</span>
              </div>
              <p className="text-sm text-[#14201B] leading-relaxed">{activeExercise.postureCueBangla}</p>
              <p className="text-xs text-[#4B5B53]">{activeExercise.postureCueEnglish}</p>
            </div>

            {rehabSessionState === 'paused-pain' && (
              <div className="flex items-start gap-2.5 text-xs text-[#991B1B] font-medium">
                <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Guardrail Triggered: Session paused immediately after patient reported pain or improper form. Alert forwarded to prescribing specialist (demo only).
                </span>
              </div>
            )}

            {rehabSessionState === 'sent-review' && (
              <div className="text-xs text-[#065F46] bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg p-3">
                Simulated session score ({activeExercise.targetAccuracy}%) sent to Dr. Tanvir Ahmed. Encrypted video marked for auto-deletion after clinical review.
              </div>
            )}

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setRehabSessionState(rehabSessionState === 'active' ? 'idle' : 'active')
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#0F6E54] hover:bg-[#0B5742] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {rehabSessionState === 'active' ? (
                  <>
                    <PauseCircle className="w-4 h-4" />
                    <span>Pause Preview</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>Start Posture Preview</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setRehabSessionState('sent-review')}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#14201B] bg-white hover:bg-[#EDF1EC] border border-[#DCE2DC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Submit Demo Score</span>
              </button>

              <button
                type="button"
                onClick={() => setRehabSessionState('paused-pain')}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#B91C1C] bg-white hover:bg-[#FEF2F2] border border-[#FECACA] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShieldAlert className="w-4 h-4" />
                <span>Test Pain Guardrail</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Consent-Based Unified Medical History */}
      <section className="bg-white border border-[#DCE2DC] rounded-xl p-6 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#EDF1EC] pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              {historyUnlocked ? (
                <Unlock className="w-4 h-4 text-[#0F6E54]" />
              ) : (
                <Lock className="w-4 h-4 text-[#B45309]" />
              )}
              <h2 className="text-base font-bold text-[#14201B]">
                {language === 'bn'
                  ? 'রোগীর সম্মতিতে সমন্বিত চিকিৎসা ইতিহাস (নমুনা)'
                  : 'Consent-Based Unified Medical History (Sample Records)'}
              </h2>
            </div>
            <p className="text-xs text-[#4B5B53]">
              {language === 'bn'
                ? 'রোগী অ্যাপে এক ট্যাপে বা এসএমএস ওটিপি দিয়ে অনুমতি দিলেই কেবল নতুন ডাক্তার পুরোনো তথ্য দেখতে পারবেন।'
                : 'New specialists view prior diagnoses and prescriptions only after explicit 1-tap or SMS OTP consent from the patient.'}
            </p>
          </div>

          {historyUnlocked && (
            <button
              type="button"
              onClick={() => setHistoryUnlocked(false)}
              className="px-3.5 py-2 text-xs font-semibold text-[#14201B] bg-[#F6F7F5] hover:bg-[#EDF1EC] border border-[#DCE2DC] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Lock Record Again
            </button>
          )}
        </div>

        {!historyUnlocked ? (
          <div className="bg-[#F6F7F5] border border-[#DCE2DC] rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-sm font-bold text-[#14201B]">
                {language === 'bn' ? 'নমুনা মেডিকেল রেকর্ড লক করা আছে' : 'Sample Medical History Locked'}
              </p>
              <p className="text-xs text-[#4B5B53] leading-relaxed">
                Past visits across Upazila and District clinics remain hidden until the patient grants explicit consent via 1-tap app approval or SMS OTP (demo code: <span className="font-mono-tabular font-semibold text-[#14201B]">4829</span>).
              </p>
              {otpError && <p className="text-xs text-[#B91C1C] font-medium">{otpError}</p>}
            </div>

            <form onSubmit={handleUnlockWithOtp} className="flex flex-wrap items-center gap-2 shrink-0">
              <input
                type="text"
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value)}
                placeholder="Demo OTP (4829)"
                className="w-36 px-3 py-2 text-xs font-mono-tabular bg-white border border-[#DCE2DC] rounded-lg focus:outline-none focus:border-[#0F6E54]"
              />
              <button
                type="submit"
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0F6E54] hover:bg-[#0B5742] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {language === 'bn' ? 'অনুমতি দিন (১-ট্যাপ / ওটিপি)' : 'Approve Access (1-Tap / OTP)'}
              </button>
            </form>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#DCE2DC] text-xs text-[#4B5B53]">
                  <th className="py-3 pr-4 font-medium">Visit Date</th>
                  <th className="py-3 px-4 font-medium">Facility &amp; Clinician</th>
                  <th className="py-3 px-4 font-medium">Sample Record</th>
                  <th className="py-3 px-4 font-medium">Follow-Up Plan</th>
                  <th className="py-3 pl-4 font-medium text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF1EC] text-xs sm:text-sm">
                {MEDICAL_HISTORY.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F6F7F5]/70">
                    <td className="py-3.5 pr-4 font-mono-tabular text-[#4B5B53] whitespace-nowrap">
                      {row.date}
                    </td>
                    <td className="py-3.5 px-4">
                      <p className="font-semibold text-[#14201B]">{row.facility}</p>
                      <p className="text-xs text-[#4B5B53]">{row.doctor}</p>
                    </td>
                    <td className="py-3.5 px-4 text-[#14201B]">{row.diagnosis}</td>
                    <td className="py-3.5 px-4 text-[#4B5B53]">{row.prescribedRx}</td>
                    <td className="py-3.5 pl-4 text-right font-medium text-[#0F6E54] whitespace-nowrap">
                      {row.followUpStatus}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
