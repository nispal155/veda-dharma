import React, { useEffect, useState } from 'react';
import { ShieldAlert, Compass, Sparkles } from 'lucide-react';
import SectionHeader from '../components/common/SectionHeader.jsx';
import MandalaDivider from '../components/common/MandalaDivider.jsx';
import { contentService } from '../services/contentService.js';
import { useTranslation } from '../i18n/index.js';

const AGAMA_STREAMS = [
  {
    name: 'Shaiva Agamas (28 Siddhanta & Kashmir Trika)',
    focus: 'Pati-Pashu-Pasha metaphysics, Shiva Linga Prana-Pratishtha, Kamika & Karana temple liturgy, and Pratyabhijna consciousness philosophy.',
  },
  {
    name: 'Vaishnava Agamas (Pancharatra & Vaikhanasa)',
    focus: 'Chatur-Vyuha theology (Vasudeva, Sankarshana, Pradyumna, Aniruddha), temple Shilpa Shastra, and Sattvic Bhagavata archana.',
  },
  {
    name: 'Shakta Tantras & Sri Vidya',
    focus: 'Divine Mother as Chit-Shakti, sacred geometry of Sri Chakra Yantra, Mantra-Matrika science, and inward Kundalini-Dhyana.',
  },
];

export default function TantraAgamaPage() {
  const { l } = useTranslation();
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    contentService
      .getArticles({ moduleType: 'tantra_agama' })
      .then((res) => setArticles(res.data || []))
      .catch(() => {});
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Nigama-Agama Samarasya"
        title="Tantra & Agama Traditions"
        subtitle="A scholarly, ethical, and lineage-faithful presentation of Shaiva, Vaishnava, and Shakta Agama literature, sacred geometry, and temple science."
      />

      {/* Responsible Study Charter */}
      <div className="mb-10 flex items-start gap-4 rounded-2xl border border-gold-500/50 bg-maroon-950 p-6 text-ivory-100">
        <ShieldAlert className="mt-1 h-6 w-6 shrink-0 text-gold-400" />
        <div>
          <h3 className="font-sacred text-xl font-bold text-gold-400">
            Maryada & Responsible Study Notice
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-ivory-200/85">
            Veda Dharma presents Agama and Tantra strictly in accordance with classical{' '}
            <em>Chatushpada</em> scholarship (Jnana, Yoga, Kriya, Charya). Advanced Bija-mantras
            and Diksha-specific sadhanas require personal initiation from a qualified Acharya and
            are never commercialized or sensationalized on this platform.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {AGAMA_STREAMS.map((stream) => (
          <div key={stream.name} className="sacred-manuscript-card rounded-2xl p-6">
            <Compass className="h-6 w-6 text-saffron-600" />
            <h3 className="mt-3 font-sacred text-2xl font-bold text-maroon-900">
              {stream.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-earth-600">{stream.focus}</p>
          </div>
        ))}
      </div>

      <MandalaDivider symbol="ह्रीं" />

      {articles.map((art) => (
        <article key={art._id || art.slug} className="sacred-manuscript-card rounded-2xl p-8">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-saffron-600">
            <Sparkles className="h-3.5 w-3.5" /> Featured Agamic Research • {art.authorName}
          </span>
          <h3 className="mt-2 font-sacred text-3xl font-bold text-maroon-900">{l(art.title)}</h3>
          <p className="mt-4 text-base leading-relaxed text-earth-800">{l(art.body)}</p>
        </article>
      ))}
    </div>
  );
}
