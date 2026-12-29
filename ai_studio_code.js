/* =========================================================
   DAHOMZ PORTFOLIO — INTERACTIVE LOGIC
   Easy to update: edit the `PROJECTS` array below anytime!
   ========================================================= */

const PROFILE = {
  email: 'dahomz4adz@gmail.com',
  whatsapp: '966510103404'
};

const PROJECTS = [
  {
    id: 'origin-of-meat',
    title: 'Origin of Meat',
    arabicTitle: 'أصل اللحوم',
    category: 'client',
    categoryLabel: 'Client Campaign · Social Media',
    year: '2025',
    image: 'assets/work/origin-1.jpg',
    gallery: [
      'assets/work/origin-1.jpg',
      'assets/work/origin-2.jpg',
      'assets/work/origin-3.jpg',
      'assets/work/origin-4.jpg',
      'assets/work/origin-5.jpg',
      'assets/work/origin-6.jpg'
    ],
    summary: 'Full series of Arabic e-commerce promotional offers and brand storytelling visuals for Origin of Meat (أصل اللحوم).',
    tags: ['Social Media Design', 'Offer Creatives', 'Arabic Typography', 'Photoshop']
  },
  {
    id: 'ice-cube-seo',
    title: 'ICE CUBE Store & SEO',
    arabicTitle: 'متجر ICE CUBE',
    category: 'client',
    categoryLabel: 'SEO · E-Commerce · Web Content',
    year: '2026',
    image: 'assets/work/ice-cube.jpg',
    gallery: [],
    summary: 'SEO Specialist and web content manager for ICE CUBE website and online store — improving search visibility, product pages, and user experience.',
    tags: ['SEO', 'E-Commerce', 'Content Optimization', 'Al-Qareb Al-Sagheer']
  },
  {
    id: 'jack-and-jones',
    title: 'JACK & JONES Web Content',
    arabicTitle: 'محتوى متجر JACK & JONES',
    category: 'client',
    categoryLabel: 'Web Content · Campaigns',
    year: '2026',
    image: 'assets/work/jack-jones.jpg',
    gallery: [],
    summary: 'Developed and managed professional website content while supporting digital campaigns across Meta, TikTok, and Snapchat.',
    tags: ['Web Content', 'Salla & Shopify', 'Meta / TikTok Ads', 'Brand Representation']
  },
  {
    id: 'custom-cvs',
    title: '150+ Custom CVs',
    arabicTitle: 'تصميم أكثر من 150 سيرة ذاتية',
    category: 'client',
    categoryLabel: 'Freelance · Personal Branding',
    year: '2023–2026',
    image: 'assets/work/cvs.jpg',
    gallery: [],
    summary: 'Designed and structured over 150 tailored, ATS-friendly CVs, portfolios, and presentations helping clients stand out and win interviews.',
    tags: ['CV Design', 'Personal Branding', 'Copywriting', 'Presentations']
  },
  {
    id: 'bab-alshahbaa',
    title: 'Bab Al-Shahbaa',
    arabicTitle: 'ملحمة ساحة باب الشهباء',
    category: 'branding',
    categoryLabel: 'Logo & Identity',
    year: 'Logo',
    image: 'assets/logos/bab-alshahbaa.png',
    gallery: [],
    summary: 'Classic monochrome butcher shop emblem featuring crossed cleavers, heritage ribbon framing, and Arabic calligraphy.',
    tags: ['Logo Design', 'Arabic Calligraphy', 'Illustrator']
  },
  {
    id: 'marhama',
    title: 'Marhama Private Ltd.',
    arabicTitle: 'شركة مرحمة الخاصة المحدودة',
    category: 'branding',
    categoryLabel: 'Corporate Logo',
    year: 'Logo',
    image: 'assets/logos/marhama.png',
    gallery: [],
    summary: 'Modern geometric corporate identity with vibrant layered diamond strokes pairing Arabic and English wordmarks.',
    tags: ['Corporate Identity', 'Bilingual Logo', 'Illustrator']
  },
  {
    id: 'kabsa-hashem',
    title: 'Kabsa Hashem',
    arabicTitle: 'كبسة هاشم',
    category: 'branding',
    categoryLabel: 'Restaurant Logo',
    year: 'Logo',
    image: 'assets/logos/kabsa-hashem.png',
    gallery: [],
    summary: 'Bold green Arabic wordmark integrating a steaming dome pot silhouette directly into the letterform.',
    tags: ['F&B Branding', 'Arabic Typography', 'Logo']
  },
  {
    id: 'sandooq-zekra',
    title: 'Sandooq Zekra Trading',
    arabicTitle: 'مؤسسة صندوق ذكرى للتجارة',
    category: 'branding',
    categoryLabel: 'Brand Mark',
    year: 'Logo',
    image: 'assets/logos/sandooq-zekra.png',
    gallery: [],
    summary: 'Minimal crimson gift-box mark symbolizing memorable gifting and retail identity.',
    tags: ['Retail Logo', 'Vector Mark', 'Branding']
  },
  {
    id: 'mx-cars',
    title: 'MX Car Rental',
    arabicTitle: 'مكس لتأجير السيارات',
    category: 'branding',
    categoryLabel: 'Mobility Logo',
    year: 'Logo',
    image: 'assets/logos/mx-cars.png',
    gallery: [],
    summary: 'Dynamic speedometer arc integrated into Arabic lettering for a modern car rental brand.',
    tags: ['Automotive', 'Bilingual Mark', 'Illustrator']
  },
  {
    id: 'amwaj-naqi',
    title: 'Amwaj Naqi',
    arabicTitle: 'أمواج نقي',
    category: 'branding',
    categoryLabel: 'Water & Beverage Logo',
    year: 'Logo',
    image: 'assets/logos/amwaj-naqi.png',
    gallery: [],
    summary: 'Fresh blue water-splash emblem crafted for a purified water brand with balanced bilingual typography.',
    tags: ['Beverage Branding', 'Illustration', 'Logo']
  },
  {
    id: 'teeb-alaseel',
    title: 'Teeb Al-Aseel',
    arabicTitle: 'طيب الأصيل',
    category: 'branding',
    categoryLabel: 'Luxury Perfume Logo',
    year: 'Logo',
    image: 'assets/logos/teeb-alaseel.png',
    gallery: [],
    summary: 'Silver ornate perfume-bottle emblem set against deep charcoal for a refined luxury fragrance house.',
    tags: ['Luxury Identity', 'Ornamentation', 'Logo']
  },
  {
    id: 'fun-posters',
    title: 'For Fun :) Poster Series',
    arabicTitle: 'تصاميم إبداعية وتجارب بصرية',
    category: 'fun',
    categoryLabel: '10 Concept Ads & Manipulations',
    year: 'Archive',
    image: 'assets/fun/albaik.jpg',
    gallery: [
      'assets/fun/creed.jpg',
      'assets/fun/worldcup-2022.jpg',
      'assets/fun/switz.jpg',
      'assets/fun/lusine.jpg',
      'assets/fun/albaik.jpg',
      'assets/fun/dicaprio.jpg',
      'assets/fun/mass-gainer.jpg',
      'assets/fun/porsche-911.jpg',
      'assets/fun/nada-protein.jpg',
      'assets/fun/broasted.jpg'
    ],
    summary: 'A playground of 10 self-initiated ads, movie posters & photo manipulations: Creed, World Cup 2022, Switz Sambosa, L’usine, AlBaik Burger, DiCaprio, Mass Gainer, Porsche 911 GT3 RS, Nada Protein Milk & Al Qandeel Al Dahabi Broasted.',
    tags: ['Photo Manipulation', 'Concept Ads', 'Poster Art', 'Photoshop']
  }
];

