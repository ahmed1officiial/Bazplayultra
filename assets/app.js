/* ============================================================
   BAZ PLAY — app.js (Complete)
   المنطق الكامل لكل صفحات الموقع
   ============================================================ */

(function () {
  'use strict';

  /* ============================================================
     1) UTILITIES
     ============================================================ */
  const $  = (s, ctx = document) => ctx.querySelector(s);
  const $$ = (s, ctx = document) => [...ctx.querySelectorAll(s)];

  const works       = window.WORKS       || [];
  const translators = window.TRANSLATORS || [];

  function esc(str) {
    if (str === undefined || str === null) return '';
    return String(str).replace(/[&<>"']/g, c => ({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
    }[c]));
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function toast(msg) {
    const el = $('#toast');
    if (!el) { alert(msg); return; }
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2300);
  }
  window.toast = toast;

  /* ---------- Theme ---------- */
  function applyTheme() {
    if (localStorage.getItem('baz-light') === '1') {
      document.body.classList.add('light');
    }
  }
  function toggleTheme() {
    document.body.classList.toggle('light');
    localStorage.setItem('baz-light',
      document.body.classList.contains('light') ? '1' : '0');
  }
  window.toggleTheme = toggleTheme;
  applyTheme();

  /* ---------- Wishlist ---------- */
  function addToList(id) {
    const saved = JSON.parse(localStorage.getItem('baz-list') || '[]');
    if (!saved.includes(id)) saved.push(id);
    localStorage.setItem('baz-list', JSON.stringify(saved));
    toast('تمت الإضافة إلى قائمتك');
  }
  window.addToList = addToList;

  /* ---------- Card Renderer ---------- */
  function card(w) {
    return `
      <article class="card">
        <a href="details.html?id=${encodeURIComponent(w.id)}" class="card-link" aria-label="${esc(w.title)}">
          <div class="art">
            <img loading="lazy" src="${esc(w.image)}" alt="${esc(w.title)}"
                 style="object-position:${esc(w.focus || 'center')}"
                 onerror="this.src='data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 300 450%22><rect fill=%22%2321172f%22 width=%22300%22 height=%22450%22/><text x=%22150%22 y=%22225%22 fill=%22%23a978ff%22 text-anchor=%22middle%22 font-size=%2240%22>▶</text></svg>'">
            <span class="badge">${esc(w.year)}</span>
            <span class="badge quality">${esc(w.quality)}</span>
          </div>
          <div class="info">
            <b>${esc(w.title)}</b>
            <small>${w.type === 'movie' ? 'فيلم' : 'مسلسل'} · ${esc(w.genre)} · ★ ${esc(w.rating)}</small>
          </div>
        </a>
      </article>`;
  }
  window.bazCard = card;

  function fillRow(id, arr) {
    const el = $('#' + id);
    if (el) el.innerHTML = arr.map(card).join('');
  }

  /* ---------- Active Nav ---------- */
  const currentPage = location.pathname.split('/').pop() || 'index.html';
  $$('.top nav a, .mobile a').forEach(a => {
    const href = (a.getAttribute('href') || '').split('?')[0];
    if (href === currentPage) {
      a.classList.add('on');
      a.setAttribute('aria-current', 'page');
    }
  });

  /* ============================================================
     2) PAGE: INDEX — Carousel + Rows
     ============================================================ */
  if ($('#carouselTrack')) initIndexPage();

  function initIndexPage() {
    fillRow('latestRow', works.slice(0, 7));
    fillRow('moviesRow', works.filter(x => x.type === 'movie'));
    fillRow('seriesRow', works.filter(x => x.type === 'series'));

    const trends = $('#trends');
    if (trends) {
      trends.innerHTML = works.slice(0, 4).map((w, i) => `
        <a class="trend" href="details.html?id=${encodeURIComponent(w.id)}">
          <strong>0${i + 1}</strong>
          <img src="${esc(w.image)}" alt="${esc(w.title)}" loading="lazy">
          <b>${esc(w.title)}</b>
          <small>★ ${esc(w.rating)}</small>
        </a>`).join('');
    }

    initCarousel();
  }

  /* ---------- Carousel ---------- */
  function initCarousel() {
    const carouselItems = works.slice(0, 14);
    let carouselIndex = 0, carouselTimer = null, carouselPaused = false;
    const track = $('#carouselTrack');
    const carouselCards = [];
    let dotsEl;

    track.innerHTML = carouselItems.map((w, i) => `
      <article class="carousel-card" data-i="${i}" tabindex="-1" aria-label="${esc(w.title)}">
        <img src="${esc(w.image)}" alt="${esc(w.title)}" loading="${i < 5 ? 'eager' : 'lazy'}"
             style="object-position:${esc(w.focus || 'center')}">
        <div class="carousel-card-info">
          <small>${w.type === 'movie' ? 'فيلم' : 'مسلسل'} · ${esc(w.year)}</small>
          <h2>${esc(w.title)}</h2>
          <span>${esc(w.genre)} · ★ ${esc(w.rating)}</span>
          <div class="carousel-card-actions">
            <a class="primary" href="details.html?id=${encodeURIComponent(w.id)}" tabindex="-1">▶ مشاهدة الآن</a>
            <button class="glass" data-add="${esc(w.id)}" tabindex="-1">＋ قائمتي</button>
          </div>
        </div>
      </article>`).join('');

    carouselCards.push(...$$('.carousel-card', track));

    track.addEventListener('click', e => {
      const btn = e.target.closest('[data-add]');
      if (btn) { e.preventDefault(); e.stopPropagation(); addToList(btn.dataset.add); return; }
      const cardEl = e.target.closest('.carousel-card.active');
      if (cardEl) location.href = 'details.html?id=' + carouselItems[+cardEl.dataset.i].id;
    });

    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft')  { moveCarousel(carouselIndex + 1); e.preventDefault(); }
      if (e.key === 'ArrowRight') { moveCarousel(carouselIndex - 1); e.preventDefault(); }
      if (e.key === 'Enter' && document.activeElement?.classList.contains('active')) {
        location.href = 'details.html?id=' + carouselItems[carouselIndex].id;
      }
    });

    dotsEl = $('#carouselDots');
    if (dotsEl) {
      dotsEl.innerHTML = carouselItems.map((_, i) =>
        `<button data-i="${i}" aria-label="انتقل إلى الشريحة ${i + 1}"></button>`).join('');
      dotsEl.addEventListener('click', e => {
        const b = e.target.closest('button');
        if (b) moveCarousel(+b.dataset.i);
      });
    }

    const halfVisible = () => matchMedia('(max-width:700px)').matches ? 1 : 2;

    function renderCarousel() {
      const half = halfVisible();
      carouselCards.forEach((c, i) => {
        let offset = i - carouselIndex;
        const n = carouselItems.length;
        if (offset >  n / 2) offset -= n;
        if (offset < -n / 2) offset += n;

        c.style.setProperty('--offset', offset);
        c.style.zIndex = String(20 - Math.abs(offset));

        const hidden = Math.abs(offset) > half;
        c.classList.toggle('active',       offset === 0);
        c.classList.toggle('side-one',     Math.abs(offset) === 1);
        c.classList.toggle('side-two',     Math.abs(offset) === 2);
        c.classList.toggle('hidden-slide', hidden);

        c.setAttribute('aria-hidden', hidden ? 'true' : 'false');
        c.setAttribute('tabindex', offset === 0 ? '0' : '-1');
        $$('a, button', c).forEach(el => el.setAttribute('tabindex', offset === 0 ? '0' : '-1'));
      });

      const count = $('#carouselCount');
      if (count) count.textContent =
        `${String(carouselIndex + 1).padStart(2,'0')} / ${String(carouselItems.length).padStart(2,'0')}`;

      if (dotsEl) {
        $$('button', dotsEl).forEach((b, i) => {
          b.classList.toggle('active', i === carouselIndex);
          b.setAttribute('aria-current', i === carouselIndex ? 'true' : 'false');
        });
      }
    }

    function moveCarousel(i) {
      carouselIndex = (i + carouselItems.length) % carouselItems.length;
      renderCarousel();
      resetCarouselTimer();
    }

    function resetCarouselTimer() {
      clearInterval(carouselTimer);
      if (carouselPaused || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      carouselTimer = setInterval(() => {
        carouselIndex = (carouselIndex + 1) % carouselItems.length;
        renderCarousel();
      }, 5200);
    }

    $('#carouselPrev')?.addEventListener('click', () => moveCarousel(carouselIndex - 1));
    $('#carouselNext')?.addEventListener('click', () => moveCarousel(carouselIndex + 1));

    const stage = $('#carouselStage');
    stage?.addEventListener('mouseenter', () => { carouselPaused = true; clearInterval(carouselTimer); });
    stage?.addEventListener('mouseleave', () => { carouselPaused = false; resetCarouselTimer(); });

    let touchStartX = 0;
    stage?.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
    stage?.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 35) moveCarousel(carouselIndex + (dx < 0 ? 1 : -1));
    }, { passive: true });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(renderCarousel, 150);
    });

    renderCarousel();
    resetCarouselTimer();
  }

  /* ============================================================
     3) PAGE: CATALOG
     ============================================================ */
  if ($('#catalogGrid')) initCatalogPage();

  function initCatalogPage() {
    const grid = $('#catalogGrid');
    let filter = 'all';
    const params = new URLSearchParams(location.search);
    const qFromURL = params.get('q');
    const type = params.get('type');
    const searchInput = $('#catalogSearch');

    if (type) filter = type;
    if (qFromURL && searchInput) searchInput.value = qFromURL;

    function renderCatalog() {
      const term = (searchInput?.value || '').toLowerCase().trim();
      const arr = works.filter(w =>
        (filter === 'all' || w.type === filter) &&
        (!type || w.type === type) &&
        (!term || (w.title + ' ' + w.genre).toLowerCase().includes(term))
      );

      grid.innerHTML = arr.length
        ? arr.map(card).join('')
        : `<div class="empty-state">
             <span>🎬</span>
             <h3>لا توجد نتائج مطابقة</h3>
             <p>جرّب كلمة بحث أخرى أو أزل الفلاتر.</p>
           </div>`;
    }

    renderCatalog();

    $$('.filters button').forEach(b => {
      b.classList.toggle('active', b.dataset.filter === filter);
      b.setAttribute('aria-pressed', b.dataset.filter === filter ? 'true' : 'false');
      b.addEventListener('click', () => {
        filter = b.dataset.filter;
        $$('.filters button').forEach(x => {
          x.classList.toggle('active', x === b);
          x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
        });
        renderCatalog();
      });
    });

    searchInput?.addEventListener('input', renderCatalog);
  }

  /* ============================================================
     4) PAGE: DETAILS
     ============================================================ */
  const detail = $('#detail');
  if (detail) {
    const params = new URLSearchParams(location.search);
    const work = works.find(w => w.id === params.get('id'));

    if (!work) {
      detail.innerHTML = `
        <div class="empty-state" style="padding:80px 7%">
          <span>😕</span>
          <h2>العمل غير موجود</h2>
          <p>ربما الرابط قديم أو خاطئ.</p>
          <a class="primary" href="catalog.html" style="margin-top:15px">تصفّح المكتبة</a>
        </div>`;
    } else {
      document.title = work.title + ' | BAZ PLAY';
      
      const joinArr = (arr) => arr && arr.length ? arr.join('، ') : '—';

      detail.innerHTML = `
        <section class="detail-hero" style="background-image:url('${esc(work.bg || work.image)}')">
          <div class="detail-copy">
            <small class="eyebrow">BAZ PLAY / تفاصيل العمل</small>
            <h1>${esc(work.title)}</h1>
            <div class="meta">${esc(work.year)} • ${work.type === 'movie' ? 'فيلم' : 'مسلسل'} • ${esc(work.genre)} • ${esc(work.duration)} • <b>★ ${esc(work.rating)}</b></div>
            <p>${esc(work.desc)}</p>
            <div class="buttons">
              <a class="primary" href="${work.type === 'series'
                ? 'episode.html?id=' + encodeURIComponent(work.id) + '&ep=1'
                : 'watch.html?id=' + encodeURIComponent(work.id) + '&ep=movie&translator=ahmed'}">
                ▶ ${work.type === 'series' ? 'اختر الحلقة' : 'ابدأ المشاهدة'}
              </a>
              <button class="glass" onclick="addToList('${esc(work.id)}')">＋ أضف إلى قائمتي</button>
            </div>
          </div>
        </section>
        <section class="detail-body">
          <h2>عن العمل</h2>
          <p>${esc(work.desc)}</p>
          
          <!-- 🟢 جدول معلومات IMDb الجديد -->
          <section class="imdb-info">
            <h2>معلومات تفصيلية</h2>
            <div class="info-grid">
              <div class="info-item"><span>تصنيف العمل</span><b>${joinArr(work.genres)}</b></div>
              <div class="info-item"><span>الجودة</span><b>${esc(work.quality || '—')}</b></div>
              <div class="info-item"><span>مستوى المشاهدة</span><b>${esc(work.rated || '—')}</b></div>
              <div class="info-item"><span>سنة الإنتاج</span><b>${esc(work.year || '—')}</b></div>
              <div class="info-item"><span>دول الإنتاج</span><b>${esc(work.country || '—')}</b></div>
              <div class="info-item"><span>المدة</span><b>${work.runtime ? work.runtime + ' دقيقة' : esc(work.duration)}</b></div>
              <div class="info-item"><span>رقم العمل (IMDb)</span><b><a href="https://www.imdb.com/title/${esc(work.imdbId)}/" target="_blank" style="color: var(--gold);">${esc(work.imdbId || '—')}</a></b></div>
              <div class="info-item"><span>الإخراج</span><b>${esc(work.director || '—')}</b></div>
              <div class="info-item full-width"><span>البطولة</span><b>${joinArr(work.cast)}</b></div>
            </div>
          </section>
          <!-- 🟢 نهاية جدول المعلومات -->

          ${work.type === 'series' ? `
            <div class="episodes">
              <h2>المواسم والحلقات</h2>
              <div class="season-tabs">
                <button class="active">الموسم الأول</button>
                ${work.duration === 'موسمان' ? '<button>الموسم الثاني</button>' : ''}
              </div>
              <div class="episode-grid">
                ${[1,2,3,4,5,6,7,8].map(n => `
                  <a href="episode.html?id=${encodeURIComponent(work.id)}&ep=${n}">
                    <span>الحلقة ${String(n).padStart(2,'0')}</span><span>▶</span>
                  </a>`).join('')}
              </div>
            </div>` : ''}
          <h2>قد يعجبك أيضاً</h2>
          <div class="row">${works.filter(x => x.id !== work.id).slice(0, 5).map(card).join('')}</div>
        </section>`;
    }
  }

  /* ============================================================
     5) PAGE: EPISODE
     ============================================================ */
  const epTitle = $('#epTitle');
  if (epTitle) {
    const params = new URLSearchParams(location.search);
    const work = works.find(w => w.id === params.get('id')) || works[0];
    const ep = params.get('ep') || '1';

    epTitle.textContent = `${work.title} — الحلقة ${String(ep).padStart(2, '0')}`;
    $('#backTitle').textContent = work.title;
    $('#backTitle').href = 'details.html?id=' + encodeURIComponent(work.id);

    $('#episodeTranslators').innerHTML = translators.map(t => `
      <article class="translator-card">
        <div class="avatar">${esc(t.avatar)}</div>
        <div>
          <h3><a href="translator.html?id=${encodeURIComponent(t.id)}">${esc(t.name)}</a>
              <span class="rating">★ ${esc(t.rating)}</span></h3>
          <p>ترجمة عربية معتمدة · ${esc(t.languages)}</p>
          <div class="statsline">
            <span>${t.votes} تقييمًا</span>
            <span>${t.count} ترجمة منشورة</span>
          </div>
        </div>
        <a class="primary" href="watch.html?id=${encodeURIComponent(work.id)}&ep=${ep}&translator=${encodeURIComponent(t.id)}">شاهد بهذه الترجمة</a>
      </article>`).join('');
  }

  /* ============================================================
     6) PAGE: WATCH
     ============================================================ */
  const watchTitle = $('#watchTitle');
  if (watchTitle) {
    const params = new URLSearchParams(location.search);
    const work = works.find(w => w.id === params.get('id')) || works[0];
    const ep = params.get('ep') || '1';
    const t  = translators.find(x => x.id === params.get('translator')) || translators[0];

    watchTitle.textContent = work.type === 'movie'
      ? work.title
      : `${work.title} — الحلقة ${String(ep).padStart(2, '0')}`;
    $('#watchBack').textContent = work.title;
    $('#watchBack').href = 'details.html?id=' + encodeURIComponent(work.id);
    $('#watchTranslator').textContent = 'الترجمة: ' + t.name;
    $('#otherTranslations').href = `episode.html?id=${encodeURIComponent(work.id)}&ep=${ep}`;
  }

  /* ============================================================
     7) PAGE: TRANSLATOR (Social-Style Profile)
     ============================================================ */
  const profile = $('#translatorProfile');
  if (profile) initTranslatorPage();

  function initTranslatorPage() {
    const params = new URLSearchParams(location.search);
    const t = translators.find(x => x.id === params.get('id')) || translators[0];

    const translatorWorks = t.works.map((name, i) => {
      return works.find(x => x.title === name) || works[i] || works[0];
    });

    const sampleReviews = [
      { name:"سارة", initial:"س", text:"ترجمة دقيقة وممتازة، الأسلوب قريب جداً من روح العمل الأصلي.", stars:5, time:"قبل 3 أيام" },
      { name:"خالد", initial:"خ", text:"من أفضل المترجمين على المنصة، التوقيت مضبوط دائماً.", stars:5, time:"قبل أسبوع" },
      { name:"نورة", initial:"ن", text:"أحببت كيف يحافظ على الفكاهة في الترجمة دون فقدان المعنى.", stars:4, time:"قبل أسبوعين" }
    ];

    document.title = 'المترجم ' + t.name + ' | BAZ PLAY';

    profile.innerHTML = `
      <div class="tp">
        <div class="tp-cover"><div class="tp-cover-glow"></div></div>

        <div class="tp-identity">
          <div class="tp-avatar">
            <div class="tp-avatar-ring"></div>
            <div class="tp-avatar-img">${esc(t.avatar)}</div>
            <span class="tp-avatar-status" title="متصل"></span>
          </div>
          <div class="tp-info">
            <h1 class="tp-name">
              ${esc(t.name)}
              <span class="tp-badge verify">مترجم معتمد</span>
            </h1>
            <div class="tp-handle">@baz.${esc(t.id)}</div>
            <p class="tp-bio">${esc(t.bio)}</p>
            <div class="tp-meta">
              <span>★ <b>${esc(t.rating)}</b> / 5</span>
              <span>💬 ${t.votes} تقييم</span>
              <span>🌐 ${esc(t.languages)}</span>
            </div>
          </div>
          <div class="tp-actions">
            <button class="tp-btn tp-btn-follow" id="followBtn"
                    onclick="toggleFollow()">＋ متابعة</button>
            <button class="tp-btn tp-btn-outline"
                    onclick="openShare()">↗ مشاركة</button>
          </div>
        </div>

        <div class="tp-stats">
          <div class="tp-stat"><b>${esc(t.followers)}</b><small>متابع</small></div>
          <div class="tp-stat"><b>${t.count}</b><small>ترجمة</small></div>
          <div class="tp-stat"><b>${esc(t.rating)}</b><small>التقييم</small></div>
          <div class="tp-stat"><b>${sampleReviews.length}</b><small>مراجعة</small></div>
        </div>

        <div class="tp-tabs" role="tablist">
          <button class="tp-tab active" data-tab="works"   role="tab" aria-selected="true">الأعمال</button>
          <button class="tp-tab"        data-tab="reviews" role="tab" aria-selected="false">التقييمات</button>
          <button class="tp-tab"        data-tab="about"   role="tab" aria-selected="false">عن المترجم</button>
        </div>

        <div class="tp-panel" data-panel="works">
          <div class="tp-works">
            ${translatorWorks.map(w => `
              <a class="tp-work" href="details.html?id=${encodeURIComponent(w.id)}">
                <img src="${esc(w.image)}" alt="${esc(w.title)}" loading="lazy"
                     style="object-position:${esc(w.focus || 'center')}">
                <div class="tp-work-info">
                  <h4>${esc(w.title)}</h4>
                  <small>★ ${esc(w.rating)} · ${esc(w.year)}</small>
                </div>
              </a>`).join('')}
          </div>
        </div>

        <div class="tp-panel" data-panel="reviews" hidden>
          <div class="tp-reviews">
            ${sampleReviews.map(r => `
              <div class="tp-review">
                <div class="tp-review-head">
                  <div class="tp-review-avatar">${esc(r.initial)}</div>
                  <div class="tp-review-user">
                    <b>${esc(r.name)}</b>
                    <small>${esc(r.time)}</small>
                  </div>
                  <div class="tp-review-stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
                </div>
                <p>${esc(r.text)}</p>
              </div>`).join('')}
          </div>
        </div>

        <div class="tp-panel" data-panel="about" hidden>
          <div class="tp-about">
            <h3>نبذة</h3>
            <p>${esc(t.bio)}</p>
            <h3>اللغات</h3>
            <p>${esc(t.languages)}</p>
            <h3>التخصصات</h3>
            <div class="tp-tags">
              <span class="tp-tag">دراما</span>
              <span class="tp-tag">خيال علمي</span>
              <span class="tp-tag">غموض</span>
              <span class="tp-tag">رومانسي</span>
              <span class="tp-tag">أكشن</span>
            </div>
          </div>
        </div>
      </div>`;

    /* ---------- Tabs ---------- */
    const tabs = profile.querySelectorAll('.tp-tab');
    const panels = profile.querySelectorAll('.tp-panel');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(x => {
          x.classList.remove('active');
          x.setAttribute('aria-selected', 'false');
        });
        panels.forEach(p => p.hidden = true);

        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');

        const target = profile.querySelector(`[data-panel="${tab.dataset.tab}"]`);
        if (target) target.hidden = false;
      });
    });

    /* ---------- Follow ---------- */
    const followKey = 'baz-follow-' + t.id;
    const followBtn = document.getElementById('followBtn');

    if (localStorage.getItem(followKey) === '1') setFollowState(true, false);

    window.toggleFollow = function () {
      const isFollowing = localStorage.getItem(followKey) === '1';
      localStorage.setItem(followKey, isFollowing ? '0' : '1');
      setFollowState(!isFollowing, true);
    };

    function setFollowState(following, notify) {
      if (!followBtn) return;
      if (following) {
        followBtn.classList.add('following');
        followBtn.textContent = '✓ متابَع';
      } else {
        followBtn.classList.remove('following');
        followBtn.textContent = '＋ متابعة';
      }
      if (notify) {
        toast(following ? 'تمت متابعة ' + t.name : 'تم إلغاء المتابعة');
      }
    }
  }

  /* ============================================================
     8) SHARE MODAL (Global — used in translator page)
     ============================================================ */
  const modal = $('#shareModal');

  window.openShare = function () {
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
  };

  window.closeShare = function () {
    if (!modal) return;
    modal.hidden = true;
    document.body.style.overflow = '';
  };

  window.copyLink = function (e) {
    e.preventDefault();
    navigator.clipboard?.writeText(location.href).then(() => {
      toast('تم نسخ الرابط');
      closeShare();
    }).catch(() => toast('تعذّر النسخ'));
  };

  window.shareTo = function (platform, e) {
    e.preventDefault();
    const url  = encodeURIComponent(location.href);
    const text = encodeURIComponent('شاهد هذا الملف على BAZ PLAY');
    const links = {
      whatsapp: `https://wa.me/?text=${text}%20${url}`,
      twitter:  `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      telegram: `https://t.me/share/url?url=${url}&text=${text}`
    };
    if (links[platform]) {
      window.open(links[platform], '_blank', 'noopener');
      closeShare();
    }
  };

  /* Escape closes share modal */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modal && !modal.hidden) closeShare();
  });

})();
