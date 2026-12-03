document.addEventListener('DOMContentLoaded', () => {
  // 1. Inject Fonts & External Stylesheet into <head>
  document.title = 'Santhosh M — Digital Marketing & Brand Portfolio';

  const headLinks = [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Syne:wght@700;800&display=swap' },
    { rel: 'stylesheet', href: 'style.css' }
  ];

  headLinks.forEach(attrs => {
    const link = document.createElement('link');
    Object.entries(attrs).forEach(([key, val]) => {
      if (key === 'crossorigin') link.crossOrigin = val;
      else link[key] = val;
    });
    document.head.appendChild(link);
  });

  // 2. Render Application Markup
  document.body.innerHTML = `
    <div id="preloader">
      <div class="loader-counter" id="loader-num">0%</div>
      <div class="loader-tagline">EVERY CLICK DRIVES REAL...</div>
    </div>

    <canvas id="particle-canvas"></canvas>

    <header>
      <a href="#" class="brand-logo">SANTHOSH<span>.</span>M</a>
      <nav>
        <a href="#campaigns">Campaigns</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#skills">Skills</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>

    <main>
      <section class="hero">
        <div>
          <span class="hero-badge">Performance & Brand Growth</span>
          <h1>SANTHOSH M<span style="color: var(--accent-red);">.</span></h1>
          <p>
            Digital Marketing Strategist crafting high-converting ad campaigns, bold brand identities, and data-backed growth funnels that make audiences stop scrolling.
          </p>
          <a href="#contact" class="btn-primary">Start a Campaign</a>
        </div>

        <div class="hero-visual">
          <div class="red-x-bg"></div>
          <img 
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80" 
            alt="Santhosh M Portrait" 
            class="hero-portrait"
          />
        </div>
      </section>

      <div class="metrics-strip">
        <div class="metric-item">
          <h3>3<span>+</span></h3>
          <p>Years Experience</p>
        </div>
        <div class="metric-item">
          <h3>6</h3>
          <p>Core Specializations</p>
        </div>
        <div class="metric-item">
          <h3>14<span>+</span></h3>
          <p>Brands Scaled</p>
        </div>
      </div>

      <section id="campaigns">
        <h2 class="section-title">CAMPAIGNS<span>.</span></h2>
        <p class="section-sub">Selected high-ROAS performance campaigns, creative ad funnels, and brand launches.</p>

        <div class="campaigns-grid">
          <div class="campaign-card">
            <div class="campaign-thumb">4.8x ROAS E-COM SCALE</div>
            <div class="campaign-info">
              <span class="campaign-tag">Meta & Google Ads</span>
              <h4>D2C Apparel Launch</h4>
              <p>Full-funnel paid acquisition strategy generating 4.8x return on ad spend in 60 days.</p>
            </div>
          </div>

          <div class="campaign-card">
            <div class="campaign-thumb">-42% CPA REDUCTION</div>
            <div class="campaign-info">
              <span class="campaign-tag">Lead Generation</span>
              <h4>SaaS Growth Engine</h4>
              <p>Restructured landing page copy and retargeting creatives to cut acquisition costs nearly in half.</p>
            </div>
          </div>

          <div class="campaign-card">
            <div class="campaign-thumb">1.2M+ ORGANIC VIEWS</div>
            <div class="campaign-info">
              <span class="campaign-tag">Content Strategy</span>
              <h4>Viral Short-Form Series</h4>
              <p>Hook-driven reel framework engineered for retention, shares, and inbound profile conversions.</p>
            </div>
          </div>

          <div class="campaign-card">
            <div class="campaign-thumb">+185% CONVERSION LIFT</div>
            <div class="campaign-info">
              <span class="campaign-tag">CRO & Copywriting</span>
              <h4>High-Ticket Funnel</h4>
              <p>Rebuilt landing page architecture, offer positioning, and email follow-up automation.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="about">
        <div class="about-grid">
          <div class="about-text">
            <h2>ABOUT <span>SANTHOSH.</span></h2>
            <p>
              Most brands burn budget on pretty visuals that fail to convert. I bridge the gap between scroll-stopping creative direction and ruthless performance analytics.
            </p>
            <p>
              From paid social scaling and conversion rate optimization to complete brand positioning, every campaign is engineered around measurable revenue impact.
            </p>
            <a href="#campaigns" class="btn-outline" style="margin-top:10px;">Explore Work</a>
          </div>

          <div class="hanging-wrapper">
            <div class="hanging-string"></div>
            <div class="hanging-card">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=500&q=80" 
                alt="Santhosh M Card"
              />
              <div class="hanging-caption">SANTHOSH M // STRATEGIST</div>
            </div>
          </div>
        </div>
      </section>

      <section id="services">
        <h2 class="section-title">SERVICES<span>.</span></h2>
        <p class="section-sub">End-to-end growth systems tailored to scale attention and revenue.</p>

        <div class="services-list">
          <div class="service-row">
            <div>
              <h3>Performance Marketing (Meta & Google Ads)</h3>
              <p>Data-driven media buying, A/B creative testing, and audience scaling for maximum ROAS.</p>
            </div>
            <a href="#contact" class="btn-outline">Inquire</a>
          </div>

          <div class="service-row">
            <div>
              <h3>Conversion-Focused Brand Strategy</h3>
              <p>Positioning, messaging frameworks, and visual identity systems built to command authority.</p>
            </div>
            <a href="#contact" class="btn-outline">Inquire</a>
          </div>

          <div class="service-row">
            <div>
              <h3>Landing Page & Funnel Optimization</h3>
              <p>High-velocity landing pages and persuasive copywriting engineered to turn clicks into customers.</p>
            </div>
            <a href="#contact" class="btn-outline">Inquire</a>
          </div>

          <div class="service-row">
            <div>
              <h3>Short-Form Content Direction</h3>
              <p>Scroll-stopping scripts, hooks, and visual pacing designed for modern social algorithms.</p>
            </div>
            <a href="#contact" class="btn-outline">Inquire</a>
          </div>
        </div>
      </section>

      <section id="skills">
        <h2 class="section-title">MARKETING <span>SKILLS.</span></h2>
        <p class="section-sub">Core competencies powering every campaign.</p>

        <div class="skills-grid">
          <div class="skill-box">
            <h4>Paid Acquisition</h4>
            <p>Campaign architecture, pixel tracking, lookalike scaling, and budget allocation.</p>
          </div>
          <div class="skill-box">
            <h4>Direct-Response Copy</h4>
            <p>Ad hooks, VSL scripts, and landing page headlines built around buyer psychology.</p>
          </div>
          <div class="skill-box">
            <h4>Analytics & Attribution</h4>
            <p>GA4 tracking, cohort retention analysis, and funnel bottleneck diagnostics.</p>
          </div>
          <div class="skill-box">
            <h4>Creative Direction</h4>
            <p>Visual storytelling, ad creative storyboarding, and high-contrast brand design.</p>
          </div>
        </div>

        <h3 class="toolkit-heading">MY TOOLKIT<span>.</span></h3>
        <div class="toolkit-pills">
          <span class="tool-pill">Meta Ads Manager</span>
          <span class="tool-pill">Google Ads</span>
          <span class="tool-pill">Google Analytics 4</span>
          <span class="tool-pill">Figma</span>
          <span class="tool-pill">Premiere Pro</span>
          <span class="tool-pill">Shopify</span>
          <span class="tool-pill">Hotjar</span>
          <span class="tool-pill">Notion</span>
        </div>
      </section>

      <section id="contact">
        <h2 class="section-title">CONTACT<span>.</span></h2>
        <p class="section-sub">Ready to build a brand presence that makes people stop scrolling? Let's talk.</p>

        <div class="contact-box">
          <form id="contact-form">
            <div class="form-group">
              <label>Your Name</label>
              <input type="text" placeholder="John Doe" required />
            </div>
            <div class="form-group">
              <label>Email Address</label>
              <input type="email" placeholder="john@company.com" required />
            </div>
            <div class="form-group">
              <label>Project Details</label>
              <textarea rows="4" placeholder="Tell me about your brand, goals, and timeline..." required></textarea>
            </div>
            <button type="submit" class="btn-primary btn-full">Send Message</button>
          </form>
        </div>
      </section>
    </main>

    <footer>
      &copy; 2026 Santhosh M. All rights reserved.
    </footer>
  `;

  // 3. Contact Form Handler
  document.getElementById('contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Message sent! Santhosh will reach out shortly.');
  });

  // 4. Preloader Percentage Counter (0% -> 100%)
  let count = 0;
  const counterEl = document.getElementById('loader-num');
  const preloader = document.getElementById('preloader');

  const interval = setInterval(() => {
    count += Math.floor(Math.random() * 12) + 4;
    if (count >= 100) {
      count = 100;
      counterEl.textContent = count + '%';
      clearInterval(interval);
      setTimeout(() => {
        preloader.classList.add('hidden');
      }, 350);
    } else {
      counterEl.textContent = count + '%';
    }
  }, 45);

  // 5. Floating Red Ember Particles Canvas
  const canvas = document.getElementById('particle-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  class Ember {
    constructor() {
      this.reset();
    }
    reset() {
      this.x = Math.random() * canvas.width;
      this.y = canvas.height + Math.random() * 100;
      this.size = Math.random() * 2.4 + 0.6;
      this.speedY = Math.random() * 0.9 + 0.3;
      this.speedX = (Math.random() - 0.5) * 0.4;
      this.alpha = Math.random() * 0.75 + 0.2;
    }
    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      if (this.y < -10) this.reset();
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 42, 42, ${this.alpha})`;
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#e50914';
      ctx.fill();
    }
  }

  for (let i = 0; i < 85; i++) {
    particles.push(new Ember());
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animateParticles);
  }
  animateParticles();

  // 6. Scroll Reveal for Campaign Cards
  const cards = document.querySelectorAll('.campaign-card');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, idx) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 120);
      }
    });
  }, { threshold: 0.15 });

  cards.forEach(card => observer.observe(card));
});