const LAB_STAGES = [
  {
    label: 'STAGE 01 — RESEARCH & POSITIONING',
    title: 'Understand the buyer before opening Photoshop.',
    desc: 'Marketing psychology, competitor research, and customer questions come first. Whether it is a Salla/Shopify store or a brand identity, every decision starts with what makes the audience stop, trust, and buy.',
    outcome: 'Clear offer · Focused messaging · Less wasted ad spend.',
    tools: ['Marketing Psychology', 'Customer Insights', 'SEO Keyword Mapping']
  },
  {
    label: 'STAGE 02 — CREATIVE DIRECTION & DESIGN',
    title: 'Visuals built to earn attention in under two seconds.',
    desc: 'Strong bilingual typography, sharp offer framing, and cohesive logos or ad creatives tailored to Meta, TikTok, Snapchat, or print — crafted in Photoshop and Illustrator.',
    outcome: 'Scroll-stopping visuals · Memorable identity · Brand consistency.',
    tools: ['Adobe Photoshop', 'Adobe Illustrator', 'Arabic & English Type']
  },
  {
    label: 'STAGE 03 — BUILD, SEO & AI',
    title: 'Clean websites backed by search visibility and smart workflows.',
    desc: 'From fast responsive websites to Salla/Shopify optimization and AI-assisted production, the technical side supports the creative instead of slowing it down.',
    outcome: 'Faster load speed · Better Google visibility · Scalable workflows.',
    tools: ['Web Dev', 'Salla & Shopify', 'SEO', 'AI Solutions']
  },
  {
    label: 'STAGE 04 — LAUNCH & CUSTOMER EXPERIENCE',
    title: 'Good campaigns don’t end at the click.',
    desc: 'Active monitoring, responsive customer service, and direct engagement turn first-time inquiries into loyal buyers and repeat word-of-mouth.',
    outcome: 'Higher conversion · Stronger retention · Real business growth.',
    tools: ['Meta / TikTok / Snap Ads', 'Customer Care', 'Content Iteration']
  }
];

