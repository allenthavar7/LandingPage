/* ==========================================================================
   CRCE Finance Club — Script
   Vanilla JS only. No frameworks, no libraries.
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ----------------------------------------------------------------------
     1. CUSTOM CURSOR
  ---------------------------------------------------------------------- */
  const cursorDot = document.getElementById('cursorDot');
  const cursorGlow = document.getElementById('cursorGlow');

  if (window.matchMedia('(hover: hover)').matches) {
    let mouseX = 0, mouseY = 0, glowX = 0, glowY = 0;

    window.addEventListener('mousemove', (e) => {
      mouseX = e.clientX; mouseY = e.clientY;
      cursorDot.style.left = mouseX + 'px';
      cursorDot.style.top = mouseY + 'px';
    });

    // Smooth-trailing glow via rAF
    const animateGlow = () => {
      glowX += (mouseX - glowX) * 0.16;
      glowY += (mouseY - glowY) * 0.16;
      cursorGlow.style.left = glowX + 'px';
      cursorGlow.style.top = glowY + 'px';
      requestAnimationFrame(animateGlow);
    };
    animateGlow();

    const hoverTargets = 'a, button, .journey-card, .feature-card, .roadmap-step';
    document.addEventListener('mouseover', (e) => {
      if (e.target.closest(hoverTargets)) {
        cursorDot.classList.add('hover');
        cursorGlow.classList.add('hover');
      }
    });
    document.addEventListener('mouseout', (e) => {
      if (e.target.closest(hoverTargets)) {
        cursorDot.classList.remove('hover');
        cursorGlow.classList.remove('hover');
      }
    });
  }

  /* ----------------------------------------------------------------------
     2. ANIMATED BACKGROUND PARTICLES
  ---------------------------------------------------------------------- */
  const bgCanvas = document.getElementById('bgCanvas');
  const particleCount = window.innerWidth < 720 ? 14 : 28;
  for (let i = 0; i < particleCount; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = 4 + Math.random() * 10;
    p.style.width = size + 'px';
    p.style.height = size + 'px';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.bottom = -Math.random() * 100 + 'px';
    p.style.animationDuration = (14 + Math.random() * 16) + 's';
    p.style.animationDelay = (Math.random() * 16) + 's';
    bgCanvas.appendChild(p);
  }

  /* ----------------------------------------------------------------------
     3. HERO FLOATING FINANCE ICONS
  ---------------------------------------------------------------------- */
  const heroIcons = document.getElementById('heroIcons');
  const iconSet = ['💹', '📈', '💰', '🪙', '📊', '💵', '🏦', '📉'];
  iconSet.forEach((icon, i) => {
    const el = document.createElement('span');
    el.textContent = icon;
    el.style.left = (5 + Math.random() * 90) + '%';
    el.style.top = (5 + Math.random() * 85) + '%';
    el.style.animationDelay = (i * 0.6) + 's';
    el.style.animationDuration = (7 + Math.random() * 5) + 's';
    heroIcons.appendChild(el);
  });

  /* ----------------------------------------------------------------------
     4. NAVBAR — shrink on scroll + mobile burger
  ---------------------------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const breadcrumb = document.getElementById('breadcrumb');

  const onScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const navBurger = document.getElementById('navBurger');
  const navLinks = document.getElementById('navLinks');
  navBurger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

  /* ----------------------------------------------------------------------
     5. THEME TOGGLE (Dark Mode)
  ---------------------------------------------------------------------- */
  const themeToggle = document.getElementById('themeToggle');
  const body = document.body;

  themeToggle.addEventListener('click', () => {
    const isDark = body.getAttribute('data-theme') === 'dark';
    body.setAttribute('data-theme', isDark ? 'light' : 'dark');
  });

  /* ----------------------------------------------------------------------
     6. RIPPLE EFFECT ON BUTTONS
  ---------------------------------------------------------------------- */
  document.querySelectorAll('.ripple').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const circle = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      circle.className = 'ripple-circle';
      circle.style.width = circle.style.height = size + 'px';
      circle.style.left = (e.clientX - rect.left - size / 2) + 'px';
      circle.style.top = (e.clientY - rect.top - size / 2) + 'px';
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 650);
    });
  });

  document.getElementById('heroCta').addEventListener('click', () => {
    document.getElementById('journey').scrollIntoView({ behavior: 'smooth' });
  });

  /* ----------------------------------------------------------------------
     7. JOURNEY SELECTION LOGIC (Beginner / Advanced)
  ---------------------------------------------------------------------- */
  const journeySelect = document.getElementById('journeySelect');
  const cardBeginner = document.getElementById('cardBeginner');
  const cardAdvanced = document.getElementById('cardAdvanced');
  const journeyBeginner = document.getElementById('journeyBeginner');
  const journeyAdvanced = document.getElementById('journeyAdvanced');
  const switchBtn = document.getElementById('switchJourney');
  const crumbCurrent = document.getElementById('crumbCurrent');
  const crumbSep = document.getElementById('crumbSep');

  let dashboardBuilt = false;

  function showBreadcrumb(label) {
    crumbCurrent.textContent = label;
    breadcrumb.classList.add('visible', 'show-extra');
  }
  function hideBreadcrumbExtra() {
    breadcrumb.classList.remove('show-extra');
  }

  function revealRoadmap(containerId) {
    const steps = document.querySelectorAll(`#${containerId} .roadmap-step`);
    steps.forEach((step, i) => {
      setTimeout(() => step.classList.add('shown'), i * 120);
    });
  }

  function openJourney(type) {
    const card = type === 'beginner' ? cardBeginner : cardAdvanced;
    const panel = type === 'beginner' ? journeyBeginner : journeyAdvanced;
    const otherCard = type === 'beginner' ? cardAdvanced : cardBeginner;
    const loader = type === 'beginner' ? document.getElementById('loaderBeginner') : document.getElementById('loaderAdvanced');
    const inner = type === 'beginner' ? document.getElementById('beginnerInner') : document.getElementById('advancedInner');
    const roadmapId = type === 'beginner' ? 'roadmapBeginner' : 'roadmapAdvanced';

    document.body.setAttribute('data-journey', type);

    // Card expand + fade other card
    card.classList.add('expanding');
    otherCard.classList.add('fading-out');

    setTimeout(() => {
      journeySelect.classList.add('fading');
      panel.classList.add('active');

      // auto scroll
      setTimeout(() => {
        panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);

      // 500ms loading animation
      setTimeout(() => {
        loader.classList.add('done');
        inner.classList.add('shown');
        revealRoadmap(roadmapId);

        if (type === 'advanced' && !dashboardBuilt) {
          buildDashboard();
          dashboardBuilt = true;
        }
      }, 500);

      switchBtn.classList.add('visible');
      showBreadcrumb(type === 'beginner' ? 'Beginner' : 'Advanced');
    }, 350);
  }

  function resetJourney() {
    document.body.setAttribute('data-journey', 'none');
    journeyBeginner.classList.remove('active');
    journeyAdvanced.classList.remove('active');
    document.getElementById('loaderBeginner').classList.remove('done');
    document.getElementById('loaderAdvanced').classList.remove('done');
    document.getElementById('beginnerInner').classList.remove('shown');
    document.getElementById('advancedInner').classList.remove('shown');
    document.querySelectorAll('.roadmap-step').forEach(s => s.classList.remove('shown'));

    cardBeginner.classList.remove('expanding', 'fading-out');
    cardAdvanced.classList.remove('expanding', 'fading-out');
    journeySelect.classList.remove('fading');

    switchBtn.classList.remove('visible');
    hideBreadcrumbExtra();

    document.getElementById('journey').scrollIntoView({ behavior: 'smooth' });
  }

  cardBeginner.addEventListener('click', () => openJourney('beginner'));
  cardAdvanced.addEventListener('click', () => openJourney('advanced'));
  cardBeginner.addEventListener('keypress', (e) => { if (e.key === 'Enter') openJourney('beginner'); });
  cardAdvanced.addEventListener('keypress', (e) => { if (e.key === 'Enter') openJourney('advanced'); });
  switchBtn.addEventListener('click', resetJourney);

  /* ----------------------------------------------------------------------
     8. QUANT DASHBOARD — Candlestick, Pie, Allocation bars, Heatmap
        (Pure CSS/JS, SVG only — no chart libraries)
  ---------------------------------------------------------------------- */
  function buildDashboard() {
    buildCandlestick();
    buildPie();
    buildAllocation();
    buildHeatmap();
  }

  function buildCandlestick() {
    const svg = document.getElementById('candleSvg');
    const ns = 'http://www.w3.org/2000/svg';
    const count = 18;
    const w = 320, h = 140, gap = w / count;
    let price = 70;

    for (let i = 0; i < count; i++) {
      const open = price;
      const change = (Math.random() - 0.45) * 22;
      const close = Math.max(15, Math.min(125, open + change));
      const high = Math.max(open, close) + Math.random() * 8;
      const low = Math.min(open, close) - Math.random() * 8;
      price = close;

      const x = i * gap + gap / 2;
      const isUp = close >= open;
      const color = isUp ? '#10B981' : '#EF4444';

      const wick = document.createElementNS(ns, 'line');
      wick.setAttribute('x1', x); wick.setAttribute('x2', x);
      wick.setAttribute('y1', h - high); wick.setAttribute('y2', h - low);
      wick.setAttribute('stroke', color); wick.setAttribute('stroke-width', '1.5');
      wick.style.opacity = '0';
      svg.appendChild(wick);

      const bodyTop = h - Math.max(open, close);
      const bodyHeight = Math.max(2, Math.abs(close - open));
      const rect = document.createElementNS(ns, 'rect');
      rect.setAttribute('x', x - gap * 0.28);
      rect.setAttribute('y', bodyTop);
      rect.setAttribute('width', gap * 0.56);
      rect.setAttribute('height', 0);
      rect.setAttribute('fill', color);
      rect.setAttribute('rx', '1.5');
      svg.appendChild(rect);

      setTimeout(() => {
        wick.style.transition = 'opacity 0.4s ease';
        wick.style.opacity = '1';
        rect.style.transition = 'height 0.5s cubic-bezier(.16,1,.3,1)';
        rect.setAttribute('height', bodyHeight);
      }, i * 60);
    }

    // periodically animate a new flicker on last candle for "live" feel
    setInterval(() => {
      const rects = svg.querySelectorAll('rect');
      if (!rects.length) return;
      const last = rects[rects.length - 1];
      last.style.transition = 'transform 0.3s ease';
      last.style.transformOrigin = 'center';
      last.style.transform = 'scaleY(1.08)';
      setTimeout(() => { last.style.transform = 'scaleY(1)'; }, 300);
    }, 2200);
  }

  function buildPie() {
    const data = [
      { label: 'Tech', value: 38, color: '#2563EB' },
      { label: 'Finance', value: 24, color: '#10B981' },
      { label: 'Energy', value: 18, color: '#F59E0B' },
      { label: 'Healthcare', value: 12, color: '#A855F7' },
      { label: 'Other', value: 8, color: '#64748B' },
    ];
    const svg = document.getElementById('pieSvg');
    const legend = document.getElementById('pieLegend');
    const ns = 'http://www.w3.org/2000/svg';
    const cx = 60, cy = 60, r = 50;
    let startAngle = -90;

    data.forEach((slice, idx) => {
      const angle = (slice.value / 100) * 360;
      const endAngle = startAngle + angle;
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('d', describeArc(cx, cy, r, startAngle, startAngle)); // start collapsed
      path.setAttribute('fill', slice.color);
      path.style.transformOrigin = `${cx}px ${cy}px`;
      svg.appendChild(path);

      setTimeout(() => {
        path.setAttribute('d', describeArc(cx, cy, r, startAngle, endAngle));
      }, idx * 130);

      const li = document.createElement('li');
      li.innerHTML = `<span class="pie-dot" style="background:${slice.color}"></span>${slice.label} ${slice.value}%`;
      legend.appendChild(li);

      startAngle = endAngle;
    });

    function polarToCartesian(cx, cy, r, angleDeg) {
      const a = (angleDeg) * Math.PI / 180;
      return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
    }
    function describeArc(cx, cy, r, startA, endA) {
      const start = polarToCartesian(cx, cy, r, endA);
      const end = polarToCartesian(cx, cy, r, startA);
      const largeArc = endA - startA <= 180 ? '0' : '1';
      return `M ${cx} ${cy} L ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y} Z`;
    }
  }

  function buildAllocation() {
    const data = [
      { label: 'Equities', value: 45, color: '#2563EB' },
      { label: 'Bonds', value: 25, color: '#10B981' },
      { label: 'Crypto', value: 15, color: '#F59E0B' },
      { label: 'Cash', value: 15, color: '#A855F7' },
    ];
    const container = document.getElementById('allocBars');
    data.forEach((row, i) => {
      const wrap = document.createElement('div');
      wrap.className = 'alloc-row';
      wrap.innerHTML = `
        <span style="width:54px">${row.label}</span>
        <span class="alloc-track"><span class="alloc-fill" style="background:${row.color}"></span></span>
        <span style="width:30px;text-align:right">${row.value}%</span>
      `;
      container.appendChild(wrap);
      setTimeout(() => {
        wrap.querySelector('.alloc-fill').style.width = row.value + '%';
      }, 200 + i * 150);
    });
  }

  function buildHeatmap() {
    const grid = document.getElementById('heatmapGrid');
    const colors = ['#0F172A', '#1E3A8A', '#2563EB', '#10B981', '#34D399'];
    const cells = 35;
    for (let i = 0; i < cells; i++) {
      const cell = document.createElement('div');
      cell.className = 'heat-cell';
      const color = colors[Math.floor(Math.random() * colors.length)];
      cell.style.background = color;
      grid.appendChild(cell);
      setTimeout(() => cell.classList.add('shown'), i * 22);
    }
  }

  /* ----------------------------------------------------------------------
     9. SCROLL REVEAL (Features, Timeline, Counters)
  ---------------------------------------------------------------------- */
  document.querySelectorAll('.feature-card, .dash-card').forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ----------------------------------------------------------------------
     10. TIMELINE — highlight on scroll
  ---------------------------------------------------------------------- */
  const timelineSteps = document.querySelectorAll('.t-step');
  const timelineFill = document.getElementById('timelineFill');

  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const idx = Array.from(timelineSteps).indexOf(entry.target);
        for (let i = 0; i <= idx; i++) timelineSteps[i].classList.add('active');
        const pct = ((idx + 1) / timelineSteps.length) * 100;
        timelineFill.style.width = pct + '%';
      }
    });
  }, { threshold: 0.6 });

  timelineSteps.forEach(step => timelineObserver.observe(step));

  /* ----------------------------------------------------------------------
     11. ANIMATED COUNTERS
  ---------------------------------------------------------------------- */
  const counters = document.querySelectorAll('.counter-num');
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  counters.forEach(c => counterObserver.observe(c));

  function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const duration = 1400;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = target;
    }
    requestAnimationFrame(tick);
  }

});