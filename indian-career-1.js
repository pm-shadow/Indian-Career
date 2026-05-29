/* ===== Job Data ===== */
const jobs = [
  { id:1,  title:'UPSC CSE 2025',              category:'UPSC',    posts:'1200+', date:'15 May 2025',  status:'new',    link:'#' },
  { id:2,  title:'SSC CGL 2025 Notification',  category:'SSC',     posts:'17000+',date:'10 May 2025',  status:'new',    link:'#' },
  { id:3,  title:'Railway Group D Bharti',      category:'Railway', posts:'32000+',date:'05 May 2025',  status:'active', link:'#' },
  { id:4,  title:'Army Agniveer 2025',          category:'Army',    posts:'46000+',date:'01 May 2025',  status:'active', link:'#' },
  { id:5,  title:'IBPS PO 2025',               category:'Bank',    posts:'5000+', date:'28 Apr 2025',  status:'active', link:'#' },
  { id:6,  title:'Assam Police Constable 2025', category:'Police',  posts:'2000+', date:'25 Apr 2025',  status:'active', link:'#' },
  { id:7,  title:'NHM Assam Staff Nurse',       category:'NHM',     posts:'500+',  date:'20 Apr 2025',  status:'active', link:'#' },
  { id:8,  title:'ADRE Grade III & IV 2025',   category:'ADRE',    posts:'8000+', date:'18 Apr 2025',  status:'active', link:'#' },
  { id:9,  title:'SSC GD Constable 2025',      category:'SSC GD',  posts:'84000+',date:'15 Apr 2025',  status:'closing',link:'#' },
  { id:10, title:'Forest Guard Vacancy',        category:'Forest',  posts:'1200+', date:'12 Apr 2025',  status:'active', link:'#' },
  { id:11, title:'UP Teacher TGT/PGT 2025',    category:'Teacher', posts:'3000+', date:'08 Apr 2025',  status:'active', link:'#' },
  { id:12, title:'SBI Clerk 2025',             category:'Bank',    posts:'13000+',date:'05 Apr 2025',  status:'closing',link:'#' },
];

const admitCards = [
  { title:'SSC GD Constable Admit Card 2025',  date:'18 May 2025', link:'#' },
  { title:'ADRE Grade II Admit Card 2025',     date:'15 May 2025', link:'#' },
  { title:'Railway NTPC CBT-2 Hall Ticket',    date:'12 May 2025', link:'#' },
  { title:'Army Agniveer Admit Card 2025',     date:'10 May 2025', link:'#' },
  { title:'IBPS PO Prelims Admit Card',        date:'08 May 2025', link:'#' },
  { title:'NHM Assam Interview Call Letter',   date:'05 May 2025', link:'#' },
];

const results = [
  { title:'UPSC CSE Prelims Result 2025',      date:'20 May 2025', link:'#' },
  { title:'SSC CHSL Tier-I Result 2025',       date:'17 May 2025', link:'#' },
  { title:'Army Agniveer GD Result 2025',      date:'14 May 2025', link:'#' },
  { title:'Railway Group D Result 2025',       date:'11 May 2025', link:'#' },
  { title:'Assam Police Sub-Inspector Result', date:'08 May 2025', link:'#' },
  { title:'ADRE Grade III Final Result',       date:'04 May 2025', link:'#' },
];

/* ===== Render Jobs ===== */
function renderJobs(filter='All') {
  const container = document.getElementById('jobs-container');
  const filtered  = filter === 'All' ? jobs : jobs.filter(j =>
    j.category.toLowerCase().includes(filter.toLowerCase())
  );
  container.innerHTML = filtered.map(job => `
    <div class="job-card p-5 fade-in visible">
      <div class="flex items-start justify-between gap-3">
        <div class="flex-1">
          <span class="inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-2 ${
            job.status==='new'     ? 'bg-green-100 text-green-700' :
            job.status==='closing' ? 'bg-red-100 text-red-700'     :
                                     'bg-blue-100 text-blue-700'
          }">
            ${job.status==='new' ? '🆕 New' : job.status==='closing' ? '⏰ Last Date Near' : '✅ Active'}
          </span>
          <h3 class="font-display font-700 text-navy-800 text-base leading-snug">${job.title}</h3>
          <div class="flex flex-wrap gap-3 mt-2 text-xs text-gray-500">
            <span><i class="fa-solid fa-tag mr-1 text-saffron-400"></i>${job.category}</span>
            <span><i class="fa-solid fa-users mr-1 text-saffron-400"></i>${job.posts} Posts</span>
            <span><i class="fa-regular fa-calendar mr-1 text-saffron-400"></i>${job.date}</span>
          </div>
        </div>
        <a href="${job.link}" class="flex-shrink-0 btn-primary text-xs py-2 px-3">Apply</a>
      </div>
    </div>
  `).join('');
}

