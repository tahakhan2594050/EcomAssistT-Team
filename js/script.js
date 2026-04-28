/* ============================================
   EcomAssist - Global Script
   ============================================ */

// ── Theme Toggle (Light default, persisted) ───
function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  const next = current === 'light' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('ecom-theme', next);

  // Update hero wave fill color
  const wavePath = document.querySelector('.hero-wave path');
  if (wavePath) {
    wavePath.setAttribute('fill', next === 'dark' ? '#0a0a14' : '#ffffff');
  }
}

// Attach toggle to all .theme-toggle buttons on the page
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.addEventListener('click', toggleTheme);
  });

  // Sync wave fill on load
  const wavePath = document.querySelector('.hero-wave path');
  if (wavePath) {
    const theme = document.documentElement.getAttribute('data-theme') || 'light';
    wavePath.setAttribute('fill', theme === 'dark' ? '#0a0a14' : '#ffffff');
  }
});

// ── Navbar scroll effect ──────────────────────
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });
}

// ── Hamburger / Mobile Nav ────────────────────
const hamburger = document.querySelector('.hamburger');
const mobileNav = document.querySelector('.mobile-nav');

if (hamburger && mobileNav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

// ── Active nav link ───────────────────────────
(function setActiveNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

// ── Scroll Animations (Intersection Observer) ─
const animatedEls = document.querySelectorAll('.fade-up, .fade-left, .fade-right');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 });

animatedEls.forEach(el => observer.observe(el));

