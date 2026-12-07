const CHALDEAN_VEDIC_MAP = {
  A: 1, I: 1, J: 1, Q: 1, Y: 1,
  B: 2, K: 2, R: 2,
  C: 3, G: 3, L: 3, S: 3,
  D: 4, M: 4, T: 4,
  E: 5, H: 5, N: 5, X: 5,
  U: 6, V: 6, W: 6,
  O: 7, Z: 7,
  F: 8, P: 8,
};

const GRAHA_PROFILES = {
  1: {
    graha: 'Surya (Sun)',
    sanskritTitle: 'सूर्य प्रधान (आत्मबल)',
    element: 'Agni (Fire)',
    deity: 'Surya Narayana / Sri Rama',
    mantra: 'ॐ घृणिः सूर्याय नमः',
    auspiciousDays: ['Sunday', 'Monday', 'Thursday'],
    qualities: 'Leadership, dharmic integrity, clarity of purpose, vitality, and pioneering courage.',
    sadhanaAdvice: 'Offer morning Surya Arghya at sunrise and recite Aditya Hridaya Stotra on Sundays.',
  },
  2: {
    graha: 'Chandra (Moon)',
    sanskritTitle: 'चन्द्र प्रधान (मनःशान्ति)',
    element: 'Jala (Water)',
    deity: 'Lord Someshwara Shiva & Devi Parvati',
    mantra: 'ॐ सों सोमाय नमः',
    auspiciousDays: ['Monday', 'Friday'],
    qualities: 'Empathy, serene intuition, artistic grace, nurturing devotion, and diplomatic harmony.',
    sadhanaAdvice: 'Practice Chandra Bhedana / Nadi Shodhana and meditate on Purnima evenings.',
  },
  3: {
    graha: 'Brihaspati / Guru (Jupiter)',
    sanskritTitle: 'देवगुरु बृहस्पति प्रधान (प्रज्ञा)',
    element: 'Akasha (Ether)',
    deity: 'Sri Dakshinamurti / Lord Narayana',
    mantra: 'ॐ ग्रां ग्रीं ग्रौं सः गुरवे नमः',
    auspiciousDays: ['Thursday', 'Tuesday', 'Sunday'],
    qualities: 'Scriptural wisdom, teaching excellence, ethical counsel, generosity, and spiritual expansion.',
    sadhanaAdvice: 'Engage in daily Svadhyaya of Upanishads or Gita and honor teachers on Thursdays.',
  },
  4: {
    graha: 'Rahu (North Lunar Node)',
    sanskritTitle: 'राहु प्रधान (नवप्रवर्तन)',
    element: 'Vayu (Air)',
    deity: 'Maa Durga / Bhairava',
    mantra: 'ॐ दुं दुर्गायै नमः',
    auspiciousDays: ['Saturday', 'Sunday', 'Wednesday'],
    qualities: 'Structured execution, unconventional insight, reformative vision, and disciplined resilience.',
    sadhanaAdvice: 'Maintain regular dinacharya (daily routine) and recite Sri Durga Kavacha.',
  },
  5: {
    graha: 'Budha (Mercury)',
    sanskritTitle: 'बुध प्रधान (वाक्पटुता एवं विवेक)',
    element: 'Prithvi (Earth)',
    deity: 'Lord Maha Vishnu',
    mantra: 'ॐ नमो भगवते वासुदेवाय',
    auspiciousDays: ['Wednesday', 'Friday'],
    qualities: 'Analytical agility, eloquent communication, adaptability, commerce, and mantra mastery.',
    sadhanaAdvice: 'Recite Sri Vishnu Sahasranama on Wednesdays and practice mindful Mauna (silence).',
  },
  6: {
    graha: 'Shukra (Venus)',
    sanskritTitle: 'शुक्र प्रधान (सौन्दर्य एवं भक्ति)',
    element: 'Jala (Water)',
    deity: 'Mahalakshmi',
    mantra: 'ॐ श्रीं महालक्ष्म्यै नमः',
    auspiciousDays: ['Friday', 'Wednesday'],
    qualities: 'Sacred aesthetics, harmonious family life, compassion, music/chandas affinity, and grace.',
    sadhanaAdvice: 'Recite Sri Suktam on Fridays and cultivate seva toward sacred arts and temples.',
  },
  7: {
    graha: 'Ketu (South Lunar Node)',
    sanskritTitle: 'केतु प्रधान (अन्तर्मुखी वैराग्य एवं बोध)',
    element: 'Agni-Akasha',
    deity: 'Sri Maha Ganapati / Matsya',
    mantra: 'ॐ गं गणपतये नमः',
    auspiciousDays: ['Monday', 'Sunday', 'Thursday'],
    qualities: 'Contemplative depth, mystical research, non-attachment, intuition, and moksha orientation.',
    sadhanaAdvice: 'Dedicate 20 minutes daily to silent Dhyana and Ganapati Atharvashirsha.',
  },
  8: {
    graha: 'Shani (Saturn)',
    sanskritTitle: 'शनि प्रधान (कर्मनिष्ठा एवं न्याय)',
    element: 'Vayu (Air)',
    deity: 'Sri Hanuman / Kurma Narayana',
    mantra: 'ॐ प्रां प्रीं प्रौं सः शनैश्चराय नमः',
    auspiciousDays: ['Saturday', 'Wednesday', 'Friday'],
    qualities: 'Enduring patience, karmic justice, deep tapasya, organizational mastery, and service to the humble.',
    sadhanaAdvice: 'Recite Hanuman Chalisa on Saturdays and practice selfless Seva to elders and the needy.',
  },
  9: {
    graha: 'Mangala (Mars)',
    sanskritTitle: 'मङ्गल प्रधान (तेज एवं धर्मरक्षा)',
    element: 'Agni (Fire)',
    deity: 'Sri Subrahmanya (Kartikeya) / Sri Hanuman',
    mantra: 'ॐ क्रां क्रीं क्रौं सः भौमाय नमः',
    auspiciousDays: ['Tuesday', 'Thursday', 'Sunday'],
    qualities: 'Dharmic valor, decisive energy, protective leadership, yogic tapas, and noble generosity.',
    sadhanaAdvice: 'Channel abundant prana through Surya Namaskara and Subrahmanya / Hanuman stotras.',
  },
};

