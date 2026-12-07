import React, { useEffect, useState } from 'react';
import { Wind, Sun, Play, Pause, RotateCcw } from 'lucide-react';
import SectionHeader from '../components/common/SectionHeader.jsx';
import { contentService } from '../services/contentService.js';
import { useTranslation } from '../i18n/index.js';

const ASHTANGA_LIMBS = [
  { num: '1. Yama', desc: 'Ahimsa (non-harm), Satya (truthfulness), Asteya, Brahmacharya, Aparigraha.' },
  { num: '2. Niyama', desc: 'Shaucha (purity), Santosha (contentment), Tapas, Svadhyaya, Ishvara Pranidhana.' },
  { num: '3. Asana', desc: 'Sthira-sukham asanam — steady, poised seated posture for unbroken contemplation.' },
  { num: '4. Pranayama', desc: 'Conscious regulation of Prana & Apana through Puraka, Kumbhaka, and Rechaka.' },
  { num: '5. Pratyahara', desc: 'Graceful withdrawal of sensory currents inward toward the luminous mind.' },
  { num: '6. Dharana', desc: 'Single-pointed concentration upon Hridaya-akasha, Ajna, or Ishta-murti.' },
  { num: '7. Dhyana', desc: 'Unbroken flow of awareness like a steady stream of poured oil (Taila-dhara-vat).' },
  { num: '8. Samadhi', desc: 'Complete absorption where the meditator shines in pure Swarupa.' },
];

export default function YogaMeditationPage() {
  const { l } = useTranslation();
  const [articles, setArticles] = useState([]);
  const [secondsLeft, setSecondsLeft] = useState(600); // 10 min Dhyana timer
  const [running, setRunning] = useState(false);

  useEffect(() => {
    contentService
      .getArticles({ moduleType: 'yoga_meditation' })
      .then((res) => setArticles(res.data || []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <SectionHeader
        eyebrow="Yogash Chitta-Vritti-Nirodhah"
        title="Yoga, Pranayama & Upanishadic Meditation"
        subtitle="Classical eight-limbed Patanjala Yoga, Nadi Shodhana breath guidance, and a silent Dhyana timer."
      />

      {/* Dhyana Timer Card */}
      <div className="sacred-manuscript-card sacred-double-border mb-12 flex flex-col items-center justify-between gap-6 rounded-3xl p-8 sm:flex-row">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-saffron-600">
            <Wind className="h-4 w-4" /> Guided Sandhya Dhyana Practice
          </span>
          <h3 className="mt-2 font-sacred text-3xl font-bold text-maroon-900">
            10-Minute Silent So’ham & Pranayama Timer
          </h3>
          <p className="mt-1 max-w-xl text-sm text-earth-600">
            Inhale gently for 4 counts mentally contemplating <em>“So”</em>, pause serenely for 4
            counts, and exhale for 6 counts contemplating <em>“Ham”</em>.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="rounded-2xl border border-gold-500/50 bg-maroon-950 px-6 py-3 font-sacred text-3xl font-bold text-gold-400">
            {mins}:{secs}
          </div>
          <button
            type="button"
            onClick={() => setRunning(!running)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-maroon-800 px-4 py-3 text-xs font-semibold text-ivory-50 hover:bg-saffron-600 cursor-pointer"
          >
            {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            {running ? 'Pause' : 'Start Dhyana'}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(600);
            }}
            className="rounded-xl border border-gold-500/40 p-3 text-earth-600 hover:text-maroon-900 cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 8 Limbs */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {ASHTANGA_LIMBS.map((limb) => (
          <div key={limb.num} className="sacred-manuscript-card rounded-2xl p-5">
            <Sun className="h-4 w-4 text-saffron-600" />
            <h4 className="mt-2 font-sacred text-xl font-bold text-maroon-900">{limb.num}</h4>
            <p className="mt-1.5 text-xs leading-relaxed text-earth-600">{limb.desc}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 space-y-6">
        {articles.map((art) => (
          <article key={art._id || art.slug} className="sacred-manuscript-card rounded-2xl p-7">
            <h3 className="font-sacred text-2xl font-bold text-maroon-900">{l(art.title)}</h3>
            <p className="mt-3 text-sm leading-relaxed text-earth-800">{l(art.body)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
