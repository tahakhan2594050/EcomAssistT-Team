// EcomAssist Scripted Chatbot

const MENU = {
  main: {
    msg: "Hi there! 👋 Welcome to EcomAssist! I'm your virtual guide. What would you like to know?",
    options: [
      { label: "🤖 How to use the AI Assistant",  next: "aiAssistant" },
      { label: "👥 How to hire a Virtual Assistant", next: "hireVA" },
      { label: "📦 What services do you offer?",   next: "services" },
      { label: "💰 Pricing & Plans",               next: "pricing" },
      { label: "🛒 Amazon & Noon support",         next: "platforms" },
      { label: "🆘 I have a problem / need help",  next: "support" },
      { label: "📞 Contact EcomAssist",            next: "contact" },
    ]
  },

  aiAssistant: {
    msg: "Our AI Assistant analyzes your Amazon & Noon listings and gives you smart suggestions to boost rankings and sales. Here's how to get started:",
    options: [
      { label: "1️⃣ How do I try the AI for free?",       next: "aiFree" },
      { label: "2️⃣ What does the AI actually analyze?",  next: "aiAnalyze" },
      { label: "3️⃣ How accurate are the results?",       next: "aiAccuracy" },
      { label: "🔙 Back to main menu",                    next: "main" },
    ]
  },
  aiFree: {
    msg: "Easy! Just click 'Try AI Free' in the top navigation bar, create a free account, and paste your product listing. The AI will score it and give you instant optimization tips — no credit card needed. 🎉",
    options: [{ label: "🔙 Back", next: "aiAssistant" }, { label: "🏠 Main Menu", next: "main" }]
  },
  aiAnalyze: {
    msg: "The AI analyzes your product title, bullet points, description, keywords, and overall listing quality. It gives you a score out of 100 and highlights exactly what to improve for better visibility. 📊",
    options: [{ label: "🔙 Back", next: "aiAssistant" }, { label: "🏠 Main Menu", next: "main" }]
  },
  aiAccuracy: {
    msg: "Our AI is trained on thousands of top-performing Amazon & Noon listings. Results are highly accurate and updated regularly to match marketplace algorithm changes. ✅",
    options: [{ label: "🔙 Back", next: "aiAssistant" }, { label: "🏠 Main Menu", next: "main" }]
  },

  hireVA: {
    msg: "Our Virtual Assistants are pre-vetted e-commerce experts ready to manage your store. What would you like to know?",
    options: [
      { label: "1️⃣ What tasks can a VA handle?",       next: "vaTasks" },
      { label: "2️⃣ How do I hire a VA?",               next: "vaHowTo" },
      { label: "3️⃣ How fast can I get a VA?",          next: "vaSpeed" },
      { label: "4️⃣ Can I try before committing?",      next: "vaTrial" },
      { label: "🔙 Back to main menu",                  next: "main" },
    ]
  },
  vaTasks: {
    msg: "Our VAs handle: 📝 Product listing & optimization, 🔍 Product research, 📦 Order & inventory management, 💬 Customer support, 📣 PPC & advertising, and 📊 Account health monitoring.",
    options: [{ label: "🔙 Back", next: "hireVA" }, { label: "🏠 Main Menu", next: "main" }]
  },
  vaHowTo: {
    msg: "Simple! Go to our Services page, click 'Get Your Virtual Assistant', fill out the short form with your requirements, and our team will match you with the right VA within 24–48 hours. 🙌",
    options: [{ label: "🔙 Back", next: "hireVA" }, { label: "🏠 Main Menu", next: "main" }]
  },
  vaSpeed: {
    msg: "Most clients are matched with a VA within 24–48 hours of submitting their requirements. Onboarding is quick and smooth so you can start delegating right away. ⚡",
    options: [{ label: "🔙 Back", next: "hireVA" }, { label: "🏠 Main Menu", next: "main" }]
  },
  vaTrial: {
    msg: "Yes! We offer a trial period so you can evaluate your VA before making a long-term commitment. Contact us at ecomassist.ae@gmail.com to discuss trial options. 😊",
    options: [{ label: "🔙 Back", next: "hireVA" }, { label: "🏠 Main Menu", next: "main" }]
  },

  services: {
    msg: "EcomAssist offers two core services for Amazon & Noon sellers:",
    options: [
      { label: "🤖 AI Listing Optimizer",         next: "aiAssistant" },
      { label: "👥 Virtual Assistant Services",   next: "hireVA" },
      { label: "🛒 Platform support (Amazon/Noon)", next: "platforms" },
      { label: "🔙 Back to main menu",            next: "main" },
    ]
  },

  pricing: {
    msg: "We have flexible pricing to suit every seller — from solo entrepreneurs to growing brands. What would you like to know?",
    options: [
      { label: "1️⃣ Is the AI tool free?",          next: "pricingAI" },
      { label: "2️⃣ How much does a VA cost?",      next: "pricingVA" },
      { label: "3️⃣ Are there monthly plans?",      next: "pricingPlans" },
      { label: "🔙 Back to main menu",              next: "main" },
    ]
  },
  pricingAI: {
    msg: "Yes! The AI listing analyzer has a free tier — you can try it with no credit card required. Premium plans with advanced features are also available. 🆓",
    options: [{ label: "🔙 Back", next: "pricing" }, { label: "🏠 Main Menu", next: "main" }]
  },
  pricingVA: {
    msg: "VA pricing depends on the number of hours and tasks required. We offer competitive rates tailored to your needs. Contact us at ecomassist.ae@gmail.com for a custom quote. 💬",
    options: [{ label: "🔙 Back", next: "pricing" }, { label: "🏠 Main Menu", next: "main" }]
  },
  pricingPlans: {
    msg: "Yes, we offer monthly plans for both AI tools and VA services. This gives you consistent support without worrying about per-task billing. Reach out to us for full plan details! 📅",
    options: [{ label: "🔙 Back", next: "pricing" }, { label: "🏠 Main Menu", next: "main" }]
  },

  platforms: {
    msg: "We specialize in both Amazon and Noon marketplaces. What do you need help with?",
    options: [
      { label: "🟠 Amazon seller support",   next: "amazon" },
      { label: "🟡 Noon seller support",     next: "noon" },
      { label: "🔙 Back to main menu",       next: "main" },
    ]
  },
  amazon: {
    msg: "We support Amazon sellers with: listing optimization, keyword research, PPC management, A+ content, account health monitoring, FBA support, and full store management via our VAs. 🟠",
    options: [{ label: "🔙 Back", next: "platforms" }, { label: "🏠 Main Menu", next: "main" }]
  },
  noon: {
    msg: "We support Noon sellers with: listing creation & optimization, product research, order management, and customer support — all handled by our expert VAs. 🟡",
    options: [{ label: "🔙 Back", next: "platforms" }, { label: "🏠 Main Menu", next: "main" }]
  },

  support: {
    msg: "Sorry to hear you're facing an issue! What kind of problem are you experiencing?",
    options: [
      { label: "🔐 Can't log in / sign up",          next: "probLogin" },
      { label: "🤖 AI tool not working",             next: "probAI" },
      { label: "📋 My VA isn't responding",          next: "probVA" },
      { label: "💳 Billing or payment issue",        next: "probBilling" },
      { label: "❓ Something else",                  next: "probOther" },
      { label: "🔙 Back to main menu",               next: "main" },
    ]
  },
  probLogin: {
    msg: "Try resetting your password from the login page. If the issue persists, email us at ecomassist.ae@gmail.com with your account email and we'll sort it out quickly. 🔑",
    options: [{ label: "🔙 Back", next: "support" }, { label: "🏠 Main Menu", next: "main" }]
  },
  probAI: {
    msg: "Try refreshing the page or clearing your browser cache. If the AI tool still isn't working, contact us at ecomassist.ae@gmail.com with a screenshot and we'll fix it ASAP. 🛠️",
    options: [{ label: "🔙 Back", next: "support" }, { label: "🏠 Main Menu", next: "main" }]
  },
  probVA: {
    msg: "We're sorry about that! Please email ecomassist.ae@gmail.com immediately with your VA's name and the issue. We take responsiveness very seriously and will follow up within a few hours. ⚡",
    options: [{ label: "🔙 Back", next: "support" }, { label: "🏠 Main Menu", next: "main" }]
  },
  probBilling: {
    msg: "For any billing or payment concerns, please email ecomassist.ae@gmail.com with your account details and a description of the issue. We'll resolve it promptly. 💳",
    options: [{ label: "🔙 Back", next: "support" }, { label: "🏠 Main Menu", next: "main" }]
  },
  probOther: {
    msg: "No worries! Reach out to our team directly at 📧 ecomassist.ae@gmail.com and describe your issue. We typically respond within a few hours. 😊",
    options: [{ label: "🔙 Back", next: "support" }, { label: "🏠 Main Menu", next: "main" }]
  },

  contact: {
    msg: "Here's how to reach us:\n\n📧 Email: ecomassist.ae@gmail.com\n📸 Instagram: @ecom_assist\n▶️ YouTube: EcomAssist Channel\n📘 Facebook: EcomAssist Page\n\nWe typically respond within a few hours!",
    options: [{ label: "🏠 Back to main menu", next: "main" }]
  }
};