// ---------------- DOM ELEMENTS ----------------
const workListEl = document.getElementById('workList');
const previewImg = document.getElementById('previewImg');
const previewPlaceholder = document.getElementById('previewPlaceholder');
const previewTagBig = document.getElementById('previewTagBig');
const previewTitleArabic = document.getElementById('previewTitleArabic');
const previewCategory = document.getElementById('previewCategory');
const previewTitle = document.getElementById('previewTitle');
const previewDesc = document.getElementById('previewDesc');
const openModalBtn = document.getElementById('openModalBtn');

const projectModal = document.getElementById('projectModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalImg = document.getElementById('modalImg');
const modalFallback = document.getElementById('modalFallback');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalTags = document.getElementById('modalTags');
const modalGallery = document.getElementById('modalGallery');

let activeProject = PROJECTS[0];

// ---------------- SMART IMAGE LOADER ----------------
function loadImageWithFallback(imgEl, fallbackEl, src) {
  imgEl.style.display = 'none';
  fallbackEl.style.display = 'flex';
  imgEl.onload = () => {
    imgEl.style.display = 'block';
    fallbackEl.style.display = 'none';
  };
  imgEl.onerror = () => {
    imgEl.style.display = 'none';
    fallbackEl.style.display = 'flex';
  };
  imgEl.src = src;
}

// ---------------- RENDER WORK INDEX ----------------
function updatePreview(project) {
  activeProject = project;
  previewTagBig.textContent = project.title;
  previewTitleArabic.textContent = project.arabicTitle || '';
  previewCategory.textContent = `${project.categoryLabel} · ${project.year}`;
  previewTitle.textContent = project.title;
  previewDesc.textContent = project.summary;
  loadImageWithFallback(previewImg, previewPlaceholder, project.image);

  document.querySelectorAll('.work-item').forEach(el => {
    el.classList.toggle('active', el.dataset.id === project.id);
  });
}

function renderWorkList(filter = 'all') {
  const items = filter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.category === filter);

  workListEl.innerHTML = items.map((p, idx) => `
    <li class="work-item ${idx === 0 ? 'active' : ''}" data-id="${p.id}" tabindex="0">
      <span class="work-item-title">${p.title}</span>
      <span class="work-item-meta">${p.year}</span>
    </li>
  `).join('');

  if (items.length) updatePreview(items[0]);

  workListEl.querySelectorAll('.work-item').forEach(el => {
    const proj = PROJECTS.find(p => p.id === el.dataset.id);
    el.addEventListener('mouseenter', () => updatePreview(proj));
    el.addEventListener('focus', () => updatePreview(proj));
    el.addEventListener('click', () => {
      updatePreview(proj);
      openModal(proj);
    });
  });
}

// Filter tabs
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderWorkList(btn.dataset.filter);
  });
});

// ---------------- MODAL ----------------
function openModal(project) {
  modalCategory.textContent = `${project.categoryLabel} · ${project.year}`;
  modalTitle.textContent = project.title;
  modalDesc.textContent = project.summary;
  modalFallback.innerHTML = `<span>${project.title}<br/><small dir="auto">${project.arabicTitle || ''}</small></span>`;
  modalTags.innerHTML = project.tags.map(t => `<span>${t}</span>`).join('');

  loadImageWithFallback(modalImg, modalFallback, project.image);

  modalGallery.innerHTML = '';
  if (project.gallery && project.gallery.length) {
    project.gallery.forEach(src => {
      const thumb = document.createElement('img');
      thumb.src = src;
      thumb.alt = project.title;
      thumb.onerror = () => thumb.remove();
      thumb.addEventListener('click', () => loadImageWithFallback(modalImg, modalFallback, src));
      modalGallery.appendChild(thumb);
    });
  }

  projectModal.hidden = false;
  projectModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  projectModal.hidden = true;
  projectModal.setAttribute('aria-hidden', 'true');
}

