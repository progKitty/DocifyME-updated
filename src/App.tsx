/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { type AppTab, type Language } from './data/mockHealthcareData';
import { DocifyLogo } from './components/DocifyLogo';
import { OverviewSection } from './components/OverviewSection';
import { VoiceAccessDemoView } from './components/VoiceAccessDemoView';
import { SmartBookingView } from './components/SmartBookingView';
import { CareLoopView } from './components/CareLoopView';
import { SpecialistsView } from './components/SpecialistsView';
import { HospitalOutbreakView } from './components/HospitalOutbreakView';
import { FloatingAssistant } from './components/FloatingAssistant';

const NAV_ITEMS: { id: AppTab; labelEn: string; labelBn: string }[] = [
  { id: 'overview', labelEn: 'Overview', labelBn: 'মূল পাতা' },
  { id: 'voice-demo', labelEn: 'Voice Demo', labelBn: 'ভয়েস ডেমো' },
  { id: 'care-loop', labelEn: 'Care Loop', labelBn: 'পরবর্তী সেবা' },
  { id: 'specialists', labelEn: 'Specialists', labelBn: 'ডাক্তার তালিকা' },
  { id: 'hospital-outbreak', labelEn: 'Hospital Hub', labelBn: 'হাসপাতাল হাব' },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('overview');
  const [language, setLanguage] = useState<Language>('en');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavigate = (tab: AppTab) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F5] text-[#14201B]">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-[#F6F7F5]/95 backdrop-blur-sm border-b border-[#DCE2DC]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Logo + Wordmark */}
          <button
            type="button"
            onClick={() => handleNavigate('overview')}
            className="inline-flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-[#14201B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <DocifyLogo className="w-7 h-7 shrink-0" />
            <span>DocifyME</span>
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                    isActive
                      ? 'text-[#14201B] border-[#0F6E54] font-semibold'
                      : 'text-[#4B5B53] border-transparent hover:text-[#14201B]'
                  }`}
                >
                  {language === 'bn' ? item.labelBn : item.labelEn}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNavigate('booking')}
              className="px-4 py-2 text-xs font-semibold text-white bg-[#0F6E54] hover:bg-[#0B5742] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {language === 'bn' ? 'অ্যাপয়েন্টমেন্ট' : 'Smart Booking'}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="md:hidden p-2 text-[#14201B] hover:bg-[#E5EAE5] rounded-lg cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#DCE2DC] bg-white px-4 py-3 flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full text-left px-3 py-2.5 text-sm rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-[#EDF1EC] text-[#0F6E54] font-semibold'
                      : 'text-[#4B5B53] hover:bg-[#F6F7F5] hover:text-[#14201B]'
                  }`}
                >
                  {language === 'bn' ? item.labelBn : item.labelEn}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNavigate('booking')}
              className={`w-full text-left px-3 py-2.5 text-sm rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                activeTab === 'booking'
                  ? 'bg-[#EDF1EC] text-[#0F6E54] font-semibold'
                  : 'text-[#4B5B53] hover:bg-[#F6F7F5] hover:text-[#14201B]'
              }`}
            >
              {language === 'bn' ? 'অ্যাপয়েন্টমেন্ট' : 'Smart Booking'}
            </button>
          </nav>
        )}
      </header>

      {/* Workspace Utility Strip: Prototype boundary notice + Language Toggle */}
      <div className="border-b border-[#E5EAE5] bg-white/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="text-[#4B5B53]">
            {language === 'bn'
              ? 'ডেমো সংস্করণ · এখানে দেখানো ডাক্তার, সময় ও তথ্য কেবল নমুনার জন্য'
              : 'Frontend Prototype · All profiles, prices, bookings & alerts use sample demonstration data'}
          </span>

          <div className="inline-flex items-center bg-[#F6F7F5] border border-[#DCE2DC] rounded-lg p-0.5 shrink-0">
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                language === 'en' ? 'bg-[#14201B] text-white' : 'text-[#4B5B53] hover:text-[#14201B]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('bn')}
              className={`px-2.5 py-1 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                language === 'bn' ? 'bg-[#14201B] text-white' : 'text-[#4B5B53] hover:text-[#14201B]'
              }`}
            >
              বাংলা
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Viewport */}
      <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-6 pt-8">
        {activeTab === 'overview' && (
          <OverviewSection language={language} onNavigate={handleNavigate} />
        )}
        {activeTab === 'voice-demo' && (
          <VoiceAccessDemoView language={language} onLanguageChange={setLanguage} />
        )}
        {activeTab === 'booking' && <SmartBookingView language={language} />}
        {activeTab === 'care-loop' && <CareLoopView language={language} />}
        {activeTab === 'specialists' && <SpecialistsView language={language} />}
        {activeTab === 'hospital-outbreak' && <HospitalOutbreakView language={language} />}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#DCE2DC] bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-8 pb-24 sm:pb-14 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#4B5B53]">
          <div className="space-y-1.5 max-w-2xl">
            <div className="inline-flex items-center gap-2">
              <DocifyLogo className="w-5 h-5 shrink-0" />
              <p className="font-display font-bold text-sm text-[#14201B]">DocifyME</p>
            </div>
            <p>
              {language === 'bn'
                ? 'এটি একটি প্রাথমিক ফ্রন্টএন্ড ডেমো। এখান থেকে আসল কোনো ফোন কল, বুকিং বা চিকিৎসা পরামর্শ দেওয়া হয় না—সব তথ্যই নমুনা।'
                : 'Preliminary hackathon frontend prototype. No real phone calls, live AI models, hospital bookings, payments, or clinical diagnoses are performed. All doctors, hospitals, fees, and outbreak counts are fictional sample data.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5 shrink-0">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className="hover:text-[#14201B] transition-colors whitespace-nowrap cursor-pointer"
              >
                {language === 'bn' ? item.labelBn : item.labelEn}
              </button>
            ))}
          </div>
        </div>
      </footer>

      {/* Floating DocifyME Robot Assistant */}
      <FloatingAssistant language={language} onNavigate={handleNavigate} />
    </div>
  );
}