// ── Render ──────────────────────────────────────────────

function addMsg(text, type) {
  const msgs = document.getElementById('chatbot-messages');
  const div = document.createElement('div');
  div.className = `chat-msg ${type}`;
  div.textContent = text;
  msgs.appendChild(div);
  msgs.scrollTop = msgs.scrollHeight;
}

function showStep(key) {
  const step = MENU[key];
  if (!step) return;

  // clear old options
  const optionsEl = document.getElementById('chatbot-options');
  optionsEl.innerHTML = '';

  setTimeout(() => {
    addMsg(step.msg, 'bot');
    step.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = 'chat-option';
      btn.textContent = opt.label;
      btn.addEventListener('click', () => {
        addMsg(opt.label, 'user');
        optionsEl.innerHTML = '';
        setTimeout(() => showStep(opt.next), 400);
      });
      optionsEl.appendChild(btn);
    });
  }, 350);
}

// ── Init ────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('chatbot-toggle');
  const win    = document.getElementById('chatbot-window');
  const close  = document.getElementById('chatbot-close');
  let opened   = false;

  toggle.addEventListener('click', () => {
    win.classList.toggle('open');
    if (!opened && win.classList.contains('open')) {
      opened = true;
      showStep('main');
    }
  });

  close.addEventListener('click', () => win.classList.remove('open'));
});
