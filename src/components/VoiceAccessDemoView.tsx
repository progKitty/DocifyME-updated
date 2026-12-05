import React, { useEffect, useRef, useState } from 'react';
import {
  Phone,
  PhoneOff,
  RotateCcw,
  Volume2,
  VolumeX,
  UserCheck,
  AlertTriangle,
  Building2,
  CheckCircle2,
  Headphones,
} from 'lucide-react';
import {
  VOICE_CALL_SCENARIOS,
  type Language,
  type VoiceCallScenario,
  type VoiceScenarioResult,
  type VoiceStepChoice,
} from '../data/mockHealthcareData';

interface VoiceAccessDemoViewProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
}

type CallState = 'idle' | 'calling' | 'connected' | 'ended';

interface TranscriptMessage {
  speaker: 'assistant' | 'caller';
  textEn: string;
  textBn: string;
}

interface ExtractedDeskData {
  symptomSummaryEn: string;
  symptomSummaryBn: string;
  upazila: string;
  duration: string;
  redFlagStatusEn: string;
  redFlagStatusBn: string;
  confidenceScore: number | null;
  nurseHandoff: boolean;
}

export const VoiceAccessDemoView: React.FC<VoiceAccessDemoViewProps> = ({
  language,
  onLanguageChange,
}) => {
  const [scenarioId, setScenarioId] = useState<string>(VOICE_CALL_SCENARIOS[0].id);
  const [callState, setCallState] = useState<CallState>('idle');
  const [currentStepId, setCurrentStepId] = useState<string>(VOICE_CALL_SCENARIOS[0].startStepId);
  const [resultId, setResultId] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<TranscriptMessage[]>([]);
  const [callSeconds, setCallSeconds] = useState(0);
  const [speechEnabled, setSpeechEnabled] = useState(false);

  const connectTimeoutRef = useRef<number | null>(null);

  const [extracted, setExtracted] = useState<ExtractedDeskData>({
    symptomSummaryEn: 'Waiting for caller input...',
    symptomSummaryBn: 'কলার কথা বলার জন্য অপেক্ষা করা হচ্ছে...',
    upazila: '—',
    duration: '—',
    redFlagStatusEn: 'Monitoring',
    redFlagStatusBn: 'পর্যবেক্ষণ চলছে',
    confidenceScore: null,
    nurseHandoff: false,
  });

  const scenario: VoiceCallScenario =
    VOICE_CALL_SCENARIOS.find((s) => s.id === scenarioId) ?? VOICE_CALL_SCENARIOS[0];

  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  const speakText = (text: string) => {
    if (!speechEnabled || !speechSupported) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'bn' ? 'bn-BD' : 'en-US';
      utterance.rate = 0.96;
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore browser speech synthesis errors cleanly
    }
  };

  useEffect(() => {
    if (callState !== 'connected') return;
    const timer = window.setInterval(() => {
      setCallSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [callState]);

  useEffect(() => {
    return () => {
      if (connectTimeoutRef.current !== null) {
        window.clearTimeout(connectTimeoutRef.current);
      }
      if (speechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speechSupported]);

  const formatTimer = (sec: number) => {
    const mins = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0');
    const rem = (sec % 60).toString().padStart(2, '0');
    return `${mins}:${rem}`;
  };

  const resetDemo = (targetScenarioId?: string) => {
    const activeId = targetScenarioId ?? scenarioId;
    const target =
      VOICE_CALL_SCENARIOS.find((s) => s.id === activeId) ?? VOICE_CALL_SCENARIOS[0];
    if (connectTimeoutRef.current !== null) {
      window.clearTimeout(connectTimeoutRef.current);
      connectTimeoutRef.current = null;
    }
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setCallState('idle');
    setCurrentStepId(target.startStepId);
    setResultId(null);
    setTranscript([]);
    setCallSeconds(0);
    setExtracted({
      symptomSummaryEn: 'Waiting for caller input...',
      symptomSummaryBn: 'কলার কথা বলার জন্য অপেক্ষা করা হচ্ছে...',
      upazila: '—',
      duration: '—',
      redFlagStatusEn: 'Monitoring',
      redFlagStatusBn: 'পর্যবেক্ষণ চলছে',
      confidenceScore: null,
      nurseHandoff: false,
    });
  };

  const handleSelectScenario = (id: string) => {
    setScenarioId(id);
    resetDemo(id);
  };

  const handleStartCall = () => {
    if (connectTimeoutRef.current !== null) {
      window.clearTimeout(connectTimeoutRef.current);
    }
    setCallState('calling');
    setCallSeconds(0);
    setResultId(null);
    setCurrentStepId(scenario.startStepId);

    const firstStep = scenario.steps[scenario.startStepId];
    connectTimeoutRef.current = window.setTimeout(() => {
      connectTimeoutRef.current = null;
      setCallState('connected');
      const initialMsg: TranscriptMessage = {
        speaker: 'assistant',
        textEn: firstStep.assistantPromptEn,
        textBn: firstStep.assistantPromptBn,
      };
      setTranscript([initialMsg]);
      speakText(language === 'bn' ? firstStep.assistantPromptBn : firstStep.assistantPromptEn);
    }, 650);
  };

  const handleSelectChoice = (choice: VoiceStepChoice) => {
    if (callState !== 'connected') return;

    const updatedExtracted: ExtractedDeskData = {
      symptomSummaryEn:
        choice.extractedPatch.symptomSummaryEn ?? extracted.symptomSummaryEn,
      symptomSummaryBn:
        choice.extractedPatch.symptomSummaryBn ?? extracted.symptomSummaryBn,
      upazila: choice.extractedPatch.upazila ?? extracted.upazila,
      duration: choice.extractedPatch.duration ?? extracted.duration,
      redFlagStatusEn: choice.extractedPatch.redFlagStatusEn ?? extracted.redFlagStatusEn,
      redFlagStatusBn: choice.extractedPatch.redFlagStatusBn ?? extracted.redFlagStatusBn,
      confidenceScore:
        choice.extractedPatch.confidenceScore ?? extracted.confidenceScore,
      nurseHandoff:
        choice.extractedPatch.nurseHandoff ?? extracted.nurseHandoff,
    };
    setExtracted(updatedExtracted);

    const callerMsg: TranscriptMessage = {
      speaker: 'caller',
      textEn: choice.callerTranscriptEn,
      textBn: choice.callerTranscriptBn,
    };

    const nextStep = scenario.steps[choice.nextStepId];
    if (nextStep) {
      const assistantMsg: TranscriptMessage = {
        speaker: 'assistant',
        textEn: nextStep.assistantPromptEn,
        textBn: nextStep.assistantPromptBn,
      };
      setTranscript((prev) => [...prev, callerMsg, assistantMsg]);
      setCurrentStepId(nextStep.id);
      speakText(language === 'bn' ? nextStep.assistantPromptBn : nextStep.assistantPromptEn);
      return;
    }

    const terminalResult = scenario.results[choice.nextStepId];
    if (terminalResult) {
      const closingMsg: TranscriptMessage = {
        speaker: 'assistant',
        textEn: terminalResult.nextStepEn,
        textBn: terminalResult.nextStepBn,
      };
      setTranscript((prev) => [...prev, callerMsg, closingMsg]);
      setResultId(choice.nextStepId);
      setCallState('ended');
      speakText(language === 'bn' ? terminalResult.nextStepBn : terminalResult.nextStepEn);
    }
  };

  const handleSimulateNurseHandoff = () => {
    if (callState !== 'connected') return;
    setExtracted((prev) => ({
      ...prev,
      confidenceScore: 58,
      nurseHandoff: true,
      redFlagStatusEn: 'Low speech confidence (58%) · Transferred to human nurse',
      redFlagStatusBn: 'কথা বুঝতে অসুবিধা (৫৮%) · সরাসরি নার্সের কাছে কল পাঠানো হয়েছে',
    }));
    const handoffMsg: TranscriptMessage = {
      speaker: 'assistant',
      textEn:
        'I want to make sure I understood you clearly. Connecting you to a trained Bangla-speaking nurse now (simulated demo).',
      textBn:
        'আপনার কথাটা ভালোভাবে বোঝার জন্য আমি এখনই একজন প্রশিক্ষিত নার্সের সাথে কল যুক্ত করে দিচ্ছি (ডেমো)।',
    };
    setTranscript((prev) => [...prev, handoffMsg]);
    speakText(language === 'bn' ? handoffMsg.textBn : handoffMsg.textEn);
  };

  const handleEndCallEarly = () => {
    if (speechSupported) window.speechSynthesis.cancel();
    setCallState('ended');
  };

  const activeStep = scenario.steps[currentStepId];
  const finalResult: VoiceScenarioResult | null = resultId
    ? scenario.results[resultId] ?? null
    : null;

  return (
    <div className="space-y-8 pb-16">
      {/* Header & Language / Scenario Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-[#14201B]">
            {language === 'bn'
              ? 'ফোন কল ভয়েস ডেমো (নমুনা)'
              : 'Telephone-First Voice Access Demo'}
          </h1>
          <p className="text-sm text-[#4B5B53] max-w-2xl">
            {language === 'bn'
              ? 'সাধারণ ফোন থেকে বাংলায় কথা বলে কীভাবে সঠিক ডাক্তার, সরকারি হাসপাতাল বা জরুরি রেফারেলের পথ পাওয়া যায়, তার একটি ফ্রন্টএন্ড ডেমো।'
              : 'Interactive frontend simulation showing how a caller speaks in Bangla or English on any basic phone while the call-desk extracts structured symptoms and determines the safest hospital tier.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {speechSupported && (
            <button
              type="button"
              onClick={() => {
                const next = !speechEnabled;
                setSpeechEnabled(next);
                if (!next) window.speechSynthesis.cancel();
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                speechEnabled
                  ? 'bg-[#0F6E54] text-white border-[#0F6E54]'
                  : 'bg-white text-[#4B5B53] border-[#DCE2DC] hover:text-[#14201B]'
              }`}
            >
              {speechEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>
                {language === 'bn'
                  ? speechEnabled
                    ? 'ভয়েস চালু'
                    : 'ভয়েস বন্ধ'
                  : speechEnabled
                  ? 'Voice Playback On'
                  : 'Voice Playback Off'}
              </span>
            </button>
          )}

          <div className="inline-flex items-center bg-white border border-[#DCE2DC] rounded-lg p-1">
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                language === 'en' ? 'bg-[#14201B] text-white' : 'text-[#4B5B53] hover:text-[#14201B]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('bn')}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                language === 'bn' ? 'bg-[#14201B] text-white' : 'text-[#4B5B53] hover:text-[#14201B]'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>
      </div>

      {/* Honest Simulation Notice */}
      <div className="bg-white border border-[#DCE2DC] rounded-xl px-4 py-3 text-xs text-[#4B5B53]">
        {language === 'bn'
          ? 'নোট: এটি শুধুই একটি ফ্রন্টএন্ড ডেমো। এখান থেকে আসল কোনো ফোন কল যায় না বা বাস্তব হাসপাতালে বুকিং হয় না।'
          : 'Simulation Notice: This is a self-contained frontend demonstration. No real telephone call is placed, no live voice AI is connected, and no actual hospital appointment is booked.'}
      </div>

      {/* Scenario Selector Tabs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {VOICE_CALL_SCENARIOS.map((item) => {
          const active = item.id === scenarioId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectScenario(item.id)}
              className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                active
                  ? 'bg-[#14201B] text-white border-[#14201B]'
                  : 'bg-white text-[#14201B] border-[#DCE2DC] hover:bg-[#EDF1EC]'
              }`}
            >
              <p
                className={`text-[11px] font-medium ${
                  active ? 'text-white/75' : 'text-[#0F6E54]'
                }`}
              >
                {language === 'bn' ? item.categoryBn : item.categoryEn}
              </p>
              <p className="text-sm font-bold mt-1">
                {language === 'bn' ? item.titleBn : item.titleEn}
              </p>
              <p
                className={`text-xs mt-1 ${
                  active ? 'text-white/70' : 'text-[#4B5B53]'
                }`}
              >
                {language === 'bn' ? item.callerProfileBn : item.callerProfileEn}
              </p>
            </button>
          );
        })}
      </div>

      {/* Main Coherent Dual View: Simulated Phone (Left) + Call-Desk / Assistant View (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Simulated Phone-Call Handset Interface */}
        <div className="lg:col-span-6 bg-white border border-[#DCE2DC] rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-[#EDF1EC] pb-4">
            <div className="space-y-0.5">
              <p className="text-xs font-medium text-[#4B5B53]">
                {language === 'bn' ? 'রোগীর ফোন (নমুনা কল)' : 'Caller Phone Interface (Simulated)'}
              </p>
              <h2 className="text-base font-bold text-[#14201B]">
                {language === 'bn' ? 'নমুনা শর্টকোড: ১০০০' : 'Demo Shortcode: 1000 (Illustrative)'}
              </h2>
            </div>

            <div className="text-right">
              <p
                className={`text-xs font-semibold ${
                  callState === 'connected'
                    ? 'text-[#0F6E54]'
                    : callState === 'calling'
                    ? 'text-[#B45309]'
                    : 'text-[#4B5B53]'
                }`}
              >
                {callState === 'idle' && (language === 'bn' ? 'কল করার জন্য প্রস্তুত' : 'Ready to Call')}
                {callState === 'calling' && (language === 'bn' ? 'কল যাচ্ছে...' : 'Calling (Simulated)...')}
                {callState === 'connected' && (language === 'bn' ? 'কথা চলছে (ডেমো)' : 'Connected (Demo)')}
                {callState === 'ended' && (language === 'bn' ? 'কল শেষ হয়েছে' : 'Call Ended')}
              </p>
              <p className="text-xs font-mono-tabular text-[#4B5B53]">
                {formatTimer(callSeconds)}
              </p>
            </div>
          </div>

          {/* Primary Call Action Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            {callState === 'idle' && (
              <button
                type="button"
                onClick={handleStartCall}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-white bg-[#0F6E54] hover:bg-[#0B5742] rounded-xl transition-colors cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>{language === 'bn' ? 'ডেমো কল শুরু করুন' : 'Start Demo Call'}</span>
              </button>
            )}

            {callState === 'calling' && (
              <div className="flex-1 px-5 py-3.5 text-sm font-semibold text-center text-[#B45309] bg-[#FEF3C7] border border-[#FDE68A] rounded-xl">
                {language === 'bn' ? 'কল সংযুক্ত হচ্ছে...' : 'Simulating missed-call-back connection...'}
              </div>
            )}

            {callState === 'connected' && (
              <>
                <button
                  type="button"
                  onClick={handleSimulateNurseHandoff}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-[#14201B] bg-[#EDF1EC] hover:bg-[#DCE2DC] rounded-lg transition-colors cursor-pointer"
                >
                  <UserCheck className="w-4 h-4 text-[#0F6E54]" />
                  <span>
                    {language === 'bn' ? 'নার্সের সাথে কথা বলুন' : 'Low Confidence → Nurse Handoff'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={handleEndCallEarly}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-[#B91C1C] bg-[#FEF2F2] hover:bg-[#FEE2E2] border border-[#FECACA] rounded-lg transition-colors cursor-pointer"
                >
                  <PhoneOff className="w-4 h-4" />
                  <span>{language === 'bn' ? 'কল কাটুন' : 'End Call'}</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => resetDemo()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-[#14201B] bg-[#F6F7F5] hover:bg-[#EDF1EC] border border-[#DCE2DC] rounded-lg transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === 'bn' ? 'আবার শুরু করুন' : 'Reset Demo'}</span>
            </button>
          </div>

          {/* Visible Conversation Transcript */}
          <div className="space-y-3 bg-[#F6F7F5] border border-[#DCE2DC] rounded-xl p-4 min-h-[220px] max-h-[340px] overflow-y-auto">
            {transcript.length === 0 ? (
              <div className="h-44 flex flex-col items-center justify-center text-center px-4 space-y-2">
                <p className="text-sm font-semibold text-[#14201B]">
                  {language === 'bn'
                    ? 'কথোপকথন এখানে দেখা যাবে'
                    : 'Live Call Transcript Will Appear Here'}
                </p>
                <p className="text-xs text-[#4B5B53] max-w-sm">
                  {language === 'bn'
                    ? 'উপরের "ডেমো কল শুরু করুন" বোতামে চাপ দিয়ে রোগী আর সহায়তাকারীর কথোপকথন দেখুন।'
                    : 'Press "Start Demo Call" above to step through the guided conversation without needing a microphone.'}
                </p>
              </div>
            ) : (
              transcript.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.speaker === 'caller' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-4 py-3 text-sm leading-relaxed ${
                      msg.speaker === 'caller'
                        ? 'bg-[#14201B] text-white'
                        : 'bg-white border border-[#DCE2DC] text-[#14201B]'
                    }`}
                  >
                    <p
                      className={`text-[11px] font-semibold mb-1 ${
                        msg.speaker === 'caller' ? 'text-white/70' : 'text-[#0F6E54]'
                      }`}
                    >
                      {msg.speaker === 'caller'
                        ? language === 'bn'
                          ? 'কলার'
                          : 'Caller'
                        : language === 'bn'
                        ? 'ডসিফাই-মি গাইড'
                        : 'DocifyME Voice Guide'}
                    </p>
                    <p>{language === 'bn' ? msg.textBn : msg.textEn}</p>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Large Easy-to-Understand Guided Choices */}
          {callState === 'connected' && activeStep && (
            <div className="space-y-3">
              <p className="text-xs font-semibold text-[#4B5B53]">
                {language === 'bn'
                  ? 'কলার কী উত্তর দেবেন তা বেছে নিন:'
                  : 'Select Caller Spoken Response:'}
              </p>
              <div className="space-y-2.5">
                {activeStep.choices.map((choice) => (
                  <button
                    key={choice.id}
                    type="button"
                    onClick={() => handleSelectChoice(choice)}
                    className="w-full text-left px-4 py-3.5 text-sm font-semibold text-[#14201B] bg-[#EDF1EC] hover:bg-[#0F6E54] hover:text-white border border-[#D4DCD4] rounded-xl transition-colors cursor-pointer"
                  >
                    {language === 'bn' ? choice.labelBn : choice.labelEn}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* End-of-Call Result & Referral Summary Card */}
          {callState === 'ended' && (
            finalResult ? (
              <div
                className={`rounded-xl border p-5 space-y-3 ${
                  finalResult.isUrgent
                    ? 'bg-[#FEF2F2] border-[#FECACA]'
                    : 'bg-[#ECFDF5] border-[#A7F3D0]'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p
                      className={`text-xs font-bold ${
                        finalResult.isUrgent ? 'text-[#B91C1C]' : 'text-[#0F6E54]'
                      }`}
                    >
                      {language === 'bn' ? 'কলের ফলাফল ও পরবর্তী ধাপ (ডেমো)' : 'Call & Referral Summary (Demo)'}
                    </p>
                    <h3 className="text-base font-bold text-[#14201B] mt-0.5">
                      {language === 'bn'
                        ? finalResult.recommendedDepartmentBn
                        : finalResult.recommendedDepartmentEn}
                    </h3>
                  </div>
                  {finalResult.isUrgent ? (
                    <AlertTriangle className="w-5 h-5 text-[#B91C1C] shrink-0" />
                  ) : (
                    <CheckCircle2 className="w-5 h-5 text-[#0F6E54] shrink-0" />
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                  <div>
                    <p className="text-[#4B5B53]">
                      {language === 'bn' ? 'কোন ধরনের হাসপাতাল' : 'Facility Level'}
                    </p>
                    <p className="font-semibold text-[#14201B]">
                      {language === 'bn' ? finalResult.facilityLevelBn : finalResult.facilityLevelEn}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#4B5B53]">
                      {language === 'bn' ? 'জরুরি অবস্থা' : 'Urgency'}
                    </p>
                    <p
                      className={`font-semibold ${
                        finalResult.isUrgent ? 'text-[#B91C1C]' : 'text-[#0F6E54]'
                      }`}
                    >
                      {language === 'bn' ? finalResult.urgencyBn : finalResult.urgencyEn}
                    </p>
                  </div>
                </div>

                <div className="text-xs text-[#14201B] bg-white/90 border border-[#DCE2DC] rounded-lg p-3 space-y-1.5">
                  <p className="font-semibold">
                    {language === 'bn' ? finalResult.facilityNameBn : finalResult.facilityNameEn}
                  </p>
                  <p className="text-[#4B5B53]">
                    {language === 'bn' ? finalResult.nextStepBn : finalResult.nextStepEn}
                  </p>
                </div>

                <div className="text-xs font-mono-tabular bg-white border border-[#DCE2DC] rounded-lg p-3 text-[#14201B]">
                  <p className="text-[11px] text-[#4B5B53] mb-1">
                    {language === 'bn' ? 'নমুনা এসএমএস' : 'Simulated Follow-Up SMS'}
                  </p>
                  <p>{language === 'bn' ? finalResult.smsSummaryBn : finalResult.smsSummaryEn}</p>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-[#DCE2DC] bg-[#F6F7F5] p-4 text-xs text-[#4B5B53]">
                {language === 'bn'
                  ? 'কথা শেষ হওয়ার আগেই কল কাটা হয়েছে। পুরো ফলাফল দেখতে "আবার শুরু করুন" চাপুন।'
                  : 'Call ended early before completing triage. Press "Start Demo Call" or "Reset Demo" to walk through the full referral summary.'}
              </div>
            )
          )}
        </div>

        {/* Right Column: Coherent Call-Desk / Assistant-Side View */}
        <div className="lg:col-span-6 bg-white border border-[#DCE2DC] rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-[#EDF1EC] pb-4">
            <div className="space-y-0.5">
              <p className="text-xs font-medium text-[#0F6E54]">
                {language === 'bn' ? 'সহায়তা ডেস্ক (অন্য প্রান্ত)' : 'Call-Desk & Assistant View (Coherent Flow)'}
              </p>
              <h2 className="text-base font-bold text-[#14201B]">
                {language === 'bn'
                  ? 'রোগীর তথ্য ও দিকনির্দেশনা প্যানেল'
                  : 'Structured Intake Extraction & Triage Desk'}
              </h2>
            </div>
            <Headphones className="w-5 h-5 text-[#4B5B53] shrink-0" />
          </div>

          {/* Caller Context Grid */}
          <div className="grid grid-cols-2 gap-4 bg-[#F6F7F5] border border-[#DCE2DC] rounded-xl p-4 text-xs">
            <div>
              <p className="text-[#4B5B53]">
                {language === 'bn' ? 'ভাষা / অঞ্চল' : 'Language / Dialect'}
              </p>
              <p className="font-semibold text-[#14201B] mt-0.5">{scenario.initialDialect}</p>
            </div>
            <div>
              <p className="text-[#4B5B53]">
                {language === 'bn' ? 'উপজেলা / এলাকা' : 'Detected Upazila'}
              </p>
              <p className="font-semibold text-[#14201B] mt-0.5">{extracted.upazila}</p>
            </div>
            <div>
              <p className="text-[#4B5B53]">
                {language === 'bn' ? 'কত দিনের সমস্যা' : 'Reported Duration'}
              </p>
              <p className="font-semibold font-mono-tabular text-[#14201B] mt-0.5">
                {extracted.duration}
              </p>
            </div>
            <div>
              <p className="text-[#4B5B53]">
                {language === 'bn' ? 'কথা বোঝার হার' : 'Speech Confidence'}
              </p>
              <p className="font-semibold font-mono-tabular text-[#14201B] mt-0.5">
                {extracted.confidenceScore !== null ? `${extracted.confidenceScore}%` : '—'}
              </p>
            </div>
          </div>

          {/* Extracted Clinical Context */}
          <div className="space-y-4">
            <div className="border border-[#DCE2DC] rounded-xl p-4 space-y-2">
              <p className="text-xs font-semibold text-[#4B5B53]">
                {language === 'bn' ? 'মূল সমস্যা (কথা থেকে পাওয়া)' : 'Extracted Symptom Summary'}
              </p>
              <p className="text-sm font-medium text-[#14201B]">
                {language === 'bn' ? extracted.symptomSummaryBn : extracted.symptomSummaryEn}
              </p>
            </div>

            <div className="border border-[#DCE2DC] rounded-xl p-4 space-y-2">
              <p className="text-xs font-semibold text-[#4B5B53]">
                {language === 'bn' ? 'জরুরি লক্ষণ যাচাই' : 'Deterministic Red-Flag Check'}
              </p>
              <p
                className={`text-sm font-semibold ${
                  extracted.redFlagStatusEn.includes('CRITICAL') ||
                  extracted.redFlagStatusEn.includes('Urgent') ||
                  extracted.redFlagStatusEn.includes('Low speech')
                    ? 'text-[#B91C1C]'
                    : 'text-[#0F6E54]'
                }`}
              >
                {language === 'bn' ? extracted.redFlagStatusBn : extracted.redFlagStatusEn}
              </p>
            </div>

            <div className="border border-[#DCE2DC] rounded-xl p-4 flex items-center justify-between gap-4">
              <div className="space-y-0.5">
                <p className="text-xs font-semibold text-[#4B5B53]">
                  {language === 'bn' ? 'নার্সের কাছে কল স্থানান্তর' : 'Human Nurse Handoff Status'}
                </p>
                <p className="text-xs text-[#14201B]">
                  {extracted.nurseHandoff
                    ? language === 'bn'
                      ? 'সক্রিয়: রোগীকে সরাসরি প্রশিক্ষিত নার্সের সাথে যুক্ত করা হয়েছে (ডেমো)'
                      : 'Active: Transferred to trained nurse operator for safe handoff'
                    : language === 'bn'
                    ? 'প্রস্তুত: কথা বুঝতে অসুবিধা হলে বা জটিলতায় নার্স যুক্ত হবেন'
                    : 'Standby: Auto-transfers if speech confidence drops or complexity rises'}
                </p>
              </div>
              <UserCheck
                className={`w-5 h-5 shrink-0 ${
                  extracted.nurseHandoff ? 'text-[#B91C1C]' : 'text-[#4B5B53]'
                }`}
              />
            </div>
          </div>

          {/* Suggested Next Steps at Desk */}
          <div className="bg-[#F6F7F5] border border-[#DCE2DC] rounded-xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-[#14201B]">
              <Building2 className="w-4 h-4 text-[#0F6E54]" />
              <span>
                {language === 'bn' ? 'ডেস্কের পরামর্শ' : 'Assistant Desk Suggested Next Steps'}
              </span>
            </div>
            {finalResult ? (
              <p className="text-xs text-[#4B5B53] leading-relaxed">
                {language === 'bn' ? finalResult.deskNoteBn : finalResult.deskNoteEn}
              </p>
            ) : (
              <p className="text-xs text-[#4B5B53] leading-relaxed">
                {language === 'bn'
                  ? 'বাম পাশে কলারের উত্তর বেছে নিলে এখানে রোগীর তথ্য ও হাসপাতালের দিকনির্দেশনা সাথে সাথে দেখা যাবে।'
                  : 'As the caller selects spoken choices on the left, this desk panel updates extracted intake fields, red-flag status, and facility routing in lockstep.'}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
