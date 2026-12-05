import React, { useState } from 'react';
import { PhoneCall, ShieldCheck, ArrowRight, EyeOff, MessageSquareText } from 'lucide-react';
import { PROBLEM_LAYERS, type AppTab, type Language } from '../data/mockHealthcareData';

interface OverviewSectionProps {
  language: Language;
  onNavigate: (tab: AppTab) => void;
}

export const OverviewSection: React.FC<OverviewSectionProps> = ({ language, onNavigate }) => {
  const [privacyMode, setPrivacyMode] = useState(false);
  const [doctorGenderPref, setDoctorGenderPref] = useState<'female' | 'male'>('female');

  return (
    <div className="space-y-16 pb-16">
      {/* Clean Typographic Hero Split (No AI-generated hero image) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-2">
        <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
          <div className="space-y-5">
            <p className="text-xs font-medium tracking-wide text-[#4B5B53]">
              {language === 'bn'
                ? 'বাংলাদেশের জন্য সহজ স্বাস্থ্যসেবা সংযোগ প্ল্যাটফর্ম'
                : 'Bangladesh Healthcare Access & Coordination Prototype'}
            </p>

            <h1 className="text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.08] font-bold tracking-tight text-[#14201B] text-balance">
              {language === 'bn'
                ? 'ফোন কল থেকেই সঠিক ডাক্তার ও হাসপাতালের পথ'
                : 'Voice-first care navigation from village phone to hospital bay.'}
            </h1>

            <p className="text-base leading-relaxed text-[#4B5B53] max-w-2xl">
              {language === 'bn'
                ? 'গ্রাম বা শহরের যেকোনো মানুষ যেন সহজ ভাষায় কথা বলেই জানতে পারেন—কোন ডাক্তার দেখাবেন, কোন সরকারি বা নির্ভরযোগ্য হাসপাতালে যাবেন, আর জরুরি অবস্থায় কখন সরাসরি হাসপাতালে পৌঁছাতে হবে।'
                : 'DocifyME connects rural and urban patients with the right tier of public or verified private care—reducing wasted hospital trips, corridor confusion, and appointment delays.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('voice-demo')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-[#0F6E54] hover:bg-[#0B5742] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>
                {language === 'bn' ? 'ভয়েস ডেমো দেখুন' : 'Launch Voice Access Demo'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('booking')}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-[#14201B] bg-white hover:bg-[#EDF1EC] border border-[#D4DCD4] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{language === 'bn' ? 'স্মার্ট বুকিং ও চ্যাট' : 'Smart Booking & Chat'}</span>
            </button>
          </div>
        </div>

        {/* Right Hero Focal Block: Large 1000 Depicting Feature 1 */}
        <div className="lg:col-span-5 flex">
          <div className="w-full bg-white border border-[#DCE2DC] rounded-xl p-7 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F6E54]">
                <PhoneCall className="w-4 h-4 shrink-0" />
                <span>
                  {language === 'bn'
                    ? 'ফিচার ১ · বাংলা ভয়েস হেল্পলাইন ধারণা'
                    : 'Feature 1 · Missed-Call Voice Triage Concept'}
                </span>
              </span>
              <span className="text-xs text-[#4B5B53]">
                {language === 'bn' ? 'ডেমো নম্বর' : 'Demo Shortcode'}
              </span>
            </div>

            <div className="space-y-2 py-2">
              <div
                className="font-display font-extrabold tracking-tight text-[#14201B] font-mono-tabular leading-none"
                style={{ fontSize: 'clamp(4.5rem, 7.5vw, 6.5rem)' }}
              >
                1000
              </div>
              <p className="text-xs text-[#4B5B53]">
                {language === 'bn'
                  ? 'উদাহরণস্বরূপ দেখানো নম্বর (বাস্তব কোনো কল লাইন যুক্ত নয়)'
                  : 'Illustrative shortcode concept only — no live hotline connected'}
              </p>
            </div>

            <div className="pt-4 border-t border-[#EDF1EC] text-sm leading-relaxed text-[#4B5B53]">
              {language === 'bn'
                ? 'যেকোনো সাধারণ ফোন থেকে কল বা মিসড-কল দিয়ে নিজের ভাষায় সমস্যার কথা বললেই পাওয়া যাবে সঠিক হাসপাতাল স্তর ও পরবর্তী করণীয়র দিকনির্দেশনা।'
                : 'Designed so callers speak naturally in Bangla on any basic phone, get tiered hospital guidance without needing an app, and connect to a human nurse whenever unsure.'}
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Full-Width Operational Summary Strip */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#DCE2DC] rounded-xl p-5 space-y-1.5">
          <p className="text-xs text-[#4B5B53]">
            {language === 'bn' ? 'ভয়েস সেবা ধারণা' : 'Voice Access Concept'}
          </p>
          <p className="text-2xl font-bold text-[#14201B] font-mono-tabular">
            {language === 'bn' ? 'নমুনা ১০০০' : 'Demo 1000'}
          </p>
          <p className="text-xs text-[#4B5B53]">
            {language === 'bn'
              ? 'সাধারণ ফোনেই বাংলায় কথা বলে পরামর্শ'
              : 'Missed-call-back design in Bangla & local dialects'}
          </p>
        </div>
        <div className="bg-white border border-[#DCE2DC] rounded-xl p-5 space-y-1.5">
          <p className="text-xs text-[#4B5B53]">
            {language === 'bn' ? 'সঠিক হাসপাতাল স্তর' : 'Tiered Care Routing'}
          </p>
          <p className="text-2xl font-bold text-[#14201B] font-mono-tabular">
            {language === 'bn' ? 'উপজেলা–ঢাকা' : '3 Care Tiers'}
          </p>
          <p className="text-xs text-[#4B5B53]">
            {language === 'bn'
              ? 'অপ্রয়োজনীয় যাতায়াত ও খরচ কমানোর নির্দেশনা'
              : 'Upazila, District, or specialized care without wasted trips'}
          </p>
        </div>
        <div className="bg-white border border-[#DCE2DC] rounded-xl p-5 space-y-1.5">
          <p className="text-xs text-[#4B5B53]">
            {language === 'bn' ? 'ওয়েটলিস্ট সমন্বয়' : 'Waitlist Reallocation'}
          </p>
          <p className="text-2xl font-bold text-[#14201B] font-mono-tabular">24h Check</p>
          <p className="text-xs text-[#4B5B53]">
            {language === 'bn'
              ? 'বাতিল হওয়া সিরিয়াল অন্য রোগীকে দেওয়ার ব্যবস্থা'
              : 'Unconfirmed slots offered to waitlist in 30–60 min'}
          </p>
        </div>
        <div className="bg-white border border-[#DCE2DC] rounded-xl p-5 space-y-1.5">
          <p className="text-xs text-[#4B5B53]">
            {language === 'bn' ? 'আগাম সতর্কতা' : 'Outbreak Signals'}
          </p>
          <p className="text-2xl font-bold text-[#14201B] font-mono-tabular">
            {language === 'bn' ? 'আগাম সংকেত' : 'Days Earlier'}
          </p>
          <p className="text-xs text-[#4B5B53]">
            {language === 'bn'
              ? 'এলাকাভিত্তিক রোগের প্রাদুর্ভাব আগেভাগেই বোঝা'
              : 'Upazila symptom spikes surfaced before formal reports'}
          </p>
        </div>
      </section>

      {/* Four Problem Layers & Resolution Matrix */}
      <section className="space-y-6">
        <div className="space-y-1.5">
          <h2 className="text-2xl font-bold tracking-tight text-[#14201B]">
            {language === 'bn'
              ? 'রোগীদের ৪টি বাস্তব সমস্যা ও আমাদের সমাধান'
              : 'Four layers of the healthcare access gap'}
          </h2>
          <p className="text-sm text-[#4B5B53] max-w-2xl">
            {language === 'bn'
              ? 'একই প্ল্যাটফর্ম থেকে রোগীরা পান সঠিক দিকনির্দেশনা, হাসপাতাল পায় সুশৃঙ্খল বুকিং, আর স্বাস্থ্য বিভাগ পায় এলাকার আগাম তথ্য।'
              : 'One coordinated layer helps patients reach appropriate care smoothly, reduces empty hospital slots, and surfaces early community symptom signals.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROBLEM_LAYERS.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-[#DCE2DC] rounded-xl p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-base font-bold text-[#14201B]">
                    {language === 'bn' ? item.layerBn : item.layerEn}
                  </h3>
                  <span className="text-xs text-[#4B5B53] whitespace-nowrap">
                    {language === 'bn' ? item.affectedGroupBn : item.affectedGroupEn}
                  </span>
                </div>
                <p className="text-sm text-[#4B5B53] leading-relaxed">
                  {language === 'bn' ? item.failureModeBn : item.failureModeEn}
                </p>
              </div>
              <div className="pt-3 border-t border-[#EDF1EC] text-sm text-[#0F6E54] font-medium">
                {language === 'bn' ? item.resolutionBn : item.resolutionEn}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Follow-Up Guidance SMS & Stigma-Free Privacy Mode Preview */}
      <section className="bg-white border border-[#DCE2DC] rounded-xl p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="text-xl font-bold text-[#14201B]">
              {language === 'bn'
                ? 'ফলো-আপ নির্দেশনা এসএমএস ও গোপনীয়তা মোড'
                : 'Follow-Up Guidance SMS & Stigma-Free Privacy Mode'}
            </h2>
            <p className="text-sm text-[#4B5B53] leading-relaxed">
              {language === 'bn'
                ? 'কথা বলার পর রোগীর ফোনে একটি সহজ এসএমএস যায়—সেখানে হাসপাতালের নাম, বিভাগ, সময়, কী কাগজ নিতে হবে আর সরকারি সেবার তথ্য লেখা থাকে। আর সংবেদনশীল কোনো বিষয়ে প্রাইভেসি মোড চালু করলে নাম ছাড়াই নারী বা পুরুষ ডাক্তার বেছে নেওয়া যায়।'
                : 'After a call, patients receive a clear SMS stating the facility, department, time, what to bring, and whether the service is free or subsidized. For sensitive topics, Privacy Mode omits names, keeps family records private, and lets callers choose a female or male doctor.'}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setPrivacyMode(false)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  !privacyMode
                    ? 'bg-[#14201B] text-white border-[#14201B]'
                    : 'bg-[#F6F7F5] text-[#4B5B53] border-[#DCE2DC] hover:text-[#14201B]'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'সাধারণ গাইড এসএমএস' : 'Standard Guidance SMS'}</span>
              </button>
              <button
                type="button"
                onClick={() => setPrivacyMode(true)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  privacyMode
                    ? 'bg-[#0F6E54] text-white border-[#0F6E54]'
                    : 'bg-[#F6F7F5] text-[#4B5B53] border-[#DCE2DC] hover:text-[#14201B]'
                }`}
              >
                <EyeOff className="w-3.5 h-3.5" />
                <span>{language === 'bn' ? 'প্রাইভেসি মোড (নাম গোপন)' : 'Privacy Mode (Anonymous)'}</span>
              </button>
            </div>

            {privacyMode && (
              <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                <span className="text-[#4B5B53] font-medium">
                  {language === 'bn' ? 'ডাক্তারের পছন্দ:' : 'Doctor Preference:'}
                </span>
                <button
                  type="button"
                  onClick={() => setDoctorGenderPref('female')}
                  className={`px-3 py-1.5 font-semibold rounded-lg border transition-colors cursor-pointer ${
                    doctorGenderPref === 'female'
                      ? 'bg-[#14201B] text-white border-[#14201B]'
                      : 'bg-[#F6F7F5] text-[#4B5B53] border-[#DCE2DC]'
                  }`}
                >
                  {language === 'bn' ? 'নারী ডাক্তার' : 'Female Doctor'}
                </button>
                <button
                  type="button"
                  onClick={() => setDoctorGenderPref('male')}
                  className={`px-3 py-1.5 font-semibold rounded-lg border transition-colors cursor-pointer ${
                    doctorGenderPref === 'male'
                      ? 'bg-[#14201B] text-white border-[#14201B]'
                      : 'bg-[#F6F7F5] text-[#4B5B53] border-[#DCE2DC]'
                  }`}
                >
                  {language === 'bn' ? 'পুরুষ ডাক্তার' : 'Male Doctor'}
                </button>
              </div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#F6F7F5] border border-[#DCE2DC] rounded-xl p-5 space-y-3">
              <div className="flex items-center justify-between text-xs text-[#4B5B53]">
                <span className="inline-flex items-center gap-1.5 font-medium text-[#14201B]">
                  <MessageSquareText className="w-3.5 h-3.5 text-[#0F6E54]" />
                  <span>{language === 'bn' ? 'নমুনা এসএমএস' : 'Sample Follow-Up SMS'}</span>
                </span>
                <span className="font-mono-tabular">Demo Preview</span>
              </div>
              <div className="text-xs sm:text-sm leading-relaxed text-[#14201B] space-y-2 font-mono-tabular bg-white border border-[#E5EAE5] rounded-lg p-4">
                {!privacyMode ? (
                  <>
                    <p className="font-semibold">DocifyME Visit Guide · Ref: DM-4082</p>
                    <p>Facility: Savar Upazila Health Complex (Sample)</p>
                    <p>Dept: Medicine OPD · Room 104 · 10:30 AM</p>
                    <p>Bring: NID / prior prescriptions if any</p>
                    <p className="text-[#0F6E54]">
                      Note: This public service is free or subsidized; you do not need to pay anyone extra to access it.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-semibold">DocifyME Confidential Token · #ANON-719</p>
                    <p>Facility: Gazipur Maternal &amp; Youth Wing (Sample)</p>
                    <p>
                      Preference: {doctorGenderPref === 'female' ? 'Female Specialist' : 'Male Specialist'} · Room {doctorGenderPref === 'female' ? '208' : '211'}
                    </p>
                    <p>Record: Hidden from family phone logs</p>
                    <p className="text-[#0F6E54]">
                      Privacy Mode active. No name stored; show token #ANON-719 directly at nurse counter.
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
