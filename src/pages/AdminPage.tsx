import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Download, RefreshCw, Trash2 } from 'lucide-react';
import { weddingData } from '../data/weddingData';
import {
  deleteRsvp,
  exportRsvpsToCsv,
  loadRsvps,
  RsvpRecord,
} from '../lib/rsvpStorage';
import { useLanguage } from '../context/LanguageContext';
import { LanguageToggle } from '../components/LanguageToggle';
import { LotusDivider } from '../components/BengaliMotifs';

export const AdminPage: React.FC = () => {
  const { t, language } = useLanguage();
  const isEnglish = language === 'en';
  const [records, setRecords] = useState<RsvpRecord[]>([]);

  const refreshRsvps = () => {
    setRecords(loadRsvps());
  };

  useEffect(() => {
    refreshRsvps();
  }, []);

  const handleDelete = (id: string) => {
    setRecords(deleteRsvp(id));
  };

  const totalGuests = records.reduce((sum, r) => sum + (Number(r.guest_count) || 0), 0);
  const weddingYes = records.filter((r) => r.attending_wedding).length;
  const receptionYes = records.filter((r) => r.attending_reception).length;

  return (
    <div className="paper-texture min-h-screen text-[#2A1419]">
      <header className="border-b border-[#C5A15A]/40 bg-[#3D0E18] text-[#FFF9EF]">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link
            to="/"
            className={`inline-flex items-center gap-2 text-xs font-medium text-[#F1DFB0] transition-colors hover:text-[#FFF9EF] ${
              isEnglish ? 'tracking-[0.18em] uppercase' : ''
            }`}
            style={{ fontFamily: 'var(--font-poppins)' }}
          >
            <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">{t.admin.backToInvitation}</span>
          </Link>

          <LanguageToggle variant="dark" />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p
              className={`text-xs font-medium text-[#8B1728] ${
                isEnglish ? 'tracking-[0.24em] uppercase' : ''
              }`}
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              {t.admin.kicker}
            </p>
            <h1
              className="mt-2 text-3xl font-medium text-[#641D2B] sm:text-4xl"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              {t.admin.heading}
            </h1>
            <p
              className="mt-1 text-sm text-[#6E4A50]"
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              {t.admin.storageHint}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={refreshRsvps}
              className={`inline-flex items-center gap-2 border border-[#C5A15A] bg-[#FFF9EF] px-4 py-2.5 text-xs font-medium text-[#641D2B] transition-colors hover:bg-[#F6ECDA] ${
                isEnglish ? 'tracking-[0.16em] uppercase' : ''
              }`}
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.admin.refresh}</span>
            </button>

            <button
              type="button"
              disabled={records.length === 0}
              onClick={() => exportRsvpsToCsv(records)}
              className={`inline-flex items-center gap-2 border border-[#641D2B] bg-[#641D2B] px-4 py-2.5 text-xs font-medium text-[#FFF9EF] transition-colors hover:bg-[#8B1728] disabled:cursor-not-allowed disabled:opacity-50 ${
                isEnglish ? 'tracking-[0.16em] uppercase' : ''
              }`}
              style={{ fontFamily: 'var(--font-poppins)' }}
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.admin.exportCsv}</span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { label: t.admin.totalResponses, value: records.length },
            { label: t.admin.totalGuests, value: totalGuests },
            { label: t.admin.weddingYes, value: weddingYes },
            { label: t.admin.receptionYes, value: receptionYes },
          ].map((stat) => (
            <div key={stat.label} className="border border-[#C5A15A]/50 bg-[#FFF9EF] px-5 py-5">
              <p
                className={`text-[11px] font-medium text-[#9B7A37] ${
                  isEnglish ? 'tracking-[0.16em] uppercase' : ''
                }`}
                style={{ fontFamily: 'var(--font-poppins)' }}
              >
                {stat.label}
              </p>
              <p
                className="mt-2 text-3xl font-semibold text-[#641D2B] tabular-nums"
                style={{ fontFamily: 'var(--font-cinzel)' }}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <section className="mt-10 border border-[#C5A15A]/55 bg-[#FFF9EF]">
          <div className="border-b border-[#C5A15A]/35 px-6 py-4">
            <h2
              className="text-lg font-medium text-[#641D2B]"
              style={{ fontFamily: 'var(--font-playfair)' }}
            >
              {t.admin.guestResponses}
            </h2>
          </div>

          {records.length === 0 ? (
            <div
              className="px-6 py-16 text-center text-base text-[#6E4A50]"
              style={{ fontFamily: 'var(--font-cormorant)' }}
            >
              {t.admin.emptyState}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                <thead
                  className={`border-b border-[#C5A15A]/40 bg-[#F6ECDA] text-[11px] font-medium text-[#641D2B] ${
                    isEnglish ? 'tracking-[0.16em] uppercase' : ''
                  }`}
                  style={{ fontFamily: 'var(--font-poppins)' }}
                >
                  <tr>
                    <th className="px-5 py-3.5">{t.admin.colName}</th>
                    <th className="px-5 py-3.5">{t.admin.colMobile}</th>
                    <th className="px-5 py-3.5 text-center">{t.admin.colGuests}</th>
                    <th className="px-5 py-3.5 text-center">{t.admin.colWedding}</th>
                    <th className="px-5 py-3.5 text-center">{t.admin.colReception}</th>
                    <th className="px-5 py-3.5">{t.admin.colMessage}</th>
                    <th className="px-5 py-3.5 text-right">{t.admin.colAction}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#C5A15A]/25">
                  {records.map((record) => (
                    <tr key={record.id} className="hover:bg-[#FFFDF8]">
                      <td className="px-5 py-3.5 font-medium text-[#2A1419]">
                        {record.guest_name}
                      </td>
                      <td className="px-5 py-3.5 tabular-nums text-[#4A252C]">
                        {record.mobile_number}
                      </td>
                      <td className="px-5 py-3.5 text-center tabular-nums">
                        {record.guest_count}
                      </td>
                      <td className="px-5 py-3.5 text-center">
                        {record.attending_wedding ? t.rsvp.yes : t.rsvp.no}
                      </td>
                      <td className="px-5 py-3.5 text-center">
                        {record.attending_reception ? t.rsvp.yes : t.rsvp.no}
                      </td>
                      <td className="max-w-xs truncate px-5 py-3.5 text-[#4A252C]">
                        {record.personal_message || '—'}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => handleDelete(record.id)}
                          aria-label={`${t.admin.deleteLabel} ${record.guest_name}`}
                          className="inline-flex items-center gap-1 border border-[#8B1728]/35 px-2.5 py-1 text-xs text-[#8B1728] transition-colors hover:bg-[#8B1728] hover:text-[#FFF9EF]"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <LotusDivider tone="maroon" className="my-12" />

        <section>
          <h2
            className="text-2xl font-medium text-[#641D2B]"
            style={{ fontFamily: 'var(--font-playfair)' }}
          >
            {t.admin.configuredEvents}
          </h2>
          <p
            className="mt-1 text-base text-[#4A252C]"
            style={{ fontFamily: 'var(--font-cormorant)' }}
          >
            {t.admin.configNote}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {weddingData.events.map((ev) => {
              const localized = t.events.items[ev.id];
              return (
                <div key={ev.id} className="border border-[#C5A15A]/45 bg-[#FFF9EF] p-5">
                  <p
                    className={`text-[11px] font-medium text-[#9B7A37] ${
                      isEnglish ? 'tracking-[0.2em] uppercase' : ''
                    }`}
                    style={{ fontFamily: 'var(--font-poppins)' }}
                  >
                    {localized.date}
                  </p>
                  <h3
                    className="mt-1 text-xl font-medium text-[#641D2B]"
                    style={{ fontFamily: 'var(--font-playfair)' }}
                  >
                    {localized.title}
                  </h3>
                  <div className="mt-2 space-y-1 text-sm text-[#4A252C]">
                    {localized.venues.map((v, idx) => (
                      <p key={idx}>
                        <strong>{v.label}:</strong> {v.lines.join(' ')}
                      </p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
