import React, { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import SectionHeader from '../components/common/SectionHeader.jsx';
import MandalaDivider from '../components/common/MandalaDivider.jsx';
import { contentService } from '../services/contentService.js';
import { useTranslation } from '../i18n/index.js';

const FOUNDATIONAL_FRAMEWORKS = [
  {
    title: 'Chatur-Purushartha (Four Aims of Human Life)',
    sanskrit: 'धर्म • अर्थ • काम • मोक्ष',
    items: [
      'Dharma — Cosmic order, righteousness, ethical duty, and harmony.',
      'Artha — Noble prosperity and livelihood earned in alignment with Dharma.',
      'Kama — Aesthetic joy, family affection, and Wholesome fulfillment.',
      'Moksha — Self-realization and liberation from the cycle of ignorance.',
    ],
  },
  {
    title: 'Shad-Darshana (Six Classical Schools)',
    sanskrit: 'न्याय • वैशेषिक • साङ्ख्य • योग • मीमांसा • वेदान्त',
    items: [
      'Nyaya (Gautama) & Vaisheshika (Kanada) — Epistemology, logic & atomic cosmology.',
      'Sankhya (Kapila) & Yoga (Patanjali) — Purusha-Prakriti discernment & meditative samadhi.',
      'Purva Mimamsa (Jaimini) — Philosophy of Vedic Karma, Mantra & Dharma.',
      'Uttara Mimamsa / Vedanta (Badarayana Vyasa) — Upanishadic realization of Brahman.',
    ],
  },
  {
    title: 'Shodasha Samskara (Sixteen Sacred Rites of Passage)',
    sanskrit: 'गर्भाधानादि अन्त्येष्टिपर्यन्तं षोडश संस्काराः',
    items: [
      'Prenatal & Childhood: Garbhadhana, Pumsavana, Simantonnayana, Jatakarma, Namakarana, Annaprashana.',
      'Education & Youth: Chudakarana, Karnavedha, Vidyarambha, Upanayana, Vedarambha, Samavartana.',
      'Household &Elderhood: Vivaha (Sacred Marriage), Vanaprastha, Sannyasa, Antyeshti.',
    ],
  },
];

export default function VedicKnowledgePage() {
  const { l, t } = useTranslation();
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    contentService
      .getArticles({ moduleType: 'vedic_knowledge' })
      .then((res) => setArticles(res.data || []))
      .catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Sanatana Tattva Kosha"
        title="Vedic Knowledge & Hindu Philosophy"
        subtitle="Structured study of Shruti, Smriti, Shad-Darshanas, Purusharthas, and Samskaras."
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {FOUNDATIONAL_FRAMEWORKS.map((fw) => (
          <div key={fw.title} className="sacred-manuscript-card rounded-2xl p-6">
            <p lang="sa" className="font-devanagari text-sm font-semibold text-saffron-600">
              {fw.sanskrit}
            </p>
            <h3 className="mt-2 font-sacred text-2xl font-bold text-maroon-900">
              {fw.title}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-earth-600">
              {fw.items.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-maroon-800" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <MandalaDivider />

      <h3 className="mb-6 font-sacred text-3xl font-bold text-maroon-900">
        Scholarly Treatises
      </h3>
      <div className="space-y-6">
        {articles.map((art) => (
          <article key={art._id || art.slug} className="sacred-manuscript-card rounded-2xl p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-maroon-800/10 px-3 py-0.5 text-xs font-semibold text-maroon-800">
                {art.categoryLabel}
              </span>
              {art.isScholarVerified && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" />
                  {t('common.scholarVerified')} • {art.authorName}
                </span>
              )}
            </div>
            <h4 className="mt-3 font-sacred text-2xl font-bold text-maroon-900">
              {l(art.title)}
            </h4>
            <p className="mt-2 text-sm font-medium text-earth-600">{l(art.summary)}</p>
            <p className="mt-4 text-sm leading-relaxed text-earth-800">{l(art.body)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
