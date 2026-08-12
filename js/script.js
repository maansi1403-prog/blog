/* 
  ================================================================
  THE RABBIT HOLE — Core Application JavaScript Data & Logic
  ================================================================
*/

// --- ARTICLES DATABASE ---
const articles = [
  {
    id: 1,
    title: "5 Mysteries That Still Have No Clear Answer",
    category: "Mysteries",
    description: "From unexplained ocean acoustic phenomena to ancient stone spheres carved with impossible precision, explore five persistent enigmas that baffle modern science.",
    author: {
      name: "Evelyn Reed",
      role: "Senior Editorial Investigator",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
    },
    date: "August 10, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p class="lead">Throughout human history, certain events and artifacts have defied every logical explanation, leaving archaeologists, physicists, and historians at a complete loss. Despite our satellite arrays, quantum supercomputers, and molecular analysis, the universe continues to keep its secrets guarded.</p>
      
      <h2>1. The Bloop: An Oceanic Acoustic Enigma</h2>
      <p>In 1997, ultra-sensitive hydrophones placed across the Pacific Ocean by the National Oceanic and Atmospheric Administration (NOAA) picked up an extremely loud, ultra-low-frequency sound. Dubbed <strong>"The Bloop"</strong>, the acoustic signal traced back to a remote point in the southern Pacific Ocean. What rendered the phenomenon so chilling was its volume: it was detected by sensors over 3,000 miles apart.</p>
      
      <div class="quote-box">
        "The sound signature bore striking organic characteristics, resembling a biological organism. Yet no known animal on Earth—including the blue whale—possesses the physical capacity to emit a signal of such immense magnitude."
        <span class="quote-author">— NOAA Marine Acoustics Division Report</span>
      </div>

      <p>While official theories later suggested large icequakes in Antarctica, many acoustics experts maintain that the harmonic frequency of the original recording remains distinctly unique.</p>

      <h2>2. The Klerksdorp Spheres: Prehistoric Precision</h2>
      <p>Over the past several decades, miners near Ottosdal, South Africa, have uncovered hundreds of mysterious metallic spheres inside 3-billion-year-old pyrophyllite deposits. Known as the <em>Klerksdorp Spheres</em>, these objects measure between 0.5 to 10 centimeters in diameter and feature fine, parallel grooves carved around their equators.</p>
      
      <p>Geologists argue they are natural limonite concretions, yet NASA technicians who examined the spheres noted that their balance and structural concentricity exceed the tolerances of modern precision gyroscopes.</p>

      <h2>3. The Dancing Plague of 1518</h2>
      <p>In July 1518, a woman named Frau Troffea stepped into a narrow street in Strasbourg and began dancing fervently. She didn't stop for days. Within a month, over 400 citizens joined her in uncontrollable mania, dancing under the scorching summer heat until many collapsed from exhaustion or heart failure.</p>

      <div class="key-takeaway-box">
        <div class="key-takeaway-title">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
          Key Takeaway
        </div>
        <p>Mass psychogenic illness, ergot poisoning from tainted rye, and religious ecstasy have all been proposed, yet Strasbourg municipal archives clearly document that doctors ruled out superstitious causes and treated it as a genuine, terrifying medical anomaly.</p>
      </div>

      <h2>4. The Taos Hum</h2>
      <p>In the small town of Taos, New Mexico, roughly 2% of the population hears a persistent, low-frequency buzzing sound similar to a diesel engine idling in the distance. The acoustic phenomenon can only be heard indoors and is frequently accompanied by disorientation and insomnia. Numerous scientific acoustic teams have visited Taos with state-of-the-art microphones, but zero audio signals in that frequency band have ever been recorded on equipment.</p>

      <h2>5. The Antikythera Mechanism's Lost Successors</h2>
      <p>Retrieved from a shipwreck off the coast of Greece in 1901, the Antikythera Mechanism is a complex hand-cranked mechanical computer built around 100 BCE. It accurately predicted astronomical positions, lunar eclipses, and Olympic cycles using a complex clockwork mechanism of 30 bronze gears. The mystery isn't just how it was made—it's where the rest of this technology went for the next 1,400 years before similar gearwork reappeared in Europe.</p>
    `
  },
  {
    id: 2,
    title: "Why Do We Remember Embarrassing Moments at 3 AM?",
    category: "Psychology",
    description: "Unravel the neuroscience behind why your brain resurrects cringe-worthy memories from years ago right when you try to sleep.",
    author: {
      name: "Dr. Marcus Vance",
      role: "Cognitive Neuroscientist",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
    },
    date: "August 8, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p class="lead">You are lying in bed, room quiet, exhausted after a long day. Suddenly, out of nowhere, your brain replays that time in 7th grade when you called your teacher 'Mom' or stumbled over your words during a high school presentation. Why does the human mind possess this bizarre mechanism?</p>

      <h2>The Default Mode Network (DMN)</h2>
      <p>When you sit quietly without an active task, your brain shifts from the <em>Central Executive Network</em> to the <strong>Default Mode Network (DMN)</strong>. The DMN is responsible for self-referential thought, mental time travel, and evaluating social relationships. In the absence of external stimulation, it instinctively scans past events to assess your social standing.</p>

      <div class="quote-box">
        "Evolutionarily, social rejection was equivalent to a death sentence. Replaying social missteps is your amygdala's primitive attempt to prevent future banishment from the tribe."
        <span class="quote-author">— Journal of Behavioral Neuroscience</span>
      </div>

      <h2>Emotional Memory Tagging</h2>
      <p>Memories tied to strong emotions—specifically shame, fear, or embarrassment—are tagged by the amygdala with higher priority. During REM sleep preparation, your hippocampus attempts to consolidate these memories. Because embarrassment carries a heavy emotional charge, the memory pops up fully intact with its original physical sensation of heat or tension.</p>

      <h2>How to Break the Loop</h2>
      <p>Psychologists recommend a technique called <strong>Cognitive Reframing</strong>. Acknowledge that the memory is an evolutionary artifact, remind yourself that nobody else remembers the incident, and gently redirect your focal attention to rhythmic breathing.</p>
    `
  },
  {
    id: 3,
    title: "Why Do Humans Dream?",
    category: "Psychology",
    description: "Explore the fascinating theories behind nocturnal hallucinations, from memory consolidation to threat simulation.",
    author: {
      name: "Elena Rostova",
      role: "Sleep & Mind Researcher",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
    },
    date: "August 5, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1511295742362-92c96b124e52?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p class="lead">Every single night, human beings slip into a state of temporary paralysis and experience vivid, impossible narrative scenarios created by their own minds. Yet scientists still debate the fundamental purpose of dreaming.</p>

      <h2>Memory Reconsolidation & Synaptic Pruning</h2>
      <p>One leading neuroscientific theory suggests dreams are the visual byproduct of the brain filing away short-term memories into long-term storage while pruning unnecessary neural connections made throughout the day.</p>

      <h2>Threat Simulation Theory</h2>
      <p>Evolutionary psychologists propose that dreams evolved as a psychological safety grid. By simulating dangerous scenarios—falling, being chased, or losing loved ones—our ancestral brains rehearsed survival strategies without real-world consequences.</p>
    `
  },
  {
    id: 4,
    title: "The Forgotten Places History Left Behind",
    category: "History",
    description: "Journey into ghostly ruins, lost subterranean cities, and forgotten metropolises swallowed by time and nature.",
    author: {
      name: "Julian Sterling",
      role: "Historical Archaeologist",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
    },
    date: "August 2, 2026",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p class="lead">Across the globe lie forgotten cities that once echoed with millions of voices. From Derinkuyu's underground tunnels in Turkey to the ancient desert citadel of Ani in Armenia, history is filled with ghostly places swallowed by silence.</p>

      <h2>Derinkuyu: The 18-Story Subterranean Refuge</h2>
      <p>In 1963, a man in Cappadocia, Turkey, knocked down a wall in his basement and discovered a hidden room that opened into an ancient underground city capable of housing 20,000 people complete with livestock, wine presses, and ventilation shafts.</p>
    `
  },
  {
    id: 5,
    title: "Strange Events Nobody Can Fully Explain",
    category: "Unexplained",
    description: "From spontaneous rain of inexplicable organic matter to mass historical illusions, discover incidents recorded in official archives.",
    author: {
      name: "Evelyn Reed",
      role: "Senior Editorial Investigator",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
    },
    date: "July 28, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1509114397022-ed747cca3f65?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p class="lead">History contains bizarre anomalies that were documented meticulously by eyewitnesses, scientists, and officials, yet never solved.</p>

      <h2>The Kentucky Meat Shower of 1876</h2>
      <p>On March 3, 1876, flakes of flesh fell from a clear sky over a 100-yard area near Olympic Springs, Kentucky. Chemical analysis by the Royal Microscopical Society later confirmed the material was lung and cartilage tissue, but how it reached the atmosphere remains unknown.</p>
    `
  },
  {
    id: 6,
    title: "Why Do People Lie?",
    category: "Human Behavior",
    description: "An inquiry into the evolutionary utility, social lubricant mechanics, and deep psychological roots of human deception.",
    author: {
      name: "Dr. Marcus Vance",
      role: "Cognitive Neuroscientist",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
    },
    date: "July 25, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p class="lead">Deception appears remarkably early in human development—children learn to misdirect as young as two years old. Is lying a cognitive flaw, or an advanced social adaptation?</p>

      <h2>Prosocial Lying vs. Self-Serving Deception</h2>
      <p>Research shows adults tell an average of 1 to 2 lies per day. Most fall under 'prosocial' lies—small fibs designed to prevent interpersonal friction or spare another's feelings.</p>
    `
  },
  {
    id: 7,
    title: "The Psychology Behind Déjà Vu",
    category: "Psychology",
    description: "What causes the sudden, uncanny sensation that you have lived through an exact moment before? Here is what brain imaging reveals.",
    author: {
      name: "Elena Rostova",
      role: "Sleep & Mind Researcher",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200"
    },
    date: "July 20, 2026",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1507499739999-097706ad8914?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p class="lead">You step into an unfamiliar coffee shop in a city you've never visited, and instantly a powerful wave of recognition washes over you. You've been here before. Every word spoken feels pre-scripted. What causes this glitch in perception?</p>

      <h2>Dual Processing & Neural Delays</h2>
      <p>Neuroscientists attribute Déjà Vu to a microsecond delay in information routing between sensory processing regions and the temporal lobe responsible for memory encoding.</p>
    `
  },
  {
    id: 8,
    title: "The Zone of Silence: Where Signals Disappear",
    category: "Strange Places",
    description: "Deep in the Mapimí Biosphere of Mexico lies a desert expanse where radio waves die, compasses spin out of control, and meteorites fall.",
    author: {
      name: "Julian Sterling",
      role: "Historical Archaeologist",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
    },
    date: "July 15, 2026",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p class="lead">Located on the 27th parallel north—the same latitude as the Bermuda Triangle and the Pyramids of Giza—the Zona del Silencio is a land of odd magnetic anomalies.</p>
    `
  },
  {
    id: 9,
    title: "The Spotlight Effect: Why You Think Everyone Is Watching You",
    category: "Human Behavior",
    description: "Explore the egocentric cognitive bias that makes us overestimate how much other people notice our appearance and flaws.",
    author: {
      name: "Dr. Marcus Vance",
      role: "Cognitive Neuroscientist",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
    },
    date: "July 10, 2026",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80&w=1200",
    content: `
      <p class="lead">If you spill a drop of coffee on your shirt or wear an unusual jacket, you might feel like everyone in the room is staring. In reality, almost nobody notices.</p>
    `
  }
];

