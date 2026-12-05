import React, { useState } from 'react';
import { CalendarPlus, Lock, Search, Sparkles, CheckCircle2, X, UserCog, ArrowRightLeft } from 'lucide-react';
import { SPECIALISTS, type Language, type SpecialistProfile } from '../data/mockHealthcareData';

interface SpecialistsViewProps {
  language: Language;
}

export const SpecialistsView: React.FC<SpecialistsViewProps> = ({ language }) => {
  const [stakeholderMode, setStakeholderMode] = useState<'patient' | 'doctor'>('patient');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'rising' | 'subsidized'>('all');
  const [failedAvatars, setFailedAvatars] = useState<Record<string, boolean>>({});
  const [bookedIds, setBookedIds] = useState<Record<string, string>>({});
  const [alternativeBannerFor, setAlternativeBannerFor] = useState<string | null>(null);
  const [feedbackDoctor, setFeedbackDoctor] = useState<SpecialistProfile | null>(null);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const [doctorPrivateNotes, setDoctorPrivateNotes] = useState(SPECIALISTS[0].privateFeedbackSamples);

  const filtered = SPECIALISTS.filter((doc) => {
    if (filterMode === 'rising' && !doc.risingSpecialist) return false;
    if (filterMode === 'subsidized' && !doc.isPublicSubsidized) return false;

    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      doc.name.toLowerCase().includes(q) ||
      doc.specialty.toLowerCase().includes(q) ||
      doc.location.toLowerCase().includes(q) ||
      doc.conditionExperience.some((c) => c.toLowerCase().includes(q))
    );
  });

  const handleBookOrWaitlist = (doc: SpecialistProfile) => {
    const token = `${doc.slotsAvailable > 0 ? 'DEMO-OPD' : 'DEMO-WL'}-${Math.floor(1000 + Math.random() * 9000)}`;
    setBookedIds((prev) => ({ ...prev, [doc.id]: token }));
  };

  const handleOpenFeedback = (doc: SpecialistProfile) => {
    setFeedbackDoctor(doc);
    setFeedbackText('');
    setFeedbackSubmitted(false);
  };

  const handleSubmitFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = feedbackText.trim();
    if (!trimmed) return;
    if (feedbackDoctor?.id === SPECIALISTS[0].id) {
      setDoctorPrivateNotes((prev) => [{ date: 'Just now (Demo)', note: trimmed }, ...prev]);
    }
    setFeedbackSubmitted(true);
  };

  return (
    <div className="space-y-10 pb-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-[#14201B]">
            {language === 'bn'
              ? 'ডাক্তার তালিকা ও চিকিৎসক প্যানেল'
              : 'Outcome-Based Doctor Discovery & Clinician Hub'}
          </h1>
          <p className="text-sm text-[#4B5B53] max-w-2xl">
            {language === 'bn'
              ? 'শুধু পরিচিত নামের পেছনে না ছুটে রোগীদের সুস্থ হওয়ার হার ও সমপর্যায়ের জটিলতা বিবেচনায় দক্ষ বিশেষজ্ঞ খুঁজে নিন। নিচের সকল প্রোফাইল, ফি ও মতামত নমুনা হিসেবে দেওয়া।'
              : 'Reduces long queues for overbooked doctors by highlighting verified rising specialists benchmarked against peers treating similar case complexity. All profiles, fees, and feedback entries below are sample demonstration data.'}
          </p>
        </div>

        {/* Stakeholder View Switcher */}
        <div className="inline-flex items-center bg-white border border-[#DCE2DC] rounded-xl p-1 shrink-0">
          <button
            type="button"
            onClick={() => setStakeholderMode('patient')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              stakeholderMode === 'patient'
                ? 'bg-[#14201B] text-white'
                : 'text-[#4B5B53] hover:text-[#14201B]'
            }`}
          >
            {language === 'bn' ? 'রোগীদের তালিকা ভিউ' : 'Patient Discovery'}
          </button>
          <button
            type="button"
            onClick={() => setStakeholderMode('doctor')}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              stakeholderMode === 'doctor'
                ? 'bg-[#0F6E54] text-white'
                : 'text-[#4B5B53] hover:text-[#14201B]'
            }`}
          >
            {language === 'bn' ? 'ডাক্তারের প্যানেল' : 'Doctor Workspace'}
          </button>
        </div>
      </div>

      {stakeholderMode === 'patient' ? (
        <>
          {/* Filter & Search Bar */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white border border-[#DCE2DC] rounded-xl p-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFilterMode('all')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filterMode === 'all'
                    ? 'bg-[#14201B] text-white'
                    : 'text-[#4B5B53] hover:bg-[#F6F7F5] hover:text-[#14201B]'
                }`}
              >
                {language === 'bn' ? 'সব নমুনা ডাক্তার' : 'All Sample Specialists'}
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('rising')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filterMode === 'rising'
                    ? 'bg-[#0F6E54] text-white'
                    : 'text-[#4B5B53] hover:bg-[#F6F7F5] hover:text-[#14201B]'
                }`}
              >
                {language === 'bn' ? 'দক্ষ নতুন বিশেষজ্ঞ' : 'Rising Specialists'}
              </button>
              <button
                type="button"
                onClick={() => setFilterMode('subsidized')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filterMode === 'subsidized'
                    ? 'bg-[#0F6E54] text-white'
                    : 'text-[#4B5B53] hover:bg-[#F6F7F5] hover:text-[#14201B]'
                }`}
              >
                {language === 'bn' ? 'সরকারি ও ভর্তুকিযুক্ত সেবা' : 'Public & Subsidized Care'}
              </button>
            </div>

            <div className="relative md:w-72">
              <Search className="w-4 h-4 text-[#4B5B53] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  language === 'bn' ? 'রোগ, বিভাগ বা শহর খুঁজুন...' : 'Search condition, specialty, city...'
                }
                className="w-full pl-9 pr-3 py-2 text-xs bg-[#F6F7F5] border border-[#DCE2DC] rounded-lg focus:outline-none focus:border-[#0F6E54]"
              />
            </div>
          </div>

          {alternativeBannerFor && (
            <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#065F46]">
              <div>
                <p className="font-bold">
                  Smart Alternative Match for {alternativeBannerFor} (Demo)
                </p>
                <p>
                  Showing available verified rising specialists within your budget &amp; nearby region: Dr. Farhana Rahman (Today 4:30 PM · ৳600) and Dr. Tanvir Ahmed (Today 5:15 PM · ৳500).
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setFilterMode('rising');
                  setAlternativeBannerFor(null);
                }}
                className="px-3.5 py-2 font-semibold text-white bg-[#0F6E54] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
              >
                Show Available Rising Specialists
              </button>
            </div>
          )}

          {/* Specialist Cards Grid */}
          {filtered.length === 0 ? (
            <div className="bg-white border border-[#DCE2DC] rounded-xl p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-[#14201B]">No sample specialists matched your search.</p>
              <button
                type="button"
                onClick={() => {
                  setFilterMode('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0F6E54] rounded-lg cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {filtered.map((doc) => {
                const bookingRef = bookedIds[doc.id];
                return (
                  <div
                    key={doc.id}
                    className="bg-white border border-[#DCE2DC] rounded-xl p-6 flex flex-col justify-between space-y-5"
                  >
                    <div className="space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#EDF1EC] border border-[#DCE2DC] shrink-0">
                          {!failedAvatars[doc.id] ? (
                            <img
                              src={doc.avatar}
                              alt={doc.name}
                              referrerPolicy="no-referrer"
                              onError={() =>
                                setFailedAvatars((prev) => ({ ...prev, [doc.id]: true }))
                              }
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-sm font-bold text-[#0F6E54]">
                              {doc.name.split(' ').slice(1, 3).map((n) => n[0]).join('')}
                            </div>
                          )}
                        </div>

                        <div className="min-w-0 space-y-1">
                          <h2 className="text-base font-bold text-[#14201B] truncate">{doc.name}</h2>
                          <p className="text-xs text-[#4B5B53]">
                            {doc.specialty} · {doc.qualifications}
                          </p>
                          <p className="text-xs text-[#0F6E54] font-medium">
                            {doc.risingSpecialist ? 'Rising Specialist (Sample)' : 'Public Hospital Specialist (Sample)'}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-[#EDF1EC] pt-3 space-y-2 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[#4B5B53]">Facility</span>
                          <span className="font-medium text-[#14201B] text-right">{doc.facility}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#4B5B53]">Sample Fee</span>
                          <span className="font-mono-tabular font-bold text-[#14201B]">
                            {doc.isPublicSubsidized ? 'Public / Subsidized (Sample)' : `৳${doc.feeBdt}`}
                          </span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-[#4B5B53]">2–3 Visit Recovery (Sample)</span>
                          <span className="font-mono-tabular font-bold text-[#0F6E54]">
                            {doc.recoveryWithinThreeVisitsRate}%
                          </span>
                        </div>
                        <p className="text-[11px] text-[#4B5B53]">
                          Peer Benchmark: {doc.complexityPeerGroup}
                        </p>
                      </div>

                      <div className="border-t border-[#EDF1EC] pt-3">
                        <p className="text-[11px] text-[#4B5B53] mb-1">Condition Focus (Sample)</p>
                        <p className="text-xs text-[#14201B] leading-relaxed">
                          {doc.conditionExperience.join(' · ')}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-2 border-t border-[#EDF1EC]">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-[#4B5B53]">Sample Slot</span>
                        <span className="font-mono-tabular font-semibold text-[#14201B]">
                          {doc.nextAvailableSlot}
                        </span>
                      </div>

                      {bookingRef ? (
                        <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg p-3 text-xs text-[#065F46] flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          <span>
                            Simulated Request Only ·{' '}
                            <span className="font-mono-tabular font-semibold">{bookingRef}</span>
                          </span>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => handleBookOrWaitlist(doc)}
                          className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                            doc.slotsAvailable > 0
                              ? 'bg-[#0F6E54] hover:bg-[#0B5742] text-white'
                              : 'bg-[#14201B] hover:bg-[#23362E] text-white'
                          }`}
                        >
                          <CalendarPlus className="w-4 h-4" />
                          <span>
                            {doc.slotsAvailable > 0
                              ? `Simulate Booking (${doc.slotsAvailable} demo slots)`
                              : `Join Demo Waitlist (${doc.waitlistCount} ahead)`}
                          </span>
                        </button>
                      )}

                      {doc.slotsAvailable === 0 && (
                        <button
                          type="button"
                          onClick={() => setAlternativeBannerFor(doc.name)}
                          className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold text-[#0F6E54] bg-[#ECFDF5] hover:bg-[#D1FAE5] rounded-lg transition-colors cursor-pointer"
                        >
                          <ArrowRightLeft className="w-3.5 h-3.5" />
                          <span>Find Matched Alternative Specialist</span>
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => handleOpenFeedback(doc)}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4B5B53] hover:text-[#14201B] bg-[#F6F7F5] hover:bg-[#EDF1EC] rounded-lg transition-colors cursor-pointer"
                      >
                        <Lock className="w-3.5 h-3.5" />
                        <span>Submit Private Doctor-Only Feedback</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      ) : (
        /* Doctor Stakeholder Workspace Preview */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 bg-white border border-[#DCE2DC] rounded-xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-[#EDF1EC] pb-4">
              <div>
                <p className="text-xs font-medium text-[#0F6E54]">
                  Clinician View · Dr. Farhana Rahman (Sample Profile)
                </p>
                <h2 className="text-base font-bold text-[#14201B]">
                  Incoming Pre-Visit Patient Summaries
                </h2>
              </div>
              <UserCog className="w-5 h-5 text-[#4B5B53] shrink-0" />
            </div>

            <div className="bg-[#F6F7F5] border border-[#DCE2DC] rounded-xl p-4 space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#14201B]">Sample Patient · Token #DEMO-4082</span>
                <span className="font-mono-tabular text-[#0F6E54] font-semibold">4:30 PM Slot</span>
              </div>
              <p className="text-[#4B5B53]">
                <strong className="text-[#14201B]">Structured Pre-Visit Summary:</strong> 3-day high fever with generalized body ache and mild nausea from Savar. Red-flag screen passed (no mucosal bleeding or postural dizziness).
              </p>
              <p className="text-[#4B5B53]">
                <strong className="text-[#14201B]">Unified Record Consent:</strong> Pending patient 1-tap / SMS OTP approval at consultation start.
              </p>
            </div>

            <div className="bg-[#F6F7F5] border border-[#DCE2DC] rounded-xl p-4 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-bold text-[#14201B]">
                  Complexity-Adjusted Outcome Benchmark (Sample)
                </span>
                <span className="font-mono-tabular font-bold text-[#0F6E54]">91% Recovery</span>
              </div>
              <p className="text-[#4B5B53]">
                Verified via 2–3 follow-up check-in calls against peers handling acute febrile illnesses—boosting discovery visibility fairly without celebrity bias.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#DCE2DC] rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-[#EDF1EC] pb-4">
              <div>
                <h3 className="text-base font-bold text-[#14201B]">
                  Private Constructive Feedback
                </h3>
                <p className="text-xs text-[#4B5B53]">
                  Visible only to the doctor · Anonymous verified-visit notes
                </p>
              </div>
              <Lock className="w-4 h-4 text-[#0F6E54] shrink-0" />
            </div>

            <div className="space-y-3">
              {doctorPrivateNotes.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-[#F6F7F5] border border-[#E5EAE5] rounded-lg p-3.5 space-y-1 text-xs"
                >
                  <p className="font-mono-tabular text-[11px] text-[#4B5B53]">{item.date}</p>
                  <p className="text-[#14201B] leading-relaxed">{item.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Private Constructive Feedback Modal */}
      {feedbackDoctor && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="bg-white border border-[#DCE2DC] rounded-xl max-w-md w-full p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#14201B]">
                  Private Constructive Feedback (Demo)
                </h3>
                <p className="text-xs text-[#4B5B53]">
                  For {feedbackDoctor.name} · Anonymous &amp; visible only to the clinician
                </p>
              </div>
              <button
                type="button"
                onClick={() => setFeedbackDoctor(null)}
                aria-label="Close feedback modal"
                className="p-1 text-[#4B5B53] hover:text-[#14201B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {feedbackSubmitted ? (
              <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg p-4 space-y-2 text-xs text-[#065F46]">
                <p className="font-semibold inline-flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  <span>Demo Feedback Logged Privately</span>
                </p>
                <p>
                  In the Doctor Workspace tab above, you can see how anonymous constructive feedback appears privately to the clinician without public defamation.
                </p>
                <button
                  type="button"
                  onClick={() => setFeedbackDoctor(null)}
                  className="mt-2 px-3.5 py-1.5 font-semibold text-white bg-[#0F6E54] rounded-lg cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitFeedback} className="space-y-4">
                <p className="text-xs text-[#4B5B53] leading-relaxed">
                  Only patients with a verified completed visit can submit feedback. Reviews stay private to help doctors improve communication without public competitor manipulation.
                </p>
                <textarea
                  rows={4}
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  placeholder="Share constructive notes (e.g., clarity of prescription instructions, wait-time communication)..."
                  className="w-full p-3 text-xs bg-[#F6F7F5] border border-[#DCE2DC] rounded-lg focus:outline-none focus:border-[#0F6E54]"
                />
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setFeedbackDoctor(null)}
                    className="px-4 py-2 text-xs font-semibold text-[#4B5B53] hover:text-[#14201B] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-semibold text-white bg-[#0F6E54] hover:bg-[#0B5742] rounded-lg cursor-pointer"
                  >
                    Send Privately (Demo)
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
