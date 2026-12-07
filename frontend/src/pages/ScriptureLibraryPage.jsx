import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { BookOpen, Layers } from 'lucide-react';
import SectionHeader from '../components/common/SectionHeader.jsx';
import ShlokaCard from '../components/domain/ShlokaCard.jsx';
import { contentService } from '../services/contentService.js';
import { useTranslation } from '../i18n/index.js';

export default function ScriptureLibraryPage() {
  const { l } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const [scriptures, setScriptures] = useState([]);
  const [activeDetail, setActiveDetail] = useState(null);
  const [traditionFilter, setTraditionFilter] = useState('All');

  const selectedSlug = searchParams.get('selected') || 'bhagavad-gita';

  useEffect(() => {
    contentService.getScriptures().then((res) => {
      setScriptures(res.data || []);
    });
  }, []);

  useEffect(() => {
    if (selectedSlug) {
      contentService
        .getScriptureBySlug(selectedSlug)
        .then((res) => setActiveDetail(res.data))
        .catch(() => {});
    }
  }, [selectedSlug]);

  const traditions = ['All', 'Shruti', 'Smriti', 'Purana'];
  const filteredScriptures =
    traditionFilter === 'All'
      ? scriptures
      : scriptures.filter((s) => s.tradition === traditionFilter);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Shruti • Upanishad • Gita • Purana"
        title="Canonical Scripture Library"
        subtitle="Explore foundational Vedic texts with chapter summaries, original Sanskrit verses, padachheda, and multilingual commentaries."
      />

      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {traditions.map((tr) => (
          <button
            key={tr}
            type="button"
            onClick={() => setTraditionFilter(tr)}
            className={`rounded-full px-4 py-1.5 text-xs font-semibold transition cursor-pointer ${
              traditionFilter === tr
                ? 'bg-maroon-800 text-ivory-50'
                : 'border border-gold-500/40 bg-ivory-100 text-earth-800 hover:bg-gold-200/40'
            }`}
          >
            {tr}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left Scripture Selector */}
        <div className="space-y-3 lg:col-span-4">
          {filteredScriptures.map((scr) => {
            const isSelected = scr.slug === selectedSlug;
            return (
              <button
                key={scr.slug}
                type="button"
                onClick={() => setSearchParams({ selected: scr.slug })}
                className={`w-full rounded-2xl border p-5 text-left transition cursor-pointer ${
                  isSelected
                    ? 'border-maroon-800 bg-maroon-900 text-ivory-50 shadow-md'
                    : 'border-gold-500/35 bg-ivory-100 text-earth-800 hover:border-saffron-500'
                }`}
              >
                <div className="flex items-center justify-between text-xs">
                  <span className={isSelected ? 'text-gold-400 font-semibold' : 'text-saffron-600 font-semibold'}>
                    {scr.tradition} • {scr.classification}
                  </span>
                  <span className={isSelected ? 'text-ivory-200/80' : 'text-earth-600'}>
                    {scr.totalChapters} Ch.
                  </span>
                </div>
                <h3 className={`mt-1.5 font-sacred text-2xl font-bold ${isSelected ? 'text-ivory-50' : 'text-maroon-900'}`}>
                  {l(scr.title)}
                </h3>
                <p className={`mt-1 text-xs line-clamp-2 ${isSelected ? 'text-ivory-200/85' : 'text-earth-600'}`}>
                  {l(scr.description)}
                </p>
              </button>
            );
          })}
        </div>

        {/* Right Scripture Reader */}
        <div className="lg:col-span-8">
          {activeDetail?.scripture && (
            <div className="space-y-8">
              <div className="sacred-manuscript-card sacred-double-border rounded-2xl p-7">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-saffron-600 font-semibold uppercase">
                  <span className="inline-flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4" />
                    {activeDetail.scripture.tradition} — {activeDetail.scripture.sageCompiler}
                  </span>
                  <span>
                    {activeDetail.scripture.totalVerses.toLocaleString()} Total Verses
                  </span>
                </div>
                <h2 className="mt-2 font-sacred text-3xl font-bold text-maroon-900">
                  {l(activeDetail.scripture.title)}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-earth-800">
                  {l(activeDetail.scripture.description)}
                </p>

                {/* Chapters */}
                <div className="mt-6 border-t border-gold-500/25 pt-5">
                  <h4 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-maroon-800">
                    <Layers className="h-4 w-4" /> Key Chapters / Mandalas
                  </h4>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {activeDetail.scripture.chapters?.map((ch) => (
                      <div key={ch.number} className="rounded-xl bg-ivory-200/50 p-3.5">
                        <div className="flex justify-between text-xs font-semibold text-saffron-600">
                          <span>Adhyaya / Mandala {ch.number}</span>
                          <span>{ch.versesCount} Verses</span>
                        </div>
                        <p className="mt-1 font-sacred text-lg font-bold text-maroon-900">
                          {l(ch.title)}
                        </p>
                        <p className="mt-1 text-xs text-earth-600">{l(ch.summary)}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-5">
                <h3 className="font-sacred text-2xl font-bold text-maroon-900">
                  Featured Canonical Verses (Shlokas & Mantras)
                </h3>
                {activeDetail.shlokas?.length > 0 ? (
                  activeDetail.shlokas.map((sh) => (
                    <ShlokaCard key={sh._id} shloka={sh} />
                  ))
                ) : (
                  <p className="rounded-2xl border border-gold-500/30 bg-ivory-100 p-6 text-sm text-earth-600">
                    Additional verses for this scripture are being digitized by our Vedic Scholarly Council.
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
