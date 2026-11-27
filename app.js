(() => {
  'use strict';

  /* ========================================================================
     1. Glossary Data (9 terms from terv.pdf)
     ======================================================================== */
  const GLOSSARY_DATA = [
    {
      key: 'bno-igd',
      title: 'BNO-11 videójáték-zavar és DSM-5-TR IGD',
      short: 'A WHO BNO-11 hivatalos diagnózisként ismeri el a videójáték-zavart (Gaming Disorder), míg a DSM-5-TR az Internet Gaming Disordert (IGD) egyelőre további kutatást igénylő állapotként tartja nyilván.',
      detail: 'A BNO-11 diagnózishoz legalább 12 hónapon át fennálló kontrollvesztés, növekvő prioritás, a negatív következmények ellenére folytatott játék és klinikailag jelentős funkcióromlás szükséges. A DSM-5-TR 9 tünetből legalább 5 jelenlétét írja elő egy éven belül. Sem a BNO-11, sem a DSM-5-TR nem ismeri el önálló diagnózisként az „okostelefon-függőséget” vagy a „közösségimédia-függőséget”.',
      context: 'A kritériumrendszer szigorúsága magyarázza, miért ad a DSM-5 7,9%-os, míg a szigorúbb BNO-11 mindössze 2–3%-os előfordulást.'
    },
    {
      key: 'rpe',
      title: 'Jutalom-előrejelzési hiba (Reward Prediction Error, RPE)',
      short: 'A középagyi dopaminneuronok jelzése, amely a várt és a ténylegesen beérkező jutalom közötti különbséget kódolja.',
      detail: 'Wolfram Schultz idegélettani mérései igazolták, hogy a dopamin nem egyszerű „örömmolekula” vagy lemeríthető tartály. Váratlan jutalomnál a tüzelés megugrik, tanulás után a jelzőingerre (például értesítési hangra) tolódik előre, teljesen várt jutalomnál lapos marad, elmaradó jutalomnál pedig az alapvonal alá esik.',
      context: 'A közösségi oldalak változó visszajelzései és értesítései pontosan ezt az előrejelzési hiba-rendszert tanítják be, nem pedig vegyi kábítószerként hatnak.'
    },
    {
      key: 'fronto-sztriatalis',
      title: 'Fronto-sztriatális hálózatok',
      short: 'A homloklebeny (prefrontális kéreg) és a mélyagyi sztriátum (jutalom- és szokásközpontok) közötti idegpálya-rendszerek.',
      detail: 'A fronto-sztriatális körök hangolják össze az impulzuskontrollt, a célirányos döntéshozatalt és az automatizált szokásokat. Klinikai viselkedési függőségekben az 50 fMRI vizsgálatot összegző metaanalízis szerint e hálózatok fázisspecifikusan módosulnak: más-más területek érintettek a jutalomkeresés, az önkontroll és a döntéshozatal során.',
      context: 'Igazolja, hogy nincs egyetlen univerzális „függőségközpont” az agyban, és a szokásvezérelt válaszok a dorzális sztriátumhoz (nucleus caudatus) kötődnek.'
    },
    {
      key: 'abcd',
      title: 'ABCD-vizsgálat (Adolescent Brain Cognitive Development)',
      short: 'Az Egyesült Államok legnagyobb hosszanti serdülőkori agykutatása, amely közel 11 878 gyermeket követ kétévenkénti MRI-vel.',
      detail: 'A 9–10 éves kortól egy évtizeden át zajló, több központban végzett vizsgálat agyi képalkotó, kognitív, viselkedési és genetikai adatokat gyűjt. Nagyságrendje miatt alkalmas a korábbi, 20–50 fős kis MRI-vizsgálatok torzításainak kiszűrésére.',
      context: 'A 2023–2026 közötti longitudinális ABCD-elemzések (4 557–7 375 gyermek) szerint a képernyőidő agyszerkezeti hatásmérete elenyésző (β = 0,002–0,061).'
    },
    {
      key: 'hatasmeret',
      title: 'Hatásméret (Pearson-féle r és Hedges-féle g)',
      short: 'Statisztikai mutatók, amelyek nemcsak azt jelzik, hogy egy összefüggés létezik-e, hanem azt is, hogy a gyakorlatban mekkora a súlya.',
      detail: 'A Pearson-féle r két változó közötti együttjárást mér (−1 és +1 között; megfigyeléses médiakutatásban |r| < 0,10 gyakran a módszertani zajszint alá esik). A Hedges-féle g két csoport átlagának eltérését fejezi ki szórás-egységben (kb. 0,20 kis, 0,50 közepes, 0,80 nagy hatás).',
      context: 'Nagy mintákon egy apró, mindennapi életben alig érezhető különbség is lehet „statisztikailag szignifikáns”, ezért a hatásméret dönti el a valódi jelentőséget.'
    },
    {
      key: 'kepernyo-hatrany',
      title: 'Képernyő-hátrány hatás (Screen Inferiority Effect)',
      short: 'Az a metaanalízisekkel igazolt jelenség, hogy hosszabb ismeretterjesztő szövegeket átlagosan valamivel gyengébben értünk meg képernyőn, mint papíron.',
      detail: 'A különbség elsősorban 1 000 szónál hosszabb, tényközlő szövegeknél és időnyomás alatt mutatkozik meg (g = −0,21 és −0,26 között). Clinton (2026) hálózati metaanalízise tisztázta, hogy a fő ok a görgetés (amely megzavarja a térbeli oldaltérképet): lapozós, görgetésmentes megjelenítésnél a hátrány gyakorlatilag eltűnik (g = 0,03).',
      context: 'Gyakorlati tanulság az oktatásban: hosszabb tananyagokhoz a papír vagy a lapozós (nem görgetett) digitális nézet a hatékonyabb.'
    },
    {
      key: 'phubbing',
      title: 'Phubbing és technoferencia',
      short: 'A phubbing (phone + snubbing) a jelenlévő beszélgetőtárs figyelmen kívül hagyása a telefon miatt; a technoferencia a digitális eszközök miatti mindennapi kapcsolati megszakítások összessége.',
      detail: '52 vizsgálat (19 698 fő) metaanalízise szerint a partner-phubbing következetesen rontja a kapcsolati elégedettséget és az intimitást. A fő lélektani mechanizmus az észlelt kiközösítés és a tekintetelfordítás miatti szinkronvesztés, amelyet viszont erősen tompít a fontos ok rövid közlése vagy a közös képernyőhasználat.',
      context: 'A társas életben nem önmagában az online töltött idő, hanem a jelenlévő másik fél figyelmen kívül hagyása okozza a legbiztosabban mérhető kárt.'
    },
    {
      key: 'surlodas',
      title: 'Viselkedési súrlódás (architectural friction)',
      short: 'A használat útjába tudatosan beépített apró, nehezen megkerülhető akadályok (például 6–10 másodperces nyitási késleltetés vagy telefonmentes hálószoba).',
      detail: 'Mivel az automatikus telefonnyitás gyors, ingervezérelt szokáshurok, a puszta akaraterő és a passzív képernyőidő-kijelzők ritkán működnek. A beépített mikrosúrlódás megszakítja az impulzust, és teret ad a tudatos döntésnek — terepkísérletekben 16–38%-os tartós csökkenést eredményezve, amíg aktív marad.',
      context: 'A bizonyítékok alapján a környezet átalakítása sokkal hatékonyabb a szokások megváltoztatásában, mint a „dopaminböjt” vagy az önmegfigyelés.'
    },
    {
      key: 'longitudinalis',
      title: 'Keresztmetszeti vs. longitudinális kutatás (és fordított okság)',
      short: 'A keresztmetszeti vizsgálat egyetlen időpillanatban mér (így nem különíti el az okot az okozattól), míg a longitudinális vizsgálat ugyanazokat a személyeket hosszabb időn át követi.',
      detail: 'Ha egy egyidejű kérdőíves felmérés kapcsolatot talál a sok képernyőidő és a szorongás között, nem derül ki, hogy a képernyő okozta-e a rossz közérzetet, vagy éppen a már eleve szorongó fiatal menekül-e a telefonba (fordított okság). Oksági következtetéshez hosszanti (longitudinális) követés vagy randomizált kísérlet (RCT) szükséges.',
      context: 'A rövid videók és az okostelefon-használat szakirodalmának jelentős része ma még keresztmetszeti, ezért az oksági állításokkal óvatosan kell bánni.'
    }
  ];

  const GLOSSARY_MAP = Object.fromEntries(GLOSSARY_DATA.map((item) => [item.key, item]));

  /* ========================================================================
     2. DOM References & State
     ======================================================================== */
  const htmlEl = document.documentElement;
  const bodyEl = document.body;

  const progressBar = document.getElementById('progress-bar');
  const viewButtons = Array.from(document.querySelectorAll('.view-btn'));
  const viewPanels = {
    linear: document.getElementById('view-linear'),
    focus: document.getElementById('view-focus'),
    matrix: document.getElementById('view-matrix')
  };

  const themeButtons = Array.from(document.querySelectorAll('[data-theme-btn]'));
  const fontDecBtn = document.getElementById('font-dec');
  const fontIncBtn = document.getElementById('font-inc');
  const fontToggleBtn = document.getElementById('font-toggle');
  const ttsToggleBtn = document.getElementById('tts-toggle');

  const linearChapters = Array.from(document.querySelectorAll('#view-linear .topic-section'));
  const tocLinks = Array.from(document.querySelectorAll('.toc-link'));

  // Focus view elements
  const focusCounter = document.getElementById('focus-counter');
  const focusPrevBtn = document.getElementById('focus-prev');
  const focusNextBtn = document.getElementById('focus-next');
  const focusPillsWrap = document.getElementById('focus-pills');
  const focusStage = document.getElementById('focus-stage');

  // Popover & Modals
  const popover = document.getElementById('glossary-popover');
  const popoverTitle = document.getElementById('popover-title');
  const popoverBody = document.getElementById('popover-body');
  const popoverClose = document.getElementById('popover-close');

  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxBody = document.getElementById('lightbox-body');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  const glossaryModal = document.getElementById('glossary-modal');
  const glossaryModalTitle = document.getElementById('glossary-modal-title');
  const glossaryModalDef = document.getElementById('glossary-modal-def');
  const glossaryModalContext = document.getElementById('glossary-modal-context');
  const glossaryModalClose = document.getElementById('glossary-modal-close');

  const FONT_STEPS = [16, 18, 21, 24];
  let currentFontStep = 1; // 18px default
  let currentTheme = 'light';
  let isSansMode = false;
  let currentView = 'linear';
  let currentFocusIndex = 0;

  // TTS state
  let isSpeaking = false;
  let ttsQueue = [];
  let ttsSessionId = 0;

  /* ========================================================================
     3. Reader Preferences (Theme, Font Size, Font Family)
     ======================================================================== */
  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      /* ignore */
    }
  }

  function applyTheme(theme) {
    currentTheme = ['light', 'sepia', 'dark'].includes(theme) ? theme : 'light';
    htmlEl.setAttribute('data-theme', currentTheme);
    themeButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.themeBtn === currentTheme);
    });
    safeStorageSet('tb_digital_theme', currentTheme);
  }

  function applyFontSize(stepIdx) {
    currentFontStep = Math.max(0, Math.min(FONT_STEPS.length - 1, stepIdx));
    htmlEl.style.setProperty('--base-font-size', `${FONT_STEPS[currentFontStep]}px`);
    safeStorageSet('tb_digital_font_step', String(currentFontStep));
  }

  function applyFontFamily(sans) {
    isSansMode = Boolean(sans);
    bodyEl.classList.toggle('font-sans-mode', isSansMode);
    fontToggleBtn.textContent = isSansMode ? 'Aa (Szerifes)' : 'Aa (Sans)';
    fontToggleBtn.classList.toggle('active', isSansMode);
    safeStorageSet('tb_digital_font_sans', isSansMode ? '1' : '0');
  }

  function initPreferences() {
    const savedTheme = safeStorageGet('tb_digital_theme');
    const savedStep = parseInt(safeStorageGet('tb_digital_font_step'), 10);
    const savedSans = safeStorageGet('tb_digital_font_sans');

    applyTheme(savedTheme || 'light');
    applyFontSize(Number.isNaN(savedStep) ? 1 : savedStep);
    applyFontFamily(savedSans === '1');
  }

  themeButtons.forEach((btn) => {
    btn.addEventListener('click', () => applyTheme(btn.dataset.themeBtn));
  });

  fontDecBtn.addEventListener('click', () => applyFontSize(currentFontStep - 1));
  fontIncBtn.addEventListener('click', () => applyFontSize(currentFontStep + 1));
  fontToggleBtn.addEventListener('click', () => applyFontFamily(!isSansMode));

  /* ========================================================================
     4. Mirror Myth Grid into Matrix View & Render Kislexikon
     ======================================================================== */
  function initMirroredAndDynamicContent() {
    const canonicalMythGrid = document.getElementById('canonical-myth-grid');
    const matrixMythSlot = document.getElementById('matrix-myth-slot');
    if (canonicalMythGrid && matrixMythSlot) {
      matrixMythSlot.innerHTML = canonicalMythGrid.innerHTML;
    }

    const lexiconGrid = document.getElementById('lexicon-grid');
    if (lexiconGrid) {
      lexiconGrid.innerHTML = '';
      GLOSSARY_DATA.forEach((item) => {
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'lexicon-card';
        card.dataset.term = item.key;
        card.innerHTML = `
          <div class="lexicon-card-head">
            <h3>${item.title}</h3>
            <span class="lexicon-more">Részletek →</span>
          </div>
          <p>${item.short}</p>
        `;
        card.addEventListener('click', () => openGlossaryModal(item.key));
        lexiconGrid.appendChild(card);
      });
    }
  }

  /* ========================================================================
     5. View Switching & Témakör Fókusz
     ======================================================================== */
  function buildFocusPills() {
    focusPillsWrap.innerHTML = '';
    linearChapters.forEach((chapter, idx) => {
      const pill = document.createElement('button');
      pill.type = 'button';
      pill.className = 'focus-pill';
      pill.role = 'tab';
      pill.textContent = chapter.dataset.shortTitle || `${idx + 1}. fejezet`;
      pill.addEventListener('click', () => renderFocusChapter(idx));
      focusPillsWrap.appendChild(pill);
    });
  }

  function renderFocusChapter(idx) {
    const total = linearChapters.length;
    currentFocusIndex = Math.max(0, Math.min(total - 1, idx));

    focusCounter.textContent = `${currentFocusIndex + 1} / ${total}. témakör`;
    focusPrevBtn.disabled = currentFocusIndex === 0;
    focusNextBtn.disabled = currentFocusIndex === total - 1;

    Array.from(focusPillsWrap.children).forEach((pill, i) => {
      const active = i === currentFocusIndex;
      pill.classList.toggle('active', active);
      pill.setAttribute('aria-selected', String(active));
    });

    const clone = linearChapters[currentFocusIndex].cloneNode(true);
    clone.removeAttribute('id');
    focusStage.innerHTML = '';
    focusStage.classList.remove('fade-in');
    void focusStage.offsetWidth;
    focusStage.classList.add('fade-in');
    focusStage.appendChild(clone);

    bindInteractiveElements(focusStage);
    stopSpeech();
  }

  function switchView(viewName) {
    if (!viewPanels[viewName]) return;
    currentView = viewName;

    viewButtons.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    Object.entries(viewPanels).forEach(([key, panel]) => {
      panel.classList.toggle('active', key === viewName);
    });

    if (viewName === 'focus') {
      renderFocusChapter(currentFocusIndex);
    }

    hidePopover();
    stopSpeech();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(updateProgressBar, 120);
  }

  viewButtons.forEach((btn) => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  focusPrevBtn.addEventListener('click', () => {
    renderFocusChapter(currentFocusIndex - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  focusNextBtn.addEventListener('click', () => {
    renderFocusChapter(currentFocusIndex + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ========================================================================
     6. Inline Glossary Popover & Kislexikon Detail Modal
     ======================================================================== */
  let hidePopoverTimer = null;
  let popoverPinned = false;

  function syncHeaderHeight() {
    const header = document.querySelector('.site-header');
    if (header) {
      htmlEl.style.setProperty('--header-height', `${Math.ceil(header.offsetHeight)}px`);
    }
  }

  function showPopover(targetEl, termKey, pin = false) {
    const entry = GLOSSARY_MAP[termKey];
    if (!entry) return;
    clearTimeout(hidePopoverTimer);
    if (pin) popoverPinned = true;

    popoverTitle.textContent = entry.title;
    popoverBody.textContent = entry.short;
    popover.classList.add('visible');
    popover.setAttribute('aria-hidden', 'false');

    const header = document.querySelector('.site-header');
    const headerH = header ? header.offsetHeight : 72;
    const rect = targetEl.getBoundingClientRect();
    const popRect = popover.getBoundingClientRect();
    const margin = 12;

    let top = rect.bottom + 10;
    if (top + popRect.height > window.innerHeight - margin) {
      top = Math.max(headerH + 8, rect.top - popRect.height - 10);
    } else if (top < headerH + 8) {
      top = headerH + 8;
    }

    let left = rect.left + rect.width / 2 - popRect.width / 2;
    left = Math.max(margin, Math.min(window.innerWidth - popRect.width - margin, left));

    popover.style.top = `${top}px`;
    popover.style.left = `${left}px`;
  }

  function hidePopover() {
    clearTimeout(hidePopoverTimer);
    popoverPinned = false;
    popover.classList.remove('visible');
    popover.setAttribute('aria-hidden', 'true');
  }

  function scheduleHidePopover() {
    if (popoverPinned) return;
    clearTimeout(hidePopoverTimer);
    hidePopoverTimer = setTimeout(hidePopover, 220);
  }

  popover.addEventListener('mouseenter', () => clearTimeout(hidePopoverTimer));
  popover.addEventListener('mouseleave', scheduleHidePopover);
  popoverClose.addEventListener('click', hidePopover);

  function openGlossaryModal(termKey) {
    const entry = GLOSSARY_MAP[termKey];
    if (!entry) return;
    hidePopover();

    glossaryModalTitle.textContent = entry.title;
    glossaryModalDef.textContent = entry.detail;
    glossaryModalContext.textContent = entry.context;

    glossaryModal.classList.add('open');
    glossaryModal.setAttribute('aria-hidden', 'false');
    bodyEl.style.overflow = 'hidden';
    glossaryModalClose.focus();
  }

  function closeGlossaryModal() {
    glossaryModal.classList.remove('open');
    glossaryModal.setAttribute('aria-hidden', 'true');
    if (!lightboxModal.classList.contains('open')) {
      bodyEl.style.overflow = '';
    }
  }

  glossaryModalClose.addEventListener('click', closeGlossaryModal);
  glossaryModal.addEventListener('click', (e) => {
    if (e.target === glossaryModal) closeGlossaryModal();
  });

  /* ========================================================================
     7. SVG Lightbox Modal
     ======================================================================== */
  function openLightbox(figureEl) {
    const svg = figureEl.querySelector('svg');
    if (!svg) return;
    hidePopover();

    const title = figureEl.dataset.lightboxTitle || 'Ábra nagyított nézetben';
    const captionEl = figureEl.querySelector('.figure-caption');

    lightboxTitle.textContent = title;
    lightboxBody.innerHTML = '';
    lightboxBody.appendChild(svg.cloneNode(true));
    lightboxCaption.textContent = captionEl ? captionEl.textContent.trim() : '';

    lightboxModal.classList.add('open');
    lightboxModal.setAttribute('aria-hidden', 'false');
    bodyEl.style.overflow = 'hidden';
    lightboxClose.focus();
  }

  function closeLightbox() {
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    if (!glossaryModal.classList.contains('open')) {
      bodyEl.style.overflow = '';
    }
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightboxModal.classList.contains('open')) closeLightbox();
      if (glossaryModal.classList.contains('open')) closeGlossaryModal();
      hidePopover();
    }
  });

  /* ========================================================================
     8. Bind Interactive Listeners (Terms & SVG Figures)
     ======================================================================== */
  function bindInteractiveElements(root) {
    root.querySelectorAll('.glossary-term').forEach((termEl) => {
      if (termEl.dataset.bound === '1') return;
      termEl.dataset.bound = '1';

      termEl.addEventListener('mouseenter', () => showPopover(termEl, termEl.dataset.term, false));
      termEl.addEventListener('mouseleave', scheduleHidePopover);
      termEl.addEventListener('click', (e) => {
        e.stopPropagation();
        showPopover(termEl, termEl.dataset.term, true);
      });
      termEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openGlossaryModal(termEl.dataset.term);
        }
      });
    });

    root.querySelectorAll('.figure-block').forEach((figEl) => {
      if (figEl.dataset.bound === '1') return;
      figEl.dataset.bound = '1';

      figEl.addEventListener('click', (e) => {
        if (e.target.closest('.glossary-term')) return;
        openLightbox(figEl);
      });
      figEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(figEl);
        }
      });
    });
  }

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.glossary-term') && !e.target.closest('#glossary-popover')) {
      hidePopover();
    }
  });

  /* ========================================================================
     9. Scroll Progress Bar & Sidebar ScrollSpy
     ======================================================================== */
  function updateProgressBar() {
    const scrollTop = window.scrollY || htmlEl.scrollTop;
    const docHeight = htmlEl.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    progressBar.style.width = `${pct}%`;
  }

  function updateScrollSpy() {
    if (currentView !== 'linear') return;
    const sections = [
      ...linearChapters,
      document.getElementById('myth-section'),
      document.getElementById('lexicon-section')
    ].filter(Boolean);

    const scrollPos = window.scrollY + 140;
    let activeId = sections[0]?.id || '';

    for (const sec of sections) {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    }

    tocLinks.forEach((link) => {
      const target = link.getAttribute('href')?.replace('#', '');
      link.classList.toggle('active', target === activeId);
    });
  }

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(() => {
        updateProgressBar();
        updateScrollSpy();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }, { passive: true });

  /* ========================================================================
     10. Full-Content Chunked Audio Reader (Web Speech API, hu-HU)
     ======================================================================== */
  function collectReadableText() {
    const parts = [];

    const extractFromNode = (node) => {
      if (!node) return;
      const clone = node.cloneNode(true);
      clone.querySelectorAll('svg, .zoom-badge, .citations-box, button, .meta-dot').forEach((el) => el.remove());
      const raw = clone.textContent.replace(/\s+/g, ' ').trim();
      if (raw) parts.push(raw);
    };

    if (currentView === 'linear') {
      extractFromNode(document.querySelector('.hero-title'));
      extractFromNode(document.querySelector('.hero-lead-card'));
      linearChapters.forEach((ch) => extractFromNode(ch));
      extractFromNode(document.getElementById('myth-section'));
    } else if (currentView === 'focus') {
      extractFromNode(focusStage);
    } else if (currentView === 'matrix') {
      extractFromNode(viewPanels.matrix);
    }

    return parts.join('. ');
  }

  function chunkHungarianText(text, maxLen = 220) {
    const sentences = text.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [text];
    const chunks = [];
    let buffer = '';

    for (const rawSentence of sentences) {
      const s = rawSentence.trim();
      if (!s) continue;

      if (s.length > maxLen) {
        if (buffer) {
          chunks.push(buffer);
          buffer = '';
        }
        const clauses = s.split(/(?<=[,;:])\s+/);
        let sub = '';
        for (const c of clauses) {
          if ((sub + ' ' + c).trim().length <= maxLen) {
            sub = (sub + ' ' + c).trim();
          } else {
            if (sub) chunks.push(sub);
            sub = c;
          }
        }
        if (sub) chunks.push(sub);
      } else if ((buffer + ' ' + s).trim().length <= maxLen) {
        buffer = (buffer + ' ' + s).trim();
      } else {
        if (buffer) chunks.push(buffer);
        buffer = s;
      }
    }
    if (buffer) chunks.push(buffer);
    return chunks;
  }

  function pickHungarianVoice() {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices() || [];
    return (
      voices.find((v) => v.lang && v.lang.toLowerCase() === 'hu-hu') ||
      voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('hu')) ||
      null
    );
  }

  function setTtsUi(active) {
    isSpeaking = active;
    ttsToggleBtn.classList.toggle('speaking', active);
    ttsToggleBtn.setAttribute('aria-pressed', String(active));
    ttsToggleBtn.textContent = active ? 'Leállítás' : 'Felolvasás';
  }

  function stopSpeech() {
    ttsSessionId += 1;
    ttsQueue = [];
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setTtsUi(false);
  }

  function speakNextChunk(sessionId, voice) {
    if (sessionId !== ttsSessionId) return;
    if (ttsQueue.length === 0) {
      setTtsUi(false);
      return;
    }

    const chunk = ttsQueue.shift();
    const utter = new SpeechSynthesisUtterance(chunk);
    utter.lang = 'hu-HU';
    utter.rate = 1.0;
    if (voice) utter.voice = voice;

    utter.onend = () => speakNextChunk(sessionId, voice);
    utter.onerror = () => {
      if (sessionId === ttsSessionId) {
        stopSpeech();
      }
    };

    window.speechSynthesis.speak(utter);
  }

  function toggleSpeech() {
    if (!('speechSynthesis' in window)) {
      window.alert('A böngésződ nem támogatja a beépített hangos felolvasást.');
      return;
    }

    if (isSpeaking) {
      stopSpeech();
      return;
    }

    const fullText = collectReadableText();
    if (!fullText) return;

    window.speechSynthesis.cancel();
    ttsSessionId += 1;
    const mySession = ttsSessionId;
    ttsQueue = chunkHungarianText(fullText);
    const huVoice = pickHungarianVoice();

    setTtsUi(true);
    speakNextChunk(mySession, huVoice);
  }

  ttsToggleBtn.addEventListener('click', toggleSpeech);
  window.addEventListener('beforeunload', stopSpeech);

  /* ========================================================================
     11. Initialization
     ======================================================================== */
  initPreferences();
  syncHeaderHeight();
  window.addEventListener('resize', syncHeaderHeight, { passive: true });
  initMirroredAndDynamicContent();
  buildFocusPills();
  bindInteractiveElements(document);
  updateProgressBar();
  updateScrollSpy();
})();