/* ===== Render Admit Cards ===== */
function renderAdmitCards() {
  const c = document.getElementById('admit-container');
  c.innerHTML = admitCards.map(a => `
    <div class="ar-card p-4 flex items-center justify-between gap-3">
      <div>
        <p class="font-semibold text-sm leading-snug">${a.title}</p>
        <p class="text-xs text-blue-200 mt-1"><i class="fa-regular fa-calendar mr-1"></i>${a.date}</p>
      </div>
      <a href="${a.link}" class="flex-shrink-0 text-xs font-bold bg-saffron-400 text-white px-3 py-2 rounded-lg hover:bg-saffron-500 transition-colors">
        Download
      </a>
    </div>
  `).join('');
}

/* ===== Render Results ===== */
function renderResults() {
  const c = document.getElementById('results-container');
  c.innerHTML = results.map(r => `
    <div class="ar-card p-4 flex items-center justify-between gap-3" style="background: linear-gradient(135deg,#1B5E20,#2E7D32)">
      <div>
        <p class="font-semibold text-sm leading-snug">${r.title}</p>
        <p class="text-xs text-green-200 mt-1"><i class="fa-regular fa-calendar mr-1"></i>${r.date}</p>
      </div>
      <a href="${r.link}" class="flex-shrink-0 text-xs font-bold bg-white text-green-800 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
        Check
      </a>
    </div>
  `).join('');
}

/* ===== Filter Jobs ===== */
function filterJobs(cat) {
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('bg-saffron-400','text-white','border-saffron-400');
    btn.classList.add('border-gray-300','text-gray-600');
  });
  document.querySelectorAll('.filter-btn').forEach(btn => {
    if (btn.textContent.trim() === cat || (cat==='All' && btn.textContent.trim()==='All')) {
      btn.classList.add('bg-saffron-400','text-white','border-saffron-400');
      btn.classList.remove('border-gray-300','text-gray-600');
    }
  });
  renderJobs(cat);
  document.getElementById('jobs').scrollIntoView({ behavior:'smooth', block:'start' });
}

/* ===== Search ===== */
function searchJobs() {
  const q = document.getElementById('search-input').value.trim().toLowerCase();
  if (!q) return;
  const container = document.getElementById('jobs-container');
  const filtered  = jobs.filter(j => j.title.toLowerCase().includes(q) || j.category.toLowerCase().includes(q));
  if (filtered.length === 0) {
    container.innerHTML = `<div class="col-span-2 text-center py-10 text-gray-500">
      <i class="fa-solid fa-search text-4xl mb-3 block text-gray-300"></i>
      "<strong>${q}</strong>" ke liye koi result nahi mila.
    </div>`;
  } else {
    renderJobs(q.toUpperCase());
  }
  document.getElementById('jobs').scrollIntoView({ behavior:'smooth', block:'start' });
}

/* Allow Enter key in search */
function initSearchInput() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        searchJobs();
      }
    });
  }
}

/* ===== Mobile Menu ===== */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const menu = document.getElementById('mobile-menu');
  if (hamburger && menu) {
    hamburger.addEventListener('click', () => {
      menu.classList.toggle('open');
    });
    document.querySelectorAll('#mobile-menu a').forEach(a => {
      a.addEventListener('click', () => menu.classList.remove('open'));
    });
  }
}

/* ===== Web3Forms Contact Form ===== */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', async function(e) {
    e.preventDefault();
    const btn = this.querySelector('button[type="submit"]');
    const msg = document.getElementById('form-msg');
    btn.disabled = true;
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-2"></i> Bhej raha hai...';
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: new FormData(this)
      });
      const data = await res.json();
      if (data.success) {
        msg.className = 'text-center text-sm font-semibold text-green-600';
        msg.textContent = '✅ Message bhej diya! Hum jald reply karenge.';
        this.reset();
      } else {
        throw new Error(data.message);
      }
    } catch(err) {
      msg.className = 'text-center text-sm font-semibold text-red-500';
      msg.textContent = '❌ Kuch galat hua. Dobara try karein ya directly call karein.';
    }
    msg.classList.remove('hidden');
    btn.disabled = false;
    btn.innerHTML = '<i class="fa-solid fa-paper-plane mr-2"></i> Message Bhejein';
  });
}

/* ===== Intersection Observer – fade-in ===== */
function initObserver() {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.12 });
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

/* ===== Init ===== */
document.addEventListener('DOMContentLoaded', () => {
  renderJobs();
  renderAdmitCards();
  renderResults();
  initSearchInput();
  initMobileMenu();
  initContactForm();
  initObserver();
});
