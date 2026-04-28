const express = require('express');
const cors    = require('cors');
const dotenv  = require('dotenv');
const admin   = require('firebase-admin');

dotenv.config();

// Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert({
    projectId:   process.env.FIREBASE_PROJECT_ID,
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
    privateKey:  process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
  }),
});

const app = express();
app.use(cors({ origin: '*' }));
app.use(express.json());

// Middleware to verify Firebase ID token
async function verifyToken(req, res, next) {
  const token = req.headers.authorization?.split('Bearer ')[1];
  if (!token) return res.status(401).json({ message: 'No token provided.' });
  try {
    req.user = await admin.auth().verifyIdToken(token);
    next();
  } catch {
    res.status(401).json({ message: 'Invalid or expired token.' });
  }
}

// Protected route example — returns the authenticated user's info
app.get('/api/me', verifyToken, (req, res) => {
  res.json({ uid: req.user.uid, email: req.user.email, name: req.user.name });
});

app.get('/', (req, res) => res.json({ message: 'EcomAssist API running (Firebase)' }));

app.listen(process.env.PORT || 5000, () =>
  console.log(`🚀 Server running on port ${process.env.PORT || 5000}`)
);
