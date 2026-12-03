document.addEventListener('DOMContentLoaded', () => {
  document.body.innerHTML = `
    <!-- Preloader with Glitch Exit (0:00 - 0:01.3) -->
    <div id="preloader">
      <div class="loader-pct"><span id="pct-val">0</span><sup>%</sup></div>
      <div class="loader-center-text" id="loader-tagline">EVERY CLICK DRIVES REAL <span>GROWTH</span></div>
    </div>

    <!-- Cursor Red Aura & Ambient Ember Particles -->
    <div class="cursor-aura" id="cursor-aura"></div>
    <canvas id="ember-canvas"></canvas>

    <!-- Floating Preview Box for Services Hover -->
    <div class="srv-floating-preview" id="srv-preview">
      <div class="fp-tag" id="fp-tag">AVG CLIENT RESULT</div>
      <div class="fp-stat" id="fp-stat">4.8X ROAS</div>
    </div>

    <!-- Header -->
    <header class="navbar">
      <a href="#" class="nav-logo">SANTHOSH M</a>
      <nav class="nav-links">
        <a href="#campaigns">Campaigns</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
      <a href="#contact" class="nav-cta">Let's Talk</a>
    </header>

    <main>
      <!-- Hero Banner with Multi-Layer Mouse Parallax (0:01.6 - 0:04.3) -->
      <div class="hero-stage" id="hero-stage">
        <section class="hero-banner" id="hero-banner">
          <div class="hero-spotlight"></div>
          <div class="hero-x-shape" id="hero-x"></div>

          <div class="hero-left" id="hero-left">
            <div class="hero-kicker">Performance Marketer</div>
            <h1 class="hero-title">SANTHOSH M</h1>
            <p class="hero-desc">
              Turning ad spend into predictable revenue through scroll-stopping creative direction and high-ROAS paid acquisition funnels.
            </p>
            <a href="#campaigns" class="hero-btn">View Campaigns</a>
          </div>

          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=650&q=85"
            alt="Santhosh M"
            class="hero-subject"
            id="hero-subject"
          />

          <div class="hero-corner-tag">
            <div>Digital Growth</div>
            <div style="color:#fff;font-weight:700;">Strategist</div>
          </div>
        </section>
      </div>

      <!-- 3-Column Metrics (0:05) -->
      <div class="metrics-row">
        <div class="stat-block">
          <h3><span class="count-num" data-target="3">0</span><span>+</span></h3>
          <p>Years Experience</p>
        </div>
        <div class="stat-block">
          <h3><span class="count-num" data-target="6">0</span></h3>
          <p>Core Services</p>
        </div>
        <div class="stat-block">
          <h3><span class="count-num" data-target="14">0</span><span>+</span></h3>
          <p>Brands Scaled</p>
        </div>
      </div>

      <!-- Campaigns 4x2 Deck-Deal Grid (0:07.3 - 0:09.6) -->
      <section id="campaigns" class="sec-wrap">
        <h2 class="sec-heading">CAMPAIGNS<span>.</span></h2>

        <div class="campaigns-grid" id="campaigns-grid">
          <div class="camp-card style-red">
            <div class="camp-top"><span>Meta Ads</span><span class="camp-badge">D2C</span></div>
            <div class="camp-metric">4.8X <span>ROAS</span></div>
            <div class="camp-footer">Apparel Scale Campaign</div>
          </div>

          <div class="camp-card style-dark">
            <div class="camp-top"><span>Lead Gen</span><span class="camp-badge">B2B</span></div>
            <div class="camp-metric">-42% <span>CPA</span></div>
            <div class="camp-footer">SaaS Acquisition Funnel</div>
          </div>

          <div class="camp-card style-split">
            <div class="camp-top"><span>Creative</span><span class="camp-badge">REELS</span></div>
            <div class="camp-metric">1.4M <span>VIEWS</span></div>
            <div class="camp-footer">Viral Hook Framework</div>
          </div>

          <div class="camp-card style-dark">
            <div class="camp-top"><span>Google Ads</span><span class="camp-badge">SEARCH</span></div>
            <div class="camp-metric">310% <span>ROI</span></div>
            <div class="camp-footer">High-Intent Capture</div>
          </div>

          <div class="camp-card style-dark">
            <div class="camp-top"><span>CRO</span><span class="camp-badge">FUNNEL</span></div>
            <div class="camp-metric">+185% <span>CVR</span></div>
            <div class="camp-footer">Landing Page Redesign</div>
          </div>

          <div class="camp-card style-red">
            <div class="camp-top"><span>Retention</span><span class="camp-badge">EMAIL</span></div>
            <div class="camp-metric">38% <span>LTV LIFT</span></div>
            <div class="camp-footer">Automated Flow System</div>
          </div>

          <div class="camp-card style-dark">
            <div class="camp-top"><span>E-Commerce</span><span class="camp-badge">SCALE</span></div>
            <div class="camp-metric">$120K<span>/MO</span></div>
            <div class="camp-footer">Q4 Paid Social Sprint</div>
          </div>

          <div class="camp-card style-split">
            <div class="camp-top"><span>Brand</span><span class="camp-badge">LAUNCH</span></div>
            <div class="camp-metric">6.2X <span>MER</span></div>
            <div class="camp-footer">Omnichannel Go-To-Market</div>
          </div>
        </div>
      </section>

      <!-- About Section with Spring-Physics Hanging Card (0:10.3 - 0:12.6) -->
      <section id="about" class="about-section">
        <div class="about-left">
          <h2>ABOUT <span>SANTHOSH.</span></h2>
          <div class="about-lines">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
          <p>
            I help ambitious brands cut through noisy feeds with data-backed paid media, direct-response copywriting, and conversion-focused creative direction. Every campaign is built from the ground up to maximize return on ad spend and turn cold traffic into loyal customers.
          </p>
        </div>

        <div class="hanger-stage" id="hanger-stage">
          <div class="hanger-pin"></div>
          <div class="hanger-pivot" id="hanger-pivot">
            <div class="hanger-wires"></div>
            <div class="hanger-card" id="hanger-card">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=85"
                alt="Santhosh M Card"
              />
              <h4>SANTHOSH M</h4>
              <p>Growth & Ads Strategist</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Services 01-06 with Cursor Hover Preview (0:13.6 - 0:15.3) -->
      <section id="services" class="sec-wrap">
        <h2 class="sec-heading">SERVICES<span>.</span></h2>

        <div class="services-container" id="services-list">
          <div class="srv-item" data-tag="PAID SOCIAL" data-stat="4.8X AVG ROAS">
            <div class="srv-left">
              <span class="srv-num">01</span>
              <div class="srv-info">
                <h3>Performance Marketing & Paid Social</h3>
                <p>Full-funnel Meta and Google ad campaigns engineered for profitable customer acquisition.</p>
              </div>
            </div>
            <a href="#contact" class="srv-btn">Inquire Now</a>
          </div>

          <div class="srv-item" data-tag="CREATIVE LAB" data-stat="3.2X THUMBSTOP">
            <div class="srv-left">
              <span class="srv-num">02</span>
              <div class="srv-info">
                <h3>Ad Creative & Hook Strategy</h3>
                <p>Scroll-stopping static and short-form video concepts tested to beat ad fatigue.</p>
              </div>
            </div>
            <a href="#contact" class="srv-btn">Inquire Now</a>
          </div>

          <div class="srv-item" data-tag="FUNNEL CRO" data-stat="+185% CONV. LIFT">
            <div class="srv-left">
              <span class="srv-num">03</span>
              <div class="srv-info">
                <h3>Landing Page & Funnel Optimization</h3>
                <p>High-converting page structure and persuasive messaging built to lift conversion rates.</p>
              </div>
            </div>
            <a href="#contact" class="srv-btn">Inquire Now</a>
          </div>

          <div class="srv-item" data-tag="IDENTITY" data-stat="14+ BRANDS SCALED">
            <div class="srv-left">
              <span class="srv-num">04</span>
              <div class="srv-info">
                <h3>Brand Positioning & Identity</h3>
                <p>Sharp market positioning that differentiates your offer and commands premium pricing.</p>
              </div>
            </div>
            <a href="#contact" class="srv-btn">Inquire Now</a>
          </div>

          <div class="srv-item" data-tag="ATTRIBUTION" data-stat="100% CAPI ACCURACY">
            <div class="srv-left">
              <span class="srv-num">05</span>
              <div class="srv-info">
                <h3>Analytics, Tracking & Attribution</h3>
                <p>Clean pixel, CAPI, and GA4 setup so every dollar of ad spend is accurately measured.</p>
              </div>
            </div>
            <a href="#contact" class="srv-btn">Inquire Now</a>
          </div>

          <div class="srv-item" data-tag="LIFECYCLE" data-stat="+38% REPEAT LTV">
            <div class="srv-left">
              <span class="srv-num">06</span>
              <div class="srv-info">
                <h3>Retention & Lifecycle Automation</h3>
                <p>Email and remarketing sequences that turn one-time buyers into repeat revenue.</p>
              </div>
            </div>
            <a href="#contact" class="srv-btn">Inquire Now</a>
          </div>
        </div>
      </section>

      <!-- Marketing Skills 2x3 + Magnetic Toolkit Icons (0:16 - 0:17) -->
      <section id="skills" class="sec-wrap">
        <h2 class="sec-heading">MARKETING SKILLS<span>.</span></h2>

        <div class="skills-grid" id="skills-grid">
          <div class="skill-item">
            <h4>Paid Acquisition</h4>
            <p>Meta Ads, Google Search, YouTube & Retargeting</p>
            <div class="skill-track"><div class="skill-fill" data-width="95%"></div></div>
          </div>

          <div class="skill-item">
            <h4>Direct-Response Copywriting</h4>
            <p>Ad Hooks, Landing Pages, VSLs & Email Flows</p>
            <div class="skill-track"><div class="skill-fill" data-width="90%"></div></div>
          </div>

          <div class="skill-item">
            <h4>Conversion Rate Optimization</h4>
            <p>A/B Testing, Funnel Audits & Heatmap Analysis</p>
            <div class="skill-track"><div class="skill-fill" data-width="88%"></div></div>
          </div>

          <div class="skill-item">
            <h4>Creative Direction</h4>
            <p>Ad Storyboarding, Visual Hierarchy & Brand Systems</p>
            <div class="skill-track"><div class="skill-fill" data-width="92%"></div></div>
          </div>

          <div class="skill-item">
            <h4>Data & Attribution</h4>
            <p>GA4, Meta CAPI, Cohort & ROAS Modeling</p>
            <div class="skill-track"><div class="skill-fill" data-width="87%"></div></div>
          </div>

          <div class="skill-item">
            <h4>Growth Strategy</h4>
            <p>Go-To-Market Launches & Offer Architecture</p>
            <div class="skill-track"><div class="skill-fill" data-width="94%"></div></div>
          </div>
        </div>

        <h2 class="sec-heading" style="font-size:1.8rem; margin-bottom:28px;">MY TOOLKIT<span>.</span></h2>
        <div class="toolkit-row">
          <div class="tool-tile"><div class="tool-icon-box" style="color:#1877f2;">M</div><span class="tool-name">Meta Ads</span></div>
          <div class="tool-tile"><div class="tool-icon-box" style="color:#4285f4;">G</div><span class="tool-name">Google Ads</span></div>
          <div class="tool-tile"><div class="tool-icon-box" style="color:#f9ab00;">GA4</div><span class="tool-name">Analytics</span></div>
          <div class="tool-tile"><div class="tool-icon-box" style="color:#a259ff;">Fg</div><span class="tool-name">Figma</span></div>
          <div class="tool-tile"><div class="tool-icon-box" style="color:#9999ff;">Pr</div><span class="tool-name">Premiere</span></div>
          <div class="tool-tile"><div class="tool-icon-box" style="color:#95bf47;">Sh</div><span class="tool-name">Shopify</span></div>
          <div class="tool-tile"><div class="tool-icon-box" style="color:#ff3c00;">Hj</div><span class="tool-name">Hotjar</span></div>
          <div class="tool-tile"><div class="tool-icon-box" style="color:#ffffff;">N</div><span class="tool-name">Notion</span></div>
        </div>
      </section>

      <!-- Contact Card (0:18) -->
      <section id="contact" class="sec-wrap">
        <h2 class="sec-heading">CONTACT<span>.</span></h2>

        <div class="contact-card">
          <form id="contact-form">
            <div class="c-field">
              <label>Name</label>
              <input type="text" placeholder="Your full name" required />
            </div>
            <div class="c-field">
              <label>Email</label>
              <input type="email" placeholder="you@brand.com" required />
            </div>
            <div class="c-field">
              <label>Message</label>
              <textarea rows="3" placeholder="Tell me about your campaign goals..." required></textarea>
            </div>
            <button type="submit" class="c-submit">Send Message</button>
          </form>

          <div class="c-socials">
            <a href="#" aria-label="Instagram">IG</a>
            <a href="#" aria-label="LinkedIn">IN</a>
            <a href="#" aria-label="X">X</a>
            <a href="#" aria-label="Email">@</a>
          </div>
        </div>
      </section>
    </main>

    <footer>&copy; 2026 SANTHOSH M. All Rights Reserved.</footer>
  `;

  // =========================================================
  // 1. PRELOADER COUNTER + GLITCH EXIT (0:00 - 0:01.3)
  // =========================================================
  let pct = 0;
  const pctEl = document.getElementById('pct-val');
  const taglineEl = document.getElementById('loader-tagline');
  const preloader = document.getElementById('preloader');

  const timer = setInterval(() => {
    pct += Math.floor(Math.random() * 14) + 7;
    if (pct >= 100) {
      pct = 100;
      pctEl.textContent = pct;
      clearInterval(timer);
      taglineEl.classList.add('glitching');
      setTimeout(() => {
        preloader.classList.add('slide-up');
        animateMetricNumbers();
      }, 380);
    } else {
      pctEl.textContent = pct;
    }
  }, 38);

  // =========================================================
  // 2. GLOBAL MOUSE AURA & HERO 3D MULTI-LAYER PARALLAX (0:02 - 0:04)
  // =========================================================
  const aura = document.getElementById('cursor-aura');
  const heroBanner = document.getElementById('hero-banner');
  const heroX = document.getElementById('hero-x');
  const heroSubject = document.getElementById('hero-subject');
  const heroLeft = document.getElementById('hero-left');

  window.addEventListener('mousemove', (e) => {
    aura.style.left = `${e.clientX}px`;
    aura.style.top = `${e.clientY}px`;
  });

  heroBanner.addEventListener('mousemove', (e) => {
    const rect = heroBanner.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;   // 0 -> 1
    const relY = (e.clientY - rect.top) / rect.height;   // 0 -> 1
    const normX = (relX - 0.5) * 2;                      // -1 -> 1
    const normY = (relY - 0.5) * 2;                      // -1 -> 1

    heroBanner.style.setProperty('--mx', `${relX * 100}%`);
    heroBanner.style.setProperty('--my', `${relY * 100}%`);

    // Subtle card 3D tilt + layered depth parallax
    heroBanner.style.transform = `rotateY(${normX * 3.5}deg) rotateX(${-normY * 3.5}deg)`;
    heroX.style.transform = `translate(${normX * -22}px, calc(-50% + ${normY * -18}px)) rotate(${normX * 4}deg)`;
    heroSubject.style.transform = `translate3d(${normX * 16}px, ${normY * 8}px, 0)`;
    heroLeft.style.transform = `translate3d(${normX * 10}px, ${normY * 6}px, 0)`;
  });

  heroBanner.addEventListener('mouseleave', () => {
    heroBanner.style.transform = 'rotateY(0deg) rotateX(0deg)';
    heroX.style.transform = 'translate(0px, -50%) rotate(0deg)';
    heroSubject.style.transform = 'translate3d(0, 0, 0)';
    heroLeft.style.transform = 'translate3d(0, 0, 0)';
  });

  // =========================================================
  // 3. METRICS COUNT-UP ANIMATION (0:05)
  // =========================================================
  function animateMetricNumbers() {
    document.querySelectorAll('.count-num').forEach((el) => {
      const target = +el.dataset.target;
      let curr = 0;
      const step = setInterval(() => {
        curr += 1;
        el.textContent = curr;
        if (curr >= target) clearInterval(step);
      }, 65);
    });
  }

  // =========================================================
  // 4. CAMPAIGNS 3D DECK-SHUFFLE DEAL + CARD 3D TILT (0:07.3 - 0:09.6)
  // =========================================================
  const grid = document.getElementById('campaigns-grid');
  const cards = Array.from(document.querySelectorAll('.camp-card'));

  // Position all cards at the center deck origin initially
  function setDeckStackedState() {
    const gridRect = grid.getBoundingClientRect();
    const centerX = gridRect.width / 2;
    const centerY = gridRect.height / 2;

    cards.forEach((card, i) => {
      const cRect = card.getBoundingClientRect();
      const cardCenterX = (cRect.left - gridRect.left) + cRect.width / 2;
      const cardCenterY = (cRect.top - gridRect.top) + cRect.height / 2;
      const dx = centerX - cardCenterX;
      const dy = centerY - cardCenterY;
      const rot = (i % 2 === 0 ? -1 : 1) * (6 + i * 1.5);
      card.style.transform = `translate(${dx}px, ${dy}px) scale(0.32) rotate(${rot}deg)`;
    });
  }

  setDeckStackedState();

  const deckObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      cards.forEach((card, idx) => {
        setTimeout(() => {
          card.classList.add('dealt');
          card.style.transform = 'translate(0px, 0px) scale(1) rotate(0deg)';
          setTimeout(() => card.classList.add('tilt-ready'), 750);
        }, idx * 80);
      });
      deckObserver.disconnect();
    }
  }, { threshold: 0.22 });

  deckObserver.observe(grid);

  // 3D Tilt & Glossy Sheen on Individual Campaign Card Hover
  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      if (!card.classList.contains('tilt-ready')) return;
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      const y = (e.clientY - r.top) / r.height;
      card.style.setProperty('--cx', `${x * 100}%`);
      card.style.setProperty('--cy', `${y * 100}%`);
      const rotY = (x - 0.5) * 22;
      const rotX = (0.5 - y) * 22;
      card.style.transform = `perspective(700px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.04)`;
    });

    card.addEventListener('mouseleave', () => {
      if (!card.classList.contains('tilt-ready')) return;
      card.style.transform = 'perspective(700px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  });

  // =========================================================
  // 5. ABOUT SECTION SPRING-PHYSICS PENDULUM HANGER (0:10.3 - 0:12.6)
  // =========================================================
  const pivot = document.getElementById('hanger-pivot');
  const hangerCard = document.getElementById('hanger-card');
  let angleZ = 0;
  let velZ = 0;
  let angleY = 0;
  let velY = 0;

  // Give it an initial swing when scrolled into view
  const aboutObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      velZ = 1.4;
      velY = 2.2;
    }
  }, { threshold: 0.35 });
  aboutObserver.observe(document.getElementById('about'));

  // Mouse interaction: nudges & twists the hanging ID card realistically
  hangerCard.addEventListener('mousemove', (e) => {
    const r = hangerCard.getBoundingClientRect();
    const normX = ((e.clientX - r.left) / r.width - 0.5) * 2;
    velZ += normX * 0.22;
    velY += normX * 0.45;
  });

  function updatePendulum() {
    // Ambient micro-breeze + Hooke's law spring damping
    const ambient = Math.sin(Date.now() * 0.0022) * 0.035;
    velZ += (-0.035 * angleZ) + ambient;
    velZ *= 0.94;
    angleZ += velZ;

    velY += (-0.04 * angleY);
    velY *= 0.92;
    angleY += velY;

    pivot.style.transform = `rotateZ(${angleZ}deg) rotateY(${angleY}deg)`;
    requestAnimationFrame(updatePendulum);
  }
  updatePendulum();

  // =========================================================
  // 6. SERVICES CURSOR-TRACKING FLOATING PREVIEW (0:13.6 - 0:15.3)
  // =========================================================
  const srvPreview = document.getElementById('srv-preview');
  const fpTag = document.getElementById('fp-tag');
  const fpStat = document.getElementById('fp-stat');
  const srvItems = document.querySelectorAll('.srv-item');

  srvItems.forEach((item) => {
    item.addEventListener('mouseenter', () => {
      fpTag.textContent = item.dataset.tag;
      fpStat.textContent = item.dataset.stat;
      srvPreview.classList.add('active');
    });

    item.addEventListener('mousemove', (e) => {
      srvPreview.style.left = `${e.clientX}px`;
      srvPreview.style.top = `${e.clientY}px`;
    });

    item.addEventListener('mouseleave', () => {
      srvPreview.classList.remove('active');
    });
  });

  // =========================================================
  // 7. SKILLS PROGRESS FILL & MAGNETIC TOOLKIT ICONS (0:16 - 0:17)
  // =========================================================
  const skillsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll('.skill-fill').forEach((bar) => {
        bar.style.width = bar.dataset.width;
      });
      skillsObserver.disconnect();
    }
  }, { threshold: 0.25 });
  skillsObserver.observe(document.getElementById('skills-grid'));

  document.querySelectorAll('.tool-tile').forEach((tile) => {
    const box = tile.querySelector('.tool-icon-box');
    tile.addEventListener('mousemove', (e) => {
      const r = tile.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.35;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.35;
      box.style.transform = `translate(${dx}px, ${dy - 4}px) scale(1.08)`;
    });
    tile.addEventListener('mouseleave', () => {
      box.style.transform = 'translate(0px, 0px) scale(1)';
    });
  });

  // =========================================================
  // 8. FLOATING RED EMBER PARTICLES CANVAS
  // =========================================================
  const canvas = document.getElementById('ember-canvas');
  const ctx = canvas.getContext('2d');
  const embers = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  for (let i = 0; i < 95; i++) {
    embers.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2 + 0.5,
      vy: Math.random() * 0.75 + 0.25,
      vx: (Math.random() - 0.5) * 0.35,
      a: Math.random() * 0.8 + 0.2
    });
  }

  function renderEmbers() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const e of embers) {
      e.y -= e.vy;
      e.x += e.vx;
      if (e.y < -5) {
        e.y = canvas.height + 5;
        e.x = Math.random() * canvas.width;
      }
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 45, 45, ${e.a})`;
      ctx.shadowBlur = 8;
      ctx.shadowColor = '#e50914';
      ctx.fill();
    }
    requestAnimationFrame(renderEmbers);
  }
  renderEmbers();

  // Contact form submit
  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message received! Santhosh will connect with you shortly.');
  });
});