// --- CATEGORIES LIST ---
const categories = [
  { name: "Mysteries", count: 2, icon: "🔍" },
  { name: "Psychology", count: 3, icon: "🧠" },
  { name: "History", count: 1, icon: "🏛️" },
  { name: "Human Behavior", count: 2, icon: "👥" },
  { name: "Unexplained", count: 1, icon: "⚡" },
  { name: "Strange Places", count: 1, icon: "🗺️" }
];

// --- DOM CONTENT LOADED INITIALIZER ---
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initMobileNav();
  initSearchModal();
  initBackToTop();
  initNewsletterForm();
  
  // Page specific routers
  const page = detectPage();
  if (page === 'home') {
    initHomePage();
  } else if (page === 'blog') {
    initBlogPage();
  } else if (page === 'article') {
    initArticlePage();
  } else if (page === 'contact') {
    initContactPage();
  }
  
  initScrollAnimations();
});

// --- DETECT CURRENT PAGE ---
function detectPage() {
  const path = window.location.pathname;
  if (path.includes('blog.html')) return 'blog';
  if (path.includes('article.html')) return 'article';
  if (path.includes('about.html')) return 'about';
  if (path.includes('contact.html')) return 'contact';
  return 'home';
}

// --- THEME SWITCHER (DARK / LIGHT) ---
function initTheme() {
  const themeToggleBtns = document.querySelectorAll('.theme-toggle');
  const savedTheme = localStorage.getItem('rabbit_hole_theme') || 'dark';
  
  document.documentElement.setAttribute('data-theme', savedTheme);
  updateThemeIcons(savedTheme);

  themeToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', newTheme);
      localStorage.setItem('rabbit_hole_theme', newTheme);
      updateThemeIcons(newTheme);
    });
  });
}

