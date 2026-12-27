import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Share2 } from 'lucide-react';
import { buildWhatsAppShareUrl } from '../data/weddingData';
import { saveRsvp } from '../lib/rsvpStorage';
import { useLanguage } from '../context/LanguageContext';
import { AlpanaCorner, LotusDivider } from './BengaliMotifs';

interface FormValues {
  guestName: string;
  mobileNumber: string;
  guestCount: string;
  attendingWedding: 'yes' | 'no';
  attendingReception: 'yes' | 'no';
  personalMessage: string;
}

const INITIAL_VALUES: FormValues = {
  guestName: '',
  mobileNumber: '',
  guestCount: '1',
  attendingWedding: 'yes',
  attendingReception: 'yes',
  personalMessage: '',
};

export const RSVP: React.FC = () => {
  const { t, language } = useLanguage();
  const isEnglish = language === 'en';
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [successName, setSuccessName] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (validationError) setValidationError(null);
    if (successName) setSuccessName(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    setSuccessName(null);

    const trimmedName = values.guestName.trim();
    const cleanedPhone = values.mobileNumber.replace(/[^\d+]/g, '');
    const countNum = parseInt(values.guestCount, 10);

    if (!trimmedName) {
      setValidationError(t.rsvp.errorName);
      return;
    }
    if (cleanedPhone.length < 8) {
      setValidationError(t.rsvp.errorPhone);
      return;
    }
    if (Number.isNaN(countNum) || countNum < 1 || countNum > 20) {
      setValidationError(t.rsvp.errorCount);
      return;
    }

    const result = saveRsvp({
      guest_name: trimmedName,
      mobile_number: values.mobileNumber.trim(),
      guest_count: countNum,
      attending_wedding: values.attendingWedding === 'yes',
      attending_reception: values.attendingReception === 'yes',
      personal_message: values.personalMessage.trim(),
    });

    if (result.ok) {
      setSuccessName(trimmedName);
      setValues(INITIAL_VALUES);
    } else {
      setValidationError(result.error || 'Unable to save your RSVP.');
    }
  };

  const inputBaseClass =
    'w-full border border-[#C5A15A]/55 bg-[#FFFDF8] px-4 py-3 text-base text-[#2A1419] placeholder:text-[#8E6F73]/70 transition-colors focus:border-[#641D2B] focus:outline-none';
  const labelBaseClass = `mb-1.5 block text-[11px] font-medium text-[#641D2B] ${
    isEnglish ? 'tracking-[0.2em] uppercase' : ''
  }`;

  return (
    <section id="rsvp" className="paper-texture relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <div className="text-center">
          <p
            className={`text-xs font-medium text-[#8B1728] ${
              isEnglish ? 'tracking-[0.26em] uppercase' : 'tracking-[0.06em]'
            }`}
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            {t.rsvp.kicker}
          </p>
          <h2
            className="reveal-section mt-3 text-[clamp(2rem,4.5vw,3rem)] font-medium text-[#641D2B] text-balance"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {t.rsvp.heading}
          </h2>
          <LotusDivider tone="maroon" className="my-5" />
          <p
            className="mx-auto max-w-xl text-lg leading-relaxed text-[#4A252C]"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            {t.rsvp.intro}
          </p>
        </div>

        <div className="reveal-section relative mt-10 border border-[#C5A15A]/65 bg-[#FFF9EF] p-6 shadow-[0_18px_48px_rgba(100,29,43,0.1)] sm:p-10">
          <AlpanaCorner position="tl" className="absolute top-2.5 left-2.5 h-10 w-10 opacity-70" />
          <AlpanaCorner position="tr" className="absolute top-2.5 right-2.5 h-10 w-10 opacity-70" />
          <AlpanaCorner position="bl" className="absolute bottom-2.5 left-2.5 h-10 w-10 opacity-70" />
          <AlpanaCorner position="br" className="absolute right-2.5 bottom-2.5 h-10 w-10 opacity-70" />

          <form onSubmit={handleSubmit} noValidate className="relative z-10 space-y-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="guestName"
                  className={labelBaseClass}
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {t.rsvp.guestNameLabel}
                </label>
                <input
                  id="guestName"
                  name="guestName"
                  type="text"
                  required
                  value={values.guestName}
                  onChange={handleChange}
                  placeholder={t.rsvp.guestNamePlaceholder}
                  className={inputBaseClass}
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                />
              </div>

              <div>
                <label
                  htmlFor="mobileNumber"
                  className={labelBaseClass}
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {t.rsvp.mobileLabel}
                </label>
                <input
                  id="mobileNumber"
                  name="mobileNumber"
                  type="tel"
                  required
                  value={values.mobileNumber}
                  onChange={handleChange}
                  placeholder={t.rsvp.mobilePlaceholder}
                  className={inputBaseClass}
                  style={{ fontFamily: 'var(--font-cormorant)' }}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="guestCount"
                  className={labelBaseClass}
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {t.rsvp.guestCountLabel}
                </label>
                <select
                  id="guestCount"
                  name="guestCount"
                  value={values.guestCount}
                  onChange={handleChange}
                  className={inputBaseClass}
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {Array.from({ length: 12 }, (_, idx) => idx + 1).map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? t.rsvp.guestSingular : t.rsvp.guestPlural}
                    </option>
                  ))}
                </select>
              </div>

              <fieldset>
                <legend
                  className={labelBaseClass}
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {t.rsvp.attendingWeddingLabel}
                </legend>
                <div className="grid grid-cols-2 border border-[#C5A15A]/55 bg-[#FFFDF8]">
                  {(['yes', 'no'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setValues((p) => ({ ...p, attendingWedding: opt }))}
                      aria-pressed={values.attendingWedding === opt}
                      className={`py-3 text-xs font-medium transition-colors ${
                        isEnglish ? 'tracking-[0.15em] uppercase' : ''
                      } ${
                        values.attendingWedding === opt
                          ? 'bg-[#641D2B] text-[#FFF9EF]'
                          : 'text-[#641D2B] hover:bg-[#F6ECDA]'
                      }`}
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      {opt === 'yes' ? t.rsvp.yes : t.rsvp.no}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend
                  className={labelBaseClass}
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  {t.rsvp.attendingReceptionLabel}
                </legend>
                <div className="grid grid-cols-2 border border-[#C5A15A]/55 bg-[#FFFDF8]">
                  {(['yes', 'no'] as const).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setValues((p) => ({ ...p, attendingReception: opt }))}
                      aria-pressed={values.attendingReception === opt}
                      className={`py-3 text-xs font-medium transition-colors ${
                        isEnglish ? 'tracking-[0.15em] uppercase' : ''
                      } ${
                        values.attendingReception === opt
                          ? 'bg-[#164B3C] text-[#FFF9EF]'
                          : 'text-[#164B3C] hover:bg-[#F6ECDA]'
                      }`}
                      style={{ fontFamily: 'var(--font-poppins)' }}
                    >
                      {opt === 'yes' ? t.rsvp.yes : t.rsvp.no}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

            <div>
              <label
                htmlFor="personalMessage"
                className={labelBaseClass}
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                {t.rsvp.messageLabel}
              </label>
              <textarea
                id="personalMessage"
                name="personalMessage"
                rows={4}
                value={values.personalMessage}
                onChange={handleChange}
                placeholder={t.rsvp.messagePlaceholder}
                className={`${inputBaseClass} resize-y`}
                style={{ fontFamily: 'var(--font-cormorant)' }}
              />
            </div>

            {validationError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 border border-[#8B1728]/50 bg-[#8B1728]/10 px-4 py-3 text-sm text-[#641D2B]"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#8B1728]" aria-hidden="true" />
                <span>{validationError}</span>
              </div>
            )}

            {successName && (
              <div
                role="status"
                className="flex items-start gap-2.5 border border-[#164B3C]/45 bg-[#164B3C]/10 px-4 py-3.5 text-sm text-[#164B3C]"
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-medium">{t.rsvp.successMessage(successName)}</p>
                  <p className="mt-1 text-xs opacity-85">{t.rsvp.savedNote}</p>
                </div>
              </div>
            )}

            <div className="pt-2 text-center">
              <button
                type="submit"
                className={`inline-flex w-full items-center justify-center gap-2 border border-[#641D2B] bg-[#641D2B] px-9 py-4 text-xs font-semibold text-[#FFF9EF] transition-colors hover:bg-[#8B1728] sm:w-auto ${
                  isEnglish ? 'tracking-[0.22em] uppercase' : 'tracking-[0.06em]'
                }`}
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                <span>{t.rsvp.submitButton}</span>
              </button>
            </div>
          </form>
        </div>

        <div className="mt-10 text-center">
          <a
            href={buildWhatsAppShareUrl(t.rsvp.whatsappShareText)}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2.5 border border-[#164B3C] bg-[#164B3C] px-7 py-3 text-xs font-medium whitespace-nowrap text-[#FFF9EF] transition-colors hover:bg-[#1E5F4D] ${
              isEnglish ? 'tracking-[0.2em] uppercase' : ''
            }`}
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            <Share2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{t.rsvp.shareButton}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
