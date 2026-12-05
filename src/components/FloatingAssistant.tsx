import React, { useState } from 'react';
import {
  X,
  Send,
  Stethoscope,
  CalendarCheck,
  Building2,
  PhoneCall,
} from 'lucide-react';
import { type AppTab, type Language } from '../data/mockHealthcareData';

interface FloatingAssistantProps {
  language: Language;
  onNavigate: (tab: AppTab) => void;
}

interface AssistantChatEntry {
  sender: 'bot' | 'user';
  text: string;
  actionTab?: AppTab;
  actionLabel?: string;
}

const RobotMascotSvg: React.FC = () => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-10 h-10"
    aria-hidden="true"
  >
    <line x1="32" y1="7" x2="32" y2="14" stroke="#0F6E54" strokeWidth="3" strokeLinecap="round" />
    <circle cx="32" cy="6" r="3.5" fill="#0F6E54" />
    <rect x="7" y="25" width="6" height="14" rx="3" fill="#0F6E54" />
    <rect x="51" y="25" width="6" height="14" rx="3" fill="#0F6E54" />
    <rect x="13" y="14" width="38" height="34" rx="12" fill="#FFFFFF" stroke="#0F6E54" strokeWidth="2.5" />
    <rect x="18" y="21" width="28" height="16" rx="7" fill="#14201B" />
    <circle cx="26" cy="29" r="2.8" fill="#6EE7B7" />
    <circle cx="38" cy="29" r="2.8" fill="#6EE7B7" />
    <path d="M27 42.5C29 44.5 35 44.5 37 42.5" stroke="#0F6E54" strokeWidth="2.2" strokeLinecap="round" />
    <rect x="22" y="49" width="20" height="9" rx="4.5" fill="#0F6E54" />
    <path d="M32 51.2V55.8M29.7 53.5H34.3" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const FloatingAssistant: React.FC<FloatingAssistantProps> = ({
  language,
  onNavigate,
}) => {
  const [welcomeDismissed, setWelcomeDismissed] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [customMessages, setCustomMessages] = useState<AssistantChatEntry[]>([]);

  const initialGreeting: AssistantChatEntry = {
    sender: 'bot',
    text:
      language === 'bn'
        ? 'হ্যালো! আমি ডসিফাই-মি গাইড। আমি ডাক্তার নই—তবে কোন বিভাগে যাবেন, সরকারি হাসপাতাল বা ভয়েস ডেমো কীভাবে কাজ করে তা খুঁজে পেতে সাহায্য করতে পারি।'
        : 'Hello! I am the DocifyME Navigation Guide. I am not a doctor and cannot diagnose or prescribe, but I can help you explore specialists, government care options, booking, or the voice demo.',
  };

  const messages = [initialGreeting, ...customMessages];

  const handleOpenAction = (tab: AppTab, label: string) => {
    onNavigate(tab);
    setCustomMessages((prev) => [
      ...prev,
      {
        sender: 'bot',
        text:
          language === 'bn'
            ? `"${label}" পাতাটি খুলে দেওয়া হয়েছে।`
            : `Opened "${label}" for you.`,
      },
    ]);
  };

  const handleSendQuery = (e: React.FormEvent) => {
    e.preventDefault();
    const q = inputValue.trim();
    if (!q) return;

    const lower = q.toLowerCase();
    let reply =
      language === 'bn'
        ? 'নিচের বাটনগুলো থেকে আপনার প্রয়োজন অনুযায়ী বিভাগ বেছে নিতে পারেন, অথবা ভয়েস ডেমোটি চালিয়ে দেখতে পারেন।'
        : 'I can guide you to the right section of DocifyME. Choose one of the quick actions below or try the Voice Access Demo.';
    let actionTab: AppTab | undefined;
    let actionLabel: string | undefined;

    if (lower.includes('voice') || lower.includes('call') || lower.includes('phone') || lower.includes('কল') || lower.includes('ভয়েস')) {
      reply =
        language === 'bn'
          ? 'ফোন কল ভয়েস ডেমোতে গিয়ে বাংলা ও ইংরেজিতে কল করার নমুনা দেখতে পারেন।'
          : 'You can test the telephone-first Bangla/English call simulation in the Voice Access Demo.';
      actionTab = 'voice-demo';
      actionLabel = language === 'bn' ? 'ভয়েস ডেমো খুলুন' : 'Open Voice Demo';
    } else if (lower.includes('govt') || lower.includes('government') || lower.includes('public') || lower.includes('সরকারি')) {
      reply =
        language === 'bn'
          ? 'সরকারি হাসপাতালের দিকনির্দেশনা দেখতে ভয়েস ডেমো বা ডাক্তার তালিকায় যেতে পারেন।'
          : 'Public and government hospital guidance is demonstrated in Overview and the Govt Navigation Voice Demo.';
      actionTab = 'voice-demo';
      actionLabel = language === 'bn' ? 'সরকারি সেবা ডেমো' : 'Explore Govt Navigation';
    } else if (lower.includes('book') || lower.includes('appointment') || lower.includes('waitlist') || lower.includes('বুক') || lower.includes('সিরিয়াল')) {
      reply =
        language === 'bn'
          ? 'অ্যাপয়েন্টমেন্ট ও ওয়েটলিস্ট কীভাবে কাজ করে তা দেখতে স্মার্ট বুকিং পাতায় যান।'
          : 'You can test guided booking and 24-hour waitlist reallocation in Smart Booking.';
      actionTab = 'booking';
      actionLabel = language === 'bn' ? 'স্মার্ট বুকিং' : 'Go to Smart Booking';
    } else if (lower.includes('doctor') || lower.includes('specialist') || lower.includes('ডাক্তার') || lower.includes('বিশেষজ্ঞ')) {
      reply =
        language === 'bn'
          ? 'ডাক্তারদের তালিকা ও প্রোফাইল দেখতে এখানে ক্লিক করুন।'
          : 'Browse sample rising specialists and peer-benchmarked profiles in the Specialists directory.';
      actionTab = 'specialists';
      actionLabel = language === 'bn' ? 'ডাক্তার খুঁজুন' : 'Find a Specialist';
    }

    setCustomMessages((prev) => [
      ...prev,
      { sender: 'user', text: q },
      { sender: 'bot', text: reply, actionTab, actionLabel },
    ]);
    setInputValue('');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end gap-3 pointer-events-none">
      {/* Compact Assistant Chat Panel */}
      {panelOpen && (
        <div className="pointer-events-auto w-[calc(100vw-2rem)] sm:w-[360px] bg-white border border-[#DCE2DC] rounded-2xl shadow-lg overflow-hidden flex flex-col">
          {/* Header */}
          <div className="bg-[#14201B] text-white px-4 py-3 flex items-center justify-between gap-3">
            <div className="min-w-0">
              <p className="text-sm font-bold truncate">
                {language === 'bn' ? 'ডসিফাই-মি গাইড' : 'DocifyME Guide'}
              </p>
              <p className="text-[11px] text-white/75 truncate">
                {language === 'bn'
                  ? 'সহায়তা গাইড · চিকিৎসক নন'
                  : 'Navigation assistant · Not medical advice'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setPanelOpen(false)}
              aria-label="Close assistant panel"
              className="p-1.5 text-white/80 hover:text-white rounded-lg cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="p-4 space-y-3 max-h-[240px] overflow-y-auto bg-[#F6F7F5]">
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[90%] rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#14201B] text-white'
                      : 'bg-white border border-[#DCE2DC] text-[#14201B]'
                  }`}
                >
                  <p>{msg.text}</p>
                  {msg.actionTab && msg.actionLabel && (
                    <button
                      type="button"
                      onClick={() => onNavigate(msg.actionTab!)}
                      className="mt-2 inline-block px-2.5 py-1 text-[11px] font-semibold text-white bg-[#0F6E54] hover:bg-[#0B5742] rounded-md cursor-pointer"
                    >
                      {msg.actionLabel}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Action Buttons */}
          <div className="px-3.5 pt-3 pb-2 border-t border-[#EDF1EC] bg-white grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() =>
                handleOpenAction(
                  'specialists',
                  language === 'bn' ? 'ডাক্তার তালিকা' : 'Find a Specialist'
                )
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-[11px] font-semibold text-[#14201B] bg-[#F6F7F5] hover:bg-[#EDF1EC] border border-[#DCE2DC] rounded-lg transition-colors cursor-pointer"
            >
              <Stethoscope className="w-3.5 h-3.5 text-[#0F6E54] shrink-0" />
              <span className="truncate">
                {language === 'bn' ? 'ডাক্তার খুঁজুন' : 'Find Specialist'}
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                handleOpenAction(
                  'booking',
                  language === 'bn' ? 'অ্যাপয়েন্টমেন্ট' : 'Book Appointment'
                )
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-[11px] font-semibold text-[#14201B] bg-[#F6F7F5] hover:bg-[#EDF1EC] border border-[#DCE2DC] rounded-lg transition-colors cursor-pointer"
            >
              <CalendarCheck className="w-3.5 h-3.5 text-[#0F6E54] shrink-0" />
              <span className="truncate">
                {language === 'bn' ? 'বুকিং ডেমো' : 'Book Visit'}
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                handleOpenAction(
                  'overview',
                  language === 'bn' ? 'সরকারি সেবা' : 'Govt Healthcare'
                )
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-[11px] font-semibold text-[#14201B] bg-[#F6F7F5] hover:bg-[#EDF1EC] border border-[#DCE2DC] rounded-lg transition-colors cursor-pointer"
            >
              <Building2 className="w-3.5 h-3.5 text-[#0F6E54] shrink-0" />
              <span className="truncate">
                {language === 'bn' ? 'সরকারি সেবা' : 'Govt Services'}
              </span>
            </button>
            <button
              type="button"
              onClick={() =>
                handleOpenAction(
                  'voice-demo',
                  language === 'bn' ? 'ভয়েস ডেমো' : 'Voice Access Demo'
                )
              }
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-[11px] font-semibold text-[#14201B] bg-[#F6F7F5] hover:bg-[#EDF1EC] border border-[#DCE2DC] rounded-lg transition-colors cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#0F6E54] shrink-0" />
              <span className="truncate">
                {language === 'bn' ? 'ভয়েস ডেমো' : 'Voice Access'}
              </span>
            </button>
          </div>

          {/* Scripted Guide Input */}
          <form
            onSubmit={handleSendQuery}
            className="p-3 border-t border-[#EDF1EC] bg-white flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={
                language === 'bn'
                  ? 'কী খুঁজছেন লিখুন...'
                  : 'Ask where to find a feature...'
              }
              className="flex-1 min-w-0 px-3 py-2 text-xs bg-[#F6F7F5] border border-[#DCE2DC] rounded-lg focus:outline-none focus:border-[#0F6E54]"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="p-2 text-white bg-[#0F6E54] hover:bg-[#0B5742] rounded-lg transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      )}

      {/* Welcome Bubble + Mascot Button Row */}
      <div className="flex items-end gap-3">
        {!panelOpen && !welcomeDismissed && (
          <div className="pointer-events-auto max-w-[260px] sm:max-w-[290px] bg-white border border-[#DCE2DC] rounded-xl shadow-md p-3.5 pr-8 relative text-xs leading-relaxed text-[#14201B]">
            <button
              type="button"
              onClick={() => setWelcomeDismissed(true)}
              aria-label="Dismiss welcome message"
              className="absolute top-2 right-2 p-1 text-[#4B5B53] hover:text-[#14201B] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setPanelOpen(true)}
              className="text-left cursor-pointer"
            >
              {language === 'bn'
                ? 'কোন ডাক্তার দেখাবেন বুঝতে পারছেন না? আমি সঠিক বিভাগ বা অ্যাপয়েন্টমেন্ট খুঁজে দিতে সাহায্য করতে পারি।'
                : 'Not sure which specialist you need? I can help you find the right department or book an appointment.'}
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setPanelOpen((v) => !v)}
          aria-label="Toggle DocifyME navigation assistant"
          className="pointer-events-auto animate-float-gentle w-14 h-14 rounded-full bg-white border-2 border-[#0F6E54] shadow-lg flex items-center justify-center hover:bg-[#EDF1EC] transition-colors cursor-pointer"
        >
          <RobotMascotSvg />
        </button>
      </div>
    </div>
  );
};
