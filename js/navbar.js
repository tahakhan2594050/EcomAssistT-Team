/* ============================================
   EcomAssist - Navbar Auth State
   Shows user avatar/dropdown when logged in
   ============================================ */

(function initNavAuth() {
  const user = JSON.parse(localStorage.getItem('ecom-user') || 'null');

  // Find all nav-right sections on the page
  document.querySelectorAll('.nav-right').forEach(navRight => {
    const ctaBtn  = navRight.querySelector('.nav-cta-btn');
    const signIn  = navRight.querySelectorAll('a[href*="login"]');

    if (user) {
      // Hide all login/sign-in buttons
      signIn.forEach(el => el.style.display = 'none');
      if (ctaBtn) ctaBtn.style.display = 'none';

      // Build avatar dropdown
      const initials = (user.name || user.email || 'U')
        .split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2);

      const dropdown = document.createElement('div');
      dropdown.className = 'user-dropdown';
      dropdown.innerHTML = `
        <button class="user-avatar-btn" aria-label="User menu" aria-expanded="false">
          <div class="user-avatar">${initials}</div>
          <span class="user-name">${user.name || user.email.split('@')[0]}</span>
          <svg class="dropdown-arrow" width="12" height="12" viewBox="0 0 12 12" fill="currentColor">
            <path d="M2 4l4 4 4-4"/>
          </svg>
        </button>
        <div class="dropdown-menu" role="menu">
          <div class="dropdown-header">
            <div class="dh-avatar">${initials}</div>
            <div>
              <div class="dh-name">${user.name || 'User'}</div>
              <div class="dh-email">${user.email}</div>
            </div>
          </div>
          <div class="dropdown-divider"></div>
          <a class="dropdown-item" href="/ecomassist/pages/ai-assistant.html">🤖 AI Assistant</a>
          <div class="dropdown-divider"></div>
          <button class="dropdown-item dropdown-logout" id="logoutBtn">🚪 Sign Out</button>
        </div>
      `;

      navRight.insertBefore(dropdown, navRight.querySelector('.hamburger'));

      // Toggle dropdown
      const avatarBtn = dropdown.querySelector('.user-avatar-btn');
      const menu      = dropdown.querySelector('.dropdown-menu');

      avatarBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = menu.classList.toggle('open');
        avatarBtn.setAttribute('aria-expanded', open);
      });

      document.addEventListener('click', () => {
        menu.classList.remove('open');
        avatarBtn.setAttribute('aria-expanded', 'false');
      });

      // Logout
      dropdown.querySelector('#logoutBtn').addEventListener('click', () => {
        localStorage.removeItem('ecom-token');
        localStorage.removeItem('ecom-user');
        window.location.href = window.location.pathname.includes('/pages/')
          ? '../index.html'
          : 'index.html';
      });

    } else {
      // Not logged in — make sure sign-in buttons are visible
      signIn.forEach(el => el.style.display = '');
      if (ctaBtn) ctaBtn.style.display = '';
    }
  });

  // Also update mobile nav
  document.querySelectorAll('.mobile-nav').forEach(mobileNav => {
    const mobileLogin = mobileNav.querySelector('a[href*="login"]');
    if (user && mobileLogin) {
      mobileLogin.textContent = '🚪 Sign Out';
      mobileLogin.href = '#';
      mobileLogin.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('ecom-token');
        localStorage.removeItem('ecom-user');
        window.location.reload();
      });
    }
  });
})();
