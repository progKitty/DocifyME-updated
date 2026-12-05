import React, { useState } from 'react';
import {
  AlertTriangle,
  CalendarCheck,
  Clock,
  Send,
  ShieldAlert,
  Stethoscope,
  RefreshCw,
} from 'lucide-react';
import {
  TRIAGE_SCENARIOS,
  SPECIALISTS,
  type Language,
  type TriageScenario,
} from '../data/mockHealthcareData';

interface SmartBookingViewProps {
  language: Language;
}

export const SmartBookingView: React.FC<SmartBookingViewProps> = ({ language }) => {
  const [bookingMode, setBookingMode] = useState<'guided' | 'direct'>('guided');
  const [selectedId, setSelectedId] = useState<string>(TRIAGE_SCENARIOS[0].id);
  const [customMessage, setCustomMessage] = useState('');
  const [customEmergencyTriggered, setCustomEmergencyTriggered] = useState(false);
  const [customReply, setCustomReply] = useState<string | null>(null);

  const [directDoctorId, setDirectDoctorId] = useState<string>(SPECIALISTS[0].id);
  const [directTimeSlot, setDirectTimeSlot] = useState<string>('Today, 4:30 PM');
  const [bookedSlot, setBookedSlot] = useState<string | null>(null);
  const [waitlistStatus, setWaitlistStatus] = useState<'confirmed' | 'reallocated' | 'claimed'>('confirmed');

  const scenario: TriageScenario =
    TRIAGE_SCENARIOS.find((s) => s.id === selectedId) ?? TRIAGE_SCENARIOS[0];

  const handleSelectScenario = (id: string) => {
    setSelectedId(id);
    setCustomReply(null);
    setCustomEmergencyTriggered(false);
    setBookedSlot(null);
  };

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = customMessage.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();
    const hasRedFlag =
      lower.includes('chest') ||
      lower.includes('breath') ||
      lower.includes('snake') ||
      lower.includes('bleed') ||
      lower.includes('বুক') ||
      lower.includes('শ্বাস') ||
      lower.includes('সাপ');

    if (hasRedFlag) {
      setCustomEmergencyTriggered(true);
      setCustomReply(
        language === 'bn'
          ? 'জরুরি সতর্কতা: ঝুঁকিপূর্ণ লক্ষণ পাওয়া গেছে। সাধারণ বুকিং বন্ধ করে সরাসরি নিকটস্থ হাসপাতালের জরুরি বিভাগে যাওয়ার পরামর্শ দেওয়া হচ্ছে (ডেমো)।'
          : 'Demo Emergency Referral Override: Urgent warning keywords detected. Appointment booking halted—follow the urgent hospital referral path immediately.'
      );
    } else {
      setCustomEmergencyTriggered(false);
      setCustomReply(
        language === 'bn'
          ? `"${trimmed}" এর জন্য নমুনা সারাংশ তৈরি হয়েছে: প্রাথমিক মেডিসিন বিভাগ (এটি কেবল ডেমো, চিকিৎসা পরামর্শ নয়)।`
          : `Demo Guided Summary Prepared for "${trimmed}": Suggested routing to Internal Medicine OPD (scripted simulation only, not medical advice).`
      );
    }
    setCustomMessage('');
  };

  const matchedSpecialist = SPECIALISTS[0];
  const selectedDirectDoctor =
    SPECIALISTS.find((d) => d.id === directDoctorId) ?? SPECIALISTS[0];

  return (
    <div className="space-y-10 pb-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-[#14201B]">
            {language === 'bn'
              ? 'স্মার্ট অ্যাপয়েন্টমেন্ট ও ওয়েটলিস্ট'
              : 'AI Chat Assistant & Smart Appointment Booking'}
          </h1>
          <p className="text-sm text-[#4B5B53] max-w-2xl">
            {language === 'bn'
              ? 'সমস্যার কথা লিখে বা সরাসরি ডাক্তার বেছে নিয়ে কীভাবে দ্রুত সিরিয়াল নেওয়া যায় আর কেউ না এলে কীভাবে ২৪ ঘণ্টার মধ্যে অন্য রোগী সেই জায়গা পান—তার নমুনা ডেমো।'
              : 'Scripted frontend demonstration of guided symptom articulation, instant direct booking, deterministic red-flag referral overrides, and 24-hour automated waitlist reallocation. Sample data only.'}
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="inline-flex items-center bg-white border border-[#DCE2DC] rounded-xl p-1 shrink-0">
          <button
            type="button"
            onClick={() => {
              setBookingMode('guided');
              setBookedSlot(null);
            }}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              bookingMode === 'guided'
                ? 'bg-[#14201B] text-white'
                : 'text-[#4B5B53] hover:text-[#14201B]'
            }`}
          >
            {language === 'bn' ? 'সমস্যা বলে বিভাগ খুঁজুন' : 'Guided Symptom Booking'}
          </button>
          <button
            type="button"
            onClick={() => {
              setBookingMode('direct');
              setBookedSlot(null);
            }}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              bookingMode === 'direct'
                ? 'bg-[#0F6E54] text-white'
                : 'text-[#4B5B53] hover:text-[#14201B]'
            }`}
          >
            {language === 'bn' ? 'সরাসরি ডাক্তার বুকিং' : 'Instant Direct Booking'}
          </button>
        </div>
      </div>

      {bookingMode === 'direct' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-[#DCE2DC] rounded-xl p-6 space-y-5">
            <div className="border-b border-[#EDF1EC] pb-4">
              <h2 className="text-base font-bold text-[#14201B]">
                {language === 'bn'
                  ? 'সরাসরি ডাক্তার ও সময় বেছে নিন'
                  : 'Instant Direct Booking (Skip Busy Reception Lines)'}
              </h2>
              <p className="text-xs text-[#4B5B53]">
                {language === 'bn'
                  ? 'আগে থেকেই কোন ডাক্তার দেখাবেন জানা থাকলে রিসেপশনে বারবার কল না করেই এখানে সময় ঠিক করা যায়।'
                  : 'Patients who already know their preferred doctor select an open demo slot directly without waiting on hold.'}
              </p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-xs font-semibold text-[#14201B]">
                  {language === 'bn' ? 'নমুনা ডাক্তার বেছে নিন' : 'Select Sample Specialist'}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SPECIALISTS.filter((s) => s.slotsAvailable > 0).map((doc) => (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => {
                        setDirectDoctorId(doc.id);
                        setBookedSlot(null);
                      }}
                      className={`text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                        directDoctorId === doc.id
                          ? 'bg-[#14201B] text-white border-[#14201B]'
                          : 'bg-[#F6F7F5] text-[#14201B] border-[#DCE2DC] hover:bg-[#EDF1EC]'
                      }`}
                    >
                      <p className="text-xs font-bold">{doc.name}</p>
                      <p className={`text-[11px] ${directDoctorId === doc.id ? 'text-white/75' : 'text-[#4B5B53]'}`}>
                        {doc.specialty} · ৳{doc.feeBdt}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-[#14201B]">
                  {language === 'bn' ? 'ফাঁকা সময় (নমুনা)' : 'Available Demo Slots'}
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Today, 4:30 PM', 'Today, 5:15 PM', 'Tomorrow, 10:30 AM'].map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => {
                        setDirectTimeSlot(slot);
                        setBookedSlot(null);
                      }}
                      className={`px-3.5 py-2 text-xs font-mono-tabular font-semibold rounded-lg border transition-colors cursor-pointer ${
                        directTimeSlot === slot
                          ? 'bg-[#0F6E54] text-white border-[#0F6E54]'
                          : 'bg-[#F6F7F5] text-[#4B5B53] border-[#DCE2DC]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  setBookedSlot(`DEMO-DIR-${Math.floor(1000 + Math.random() * 9000)}`)
                }
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold text-white bg-[#0F6E54] hover:bg-[#0B5742] rounded-lg transition-colors cursor-pointer"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>
                  {language === 'bn'
                    ? `${selectedDirectDoctor.name} - নমুনা বুকিং করুন (${directTimeSlot})`
                    : `Simulate Direct Booking with ${selectedDirectDoctor.name} (${directTimeSlot})`}
                </span>
              </button>

              {bookedSlot && (
                <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg p-3.5 text-xs text-[#065F46]">
                  {language === 'bn'
                    ? `নমুনা বুকিং সম্পন্ন হয়েছে · রেফারেন্স ${bookedSlot} (এটি কেবল ডেমো)।`
                    : `Simulated Direct Booking Saved · Ref ${bookedSlot} · ${selectedDirectDoctor.facility} (demo state only).`}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DCE2DC] rounded-xl p-6 space-y-4">
            <h3 className="text-sm font-bold text-[#14201B]">
              {language === 'bn' ? 'কেন সরাসরি বুকিং দরকার?' : 'Why Instant Direct Booking Matters'}
            </h3>
            <p className="text-xs text-[#4B5B53] leading-relaxed">
              {language === 'bn'
                ? 'সকালে হাসপাতালের রিসেপশন নম্বরে বারবার কল করেও লাইন ব্যস্ত পাওয়া যায়। এখানে রোগী নিজেই ফাঁকা সময় দেখে সাথে সাথে বুকিং দিতে পারেন।'
                : 'Instead of calling a single busy hospital reception line during restricted morning hours, smartphone users confirm open slots immediately while automated 24-hour waitlist checks prevent wasted empty slots.'}
            </p>
          </div>
        </div>
      ) : (
        <>
          {/* Scenario Switcher */}
          <div className="flex flex-wrap items-center gap-2 bg-white border border-[#DCE2DC] rounded-xl p-2">
            {TRIAGE_SCENARIOS.map((item) => {
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectScenario(item.id)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? item.isEmergency
                        ? 'bg-[#B91C1C] text-white'
                        : 'bg-[#0F6E54] text-white'
                      : 'text-[#4B5B53] hover:bg-[#F6F7F5] hover:text-[#14201B]'
                  }`}
                >
                  {language === 'bn' ? item.labelBn : item.labelEn}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left: Guided Bangla/English Chat Flow */}
            <div className="lg:col-span-7 bg-white border border-[#DCE2DC] rounded-xl p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[#EDF1EC] pb-4">
                <div>
                  <h2 className="text-base font-bold text-[#14201B]">
                    {language === 'bn' ? 'উপসর্গ অনুযায়ী চ্যাট ডেমো' : 'Guided Symptom Conversation'}
                  </h2>
                  <p className="text-xs text-[#4B5B53]">
                    {language === 'bn'
                      ? 'সাধারণ কথাবার্তার পর জরুরি লক্ষণ থাকলে সাথে সাথে সতর্ক করা হয়'
                      : 'Conversational intake paired with deterministic red-flag referral rules'}
                  </p>
                </div>
                <span className="text-xs font-mono-tabular text-[#4B5B53]">
                  Scripted Demo
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex justify-end">
                  <div className="max-w-[85%] bg-[#14201B] text-white rounded-xl px-4 py-3 text-sm leading-relaxed">
                    <p className="text-[11px] text-white/70 mb-1">
                      {language === 'bn' ? 'নমুনা রোগী' : 'Sample Patient'}
                    </p>
                    <p>{scenario.patientInput}</p>
                  </div>
                </div>

                <div className="flex justify-start">
                  <div className="max-w-[85%] bg-[#F6F7F5] border border-[#DCE2DC] text-[#14201B] rounded-xl px-4 py-3 text-sm leading-relaxed">
                    <p className="text-[11px] text-[#0F6E54] font-semibold mb-1">
                      {language === 'bn' ? 'ডসিফাই-মি (ডেমো)' : 'DocifyME Assistant (Demo)'}
                    </p>
                    <p>{scenario.followUpQuestion}</p>
                  </div>
                </div>

                <div className="flex justify-end">
                  <div className="max-w-[85%] bg-[#14201B] text-white rounded-xl px-4 py-3 text-sm leading-relaxed">
                    <p className="text-[11px] text-white/70 mb-1">
                      {language === 'bn' ? 'নমুনা রোগী' : 'Sample Patient'}
                    </p>
                    <p>{scenario.patientClarification}</p>
                  </div>
                </div>

                {customReply && (
                  <div className="flex justify-start">
                    <div
                      className={`max-w-[90%] rounded-xl px-4 py-3 text-sm leading-relaxed border ${
                        customEmergencyTriggered
                          ? 'bg-[#FEF2F2] border-[#FECACA] text-[#991B1B]'
                          : 'bg-[#ECFDF5] border-[#A7F3D0] text-[#065F46]'
                      }`}
                    >
                      <p className="text-[11px] font-semibold mb-1">
                        {language === 'bn' ? 'ডেমো নিয়ম যাচাই' : 'Scripted Rule Check'}
                      </p>
                      <p>{customReply}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Interactive Test Composer */}
              <form onSubmit={handleCustomSubmit} className="pt-3 border-t border-[#EDF1EC] flex gap-2">
                <input
                  type="text"
                  value={customMessage}
                  onChange={(e) => setCustomMessage(e.target.value)}
                  placeholder={
                    language === 'bn'
                      ? "উদাহরণ লিখুন (যেমন: 'বুকে ব্যথা', 'সাপে কামড়েছে', বা 'হাঁটু ব্যথা')..."
                      : "Test symptom note (try 'chest pain', 'snakebite', or 'knee pain')..."
                  }
                  className="flex-1 min-w-0 px-3.5 py-2.5 text-sm bg-[#F6F7F5] border border-[#DCE2DC] rounded-lg focus:outline-none focus:border-[#0F6E54]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold text-white bg-[#0F6E54] hover:bg-[#0B5742] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{language === 'bn' ? 'পরীক্ষা করুন' : 'Test Demo'}</span>
                </button>
              </form>
            </div>

            {/* Right: Structured Pre-Visit Summary & Routing Output */}
            <div className="lg:col-span-5 space-y-5">
              <div
                className={`rounded-xl border p-6 space-y-4 ${
                  scenario.isEmergency
                    ? 'bg-[#FEF2F2] border-[#FECACA]'
                    : 'bg-white border-[#DCE2DC]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <p
                      className={`text-xs font-semibold ${
                        scenario.isEmergency ? 'text-[#B91C1C]' : 'text-[#0F6E54]'
                      }`}
                    >
                      {scenario.careTier}
                    </p>
                    <h3 className="text-lg font-bold text-[#14201B]">
                      {scenario.facilityName}
                    </h3>
                  </div>
                  {scenario.isEmergency ? (
                    <ShieldAlert className="w-6 h-6 text-[#B91C1C] shrink-0" />
                  ) : (
                    <Stethoscope className="w-6 h-6 text-[#0F6E54] shrink-0" />
                  )}
                </div>

                <p className="text-sm text-[#4B5B53] leading-relaxed">{scenario.reasoning}</p>

                <div className="border-t border-[#E5EAE5] pt-4 space-y-2.5 text-xs">
                  <p className="font-semibold text-[#14201B]">
                    Structured Pre-Visit Summary (Demo Only)
                  </p>
                  <div className="grid grid-cols-1 gap-2 text-[#4B5B53]">
                    <div>
                      <span className="font-medium text-[#14201B]">Complaint: </span>
                      {scenario.structuredSummary.chiefComplaint}
                    </div>
                    <div>
                      <span className="font-medium text-[#14201B]">Duration: </span>
                      {scenario.structuredSummary.duration}
                    </div>
                    <div>
                      <span className="font-medium text-[#14201B]">Red-Flag Engine: </span>
                      <span className={scenario.isEmergency ? 'text-[#B91C1C] font-semibold' : 'text-[#0F6E54] font-medium'}>
                        {scenario.structuredSummary.redFlagsChecked}
                      </span>
                    </div>
                    <div>
                      <span className="font-medium text-[#14201B]">Suggested Referral Path: </span>
                      {scenario.structuredSummary.suggestedAction}
                    </div>
                  </div>
                </div>

                {scenario.isEmergency ? (
                  <div className="border-t border-[#FECACA] pt-4 space-y-2.5">
                    <p className="text-xs font-bold text-[#991B1B] inline-flex items-center gap-1.5">
                      <AlertTriangle className="w-4 h-4" />
                      <span>Urgent Hospital Referral Path (No Unverified Treatment Advice)</span>
                    </p>
                    <p className="text-xs text-[#7F1D1D] leading-relaxed">
                      For emergencies such as snakebite or acute chest pressure, DocifyME immediately halts routine booking, warns against delaying with informal healers or local pharmacies, and routes directly to an emergency facility.
                    </p>
                    {scenario.hospitalPreAlert && (
                      <p className="text-xs font-medium text-[#991B1B] bg-white/80 border border-[#FECACA] rounded-lg p-3">
                        {scenario.hospitalPreAlert}
                      </p>
                    )}
                  </div>
                ) : (
                  <div className="border-t border-[#EDF1EC] pt-4 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-[#4B5B53]">Matched Sample Specialist</span>
                      <span className="font-semibold text-[#14201B]">{matchedSpecialist.name}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setBookedSlot(`DEMO-OPD-${Math.floor(1000 + Math.random() * 9000)}`)}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-[#0F6E54] hover:bg-[#0B5742] rounded-lg transition-colors cursor-pointer"
                    >
                      <CalendarCheck className="w-4 h-4" />
                      <span>Simulate Demo Booking ({matchedSpecialist.nextAvailableSlot})</span>
                    </button>
                    {bookedSlot && (
                      <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg p-3 text-xs text-[#065F46]">
                        Simulated Booking State Saved · Ref <span className="font-mono-tabular font-semibold">{bookedSlot}</span> (demo only, not a real hospital reservation).
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Automated Waitlist & 24h No-Show Reallocation */}
              <div className="bg-white border border-[#DCE2DC] rounded-xl p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold text-[#14201B]">
                    {language === 'bn'
                      ? '২৪ ঘণ্টার ওয়েটলিস্ট ও সিরিয়াল বদল'
                      : '24-Hour Automated Waitlist & Reallocation'}
                  </h3>
                  <Clock className="w-4 h-4 text-[#4B5B53] shrink-0" />
                </div>
                <p className="text-xs text-[#4B5B53] leading-relaxed">
                  {language === 'bn'
                    ? 'ভিজিটের ২৪ ঘণ্টা আগে রোগীকে নিশ্চিত করার এসএমএস পাঠানো হয়। কেউ বাতিল করলে বা সাড়া না দিলে সিরিয়ালটি অপেক্ষমাণ পরের রোগীকে দেওয়া হয়।'
                    : '24 hours before a visit, patients receive a mandatory one-tap confirmation. Unconfirmed or cancelled slots are offered automatically to the next waitlisted patient (30–60 min claim window; 3h pre-visit cutoff).'}
                </p>

                <div className="bg-[#F6F7F5] border border-[#E5EAE5] rounded-lg p-4 space-y-3 text-xs">
                  {waitlistStatus === 'confirmed' && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-[#14201B]">Sample Slot #14 · Tomorrow 10:00 AM</span>
                        <span className="text-[#0F6E54] font-semibold">Pending 24h Tap</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setWaitlistStatus('reallocated')}
                        className="w-full px-3 py-2 font-semibold text-[#14201B] bg-white border border-[#DCE2DC] hover:bg-[#EDF1EC] rounded-lg transition-colors cursor-pointer"
                      >
                        {language === 'bn'
                          ? 'রোগী ২৪ ঘণ্টায় নিশ্চিত না করলে কী হয় দেখুন'
                          : 'Simulate Patient Misses 24h Confirmation'}
                      </button>
                    </>
                  )}

                  {waitlistStatus === 'reallocated' && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-[#B45309]">Slot Freed · Offered to Waitlist #1</span>
                        <span className="font-mono-tabular text-[#B45309] font-semibold">45:00 Claim Window</span>
                      </div>
                      <p className="text-[#4B5B53]">
                        Simulated SMS sent to next patient: &quot;An earlier slot tomorrow at 10:00 AM opened. Tap to claim within 45 minutes.&quot;
                      </p>
                      <button
                        type="button"
                        onClick={() => setWaitlistStatus('claimed')}
                        className="w-full px-3 py-2 font-semibold text-white bg-[#0F6E54] hover:bg-[#0B5742] rounded-lg transition-colors cursor-pointer"
                      >
                        {language === 'bn'
                          ? 'পরের রোগী স্লট গ্রহণ করলে (ডেমো)'
                          : 'Simulate Waitlisted Patient Claims Slot'}
                      </button>
                    </>
                  )}

                  {waitlistStatus === 'claimed' && (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-[#0F6E54]">Demo Slot Reallocated</span>
                        <span className="font-mono-tabular text-[#0F6E54] font-semibold">0 Idle Minutes</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setWaitlistStatus('confirmed')}
                        className="inline-flex items-center gap-1.5 text-[#4B5B53] hover:text-[#14201B] font-medium cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        <span>{language === 'bn' ? 'আবার দেখুন' : 'Reset Waitlist Demo'}</span>
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};
