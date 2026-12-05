import React, { useState } from 'react';
import { Activity, AlertOctagon, CheckCircle2, MapPin, Siren } from 'lucide-react';
import {
  OUTBREAK_UPAZILAS,
  EMERGENCY_PRE_ALERTS,
  SLOT_ALLOCATIONS,
  type Language,
  type OutbreakUpazila,
} from '../data/mockHealthcareData';

interface HospitalOutbreakViewProps {
  language: Language;
}

export const HospitalOutbreakView: React.FC<HospitalOutbreakViewProps> = ({ language }) => {
  const [selectedUpazilaId, setSelectedUpazilaId] = useState<string>(OUTBREAK_UPAZILAS[0].id);
  const [syndromeFilter, setSyndromeFilter] = useState<'all' | 'dengue' | 'diarrhea' | 'respiratory'>('all');
  const [dispatchedIds, setDispatchedIds] = useState<Record<string, boolean>>({});
  const [bayReadyIds, setBayReadyIds] = useState<Record<string, boolean>>({});

  const filteredUpazilas = OUTBREAK_UPAZILAS.filter((row) => {
    if (syndromeFilter === 'all') return true;
    if (syndromeFilter === 'dengue') return row.syndrome.includes('Dengue');
    if (syndromeFilter === 'diarrhea') return row.syndrome.includes('Diarrhea');
    return row.syndrome.includes('Cough');
  });

  const activeUpazila: OutbreakUpazila =
    OUTBREAK_UPAZILAS.find((u) => u.id === selectedUpazilaId) ?? OUTBREAK_UPAZILAS[0];

  const handleDispatchAlert = (id: string) => {
    setDispatchedIds((prev) => ({ ...prev, [id]: true }));
  };

  const handleConfirmBay = (id: string) => {
    setBayReadyIds((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="space-y-10 pb-16">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-[#14201B]">
          {language === 'bn'
            ? 'হাসপাতাল প্রস্তুতি ও আগাম রোগ প্রাদুর্ভাব সতর্কতা (ডেমো)'
            : 'Syndromic Outbreak Early-Warning & Hospital Partner Hub'}
        </h1>
        <p className="text-sm text-[#4B5B53] max-w-2xl">
          {language === 'bn'
            ? 'উপজেলা পর্যায়ে মানুষের উপসর্গের ধরন থেকে সরকারি স্বাস্থ্য বিভাগ ও স্থানীয় হাসপাতালগুলো কীভাবে আগেই সতর্কতা ও জরুরি প্রস্তুতি নিতে পারে তার নমুনা চিত্র। এখানে দেখানো সব সংখ্যাই ডেমো।'
            : 'Geo-tagged anonymized symptom reports detect localized disease spikes days before formal hospital filings, while giving hospital emergency teams advance logistics alerts and slot utilization visibility. All figures are sample demonstration data.'}
        </p>
      </div>

      {/* Top 4 KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-[#DCE2DC] rounded-xl p-5 space-y-1">
          <p className="text-xs text-[#4B5B53]">24h Geo-Tagged Intakes (Sample)</p>
          <p className="text-2xl font-bold text-[#14201B] font-mono-tabular">385 Calls</p>
          <p className="text-xs text-[#4B5B53]">Household duplicates filtered out</p>
        </div>
        <div className="bg-white border border-[#DCE2DC] rounded-xl p-5 space-y-1">
          <p className="text-xs text-[#4B5B53]">Active Surge Alerts (Sample)</p>
          <p className="text-2xl font-bold text-[#B91C1C] font-mono-tabular">2 Upazilas</p>
          <p className="text-xs text-[#4B5B53]">Savar &amp; Gazipur Sadar (Dengue signal)</p>
        </div>
        <div className="bg-white border border-[#DCE2DC] rounded-xl p-5 space-y-1">
          <p className="text-xs text-[#4B5B53]">OPD Slot Utilization (Sample)</p>
          <p className="text-2xl font-bold text-[#0F6E54] font-mono-tabular">96.0%</p>
          <p className="text-xs text-[#4B5B53]">52 no-show slots auto-reallocated</p>
        </div>
        <div className="bg-white border border-[#DCE2DC] rounded-xl p-5 space-y-1">
          <p className="text-xs text-[#4B5B53]">En-Route Emergency Alerts</p>
          <p className="text-2xl font-bold text-[#14201B] font-mono-tabular">2 Active</p>
          <p className="text-xs text-[#4B5B53]">Antivenom &amp; trauma bay check</p>
        </div>
      </div>

      {/* Geographic Intensity Tile Heatmap + Syndrome Filter */}
      <section className="bg-white border border-[#DCE2DC] rounded-xl p-6 space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#EDF1EC] pb-4">
          <div>
            <h2 className="text-base font-bold text-[#14201B]">
              {language === 'bn'
                ? 'উপজেলাভিত্তিক উপসর্গের হিটম্যাপ (নমুনা)'
                : 'Geographic Upazila Intensity Heatmap (Sample Surveillance)'}
            </h2>
            <p className="text-xs text-[#4B5B53]">
              {language === 'bn'
                ? 'যেকোনো উপজেলায় ক্লিক করে সরকারি স্বাস্থ্য বিভাগ ও হাসপাতালের করণীয় দেখুন'
                : 'Click any upazila block to inspect coordinated DGHS public health and local hospital surge actions'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {[
              { id: 'all', label: 'All Syndromes' },
              { id: 'dengue', label: 'Dengue Signal' },
              { id: 'diarrhea', label: 'Waterborne' },
              { id: 'respiratory', label: 'Respiratory' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSyndromeFilter(tab.id as typeof syndromeFilter)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  syndromeFilter === tab.id
                    ? 'bg-[#14201B] text-white'
                    : 'bg-[#F6F7F5] text-[#4B5B53] hover:text-[#14201B]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredUpazilas.map((row) => {
            const selected = row.id === selectedUpazilaId;
            const ratio = (row.reports24h / row.historicalBaseline).toFixed(1);
            const surfaceClass =
              row.alertLevel === 'High Surge'
                ? 'bg-[#FEF2F2] border-[#FECACA]'
                : row.alertLevel === 'Elevated Watch'
                ? 'bg-[#FFFBEB] border-[#FDE68A]'
                : 'bg-[#ECFDF5] border-[#A7F3D0]';
            return (
              <button
                key={row.id}
                type="button"
                onClick={() => setSelectedUpazilaId(row.id)}
                className={`text-left p-4 rounded-xl border transition-all cursor-pointer ${surfaceClass} ${
                  selected ? 'ring-2 ring-[#14201B]' : 'hover:opacity-95'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#14201B]">{row.upazila}</span>
                  <span className="font-mono-tabular font-semibold text-[#14201B]">{ratio}×</span>
                </div>
                <p className="text-[11px] text-[#4B5B53] mt-1">{row.syndrome}</p>
                <p
                  className={`text-xs font-semibold mt-2 ${
                    row.alertLevel === 'High Surge'
                      ? 'text-[#B91C1C]'
                      : row.alertLevel === 'Elevated Watch'
                      ? 'text-[#B45309]'
                      : 'text-[#0F6E54]'
                  }`}
                >
                  {row.alertLevel} · {row.reports24h} reports
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Feature 4: Upazila Surveillance Table + Coordinated Response */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white border border-[#DCE2DC] rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#EDF1EC] pb-4">
            <div>
              <h2 className="text-base font-bold text-[#14201B]">
                Upazila Syndromic Baseline Monitor (Sample)
              </h2>
              <p className="text-xs text-[#4B5B53]">
                24-hour symptom clusters compared against historical baseline after household deduplication
              </p>
            </div>
            <Activity className="w-5 h-5 text-[#0F6E54] shrink-0" />
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#DCE2DC] text-xs text-[#4B5B53]">
                  <th className="py-2.5 pr-3 font-medium">Upazila / District</th>
                  <th className="py-2.5 px-3 font-medium">Dominant Cluster</th>
                  <th className="py-2.5 px-3 font-medium text-right">24h Reports</th>
                  <th className="py-2.5 px-3 font-medium text-right">Baseline</th>
                  <th className="py-2.5 pl-3 font-medium text-right">Signal Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EDF1EC]">
                {filteredUpazilas.map((row) => {
                  const selected = row.id === selectedUpazilaId;
                  const ratio = (row.reports24h / row.historicalBaseline).toFixed(1);
                  return (
                    <tr
                      key={row.id}
                      onClick={() => setSelectedUpazilaId(row.id)}
                      className={`cursor-pointer transition-colors ${
                        selected ? 'bg-[#EDF1EC]' : 'hover:bg-[#F6F7F5]'
                      }`}
                    >
                      <td className="py-3.5 pr-3">
                        <p className="font-semibold text-[#14201B]">{row.upazila}</p>
                        <p className="text-xs text-[#4B5B53]">{row.district}</p>
                      </td>
                      <td className="py-3.5 px-3 text-xs text-[#4B5B53]">{row.syndrome}</td>
                      <td className="py-3.5 px-3 text-right font-mono-tabular font-semibold text-[#14201B]">
                        {row.reports24h}
                      </td>
                      <td className="py-3.5 px-3 text-right font-mono-tabular text-[#4B5B53]">
                        {row.historicalBaseline} ({ratio}×)
                      </td>
                      <td className="py-3.5 pl-3 text-right font-semibold whitespace-nowrap">
                        <span
                          className={
                            row.alertLevel === 'High Surge'
                              ? 'text-[#B91C1C]'
                              : row.alertLevel === 'Elevated Watch'
                              ? 'text-[#B45309]'
                              : 'text-[#0F6E54]'
                          }
                        >
                          {row.alertLevel}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Coordinated DGHS + Hospital Response Panel */}
        <div className="lg:col-span-5 bg-white border border-[#DCE2DC] rounded-xl p-6 space-y-5">
          <div className="flex items-start justify-between gap-3 border-b border-[#EDF1EC] pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-xs text-[#4B5B53]">
                <MapPin className="w-3.5 h-3.5 text-[#0F6E54]" />
                <span>
                  {activeUpazila.upazila}, {activeUpazila.district}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#14201B]">
                Coordinated Surge &amp; Vector Response
              </h3>
            </div>
            <AlertOctagon
              className={`w-5 h-5 shrink-0 ${
                activeUpazila.alertLevel === 'High Surge'
                  ? 'text-[#B91C1C]'
                  : activeUpazila.alertLevel === 'Elevated Watch'
                  ? 'text-[#B45309]'
                  : 'text-[#0F6E54]'
              }`}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs bg-[#F6F7F5] border border-[#E5EAE5] rounded-lg p-4">
            <div>
              <p className="text-[#4B5B53]">Unique Households</p>
              <p className="text-base font-bold font-mono-tabular text-[#14201B] mt-0.5">
                {activeUpazila.deduplicatedHouseholds}
              </p>
            </div>
            <div>
              <p className="text-[#4B5B53]">Spike vs. Baseline</p>
              <p className="text-base font-bold font-mono-tabular text-[#14201B] mt-0.5">
                +
                {Math.round(
                  ((activeUpazila.reports24h - activeUpazila.historicalBaseline) /
                    activeUpazila.historicalBaseline) *
                    100
                )}
                %
              </p>
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <p className="font-semibold text-[#14201B] mb-1">
                For DGHS &amp; Public Health Teams
              </p>
              <p className="text-[#4B5B53] leading-relaxed">{activeUpazila.dghsAction}</p>
            </div>
            <div className="pt-2 border-t border-[#EDF1EC]">
              <p className="font-semibold text-[#14201B] mb-1">
                For Local Hospitals (Surge Readiness)
              </p>
              <p className="text-[#4B5B53] leading-relaxed">{activeUpazila.hospitalPrep}</p>
            </div>
          </div>

          {dispatchedIds[activeUpazila.id] ? (
            <div className="bg-[#ECFDF5] border border-[#A7F3D0] rounded-lg p-3 text-xs text-[#065F46] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Demo surge advisory queued locally for Upazila Health Officer &amp; District Hospital.</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => handleDispatchAlert(activeUpazila.id)}
              className="w-full px-4 py-2.5 text-xs font-semibold text-white bg-[#14201B] hover:bg-[#23362E] rounded-lg transition-colors cursor-pointer"
            >
              Simulate Surge Advisory Dispatch
            </button>
          )}
        </div>
      </section>

      {/* Hospital Partner Hub: Pre-Arrival Emergency Readiness + Slot Utilization */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-6 bg-white border border-[#DCE2DC] rounded-xl p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-[#EDF1EC] pb-4">
            <div>
              <h2 className="text-base font-bold text-[#14201B]">
                Pre-Arrival Emergency Readiness Alerts (Sample)
              </h2>
              <p className="text-xs text-[#4B5B53]">
                Advance stock verification for antivenom, rabies/tetanus vaccines, and trauma bays
              </p>
            </div>
            <Siren className="w-5 h-5 text-[#B91C1C] shrink-0" />
          </div>

          <div className="space-y-4">
            {EMERGENCY_PRE_ALERTS.map((alert) => {
              const ready = bayReadyIds[alert.id] ?? false;
              return (
                <div
                  key={alert.id}
                  className="bg-[#F6F7F5] border border-[#DCE2DC] rounded-xl p-4 space-y-3"
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-mono-tabular font-bold text-[#B91C1C]">
                      {alert.id} · ETA {alert.etaMinutes} min
                    </span>
                    <span className="text-[#4B5B53]">{alert.originUpazila}</span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#14201B]">{alert.incidentType}</p>
                    <p className="text-xs text-[#4B5B53] mt-0.5">
                      Receiving: {alert.receivingFacility}
                    </p>
                  </div>
                  <p className="text-xs text-[#14201B] bg-white border border-[#E5EAE5] rounded-lg p-2.5">
                    Required Stock: {alert.requiredLogistics}
                  </p>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-medium text-[#0F6E54]">
                      {ready ? 'Demo Bay & Stock Verified Ready' : alert.stockStatus}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleConfirmBay(alert.id)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        ready
                          ? 'bg-[#0F6E54] text-white'
                          : 'bg-white border border-[#DCE2DC] text-[#14201B] hover:bg-[#EDF1EC]'
                      }`}
                    >
                      {ready ? 'Bay Confirmed (Demo)' : 'Confirm Antivenom / Kit Ready'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white border border-[#DCE2DC] rounded-xl p-6 space-y-5">
          <div className="border-b border-[#EDF1EC] pb-4">
            <h2 className="text-base font-bold text-[#14201B]">
              Hospital OPD Slot Utilization &amp; Waitlist Recovery (Sample)
            </h2>
            <p className="text-xs text-[#4B5B53]">
              Specialty-level booking efficiency after automated 24h no-show reallocation
            </p>
          </div>

          <div className="space-y-4">
            {SLOT_ALLOCATIONS.map((dept) => {
              const pct = Math.round((dept.bookedSlots / dept.totalSlots) * 100);
              return (
                <div key={dept.department} className="space-y-2">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="font-semibold text-[#14201B]">{dept.department}</span>
                    <span className="font-mono-tabular text-[#4B5B53] text-right">
                      {dept.bookedSlots}/{dept.totalSlots} slots ({pct}%) · {dept.waitlistReallocated} reallocated · {dept.noShowRatePercent}% no-show
                    </span>
                  </div>
                  <div className="h-2 bg-[#EDF1EC] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0F6E54] rounded-full"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
