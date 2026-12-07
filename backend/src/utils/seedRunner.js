import mongoose from 'mongoose';
import { connectDB, isMongoConnected } from '../config/db.js';
import {
  Scripture,
  Shloka,
  Mantra,
  PujaProcedure,
  CalendarEvent,
  PanditProfile,
  Article,
} from '../models/index.js';
import {
  SEED_SCRIPTURES,
  SEED_SHLOKAS,
  SEED_MANTRAS,
  SEED_PUJAS,
  SEED_CALENDAR_EVENTS,
  SEED_PANDITS,
  SEED_ARTICLES,
} from './seedData.js';

const stripCustomId = ({ _id, user, ...rest }) => rest;

const runSeed = async () => {
  await connectDB();
  if (!isMongoConnected()) {
    console.log(
      '[Seed] MONGODB_URI is not set or unreachable. The backend automatically serves SEED_* data in memory until MONGODB_URI is configured.'
    );
    process.exit(0);
  }

  for (const item of SEED_SCRIPTURES) {
    await Scripture.findOneAndUpdate({ slug: item.slug }, stripCustomId(item), {
      upsert: true,
      new: true,
    });
  }
  for (const item of SEED_SHLOKAS) {
    await Shloka.findOneAndUpdate(
      {
        scriptureSlug: item.scriptureSlug,
        chapterNumber: item.chapterNumber,
        verseNumber: item.verseNumber,
      },
      stripCustomId(item),
      { upsert: true, new: true }
    );
  }
  for (const item of SEED_MANTRAS) {
    await Mantra.findOneAndUpdate({ slug: item.slug }, stripCustomId(item), {
      upsert: true,
      new: true,
    });
  }
  for (const item of SEED_PUJAS) {
    await PujaProcedure.findOneAndUpdate({ slug: item.slug }, stripCustomId(item), {
      upsert: true,
      new: true,
    });
  }
  for (const item of SEED_CALENDAR_EVENTS) {
    await CalendarEvent.findOneAndUpdate(
      { gregorianDate: item.gregorianDate },
      stripCustomId(item),
      { upsert: true, new: true }
    );
  }
  for (const item of SEED_PANDITS) {
    await PanditProfile.findOneAndUpdate(
      { displayName: item.displayName },
      stripCustomId(item),
      { upsert: true, new: true }
    );
  }
  for (const item of SEED_ARTICLES) {
    await Article.findOneAndUpdate({ slug: item.slug }, stripCustomId(item), {
      upsert: true,
      new: true,
    });
  }

  console.log('[Seed] Successfully seeded MongoDB Atlas collections.');
  await mongoose.disconnect();
};

runSeed().catch((err) => {
  console.error('[Seed] Error:', err);
  process.exit(1);
});
