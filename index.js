document.addEventListener('DOMContentLoaded', () => {
  document.body.innerHTML = `
    <!-- Preloader (0:00 - 0:01) -->
    <div id="preloader">
      <div class="loader-pct"><span id="pct-val">0</span><sup>%</sup></div>
      <div class="loader-center-text">EVERY CLICK DRIVES REAL <span>GROWTH</span></div>
    </div>

    <!-- Ambient Red Ember Particles -->
    <canvas id="ember-canvas"></canvas>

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
      <!-- Hero Banner with Glowing Red/Black X (0:01 - 0:04) -->
      <section class="hero-banner">
        <div class="hero-x-shape"></div>

        <div class="hero-left">
          <div class="hero-kicker">Performance Marketer</div>
          <h1 class="hero-title">SANTHOSH M</h1>
          <p class="hero-desc">
            Turning ad spend into predictable revenue through scroll-stopping creative direction and high-ROAS paid acquisition funnels.
          </p>
          <a href="#campaigns" class="hero-btn">View Campaigns</a>
        </div>

        <!-- Replace with your transparent PNG cutout portrait -->
        <img
          src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=650&q=85"
          alt="Santhosh M"
          class="hero-subject"
        />

        <div class="hero-corner-tag">
          <div>Digital Growth</div>
          <div style="color:#fff;font-weight:700;">Strategist</div>
        </div>
      </section>

      <!-- 3-Column Metrics (0:05) -->
      <div class="metrics-row">
        <div class="stat-block">
          <h3>3<span>+</span></h3>
          <p>Years Experience</p>
        </div>
        <div class="stat-block">
          <h3>6</h3>
          <p>Core Services</p>
        </div>
        <div class="stat-block">
          <h3>14<span>+</span></h3>
          <p>Brands Scaled</p>
        </div>
      </div>

      <!-- Campaigns 4x2 Grid (0:07 - 0:09) -->
      <section id="campaigns" class="sec-wrap">
        <h2 class="sec-heading">CAMPAIGNS<span>.</span></h2>

        <div class="campaigns-grid">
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

      <!-- About Section with Triangular Hanger (0:10 - 0:12) -->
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

        <div class="hanger-stage">
          <div class="hanger-pin"></div>
          <div class="hanger-wires"></div>
          <div class="hanger-card">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=85"
              alt="Santhosh M Card"
            />
            <h4>SANTHOSH M</h4>
            <p>Growth & Ads Strategist</p>
          </div>
        </div>
      </section>

      <!-- Services 01-06 List (0:13 - 0:15) -->
      <section id="services" class="sec-wrap">
        <h2 class="sec-heading">SERVICES<span>.</span></h2>

        <div class="services-container">
          <div class="srv-item">
            <div class="srv-left">
              <span class="srv-num">01</span>
              <div class="srv-info">
                <h3>Performance Marketing & Paid Social</h3>
                <p>Full-funnel Meta and Google ad campaigns engineered for profitable customer acquisition.</p>
              </div>
            </div>
            <a href="#contact" class="srv-btn">Inquire Now</a>
          </div>

          <div class="srv-item">
            <div class="srv-left">
              <span class="srv-num">02</span>
              <div class="srv-info">
                <h3>Ad Creative & Hook Strategy</h3>
                <p>Scroll-stopping static and short-form video concepts tested to beat ad fatigue.</p>
              </div>
            </div>
            <a href="#contact" class="srv-btn">Inquire Now</a>
          </div>

          <div class="srv-item">
            <div class="srv-left">
              <span class="srv-num">03</span>
              <div class="srv-info">
                <h3>Landing Page & Funnel Optimization</h3>
                <p>High-converting page structure and persuasive messaging built to lift conversion rates.</p>
              </div>
            </div>
            <a href="#contact" class="srv-btn">Inquire Now</a>
          </div>

          <div class="srv-item">
            <div class="srv-left">
              <span class="srv-num">04</span>
              <div class="srv-info">
                <h3>Brand Positioning & Identity</h3>
                <p>Sharp market positioning that differentiates your offer and commands premium pricing.</p>
              </div>
            </div>
            <a href="#contact" class="srv-btn">Inquire Now</a>
          </div>

          <div class="srv-item">
            <div class="srv-left">
              <span class="srv-num">05</span>
              <div class="srv-info">
                <h3>Analytics, Tracking & Attribution</h3>
                <p>Clean pixel, CAPI, and GA4 setup so every dollar of ad spend is accurately measured.</p>
              </div>
            </div>
            <a href="#contact" class="srv-btn">Inquire Now</a>
          </div>

          <div class="srv-item">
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

      <!-- Marketing Skills 2x3 + My Toolkit 8 Icons (0:16 - 0:17) -->
      <section id="skills" class="sec-wrap">
        <h2 class="sec-heading">MARKETING SKILLS<span>.</span></h2>

        <div class="skills-grid">
          <div class="skill-item">
            <h4>Paid Acquisition</h4>
            <p>Meta Ads, Google Search, YouTube & Retargeting</p>
            <div class="skill-track"><div class="skill-fill" style="width:95%"></div></div>
          </div>

          <div class="skill-item">
            <h4>Direct-Response Copywriting</h4>
            <p>Ad Hooks, Landing Pages, VSLs & Email Flows</p>
            <div class="skill-track"><div class="skill-fill" style="width:90%"></div></div>
          </div>

          <div class="skill-item">
            <h4>Conversion Rate Optimization</h4>
            <p>A/B Testing, Funnel Audits & Heatmap Analysis</p>
            <div class="skill-track"><div class="skill-fill" style="width:88%"></div></div>
          </div>

          <div class="skill-item">
            <h4>Creative Direction</h4>
            <p>Ad Storyboarding, Visual Hierarchy & Brand Systems</p>
            <div class="skill-track"><div class="skill-fill" style="width:92%"></div></div>
          </div>

          <div class="skill-item">
            <h4>Data & Attribution</h4>
            <p>GA4, Meta CAPI, Cohort & ROAS Modeling</p>
            <div class="skill-track"><div class="skill-fill" style="width:87%"></div></div>
          </div>

          <div class="skill-item">
            <h4>Growth Strategy</h4>
            <p>Go-To-Market Launches & Offer Architecture</p>
            <div class="skill-track"><div class="skill-fill" style="width:94%"></div></div>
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

  // Form submit handler
  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message received! Santhosh will connect with you shortly.');
  });

  // Preloader 0% -> 100%
  let pct = 0;
  const pctEl = document.getElementById('pct-val');
  const preloader = document.getElementById('preloader');
  const timer = setInterval(() => {
    pct += Math.floor(Math.random() * 14) + 6;
    if (pct >= 100) {
      pct = 100;
      pctEl.textContent = pct;
      clearInterval(timer);
      setTimeout(() => preloader.classList.add('done'), 320);
    } else {
      pctEl.textContent = pct;
    }
  }, 40);

  // Floating Red Embers Canvas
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

  // Deck Fan-Out Reveal on Scroll for the 8 Campaign Cards
  const cards = document.querySelectorAll('.camp-card');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        cards.forEach((card, index) => {
          setTimeout(() => card.classList.add('revealed'), index * 85);
        });
        io.disconnect();
      }
    });
  }, { threshold: 0.2 });

  if (cards.length) io.observe(cards[0]);
});