const reduceToSingleDigit = (num) => {
  let current = Math.abs(Number(num)) || 1;
  while (current > 9) {
    current = String(current)
      .split('')
      .reduce((acc, digit) => acc + Number(digit), 0);
  }
  return current === 0 ? 1 : current;
};

export const calculateVedicNumerology = ({ fullName, dateOfBirth }) => {
  const [yearStr, monthStr, dayStr] = dateOfBirth.split('-');
  const dayNum = Number(dayStr);
  const allDigits = `${yearStr}${monthStr}${dayStr}`
    .split('')
    .reduce((acc, d) => acc + Number(d), 0);

  const mulank = reduceToSingleDigit(dayNum); // Psychic / Birth Number
  const bhagyank = reduceToSingleDigit(allDigits); // Destiny / Life Path Number

  const normalizedChars = fullName.toUpperCase().replace(/[^A-Z]/g, '').split('');
  const compoundNameTotal = normalizedChars.reduce(
    (sum, ch) => sum + (CHALDEAN_VEDIC_MAP[ch] || 0),
    0
  );
  const namank = reduceToSingleDigit(compoundNameTotal || 1);

  return {
    fullName,
    dateOfBirth,
    mulank: {
      number: mulank,
      label: 'Mulank (Psychic / Janmank)',
      ...GRAHA_PROFILES[mulank],
    },
    bhagyank: {
      number: bhagyank,
      label: 'Bhagyank (Destiny / Dharma Path)',
      ...GRAHA_PROFILES[bhagyank],
    },
    namank: {
      number: namank,
      compoundNumber: compoundNameTotal,
      label: 'Namank (Name Vibration)',
      ...GRAHA_PROFILES[namank],
    },
    harmonySummary:
      mulank === bhagyank
        ? 'Strong unified alignment between inner svabhava (Mulank) and outer karmic destiny (Bhagyank).'
        : `Your inner disposition is guided by ${GRAHA_PROFILES[mulank].graha} (${mulank}), maturing into the dharmic life-mission of ${GRAHA_PROFILES[bhagyank].graha} (${bhagyank}).`,
  };
};
