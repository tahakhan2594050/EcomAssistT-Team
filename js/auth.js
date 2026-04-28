/* ============================================
   EcomAssist - Auth (Login / Register) Logic
   Uses Firebase Authentication (client SDK)
   ============================================ */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js';
import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from 'https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js';

const firebaseConfig = {
  apiKey:            'AIzaSyCVVLRHPaUei4-8I2rhouG-GO3p2ffRW3c',
  authDomain:        'ecomassist-843e3.firebaseapp.com',
  projectId:         'ecomassist-843e3',
  storageBucket:     'ecomassist-843e3.firebasestorage.app',
  messagingSenderId: '545386740393',
  appId:             '1:545386740393:web:f7e858f649e9f710e0c7b8',
};

const app  = initializeApp(firebaseConfig);
const auth = getAuth(app);

/* ── Tab switching ─────────────────────────── */
document.querySelectorAll('.auth-tab').forEach(tab => {
  tab.addEventListener('click', () => switchTab(tab.dataset.tab));
});

document.querySelectorAll('.switch-tab').forEach(btn => {
  btn.addEventListener('click', () => switchTab(btn.dataset.target));
});

function switchTab(name) {
  document.querySelectorAll('.auth-tab').forEach(t =>
    t.classList.toggle('active', t.dataset.tab === name));
  document.getElementById('loginForm').style.display    = name === 'login'    ? 'flex' : 'none';
  document.getElementById('registerForm').style.display = name === 'register' ? 'flex' : 'none';
}

/* ── Password visibility toggle ─────────────── */
document.querySelectorAll('.toggle-pw').forEach(btn => {
  btn.addEventListener('click', () => {
    const input = btn.previousElementSibling;
    input.type = input.type === 'password' ? 'text' : 'password';
    btn.textContent = input.type === 'password' ? '👁️' : '🙈';
  });
});

/* ── Helpers ─────────────────────────────────── */
function showMsg(id, text, type) {
  const el = document.getElementById(id);
  el.textContent = text;
  el.className = `auth-msg ${type}`;
  el.style.display = 'block';
}

function setLoading(form, loading) {
  const btn    = form.querySelector('.auth-submit');
  const text   = btn.querySelector('.btn-text');
  const loader = btn.querySelector('.btn-loader');
  btn.disabled         = loading;
  text.style.display   = loading ? 'none'   : 'inline';
  loader.style.display = loading ? 'inline' : 'none';
}

function firebaseError(code) {
  const map = {
    'auth/email-already-in-use':   'Email already registered.',
    'auth/invalid-email':          'Invalid email address.',
    'auth/weak-password':          'Password must be at least 6 characters.',
    'auth/user-not-found':         'Invalid email or password.',
    'auth/wrong-password':         'Invalid email or password.',
    'auth/invalid-credential':     'Invalid email or password.',
    'auth/too-many-requests':      'Too many attempts. Please try again later.',
    'auth/network-request-failed': 'Network error. Check your connection.',
  };
  return map[code] || 'Something went wrong. Please try again.';
}

/* ── LOGIN ───────────────────────────────────── */
document.getElementById('loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  setLoading(form, true);

  const email    = document.getElementById('loginEmail').value.trim();
  const password = document.getElementById('loginPassword').value;

  try {
    const { user } = await signInWithEmailAndPassword(auth, email, password);
    const token = await user.getIdToken();

    localStorage.setItem('ecom-token', token);
    localStorage.setItem('ecom-user', JSON.stringify({
      uid:   user.uid,
      name:  user.displayName || email.split('@')[0],
      email: user.email,
    }));

    showMsg('loginMsg', '✅ Login successful! Redirecting...', 'success');
    const redirect = sessionStorage.getItem('ecom-redirect') || '../pages/ai-assistant.html';
    sessionStorage.removeItem('ecom-redirect');
    setTimeout(() => window.location.href = redirect, 1000);
  } catch (err) {
    showMsg('loginMsg', firebaseError(err.code), 'error');
  } finally {
    setLoading(form, false);
  }
});

/* ── REGISTER ────────────────────────────────── */
document.getElementById('registerForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const form = e.target;
  setLoading(form, true);

  const name     = document.getElementById('regName').value.trim();
  const email    = document.getElementById('regEmail').value.trim();
  const password = document.getElementById('regPassword').value;

  if (password.length < 8) {
    showMsg('registerMsg', 'Password must be at least 8 characters.', 'error');
    setLoading(form, false);
    return;
  }

  try {
    const { user } = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(user, { displayName: name });

    showMsg('registerMsg', '✅ Account created! Switching to login...', 'success');
    setTimeout(() => switchTab('login'), 1500);
  } catch (err) {
    showMsg('registerMsg', firebaseError(err.code), 'error');
  } finally {
    setLoading(form, false);
  }
});