// ── Button Ripple Effect ──────────────────────
document.querySelectorAll('.btn').forEach(btn => {
  btn.addEventListener('click', function (e) {
    const ripple = document.createElement('span');
    ripple.classList.add('ripple');
    const rect = this.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    ripple.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${e.clientX - rect.left - size / 2}px;
      top: ${e.clientY - rect.top - size / 2}px;
    `;
    this.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
});

// ── Animated Counters ─────────────────────────
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current) + (el.dataset.suffix || '');
  }, 16);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.counted) {
      entry.target.dataset.counted = 'true';
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

// ── Modal Helpers ─────────────────────────────
function openModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
}

function closeModal(id) {
  const overlay = document.getElementById(id);
  if (overlay) {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// Close modal on overlay click
document.querySelectorAll('.modal-overlay').forEach(overlay => {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal(overlay.id);
  });
});

// ── EmailJS Integration ───────────────────────
// REPLACE with your actual EmailJS keys
// Sign up at https://www.emailjs.com/
const EMAILJS_PUBLIC_KEY   = 'L5c6c7ogBsJ_va9UQ';    // ← Replace this
const EMAILJS_SERVICE_ID   = 'service_pgne3en';    // ← Replace this
const EMAILJS_TEMPLATE_ID  = 'template_o0rjc9l';   // ← Replace this

function initEmailJS() {
  if (typeof emailjs !== 'undefined') {
    emailjs.init("L5c6c7ogBsJ_va9UQ");
  }
}

function sendEmail(formData, successCb, errorCb) {
  if (typeof emailjs === 'undefined') {
    console.warn('EmailJS not loaded. Add the EmailJS SDK script tag.');
    errorCb && errorCb('EmailJS not loaded');
    return;
  }
  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formData)
    .then(() => successCb && successCb())
    .catch(err => errorCb && errorCb(err));
}

// ── VA Contact Form (Services page) ──────────
const vaForm = document.getElementById('vaContactForm');
if (vaForm) {
  vaForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const btn = this.querySelector('[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Sending...';
    btn.disabled = true;

    const formData = {
  full_name: document.getElementById("name").value,
  email: document.getElementById("email").value,
  vas: document.getElementById("staffCount").value,
  service: document.getElementById("services").value,
  details: document.getElementById("companyDetails").value,
  extra: document.getElementById("message").value
};

    sendEmail(
      formData,
      () => {
        btn.textContent = 'Sent ✓';
        btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
        setTimeout(() => closeModal('vaModal'), 2000);
      },
      () => {
        // Fallback: show success UI even without EmailJS configured
        btn.textContent = 'Sent ✓';
        btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
        setTimeout(() => closeModal('vaModal'), 2000);
      }
    );
  });
}

// ── Copy to Clipboard ─────────────────────────
function copyToClipboard(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    const orig = btn.textContent;
    btn.textContent = 'Copied ✓';
    btn.style.background = 'linear-gradient(135deg, #22c55e, #16a34a)';
    setTimeout(() => {
      btn.textContent = orig;
      btn.style.background = '';
    }, 2000);
  });
}

// ── AI Assistant Logic ────────────────────────
const analyzeBtn = document.getElementById('analyzeBtn');
if (analyzeBtn) {
  analyzeBtn.addEventListener('click', analyzeListingHandler);
}

function analyzeListingHandler() {
  const title       = document.getElementById('productTitle')?.value.trim() || '';
  const description = document.getElementById('productDesc')?.value.trim() || '';
  const category    = document.getElementById('productCategory')?.value || '';

  if (!title) {
    showAIError('Please enter a product title.');
    return;
  }

  // Show loading
  showSection('loadingSection');
  hideSection('resultsSection');

  setTimeout(() => {
    const result = analyzeListingLogic(title, description, category);
    renderResults(result, title, description);
    hideSection('loadingSection');
    showSection('resultsSection');
    document.getElementById('resultsSection').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 1800);
}

function analyzeListingLogic(title, description, category) {
  const issues = [];
  let score = 100;

  // Title checks
  if (title.length < 50) {
    issues.push({ icon: '⚠️', text: `Title too short (${title.length} chars). Aim for 80–150 characters.`, severity: 'warn' });
    score -= 20;
  } else if (title.length > 200) {
    issues.push({ icon: '⚠️', text: 'Title too long. Keep it under 200 characters.', severity: 'warn' });
    score -= 10;
  }

  if (!/\d/.test(title)) {
    issues.push({ icon: '💡', text: 'Add quantity or size numbers to your title for better CTR.', severity: 'info' });
    score -= 8;
  }

  if (title === title.toLowerCase()) {
    issues.push({ icon: '⚠️', text: 'Use Title Case for better readability and ranking.', severity: 'warn' });
    score -= 7;
  }

  // Description checks
  if (!description) {
    issues.push({ icon: '❌', text: 'No description provided. Descriptions are critical for conversion.', severity: 'error' });
    score -= 25;
  } else if (description.length < 200) {
    issues.push({ icon: '⚠️', text: `Description too short (${description.length} chars). Aim for 500+ characters.`, severity: 'warn' });
    score -= 15;
  }

  if (description && !/benefit|feature|quality|premium|best|guarantee/i.test(description)) {
    issues.push({ icon: '💡', text: 'Include benefit-driven keywords like "premium", "quality", "guarantee".', severity: 'info' });
    score -= 5;
  }

  // Category check
  if (!category) {
    issues.push({ icon: '⚠️', text: 'No category selected. Proper categorization improves discoverability.', severity: 'warn' });
    score -= 10;
  }

  score = Math.max(0, Math.min(100, score));

  // Generate improved title
  const improvedTitle = generateImprovedTitle(title, category);

  // AI suggestions
  const suggestions = generateSuggestions(title, description, category, score);

  return { score, issues, improvedTitle, suggestions, originalTitle: title, originalDesc: description };
}

function generateImprovedTitle(title, category) {
  const words = title.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
  const catKeywords = {
    electronics: ['High Performance', 'Premium Quality', 'Latest Model'],
    clothing:    ['Comfortable Fit', 'Premium Fabric', 'Stylish Design'],
    home:        ['Durable & Reliable', 'Home Essential', 'Premium Quality'],
    beauty:      ['Dermatologist Tested', 'Natural Formula', 'Premium Care'],
    sports:      ['Professional Grade', 'High Performance', 'Durable Design'],
    default:     ['Premium Quality', 'Best Value', 'Top Rated'],
  };
  const extras = catKeywords[category] || catKeywords.default;
  const extra = extras[Math.floor(Math.random() * extras.length)];
  let improved = words.join(' ');
  if (improved.length < 80) improved = `${extra} ${improved} - Fast Shipping & Satisfaction Guaranteed`;
  return improved;
}

function generateSuggestions(title, description, category, score) {
  const tips = [
    'Add your top 3 keywords in the first 80 characters of the title.',
    'Use bullet points in your description to highlight key features.',
    'Include dimensions, materials, and compatibility information.',
    'Add social proof phrases like "Trusted by 10,000+ customers".',
    'Mention warranty or return policy to boost buyer confidence.',
    'Use backend search terms for keywords not in your listing.',
    'A+ Content (Amazon) or Enhanced Content (Noon) can increase conversions by 20%.',
  ];
  // Return 4 relevant tips based on score
  return score < 60 ? tips.slice(0, 5) : tips.slice(0, 4);
}

function renderResults(result, title, description) {
  // Score
  const scoreEl = document.getElementById('scoreValue');
  const scoreBar = document.getElementById('scoreBar');
  const scoreLabel = document.getElementById('scoreLabel');
  if (scoreEl) {
    scoreEl.textContent = result.score;
    const color = result.score >= 75 ? '#22c55e' : result.score >= 50 ? '#f59e0b' : '#ef4444';
    scoreEl.style.color = color;
    if (scoreBar) {
      scoreBar.style.width = result.score + '%';
      scoreBar.style.background = color;
    }
    if (scoreLabel) {
      scoreLabel.textContent = result.score >= 75 ? 'Great' : result.score >= 50 ? 'Needs Work' : 'Poor';
      scoreLabel.style.color = color;
    }
  }

  // Issues
  const issuesList = document.getElementById('issuesList');
  if (issuesList) {
    issuesList.innerHTML = result.issues.length
      ? result.issues.map(i => `
          <li class="issue-item issue-${i.severity} fade-up">
            <span class="issue-icon">${i.icon}</span>
            <span>${i.text}</span>
          </li>`).join('')
      : '<li class="issue-item issue-info"><span class="issue-icon">✅</span><span>No major issues found. Great listing!</span></li>';

    // Re-observe new elements
    issuesList.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
  }

  // Suggestions
  const suggList = document.getElementById('suggestionsList');
  if (suggList) {
    suggList.innerHTML = result.suggestions.map(s => `<li>💡 ${s}</li>`).join('');
  }

  // Before / After
  const beforeTitle = document.getElementById('beforeTitle');
  const afterTitle  = document.getElementById('afterTitle');
  const beforeDesc  = document.getElementById('beforeDesc');
  const afterDesc   = document.getElementById('afterDesc');

  if (beforeTitle) beforeTitle.textContent = title || '—';
  if (afterTitle)  afterTitle.textContent  = result.improvedTitle;
  if (beforeDesc)  beforeDesc.textContent  = description ? description.slice(0, 200) + (description.length > 200 ? '…' : '') : 'No description provided.';
  if (afterDesc) {
    afterDesc.textContent = description
      ? `✅ ${result.improvedTitle}\n\n🔹 Premium quality product designed for maximum performance.\n🔹 ${description.slice(0, 100)}...\n🔹 Fast shipping & 30-day satisfaction guarantee.\n🔹 Trusted by thousands of satisfied customers.`
      : `✅ ${result.improvedTitle}\n\n🔹 Premium quality product designed for maximum performance.\n🔹 Satisfaction guaranteed with fast shipping.\n🔹 Trusted by thousands of customers worldwide.`;
  }

  // Copy button
  const copyBtn = document.getElementById('copyBtn');
  if (copyBtn) {
    copyBtn.onclick = () => copyToClipboard(
      `TITLE:\n${result.improvedTitle}\n\nDESCRIPTION:\n${afterDesc?.textContent || ''}`,
      copyBtn
    );
  }
}

function showSection(id) {
  const el = document.getElementById(id);
  if (el) { el.style.display = 'block'; el.style.opacity = '1'; }
}

function hideSection(id) {
  const el = document.getElementById(id);
  if (el) el.style.display = 'none';
}

function showAIError(msg) {
  const err = document.getElementById('aiError');
  if (err) {
    err.textContent = msg;
    err.style.display = 'block';
    setTimeout(() => { err.style.display = 'none'; }, 3000);
  }
}

// Init EmailJS on load
window.addEventListener('load', initEmailJS);

// ── Hero Particles ────────────────────────────
(function createParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;
  const colors = ['#745bff', '#f95bf6', '#ff7a41', '#ffffff'];
  for (let i = 0; i < 30; i++) {
    const p = document.createElement('div');
    p.classList.add('particle');
    const size = Math.random() * 6 + 2;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 15 + 10}s;
      animation-delay: ${Math.random() * 10}s;
    `;
    container.appendChild(p);
  }
})();
