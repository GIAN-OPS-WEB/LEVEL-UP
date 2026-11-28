import { useState } from 'react';
import {
  Check,
  Copy,
  Edit3,
  Eye,
  EyeOff,
  HeartPulse,
  Lock,
  PhoneCall,
  Save,
  ShieldAlert,
  Trash2,
} from 'lucide-react';
import { Language } from '../hooks/useLanguage';
import { maskSensitiveValue, useIceCard } from '../hooks/useIceCard';
import { UI_HI } from '../data/translations/uiHi';

interface IceWalletPanelProps {
  language: Language;
}

const BLOOD_GROUPS = ['O+', 'O-', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-'];

function normalizeDial(phone: string): string {
  return `tel:${phone.replace(/[^+\d]/g, '')}`;
}

export function IceWalletPanel({ language }: IceWalletPanelProps) {
  const { iceCard, isMasked, toggleMask, updateIceCard, clearIceCard } = useIceCard();
  const isHi = language === 'hi';

  const hasAnyData = Boolean(
    iceCard.fullName ||
      iceCard.bloodGroup ||
      iceCard.allergies ||
      iceCard.contact1.phone ||
      iceCard.healthPolicyNumber ||
      iceCard.vehicleRegAndPolicy
  );

  const [isEditing, setIsEditing] = useState<boolean>(() => !hasAnyData);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const handleCopySummary = async () => {
    const lines = [
      `ICE EMERGENCY CARD — ${iceCard.fullName || 'N/A'}`,
      `Blood Group: ${iceCard.bloodGroup || 'N/A'}`,
      `Allergies / Conditions: ${iceCard.allergies || 'None listed'}`,
      `Medications: ${iceCard.medications || 'None listed'}`,
      `Contact 1: ${iceCard.contact1.name || 'N/A'} (${iceCard.contact1.relation || '-'}) ${iceCard.contact1.phone || ''}`,
      `Contact 2: ${iceCard.contact2.name || 'N/A'} (${iceCard.contact2.relation || '-'}) ${iceCard.contact2.phone || ''}`,
      `Health Policy: ${iceCard.healthPolicyNumber || 'N/A'}`,
      `Vehicle / Policy: ${iceCard.vehicleRegAndPolicy || 'N/A'}`,
      `Doctor: ${iceCard.doctorNameAndPhone || 'N/A'}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopiedSummary(true);
      window.setTimeout(() => setCopiedSummary(false), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-[#E5DFD3] dark:border-stone-800 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold text-blue-800 dark:text-blue-400 mb-1.5 inline-flex items-center gap-1.5">
            <HeartPulse className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{isHi ? UI_HI.iceTab : 'In Case of Emergency'}</span>
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-stone-950 dark:text-stone-50 text-balance">
            {isHi ? UI_HI.iceTitle : 'Offline ICE Card & Document Wallet'}
          </h1>
          <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-stone-600 dark:text-stone-400 max-w-2xl">
            {isHi
              ? UI_HI.iceSubtitle
              : 'Store your blood group, allergies, 2 tap-to-dial emergency contacts, and policy numbers locally for zero-signal emergencies.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleMask}
            aria-pressed={!isMasked}
            className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white dark:bg-[#1C1917] border border-[#E2DCD0] dark:border-stone-800 hover:border-stone-400 text-xs font-semibold text-stone-700 dark:text-stone-200 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isMasked ? (
              <>
                <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isHi ? UI_HI.iceRevealSensitive : 'Reveal IDs'}</span>
              </>
            ) : (
              <>
                <EyeOff className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isHi ? UI_HI.iceMaskSensitive : 'Mask IDs'}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsEditing((prev) => !prev)}
            className="min-h-[40px] px-4 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-stone-950 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isEditing ? (
              <>
                <Save className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isHi ? 'कार्ड देखें' : 'Done & View Card'}</span>
              </>
            ) : (
              <>
                <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isHi ? 'विवरण संपादित करें' : 'Edit Details'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="rounded-xl bg-[#EFECE5]/75 dark:bg-stone-900/70 border border-[#E2DCD0] dark:border-stone-800 px-4 py-2.5 flex items-center justify-between gap-3 text-xs text-stone-600 dark:text-stone-300">
        <span className="inline-flex items-center gap-2">
          <Lock className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400 shrink-0" aria-hidden="true" />
          <span>
            {isHi
              ? UI_HI.icePrivacyNotice
              : 'Zero-server privacy: stored strictly inside your device’s localStorage. Never uploaded.'}
          </span>
        </span>
      </div>

      {isEditing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setIsEditing(false);
          }}
          className="rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-5 sm:p-6 space-y-6"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                {isHi ? 'पूरा नाम' : 'Full Name'}
              </label>
              <input
                type="text"
                value={iceCard.fullName}
                onChange={(e) =>
                  updateIceCard((prev) => ({ ...prev, fullName: e.target.value }))
                }
                placeholder={isHi ? 'जैसे: आरव पांडे' : 'e.g., Aarav Pandey'}
                className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800 dark:focus:border-blue-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                {isHi ? 'रक्त समूह (Blood Group)' : 'Blood Group'}
              </label>
              <div className="flex flex-wrap gap-1.5">
                {BLOOD_GROUPS.map((bg) => (
                  <button
                    key={bg}
                    type="button"
                    onClick={() => updateIceCard((prev) => ({ ...prev, bloodGroup: bg }))}
                    aria-pressed={iceCard.bloodGroup === bg}
                    className={`min-h-[38px] px-3 rounded-lg border text-xs font-bold tabular-nums transition-colors cursor-pointer ${
                      iceCard.bloodGroup === bg
                        ? 'bg-red-700 text-white border-red-700 dark:bg-red-500 dark:text-stone-950 dark:border-red-500'
                        : 'bg-[#FAF8F4] dark:bg-[#141210] text-stone-700 dark:text-stone-300 border-[#E2DCD0] dark:border-stone-800 hover:border-stone-400'
                    }`}
                  >
                    {bg}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                {isHi ? 'ज्ञात एलर्जी / चिकित्सा स्थिति' : 'Known Allergies & Conditions'}
              </label>
              <input
                type="text"
                value={iceCard.allergies}
                onChange={(e) =>
                  updateIceCard((prev) => ({ ...prev, allergies: e.target.value }))
                }
                placeholder={isHi ? 'जैसे: पेनिसिलिन एलर्जी, अस्थमा' : 'e.g., Penicillin allergy, Asthma'}
                className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800 dark:focus:border-blue-400"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                {isHi ? 'नियमित दवाइयाँ' : 'Daily Medications'}
              </label>
              <input
                type="text"
                value={iceCard.medications}
                onChange={(e) =>
                  updateIceCard((prev) => ({ ...prev, medications: e.target.value }))
                }
                placeholder={isHi ? 'यदि कोई हो तो लिखें' : 'e.g., None / Inhaler PRN'}
                className="w-full min-h-[42px] px-3.5 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800 dark:focus:border-blue-400"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-[#EFEAE0] dark:border-stone-800 space-y-4">
            <h2 className="text-sm font-bold text-stone-950 dark:text-stone-50">
              {isHi ? 'आपातकालीन संपर्क (अधिकतम 2)' : 'Emergency Contacts (Tap-to-Dial)'}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E5DFD3] dark:border-stone-800 space-y-3">
                <p className="text-xs font-semibold text-blue-800 dark:text-blue-400">
                  {isHi ? 'प्राथमिक संपर्क #1' : 'Primary Contact #1'}
                </p>
                <input
                  type="text"
                  value={iceCard.contact1.name}
                  onChange={(e) =>
                    updateIceCard((prev) => ({
                      ...prev,
                      contact1: { ...prev.contact1, name: e.target.value },
                    }))
                  }
                  placeholder={isHi ? 'संपर्क का नाम' : 'Contact name'}
                  className="w-full min-h-[40px] px-3 rounded-lg bg-white dark:bg-[#1C1917] border border-[#E2DCD0] dark:border-stone-800 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={iceCard.contact1.relation}
                    onChange={(e) =>
                      updateIceCard((prev) => ({
                        ...prev,
                        contact1: { ...prev.contact1, relation: e.target.value },
                      }))
                    }
                    placeholder={isHi ? 'रिश्ता (पिता/पत्नी)' : 'Relation'}
                    className="w-full min-h-[40px] px-3 rounded-lg bg-white dark:bg-[#1C1917] border border-[#E2DCD0] dark:border-stone-800 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                  />
                  <input
                    type="tel"
                    value={iceCard.contact1.phone}
                    onChange={(e) =>
                      updateIceCard((prev) => ({
                        ...prev,
                        contact1: { ...prev.contact1, phone: e.target.value },
                      }))
                    }
                    placeholder="+91-98..."
                    className="w-full min-h-[40px] px-3 rounded-lg bg-white dark:bg-[#1C1917] border border-[#E2DCD0] dark:border-stone-800 text-sm tabular-nums text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                  />
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E5DFD3] dark:border-stone-800 space-y-3">
                <p className="text-xs font-semibold text-blue-800 dark:text-blue-400">
                  {isHi ? 'द्वितीयक संपर्क #2' : 'Secondary Contact #2'}
                </p>
                <input
                  type="text"
                  value={iceCard.contact2.name}
                  onChange={(e) =>
                    updateIceCard((prev) => ({
                      ...prev,
                      contact2: { ...prev.contact2, name: e.target.value },
                    }))
                  }
                  placeholder={isHi ? 'संपर्क का नाम' : 'Contact name'}
                  className="w-full min-h-[40px] px-3 rounded-lg bg-white dark:bg-[#1C1917] border border-[#E2DCD0] dark:border-stone-800 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={iceCard.contact2.relation}
                    onChange={(e) =>
                      updateIceCard((prev) => ({
                        ...prev,
                        contact2: { ...prev.contact2, relation: e.target.value },
                      }))
                    }
                    placeholder={isHi ? 'रिश्ता' : 'Relation'}
                    className="w-full min-h-[40px] px-3 rounded-lg bg-white dark:bg-[#1C1917] border border-[#E2DCD0] dark:border-stone-800 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                  />
                  <input
                    type="tel"
                    value={iceCard.contact2.phone}
                    onChange={(e) =>
                      updateIceCard((prev) => ({
                        ...prev,
                        contact2: { ...prev.contact2, phone: e.target.value },
                      }))
                    }
                    placeholder="+91-98..."
                    className="w-full min-h-[40px] px-3 rounded-lg bg-white dark:bg-[#1C1917] border border-[#E2DCD0] dark:border-stone-800 text-sm tabular-nums text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#EFEAE0] dark:border-stone-800 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                {isHi ? 'स्वास्थ्य बीमा पॉलिसी नंबर' : 'Health Insurance Policy #'}
              </label>
              <input
                type="text"
                value={iceCard.healthPolicyNumber}
                onChange={(e) =>
                  updateIceCard((prev) => ({ ...prev, healthPolicyNumber: e.target.value }))
                }
                placeholder="e.g., STAR-4920-8192"
                className="w-full min-h-[40px] px-3 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm tabular-nums text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                {isHi ? 'वाहन नंबर व बीमा पॉलिसी' : 'Vehicle Reg. & Motor Policy #'}
              </label>
              <input
                type="text"
                value={iceCard.vehicleRegAndPolicy}
                onChange={(e) =>
                  updateIceCard((prev) => ({ ...prev, vehicleRegAndPolicy: e.target.value }))
                }
                placeholder="e.g., CG-04-XX-4821 · Policy 9912"
                className="w-full min-h-[40px] px-3 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm tabular-nums text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                {isHi ? 'पारिवारिक डॉक्टर व नंबर' : 'Family Doctor Name & Phone'}
              </label>
              <input
                type="text"
                value={iceCard.doctorNameAndPhone}
                onChange={(e) =>
                  updateIceCard((prev) => ({ ...prev, doctorNameAndPhone: e.target.value }))
                }
                placeholder="Dr. Sharma · 0771-..."
                className="w-full min-h-[40px] px-3 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-blue-800"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            {hasAnyData ? (
              <button
                type="button"
                onClick={clearIceCard}
                className="min-h-[40px] px-3.5 py-2 rounded-xl border border-[#E2DCD0] dark:border-stone-800 text-xs font-semibold text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{isHi ? 'सारा डेटा मिटाएँ' : 'Clear all data'}</span>
              </button>
            ) : (
              <span />
            )}

            <button
              type="submit"
              className="min-h-[42px] px-5 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-stone-950 text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" aria-hidden="true" />
              <span>{isHi ? 'ऑफ़लाइन कार्ड सहेजें' : 'Save & View ICE Card'}</span>
            </button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Emergency Identity Card */}
          <section className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-6 space-y-5">
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#EFEAE0] dark:border-stone-800">
              <div>
                <p className="text-xs font-semibold text-red-700 dark:text-red-400 inline-flex items-center gap-1.5 mb-1">
                  <ShieldAlert className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{isHi ? 'आपातकालीन पहचान कार्ड' : 'ICE MEDICAL IDENTITY'}</span>
                </p>
                <h2 className="text-2xl font-bold text-stone-950 dark:text-stone-50">
                  {iceCard.fullName || (isHi ? 'नाम दर्ज नहीं' : 'Name not entered')}
                </h2>
              </div>

              <div className="text-right shrink-0">
                <span className="block text-[11px] font-semibold text-stone-500 dark:text-stone-400">
                  {isHi ? 'रक्त समूह' : 'Blood Group'}
                </span>
                <span className="text-2xl font-bold text-red-700 dark:text-red-400 tabular-nums">
                  {iceCard.bloodGroup || '—'}
                </span>
              </div>
            </div>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
              <div>
                <dt className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                  {isHi ? 'एलर्जी / चिकित्सा स्थिति' : 'Allergies & Conditions'}
                </dt>
                <dd className="mt-1 font-medium text-stone-900 dark:text-stone-100">
                  {iceCard.allergies || (isHi ? 'कोई दर्ज नहीं' : 'None listed')}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                  {isHi ? 'नियमित दवाइयाँ' : 'Daily Medications'}
                </dt>
                <dd className="mt-1 font-medium text-stone-900 dark:text-stone-100">
                  {iceCard.medications || (isHi ? 'कोई दर्ज नहीं' : 'None listed')}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                  {isHi ? 'स्वास्थ्य बीमा पॉलिसी' : 'Health Insurance Policy'}
                </dt>
                <dd className="mt-1 font-semibold tabular-nums text-stone-900 dark:text-stone-100">
                  {isMasked ? maskSensitiveValue(iceCard.healthPolicyNumber) : iceCard.healthPolicyNumber || '—'}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                  {isHi ? 'वाहन व मोटर पॉलिसी' : 'Vehicle & Motor Policy'}
                </dt>
                <dd className="mt-1 font-semibold tabular-nums text-stone-900 dark:text-stone-100">
                  {isMasked ? maskSensitiveValue(iceCard.vehicleRegAndPolicy) : iceCard.vehicleRegAndPolicy || '—'}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                  {isHi ? 'पारिवारिक डॉक्टर' : 'Primary Doctor'}
                </dt>
                <dd className="mt-1 font-medium text-stone-900 dark:text-stone-100">
                  {iceCard.doctorNameAndPhone || '—'}
                </dd>
              </div>
            </dl>

            <div className="pt-3 border-t border-[#EFEAE0] dark:border-stone-800 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={handleCopySummary}
                className="min-h-[40px] px-3.5 py-2 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E2DCD0] dark:border-stone-800 hover:border-stone-400 text-xs font-semibold text-stone-800 dark:text-stone-200 inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedSummary ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{isHi ? 'सारांश कॉपी हुआ' : 'Summary copied'}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{isHi ? 'आपातकालीन सारांश कॉपी करें' : 'Copy ICE summary'}</span>
                  </>
                )}
              </button>
            </div>
          </section>

          {/* Emergency Tap-to-Call Contacts */}
          <section className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#1C1917] border border-[#E5DFD3] dark:border-stone-800 p-6 space-y-4">
            <h2 className="text-base font-bold text-stone-950 dark:text-stone-50">
              {isHi ? 'आपातकालीन संपर्क (तुरंत कॉल)' : 'Tap-to-Dial Contacts'}
            </h2>

            {[iceCard.contact1, iceCard.contact2].map((contact, idx) => {
              const hasContact = Boolean(contact.name || contact.phone);
              const displayPhone = contact.phone
                ? isMasked
                  ? maskSensitiveValue(contact.phone)
                  : contact.phone
                : '';

              return (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#FAF8F4] dark:bg-[#141210] border border-[#E5DFD3] dark:border-stone-800 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-stone-500 dark:text-stone-400">
                      {idx === 0
                        ? isHi
                          ? 'प्राथमिक संपर्क'
                          : 'Primary Contact'
                        : isHi
                          ? 'द्वितीयक संपर्क'
                          : 'Secondary Contact'}
                      {contact.relation ? ` · ${contact.relation}` : ''}
                    </p>
                    <p className="text-sm font-bold text-stone-900 dark:text-stone-100 truncate mt-0.5">
                      {hasContact ? contact.name || displayPhone : isHi ? 'खाली — संपादित करें' : 'Empty — tap Edit'}
                    </p>
                    {contact.phone && (
                      <p className="text-xs font-semibold tabular-nums text-stone-600 dark:text-stone-300 mt-0.5">
                        {displayPhone}
                      </p>
                    )}
                  </div>

                  {contact.phone && (
                    <a
                      href={normalizeDial(contact.phone)}
                      className="min-h-[42px] px-3.5 py-2 rounded-xl bg-blue-800 hover:bg-blue-900 dark:bg-blue-500 dark:hover:bg-blue-400 text-white dark:text-stone-950 text-xs font-semibold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors"
                    >
                      <PhoneCall className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{isHi ? 'कॉल' : 'Call'}</span>
                    </a>
                  )}
                </div>
              );
            })}
          </section>
        </div>
      )}
    </div>
  );
}