openModalBtn.addEventListener('click', () => openModal(activeProject));
closeModalBtn.addEventListener('click', closeModal);
projectModal.addEventListener('click', e => {
  if (e.target === projectModal) closeModal();
});
document.getElementById('modalContactLink').addEventListener('click', closeModal);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !projectModal.hidden) closeModal();
});

// ---------------- INTERACTIVE LAB ----------------
document.querySelectorAll('.lab-step').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.lab-step').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const stage = LAB_STAGES[Number(btn.dataset.step)];
    document.getElementById('labStageLabel').textContent = stage.label;
    document.getElementById('labTitle').textContent = stage.title;
    document.getElementById('labDesc').textContent = stage.desc;
    document.getElementById('labOutcome').textContent = stage.outcome;
    document.getElementById('labTools').innerHTML = stage.tools.map(t => `<span>${t}</span>`).join('');
  });
});

// ---------------- HORIZONTAL ACCORDION SERVICES ----------------
document.querySelectorAll('.acc-panel').forEach(panel => {
  panel.querySelector('.acc-trigger').addEventListener('click', () => {
    document.querySelectorAll('.acc-panel').forEach(p => {
      p.classList.remove('active');
      p.querySelector('.acc-trigger').setAttribute('aria-expanded', 'false');
    });
    panel.classList.add('active');
    panel.querySelector('.acc-trigger').setAttribute('aria-expanded', 'true');
  });
});

// ---------------- REDACTED DICTIONARY (Tap support on mobile) ----------------
document.querySelectorAll('.redact').forEach(el => {
  el.addEventListener('click', () => el.classList.toggle('revealed'));
});

// ---------------- MAD-LIBS CONTACT LETTER ----------------
function buildMessage() {
  const name = document.getElementById('senderName').value.trim() || 'a visitor';
  const need = document.getElementById('senderNeed').value;
  const goal = document.getElementById('senderGoal').value.trim() || 'stronger results';
  return `Dear Abdulrahman, I'm ${name} and I need ${need}. What I want more of is ${goal}.`;
}

document.getElementById('whatsappBtn').addEventListener('click', () => {
  const msg = encodeURIComponent(buildMessage());
  window.open(`https://wa.me/${PROFILE.whatsapp}?text=${msg}`, '_blank', 'noopener');
});

document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  const subject = encodeURIComponent('New inquiry from your portfolio');
  const body = encodeURIComponent(buildMessage());
  window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
});

// ---------------- 3D FLIPPABLE BUSINESS CARD ----------------
const businessCard = document.getElementById('businessCard');
const flipCardBtn = document.getElementById('flipCardBtn');

function toggleCardFlip() {
  businessCard.classList.toggle('flipped');
}

flipCardBtn.addEventListener('click', toggleCardFlip);
businessCard.addEventListener('click', e => {
  if (!e.target.closest('a') && !e.target.closest('button')) toggleCardFlip();
});

document.getElementById('copyEmailBtn').addEventListener('click', async e => {
  e.stopPropagation();
  try {
    await navigator.clipboard.writeText(PROFILE.email);
    e.target.textContent = 'Copied! ✓';
    setTimeout(() => (e.target.textContent = 'Copy email address'), 2000);
  } catch {
    e.target.textContent = PROFILE.email;
  }
});

// ---------------- DAY / NIGHT THEME TOGGLE ----------------
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
  const html = document.documentElement;
  const isDay = html.getAttribute('data-theme') === 'day';
  html.setAttribute('data-theme', isDay ? 'editorial' : 'day');
  themeToggle.textContent = isDay ? 'Day' : 'Night';
});

// ---------------- ACTIVE NAV HIGHLIGHT ON SCROLL ----------------
const sections = document.querySelectorAll('section[id], footer[id]');
const navLinks = document.querySelectorAll('.rail-link');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });

sections.forEach(sec => observer.observe(sec));

// Init
renderWorkList('all');