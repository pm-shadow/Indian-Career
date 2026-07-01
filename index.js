/* ===== Job Data ===== */
const jobs = [
  { id:1,  title:'RRB Technician (Grade I & III)',      category:'Railway',  posts:'6557',  date:'29 July 2026', status:'new',     link:'https://www.rrbcdg.gov.in' },
  { id:2,  title:'Bank of India Credit Officer',        category:'Bank',     posts:'779',   date:'20 July 2026', status:'new',     link:'https://www.bankofindia.co.in' },
  { id:3,  title:'UPSC Scientific Officer & AE',        category:'UPSC',     posts:'538',   date:'03 July 2026', status:'closing', link:'https://upsc.gov.in' },
  { id:4,  title:'DSSSB TGT & Special Educator',        category:'Teacher',  posts:'1979',  date:'15 July 2026', status:'active',  link:'https://dsssb.delhi.gov.in' },
  { id:5,  title:'SBI Probationary Officer (PO)',        category:'Bank',     posts:'1500',  date:'08 July 2026', status:'active',  link:'https://bank.sbi/web/careers' },
  { id:6,  title:'SSC Secretariat Assistant & UDC',     category:'SSC',      posts:'406',   date:'16 July 2026', status:'active',  link:'https://ssc.gov.in' },
  { id:7,  title:'IIT Guwahati Computer Trainee',       category:'Teacher',  posts:'6',     date:'11 July 2026', status:'new',     link:'https://www.iitg.ac.in' },
  { id:8,  title:'Assam University Faculty Recruitment', category:'Teacher',  posts:'50+',   date:'10 July 2026', status:'active',  link:'https://www.aus.ac.in' },
  { id:9,  title:'Punjab & Haryana High Court Clerk',   category:'Police',   posts:'1265',  date:'09 July 2026', status:'active',  link:'https://highcourtchd.gov.in' },
  { id:10, title:'SSC GD Constable Notification 2026',  category:'SSC GD',   posts:'39000+',date:'Coming Soon',  status:'new',     link:'https://ssc.gov.in' },
  { id:11, title:'Assam Police Constable Exam Update',  category:'Police',   posts:'2972',  date:'Check Schedule',status:'active', link:'https://slprb.assam.gov.in' },
  { id:12, title:'Assam Forest Guard Vacancies',        category:'Forest',   posts:'1200+', date:'Coming Soon',  status:'active',  link:'https://forests.assam.gov.in' },
];

const admitCards = [
  { title:'UPTET Admit Card 2026 Out',         date:'30 June 2026', link:'https://upessc.up.gov.in' },
  { title:'SBI Apprentice Admit Card 2026',     date:'30 June 2026', link:'https://bank.sbi/web/careers' },
  { title:'UGC-NET June 2026 Hall Ticket',     date:'24 June 2026', link:'https://ugcnet.nta.nic.in' },
  { title:'ADRE Grade III & IV Admit Card',    date:'July 2026',    link:'https://slrc.assam.gov.in' },
  { title:'Assam Police Constable PET Card',   date:'Coming Soon',  link:'https://slprb.assam.gov.in' },
];

const results = [
  { title:'UPSC CSE Prelims Result 2026',      date:'June 2026',    link:'https://upsc.gov.in' },
  { title:'SSC CHSL Tier-I Result 2026',       date:'June 2026',    link:'https://ssc.gov.in' },
  { title:'Army Agniveer Exam Result 2026',    date:'June 2026',    link:'https://joinindianarmy.nic.in' },
  { title:'SBI Clerk Final Result 2026',       date:'June 2026',    link:'https://bank.sbi/web/careers' },
  { title:'Assam Police SI Final Result',      date:'June 2026',    link:'https://slprb.assam.gov.in' },
  { title:'ADRE Grade III final Merit List',   date:'June 2026',    link:'https://slrc.assam.gov.in' },
];

/* ===== Render Jobs ===== */
function renderJobs(filter='All', customJobs=null) {
  const container = document.getElementById('jobs-container');
  const filtered  = customJobs ? customJobs : (filter === 'All' ? jobs : jobs.filter(j =>
    j.category.toLowerCase().includes(filter.toLowerCase())
  ));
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
        <a href="${job.link}" target="_blank" rel="noopener noreferrer" class="flex-shrink-0 btn-primary text-xs py-2 px-3">Apply</a>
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
      <a href="${a.link}" target="_blank" rel="noopener noreferrer" class="flex-shrink-0 text-xs font-bold bg-saffron-400 text-white px-3 py-2 rounded-lg hover:bg-saffron-500 transition-colors">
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
      <a href="${r.link}" target="_blank" rel="noopener noreferrer" class="flex-shrink-0 text-xs font-bold bg-white text-green-800 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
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
    renderJobs(null, filtered);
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