function updateThemeIcons(theme) {
  const icons = document.querySelectorAll('.theme-icon');
  icons.forEach(icon => {
    if (theme === 'light') {
      icon.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
    } else {
      icon.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`;
    }
  });
}

// --- MOBILE HAMBURGER MENU ---
function initMobileNav() {
  const hamburgerBtn = document.querySelector('.hamburger-btn');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!hamburgerBtn || !mobileNav) return;

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('is-open');
    hamburgerBtn.classList.toggle('is-active');
    hamburgerBtn.setAttribute('aria-expanded', isOpen);
  });
}

// --- SEARCH MODAL OVERLAY ---
function initSearchModal() {
  const searchToggleBtns = document.querySelectorAll('.search-toggle');
  const searchModal = document.querySelector('.search-modal');
  const searchCloseBtn = document.querySelector('.search-close-btn');
  const quickSearchInput = document.querySelector('#quick-search-input');

  if (!searchModal) return;

  searchToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      searchModal.classList.add('is-active');
      if (quickSearchInput) quickSearchInput.focus();
    });
  });

  if (searchCloseBtn) {
    searchCloseBtn.addEventListener('click', () => {
      searchModal.classList.remove('is-active');
    });
  }

  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) {
      searchModal.classList.remove('is-active');
    }
  });

  if (quickSearchInput) {
    quickSearchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && quickSearchInput.value.trim() !== '') {
        window.location.href = `blog.html?search=${encodeURIComponent(quickSearchInput.value.trim())}`;
      }
    });
  }
}

// --- BACK TO TOP BUTTON ---
function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      backToTopBtn.classList.add('is-visible');
    } else {
      backToTopBtn.classList.remove('is-visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// --- NEWSLETTER FORM VALIDATION ---
function initNewsletterForm() {
  const form = document.querySelector('.newsletter-form');
  const input = document.querySelector('.newsletter-input');
  const msgBox = document.querySelector('.newsletter-msg');

  if (!form || !input || !msgBox) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      msgBox.textContent = 'Please enter a valid email address.';
      msgBox.className = 'newsletter-msg error';
      return;
    }

    msgBox.textContent = 'Welcome down the Rabbit Hole! Check your inbox soon.';
    msgBox.className = 'newsletter-msg success';
    input.value = '';
    
    setTimeout(() => {
      msgBox.textContent = '';
    }, 5000);
  });
}

// --- HOMEPAGE LOGIC ---
function initHomePage() {
  const featuredContainer = document.querySelector('#featured-story-container');
  const latestGrid = document.querySelector('#latest-stories-grid');
  const categoriesGrid = document.querySelector('#categories-grid');

  // Render Featured Story (Article ID 1)
  if (featuredContainer) {
    const feat = articles[0];
    featuredContainer.innerHTML = `
      <div class="featured-card">
        <div class="featured-img-wrap">
          <span class="badge-tag">${feat.category}</span>
          <img src="${feat.image}" alt="${feat.title}" class="featured-img" />
        </div>
        <div class="featured-content">
          <div class="article-meta">
            <span>📅 ${feat.date}</span>
            <span>⏱️ ${feat.readTime}</span>
          </div>
          <h2 class="featured-title">${feat.title}</h2>
          <p class="featured-desc">${feat.description}</p>
          <div class="author-block">
            <img src="${feat.author.avatar}" alt="${feat.author.name}" class="author-avatar" />
            <div>
              <div class="author-name">${feat.author.name}</div>
              <div class="author-role">${feat.author.role}</div>
            </div>
          </div>
          <a href="article.html?id=${feat.id}" class="btn btn-primary">
            Read Full Article 
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
    `;
  }

  // Render Latest Stories (Articles 2 to 7)
  if (latestGrid) {
    const latestArticles = articles.slice(1, 7);
    latestGrid.innerHTML = latestArticles.map(art => renderArticleCard(art)).join('');
  }

  // Render Categories Grid
  if (categoriesGrid) {
    categoriesGrid.innerHTML = categories.map(cat => `
      <a href="blog.html?category=${encodeURIComponent(cat.name)}" class="category-card">
        <div class="category-icon">${cat.icon}</div>
        <div class="category-name">${cat.name}</div>
        <div class="category-count">${cat.count} Articles</div>
      </a>
    `).join('');
  }
}

// --- CARD RENDER HELPER ---
function renderArticleCard(art) {
  return `
    <article class="article-card">
      <div class="card-img-wrap">
        <span class="badge-tag">${art.category}</span>
        <img src="${art.image}" alt="${art.title}" class="card-img" loading="lazy" />
      </div>
      <div class="card-body">
        <div class="card-category">${art.category}</div>
        <h3 class="card-title">${art.title}</h3>
        <p class="card-desc">${art.description}</p>
        <div class="card-footer">
          <span>${art.readTime}</span>
          <a href="article.html?id=${art.id}" class="card-btn">
            Read Story
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
          </a>
        </div>
      </div>
    </article>
  `;
}

// --- BLOG LISTING PAGE LOGIC ---
function initBlogPage() {
  const searchInput = document.querySelector('#blog-search');
  const filterPillsContainer = document.querySelector('#category-pills');
  const articleGrid = document.querySelector('#blog-articles-grid');
  const noResultsBox = document.querySelector('#no-results-box');

  const urlParams = new URLSearchParams(window.location.search);
  let activeCategory = urlParams.get('category') || 'All';
  let searchQuery = urlParams.get('search') || '';

  if (searchInput && searchQuery) {
    searchInput.value = searchQuery;
  }

  // Render Category Filter Buttons
  if (filterPillsContainer) {
    const allCategories = ['All', ...categories.map(c => c.name)];
    filterPillsContainer.innerHTML = allCategories.map(cat => `
      <button class="filter-btn ${cat === activeCategory ? 'active' : ''}" data-category="${cat}">
        ${cat}
      </button>
    `).join('');

    filterPillsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-btn');
      if (!btn) return;
      activeCategory = btn.dataset.category;
      
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      filterAndRender();
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      filterAndRender();
    });
  }

  function filterAndRender() {
    let filtered = articles;

    if (activeCategory !== 'All') {
      filtered = filtered.filter(a => a.category.toLowerCase() === activeCategory.toLowerCase());
    }

    if (searchQuery) {
      filtered = filtered.filter(a => 
        a.title.toLowerCase().includes(searchQuery) || 
        a.description.toLowerCase().includes(searchQuery) ||
        a.category.toLowerCase().includes(searchQuery)
      );
    }

    if (filtered.length === 0) {
      articleGrid.style.display = 'none';
      if (noResultsBox) noResultsBox.style.display = 'block';
    } else {
      if (noResultsBox) noResultsBox.style.display = 'none';
      articleGrid.style.display = 'grid';
      articleGrid.innerHTML = filtered.map(art => renderArticleCard(art)).join('');
    }
  }

  filterAndRender();
}

// --- ARTICLE DETAIL PAGE LOGIC ---
function initArticlePage() {
  const urlParams = new URLSearchParams(window.location.search);
  const articleId = parseInt(urlParams.get('id')) || 1;
  const currentArticle = articles.find(a => a.id === articleId) || articles[0];

  // Update Page Title
  document.title = `${currentArticle.title} — The Rabbit Hole`;

  // Populate Header
  const headerElem = document.querySelector('#article-header-container');
  if (headerElem) {
    headerElem.innerHTML = `
      <span class="article-category-badge">${currentArticle.category}</span>
      <h1 class="article-main-title">${currentArticle.title}</h1>
      <div class="article-author-bar">
        <div class="article-author-info">
          <img src="${currentArticle.author.avatar}" alt="${currentArticle.author.name}" class="author-avatar" />
          <div>
            <strong>${currentArticle.author.name}</strong>
            <div style="font-size:0.8rem; color:var(--text-muted);">${currentArticle.author.role}</div>
          </div>
        </div>
        <span>•</span>
        <span>📅 ${currentArticle.date}</span>
        <span>•</span>
        <span>⏱️ ${currentArticle.readTime}</span>
      </div>
    `;
  }

  // Hero Image
  const heroImgElem = document.querySelector('#article-hero-img');
  const heroCaption = document.querySelector('#article-img-caption');
  if (heroImgElem) {
    heroImgElem.src = currentArticle.image;
    heroImgElem.alt = currentArticle.title;
  }
  if (heroCaption) {
    heroCaption.textContent = `Illustration for: ${currentArticle.title} — Courtesy of Editorial Archives`;
  }

  // Article Body Content
  const bodyElem = document.querySelector('#article-body-container');
  if (bodyElem) {
    bodyElem.innerHTML = currentArticle.content;
  }

  // Related Articles (3 Cards excluding current)
  const relatedGrid = document.querySelector('#related-articles-grid');
  if (relatedGrid) {
    const related = articles
      .filter(a => a.id !== currentArticle.id)
      .slice(0, 3);
    relatedGrid.innerHTML = related.map(art => renderArticleCard(art)).join('');
  }

  // Reading Progress Bar Listener
  const progressBar = document.querySelector('#progress-bar');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalHeight) * 100;
      progressBar.style.width = `${Math.min(progress, 100)}%`;
    });
  }

  // Share Buttons Event Listener
  const shareBtns = document.querySelectorAll('.share-btn');
  shareBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const url = window.location.href;
      navigator.clipboard.writeText(url).then(() => {
        showToast('Article link copied to clipboard!');
      }).catch(() => {
        showToast('Shared successfully!');
      });
    });
  });
}

// --- CONTACT PAGE FORM VALIDATION ---
function initContactPage() {
  const form = document.querySelector('#contact-form');
  const clearBtn = document.querySelector('#clear-form-btn');
  const formNotice = document.querySelector('#contact-form-notice');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    // Reset error states
    document.querySelectorAll('.form-group').forEach(group => group.classList.remove('has-error'));

    const name = document.querySelector('#contact-name');
    const email = document.querySelector('#contact-email');
    const subject = document.querySelector('#contact-subject');
    const message = document.querySelector('#contact-message');

    if (!name || !name.value.trim()) {
      showFieldError(name, 'Please enter your name.');
      isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.value.trim())) {
      showFieldError(email, 'Please enter a valid email address.');
      isValid = false;
    }

    if (!subject || !subject.value.trim()) {
      showFieldError(subject, 'Please enter a subject.');
      isValid = false;
    }

    if (!message || message.value.trim().length < 10) {
      showFieldError(message, 'Message must be at least 10 characters long.');
      isValid = false;
    }

    if (isValid) {
      if (formNotice) {
        formNotice.style.display = 'block';
        formNotice.className = 'newsletter-msg success';
        formNotice.textContent = 'Thank you! Your message has been sent successfully down the Rabbit Hole.';
      }
      form.reset();
      setTimeout(() => {
        if (formNotice) formNotice.style.display = 'none';
      }, 6000);
    }
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      form.reset();
      document.querySelectorAll('.form-group').forEach(group => group.classList.remove('has-error'));
      if (formNotice) formNotice.style.display = 'none';
    });
  }
}

function showFieldError(inputElem, message) {
  if (!inputElem) return;
  const parentGroup = inputElem.closest('.form-group');
  if (parentGroup) {
    parentGroup.classList.add('has-error');
    const errText = parentGroup.querySelector('.error-text');
    if (errText) errText.textContent = message;
  }
}

// --- TOAST NOTIFICATION HELPER ---
function showToast(msg) {
  let toast = document.querySelector('.toast-notice');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3500);
}

// --- SCROLL ANIMATIONS ---
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.article-card, .category-card, .featured-card, .pillar-card').forEach(el => {
    observer.observe(el);
  });
}
