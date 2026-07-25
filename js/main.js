/* ==========================================================================
   Greenwood International School — Shared site behaviour
   Navbar / footer / search / chatbot shell are injected here so every page
   stays a single lightweight HTML file with no duplicated markup to maintain.
   ========================================================================== */

(function(){
  const body = document.body;
  const BASE = body.getAttribute('data-base') || '';
  const PAGE = body.getAttribute('data-page') || '';

  const NAV_LINKS = [
    { key:'home', label:'Home', href:'index.html' },
    { key:'about', label:'About', href:'about.html' },
    { key:'academics', label:'Academics', href:'academics.html' },
    { key:'admission', label:'Admissions', href:'admission.html' },
    { key:'faculty', label:'Faculty', href:'faculty.html' },
    { key:'facilities', label:'Facilities', href:'facilities.html' },
    { key:'life', label:'Student Life', href:'about.html#life' },
    { key:'events', label:'Events', href:'events.html' },
    { key:'gallery', label:'Gallery', href:'gallery.html' },
    { key:'news', label:'News', href:'news.html' },
    { key:'contact', label:'Contact', href:'contact.html' }
  ];
  const PORTAL_LINKS = [
    { key:'student-portal', label:'Student Portal', href:'portals/student-portal.html', icon:'fa-user-graduate' },
    { key:'parent-portal', label:'Parent Portal', href:'portals/parent-portal.html', icon:'fa-people-roof' },
    { key:'teacher-portal', label:'Teacher Portal', href:'portals/teacher-portal.html', icon:'fa-chalkboard-user' }
  ];

  function withBase(href){ return href.startsWith('http') ? href : BASE + href; }

  /* ---------------- Navbar ---------------- */
  function renderNavbar(){
    const el = document.getElementById('navbar-placeholder');
    if(!el) return;
    const desktopItems = NAV_LINKS.map(l=>{
      const active = PAGE === l.key ? ' active' : '';
      return `<li class="${active.trim()}"><a href="${withBase(l.href)}">${l.label}</a></li>`;
    }).join('');

    el.innerHTML = `
    <nav class="gw-navbar">
      <div class="container">
        <a href="${withBase('index.html')}" class="gw-brand">
          <span class="mark">GW</span>
          <span>${SCHOOL.short}<small>International School</small></span>
        </a>
        <ul class="gw-menu">${desktopItems}</ul>
        <div class="gw-actions">
          <button class="icon-btn" id="searchBtn" aria-label="Search the site" title="Search"><i class="fa-solid fa-magnifying-glass"></i></button>
          <button class="icon-btn" id="themeBtn" aria-label="Toggle dark mode" title="Toggle theme">
            <i class="fa-solid fa-sun icon-sun"></i><i class="fa-solid fa-moon icon-moon"></i>
          </button>
          <div class="dropdown-portal" style="position:relative;">
            <a href="${withBase('portals/student-portal.html')}" class="portal-pill"><i class="fa-solid fa-right-to-bracket"></i><span class="portal-pill-text">Portals</span></a>
          </div>
          <button class="gw-burger" id="burgerBtn" aria-label="Open menu"><i class="fa-solid fa-bars"></i></button>
        </div>
      </div>
    </nav>
    <div class="gw-mobile" id="gwMobile">
      ${NAV_LINKS.map(l=>`<a href="${withBase(l.href)}">${l.label}</a>`).join('')}
      <div style="height:1px;background:var(--border);margin:14px 0;"></div>
      ${PORTAL_LINKS.map(l=>`<a href="${withBase(l.href)}"><i class="fa-solid ${l.icon}" style="width:20px;color:var(--primary);"></i> ${l.label}</a>`).join('')}
      <a href="${withBase('portals/admin-dashboard.html')}"><i class="fa-solid fa-gauge" style="width:20px;color:var(--primary);"></i> Admin Dashboard</a>
    </div>`;

    document.getElementById('burgerBtn').addEventListener('click', ()=>{
      document.getElementById('gwMobile').classList.toggle('open');
    });
  }

  /* ---------------- Footer ---------------- */
  function renderFooter(){
    const el = document.getElementById('footer-placeholder');
    if(!el) return;
    el.innerHTML = `
    <footer class="gw-footer">
      <div class="container">
        <div class="row gy-5">
          <div class="col-lg-4 col-md-6 fcol">
            <div class="fbrand"><span class="mark" style="width:38px;height:38px;border-radius:10px;background:linear-gradient(135deg,var(--primary),var(--secondary));display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-weight:800;color:#fff;">GW</span>
              <strong style="color:#fff;font-family:var(--font-display);">${SCHOOL.name}</strong></div>
            <p>Nurturing curious minds and confident character from Play Group through Higher Secondary.</p>
            <div class="social">
              <a href="#" aria-label="Facebook"><i class="fa-brands fa-facebook-f"></i></a>
              <a href="#" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
              <a href="#" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
              <a href="#" aria-label="LinkedIn"><i class="fa-brands fa-linkedin-in"></i></a>
            </div>
          </div>
          <div class="col-lg-2 col-6 fcol">
            <h6>Quick Links</h6>
            <a href="${withBase('about.html')}">About Us</a>
            <a href="${withBase('academics.html')}">Academics</a>
            <a href="${withBase('admission.html')}">Admissions</a>
            <a href="${withBase('faculty.html')}">Faculty</a>
            <a href="${withBase('gallery.html')}">Gallery</a>
          </div>
          <div class="col-lg-2 col-6 fcol">
            <h6>More</h6>
            <a href="${withBase('facilities.html')}">Facilities</a>
            <a href="${withBase('events.html')}">Events</a>
            <a href="${withBase('news.html')}">News</a>
            <a href="${withBase('policies.html')}">FAQs</a>
            <a href="${withBase('contact.html')}">Contact</a>
          </div>
          <div class="col-lg-4 col-md-6 fcol">
            <h6>Stay Updated</h6>
            <p>Subscribe for admissions news, events and school updates.</p>
            <form id="newsletterForm" class="newsletter-box">
              <input type="email" required placeholder="you@email.com" aria-label="Email for newsletter">
              <button type="submit">Subscribe</button>
            </form>
            <p style="margin-top:16px;"><i class="fa-solid fa-phone" style="width:18px;color:var(--secondary);"></i> ${SCHOOL.phone}</p>
            <p><i class="fa-solid fa-envelope" style="width:18px;color:var(--secondary);"></i> ${SCHOOL.email}</p>
          </div>
        </div>
        <div class="foot-bottom">
          <span>&copy; ${new Date().getFullYear()} ${SCHOOL.name}. All rights reserved.</span>
          <span><a href="${withBase('policies.html')}">Privacy Policy</a> &nbsp;·&nbsp; <a href="${withBase('policies.html')}">Terms of Use</a> &nbsp;·&nbsp; <a href="${withBase('policies.html')}">FAQ</a></span>
        </div>
      </div>
    </footer>`;

    const nf = document.getElementById('newsletterForm');
    if(nf) nf.addEventListener('submit', (e)=>{
      e.preventDefault();
      Swal.fire({ toast:true, position:'top-end', icon:'success', title:'Subscribed! Watch your inbox for updates.', showConfirmButton:false, timer:2800, timerProgressBar:true });
      nf.reset();
    });
  }

  /* ---------------- Search modal ---------------- */
  function renderSearch(){
    const el = document.getElementById('search-modal-placeholder');
    if(!el) return;
    el.innerHTML = `
    <div id="search-overlay">
      <div class="search-box">
        <div class="search-input-row">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input type="text" id="siteSearchInput" placeholder="Search teachers, news, events, courses, facilities…" autocomplete="off">
          <span class="esc">ESC</span>
        </div>
        <div class="search-results" id="siteSearchResults"></div>
      </div>
    </div>`;
    const overlay = document.getElementById('search-overlay');
    const input = document.getElementById('siteSearchInput');
    const results = document.getElementById('siteSearchResults');

    function open(){ overlay.classList.add('open'); setTimeout(()=>input.focus(), 60); renderResults(''); }
    function close(){ overlay.classList.remove('open'); }
    document.getElementById('searchBtn')?.addEventListener('click', open);
    overlay.addEventListener('click', (e)=>{ if(e.target === overlay) close(); });
    document.addEventListener('keydown', (e)=>{
      if((e.ctrlKey||e.metaKey) && e.key.toLowerCase()==='k'){ e.preventDefault(); open(); }
      if(e.key === 'Escape') close();
    });

    function renderResults(q){
      const query = q.trim().toLowerCase();
      const data = typeof SEARCH_INDEX === 'undefined' ? [] : SEARCH_INDEX;
      const filtered = query ? data.filter(d=>d.title.toLowerCase().includes(query)) : data.slice(0,8);
      if(!filtered.length){ results.innerHTML = `<div class="search-empty">No results for "${q}". Try "admission", "science" or a teacher's name.</div>`; return; }
      results.innerHTML = filtered.slice(0,10).map(d=>`
        <div class="sr-item" data-url="${withBase(d.url)}">
          <span class="sr-ico"><i class="fa-solid ${d.icon}"></i></span>
          <span><span class="sr-title">${d.title}</span><br><span class="sr-cat">${d.cat}</span></span>
        </div>`).join('');
      results.querySelectorAll('.sr-item').forEach(item=>{
        item.addEventListener('click', ()=>{ window.location.href = item.getAttribute('data-url'); });
      });
    }
    input.addEventListener('input', ()=>renderResults(input.value));
  }

  /* ---------------- AI Chatbot ---------------- */
  function renderChatbot(){
    const el = document.getElementById('chatbot-placeholder');
    if(!el) return;
    el.innerHTML = `
    <button id="chat-toggle" aria-label="Open Greenwood assistant"><i class="fa-solid fa-comments"></i><span class="dot"></span></button>
    <div id="chat-window" role="dialog" aria-label="Greenwood school assistant chat">
      <div class="chat-head">
        <span class="av"><i class="fa-solid fa-graduation-cap" style="color:#fff;"></i></span>
        <div><div class="name">Greenwood Assistant</div><div class="status">Online</div></div>
        <button class="x" id="chatClose" aria-label="Close chat"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="chat-body" id="chatBody">
        <div class="msg bot">Hi! I'm the Greenwood Assistant 👋 Ask me about admissions, fees, timings, facilities or events.</div>
      </div>
      <div class="chat-suggest" id="chatSuggest"></div>
      <form class="chat-input" id="chatForm">
        <input type="text" id="chatInput" placeholder="Type your question…" autocomplete="off" aria-label="Chat message">
        <button type="submit" aria-label="Send"><i class="fa-solid fa-paper-plane"></i></button>
      </form>
    </div>`;

    const win = document.getElementById('chat-window');
    document.getElementById('chat-toggle').addEventListener('click', ()=>win.classList.toggle('open'));
    document.getElementById('chatClose').addEventListener('click', ()=>win.classList.remove('open'));

    const body = document.getElementById('chatBody');
    const suggestBox = document.getElementById('chatSuggest');
    const list = (typeof CHATBOT_SUGGESTIONS !== 'undefined') ? CHATBOT_SUGGESTIONS : [];
    suggestBox.innerHTML = list.map(s=>`<button type="button">${s}</button>`).join('');
    suggestBox.querySelectorAll('button').forEach(b=> b.addEventListener('click', ()=> sendMsg(b.textContent)));

    function addMsg(text, who){
      const d = document.createElement('div');
      d.className = 'msg ' + who;
      d.textContent = text;
      body.appendChild(d);
      body.scrollTop = body.scrollHeight;
    }
    function botReply(text){
      const typing = document.createElement('div');
      typing.className = 'msg bot typing';
      typing.innerHTML = '<span></span><span></span><span></span>';
      body.appendChild(typing);
      body.scrollTop = body.scrollHeight;
      setTimeout(()=>{
        typing.remove();
        addMsg(text, 'bot');
      }, 700 + Math.random()*500);
    }
    function findAnswer(q){
      const query = q.toLowerCase();
      const db = typeof CHATBOT_QA !== 'undefined' ? CHATBOT_QA : [];
      const hit = db.find(item => item.keys.some(k=>query.includes(k)));
      return hit ? hit.a : (typeof CHATBOT_FALLBACK !== 'undefined' ? CHATBOT_FALLBACK : "Thanks for your question — our office will follow up shortly.");
    }
    function sendMsg(text){
      if(!text.trim()) return;
      addMsg(text, 'user');
      botReply(findAnswer(text));
    }
    document.getElementById('chatForm').addEventListener('submit', (e)=>{
      e.preventDefault();
      const input = document.getElementById('chatInput');
      sendMsg(input.value);
      input.value = '';
    });
  }

  /* ---------------- Theme switcher ---------------- */
  function initTheme(){
    const saved = localStorage.getItem('gw-theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
    document.getElementById('themeBtn')?.addEventListener('click', ()=>{
      const cur = document.documentElement.getAttribute('data-theme');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      localStorage.setItem('gw-theme', next);
    });
  }

  /* ---------------- Loading screen ---------------- */
  function initLoader(){
    window.addEventListener('load', ()=>{
      setTimeout(()=> document.getElementById('loading-screen')?.classList.add('hide'), 350);
    });
    setTimeout(()=> document.getElementById('loading-screen')?.classList.add('hide'), 2200);
  }

  /* ---------------- Scroll progress + scroll-to-top ---------------- */
  function initScrollFx(){
    const bar = document.getElementById('scroll-progress');
    const topBtn = document.getElementById('scrollTopBtn');
    window.addEventListener('scroll', ()=>{
      const h = document.documentElement;
      const pct = (h.scrollTop) / (h.scrollHeight - h.clientHeight) * 100;
      if(bar) bar.style.width = pct + '%';
      if(topBtn) topBtn.classList.toggle('show', h.scrollTop > 500);
    });
    topBtn?.addEventListener('click', ()=> window.scrollTo({top:0, behavior:'smooth'}));
  }

  /* ---------------- Counters ---------------- */
  function initCounters(){
    const counters = document.querySelectorAll('.counter');
    if(!counters.length) return;
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(entry=>{
        if(!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.getAttribute('data-count'));
        const suffix = el.getAttribute('data-suffix') || '';
        let cur = 0;
        const step = Math.max(target/60, 0.5);
        const tick = ()=>{
          cur += step;
          if(cur >= target){ el.textContent = target + suffix; return; }
          el.textContent = Math.floor(cur) + suffix;
          requestAnimationFrame(tick);
        };
        tick();
        io.unobserve(el);
      });
    }, { threshold:0.4 });
    counters.forEach(c=>io.observe(c));
  }

  /* ---------------- Generic accordion ---------------- */
  window.initAccordion = function(container){
    container.querySelectorAll('.acc-item').forEach(item=>{
      const head = item.querySelector('.acc-head');
      const bodyIn = item.querySelector('.acc-body');
      head.addEventListener('click', ()=>{
        const isOpen = item.classList.contains('open');
        container.querySelectorAll('.acc-item.open').forEach(o=>{ o.classList.remove('open'); o.querySelector('.acc-body').style.maxHeight = null; });
        if(!isOpen){ item.classList.add('open'); bodyIn.style.maxHeight = bodyIn.scrollHeight + 40 + 'px'; }
      });
    });
  };

  /* ---------------- Generic tabs ---------------- */
  window.initTabs = function(navSelector, paneSelector){
    const nav = document.querySelectorAll(navSelector);
    nav.forEach(btn=>{
      btn.addEventListener('click', ()=>{
        nav.forEach(b=>b.classList.remove('active'));
        document.querySelectorAll(paneSelector).forEach(p=>p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.getAttribute('data-tab')).classList.add('active');
      });
    });
  };

  /* ---------------- Contact / generic forms with SweetAlert2 ---------------- */
  function initForms(){
    document.querySelectorAll('[data-demo-form]').forEach(form=>{
      form.addEventListener('submit', (e)=>{
        e.preventDefault();
        const msg = form.getAttribute('data-demo-form') || 'Thanks — we\'ll be in touch shortly.';
        Swal.fire({ icon:'success', title:'Submitted', text:msg, confirmButtonColor:'#0D6EFD' });
        form.reset();
      });
    });
  }

  /* ---------------- Boot ---------------- */
  document.addEventListener('DOMContentLoaded', ()=>{
    renderNavbar();
    renderFooter();
    renderSearch();
    renderChatbot();
    initTheme();
    initScrollFx();
    initCounters();
    initForms();
    initLoader();
    if(window.AOS) AOS.init({ duration:700, once:true, offset:60 });
  });
})();
