/* ==========================================================================
   Pastel Editorial Portfolio — Interactive Animations & 3-Page Router
   ========================================================================== */

(function () {
  const pages = Array.from(document.querySelectorAll('.portfolio-page'));
  const navButtons = Array.from(document.querySelectorAll('[data-go]'));
  const transitionVeil = document.getElementById('transitionVeil');
  const ambientSparkles = document.getElementById('ambientSparkles');
  const peekStage = document.getElementById('peekStage');
  const peekPill = document.getElementById('peekPill');
  const avatarVideo = document.getElementById('avatarVideo');
  const soundToggle = document.getElementById('soundToggle');
  const speechBubble = document.getElementById('speechBubble');
  const cubes = Array.from(document.querySelectorAll('.cube'));
  const toast = document.getElementById('toast');

  if (soundToggle && avatarVideo) {
    soundToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      avatarVideo.muted = !avatarVideo.muted;
      soundToggle.textContent = avatarVideo.muted ? '🔇' : '🔊';
      if (!avatarVideo.muted) {
        avatarVideo.play().catch(() => {});
        showToast('🎵 Cozy chime unmuted!');
      } else {
        showToast('🔇 Sound muted');
      }
    });
  }

  const sonamQuotes = [
    "hi, i'm sonam! ✦",
    'snack time? 🍓',
    '5 more mins... 💤',
    'eat · sleep · repeat! 🔁',
    'powered by boba & naps ♡',
  ];
  let quoteIdx = 0;

  let currentPage = 'welcome';
  let toastTimer = null;

  /* ---------- Toast Helper ---------- */
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 2600);
  }

  /* ---------- 3-Page Animated Navigation ---------- */
  function navigateTo(pageName, skipVeil = false) {
    if (!pageName || pageName === currentPage) return;
    const target = document.getElementById(`page-${pageName}`);
    if (!target) return;

    const applySwitch = () => {
      pages.forEach((p) => p.classList.toggle('active', p.dataset.page === pageName));
      document.querySelectorAll('.nav-pill').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.go === pageName);
      });
      currentPage = pageName;
      window.history.replaceState(null, '', `#${pageName}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (skipVeil) {
      applySwitch();
      return;
    }

    transitionVeil.classList.add('show');
    setTimeout(() => {
      applySwitch();
      transitionVeil.classList.remove('show');
    }, 220);
  }

  navButtons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const dest = btn.dataset.go;
      if (dest) {
        e.preventDefault();
        navigateTo(dest);
      }
    });
  });

  // Restore page from URL hash on load
  const initialHash = window.location.hash.replace('#', '');
  if (['welcome', 'works', 'about'].includes(initialHash)) {
    navigateTo(initialHash, true);
  }

  /* ---------- Ambient Floating Background Sparkles ---------- */
  const starPositions = [
    { top: '12%', left: '8%', size: 16, delay: '0s' },
    { top: '20%', left: '88%', size: 20, delay: '-1.2s' },
    { top: '44%', left: '6%', size: 12, delay: '-2.5s' },
    { top: '52%', left: '92%', size: 14, delay: '-0.8s' },
    { top: '76%', left: '14%', size: 18, delay: '-3.1s' },
    { top: '80%', left: '83%', size: 13, delay: '-1.9s' },
  ];

  starPositions.forEach((pos) => {
    const star = document.createElement('span');
    star.className = 'bg-star';
    star.textContent = '✦';
    star.style.top = pos.top;
    star.style.left = pos.left;
    star.style.fontSize = `${pos.size}px`;
    star.style.animationDelay = pos.delay;
    ambientSparkles.appendChild(star);
  });

  /* ---------- Subtle Cursor Sparkle Trail ---------- */
  let lastSparkleAt = 0;
  window.addEventListener('pointermove', (e) => {
    const now = performance.now();
    if (now - lastSparkleAt < 75) return;
    lastSparkleAt = now;

    const s = document.createElement('span');
    s.className = 'cursor-sparkle';
    s.textContent = Math.random() > 0.35 ? '✦' : '✧';
    s.style.left = `${e.clientX}px`;
    s.style.top = `${e.clientY}px`;
    s.style.fontSize = `${10 + Math.random() * 8}px`;
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 800);
  });

  /* ---------- Mouse Parallax for Floating 3D Cubes ---------- */
  if (peekStage) {
    window.addEventListener('pointermove', (e) => {
      if (currentPage !== 'welcome') return;
      const cx = (e.clientX / window.innerWidth - 0.5) * 2;
      const cy = (e.clientY / window.innerHeight - 0.5) * 2;

      cubes.forEach((cube) => {
        const depth = parseFloat(cube.dataset.depth || '1');
        const baseRot = cube.classList.contains('cube-lg-left')
          ? -16
          : cube.classList.contains('cube-lg-right')
            ? 18
            : cube.classList.contains('cube-sm-left')
              ? 12
              : -14;
        cube.style.transform = `translate3d(${cx * 14 * depth}px, ${cy * 10 * depth}px, 0) rotate(${baseRot + cx * 4}deg)`;
      });
    });
  }

  /* ---------- Peeking Character Boop & Quote Cycle ---------- */
  function spawnSparkleBurst(x, y, count = 6) {
    for (let i = 0; i < count; i++) {
      const burst = document.createElement('span');
      burst.className = 'cursor-sparkle';
      burst.textContent = i % 2 === 0 ? '✦' : '♡';
      burst.style.left = `${x + (Math.random() - 0.5) * 90}px`;
      burst.style.top = `${y + (Math.random() - 0.5) * 60}px`;
      burst.style.fontSize = `${14 + Math.random() * 10}px`;
      document.body.appendChild(burst);
      setTimeout(() => burst.remove(), 800);
    }
  }

  if (peekPill) {
    peekPill.addEventListener('click', (e) => {
      peekPill.classList.remove('boop');
      void peekPill.offsetWidth;
      peekPill.classList.add('boop');

      quoteIdx = (quoteIdx + 1) % sonamQuotes.length;
      if (speechBubble) {
        speechBubble.textContent = sonamQuotes[quoteIdx];
      }

      spawnSparkleBurst(e.clientX, e.clientY, 7);
      showToast(`✦ Sonam says: "${sonamQuotes[quoteIdx]}"`);
    });
  }

  /* ---------- Interactive Eat / Sleep / Repeat Cubes ---------- */
  cubes.forEach((cube) => {
    cube.addEventListener('click', (e) => {
      const skill = cube.textContent.trim();
      spawnSparkleBurst(e.clientX, e.clientY, 5);
      const msgs = {
        Eat: '🍓 Eat mode activated — snacks first!',
        Sleep: '💤 Sleep mode activated — cozy nap time!',
        Repeat: '🔁 Repeat mode — doing it all again tomorrow!',
      };
      showToast(msgs[skill] || `✦ ${skill}!`);
    });
  });

  /* ---------- Page 2: Category Filtering & Work Modal ---------- */
  const filterChips = Array.from(document.querySelectorAll('.filter-chip'));
  const workCards = Array.from(document.querySelectorAll('.work-card'));
  const workModal = document.getElementById('workModal');
  const modalClose = document.getElementById('modalClose');
  const modalMeta = document.getElementById('modalMeta');
  const modalTitle = document.getElementById('modalTitle');
  const modalStory = document.getElementById('modalStory');
  const modalTools = document.getElementById('modalTools');
  const modalSwatches = document.getElementById('modalSwatches');

  filterChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const filter = chip.dataset.filter;
      filterChips.forEach((c) => c.classList.toggle('active', c === chip));
      workCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  workCards.forEach((card) => {
    card.addEventListener('click', () => {
      modalMeta.textContent = `/${card.dataset.year} · ${card.dataset.category}/`;
      modalTitle.textContent = card.dataset.title;
      modalStory.textContent = card.dataset.story;
      modalTools.textContent = `Tools: ${card.dataset.tools}`;

      modalSwatches.innerHTML = '';
      (card.dataset.colors || '').split(',').forEach((hex) => {
        const dot = document.createElement('span');
        dot.className = 'swatch';
        dot.style.background = hex.trim();
        dot.title = hex.trim();
        modalSwatches.appendChild(dot);
      });

      workModal.classList.add('open');
    });
  });

  if (modalClose && workModal) {
    modalClose.addEventListener('click', () => workModal.classList.remove('open'));
    workModal.addEventListener('click', (e) => {
      if (e.target === workModal) workModal.classList.remove('open');
    });
  }

  /* ---------- Page 3: Contact Form & Copy Email ---------- */
  const contactForm = document.getElementById('contactForm');
  const copyEmailBtn = document.getElementById('copyEmailBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim() || 'friend';
      showToast(`✦ Love note sent to Sonam! Thanks, ${name}!`);
      contactForm.reset();
    });
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'sonam@cozyvibes.cute';
      try {
        await navigator.clipboard.writeText(email);
        showToast(`✦ Copied ${email}!`);
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  }
})();
