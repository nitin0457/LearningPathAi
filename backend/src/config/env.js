import dotenv from 'dotenv';

dotenv.config();

const clientUrls = (
  process.env.CLIENT_URLS ||
  process.env.CLIENT_URL ||
  'http://localhost:5173,http://localhost:5174'
)
  .split(',')
  .map((url) => url.trim())
  .filter(Boolean);

export const env = {
  port: Number(process.env.PORT || 5000),

  mongoUri: process.env.MONGO_URI,

  jwtSecret: process.env.JWT_SECRET,

  clientUrls,

  openaiKey: process.env.OPENAI_API_KEY || '',
  openaiModel: process.env.OPENAI_MODEL || 'gpt-4o-mini',

  firebaseProjectId: process.env.FIREBASE_PROJECT_ID,
  firebaseClientEmail: process.env.FIREBASE_CLIENT_EMAIL,

  firebasePrivateKey: process.env.FIREBASE_PRIVATE_KEY
    ? process.env.FIREBASE_PRIVATE_KEY.replace(/\\n/g, '\n')
    : '',
};