const icon = (name) => {
  const paths = {
    wind: '<path d="M12 12V2m0 10 8-5M12 12l-8-5M12 12l5 9M12 12l-5 9"/><circle cx="12" cy="12" r="2"/>',
    chart: '<path d="M3 3v18h18M7 14l4-4 3 3 6-7"/><path d="M16 6h4v4"/>',
    network: '<circle cx="12" cy="5" r="2"/><circle cx="5" cy="18" r="2"/><circle cx="19" cy="18" r="2"/><path d="m11 7-5 9m7-9 5 9M7 18h10"/>',
    brain: '<path d="M12 18V5a3 3 0 0 0-5.8-1A4 4 0 0 0 4 11a4 4 0 0 0 3 7h5Zm0-13a3 3 0 0 1 5.8-1A4 4 0 0 1 20 11a4 4 0 0 1-3 7h-5"/>',
    bolt: '<path d="m13 2-3 8h7l-6 12 2-9H6l7-11Z"/>',
    boxes: '<path d="m12 3 8 4-8 4-8-4 8-4Z"/><path d="M4 7v10l8 4 8-4V7M12 11v10"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5v-12Z"/><path d="M4 16a2.5 2.5 0 0 1 2.5-2.5H20M8 7h8"/>',
    arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  };
  return `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[name] || paths.chart}</svg>`;
};

const researchCards = [
  { n:'01', icon:'bolt', title:'Hybrid Renewable Microgrids', desc:'Planning and scheduling of integrated renewable energy resources, storage, and demand to support reliable and resilient energy systems.' },
  { n:'02', icon:'chart', title:'Mathematical Modelling & Optimisation', desc:'Formulating decision problems and developing optimisation approaches for complex systems operating under constraints and uncertainty.' },
  { n:'03', icon:'brain', title:'Artificial Intelligence & Data Analytics', desc:'Using data-driven methods and intelligent computational techniques to support modelling, prediction, and decision-making.' },
  { n:'04', icon:'boxes', title:'Supply Chain Systems', desc:'Analysing interconnected operations, resource flows, planning decisions, and system-wide performance.' },
  { n:'05', icon:'network', title:'Operations Research', desc:'Applying analytical models, algorithms, and quantitative methods to complex planning and resource-allocation problems.' },
  { n:'06', icon:'wind', title:'Sustainable Energy Systems', desc:'Exploring reliable, efficient, and sustainable energy-system planning through integrated engineering and decision-science perspectives.' },
];

const app = document.querySelector('#app');
app.innerHTML = `
<header class="topbar" id="top">
  <div class="nav-wrap">
    <a class="brand" href="#top" aria-label="Home"><span class="brand-mark">DS<span>&</span>E</span><span class="brand-copy"><b>Decision Science</b><small>& Engineering · IIT (BHU)</small></span></a>
    <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false">${icon('menu')}</button>
    <nav class="nav-links" aria-label="Main navigation">
      <a href="#about">About</a><a href="#research">Research</a><a href="#approach">Approach</a><a href="#spotlight">Research focus</a><a href="#contact" class="nav-cta">Connect ${icon('arrow')}</a>
    </nav>
  </div>
</header>
<main>
<section class="hero">
  <div class="hero-bg"></div><div class="hero-shade"></div>
  <div class="hero-inner wrap">
    <div class="hero-copy">
      <div class="eyebrow"><span></span> IIT (BHU) · VARANASI · INDIA</div>
      <p class="hero-kicker">School of Decision Science and Engineering</p>
      <h1>Turning complex systems into <em>better decisions.</em></h1>
      <p class="hero-lead">Research at the intersection of mathematical modelling, optimisation, artificial intelligence, supply chains, and sustainable energy systems.</p>
      <div class="hero-actions"><a class="btn btn-gold" href="#research">Explore research ${icon('arrow')}</a><a class="text-link" href="#about">Discover academic profile <span>↗</span></a></div>
      <div class="hero-meta"><span>${icon('pin')} Varanasi, Uttar Pradesh</span><span class="meta-line"></span><span>Research · Modelling · Innovation</span></div>
    </div>
    <div class="hero-visual"><div class="portrait-frame"><img src="./images/dr-saurabh-pratap-poster.png" alt="Academic poster portrait of Dr. Saurabh Pratap" /></div><div class="portrait-note"><span class="note-dot"></span><div><b>Dr. Saurabh Pratap</b><small>Associate Professor</small></div><span class="note-rule"></span></div><div class="visual-index">01 <i>/</i> RESEARCH PROFILE</div></div>
  </div>
  <div class="hero-bottom wrap"><span>DECISION SCIENCE</span><span class="bottom-line"></span><span>ENGINEERING A BETTER FUTURE</span></div>
</section>
<section class="intro-section section-pad" id="about">
  <div class="wrap intro-grid"><div><p class="eyebrow dark"><span></span> ACADEMIC PROFILE</p><h2>Research that connects <em>theory</em> with real-world systems.</h2></div><div class="intro-text"><p class="lead">Dr. Saurabh Pratap is an Associate Professor at the School of Decision Science and Engineering, Indian Institute of Technology (BHU), Varanasi.</p><p>His research interests span artificial intelligence, operations research, supply chain systems, mathematical modelling, optimisation, and energy systems. The academic focus presented here brings analytical thinking and computational methods together to study complex decision environments.</p><a class="under-link" href="#contact">Start a research conversation ${icon('arrow')}</a></div></div>
</section>
<section class="research-section section-pad" id="research">
  <div class="wrap"><div class="section-head"><div><p class="eyebrow"><span></span> RESEARCH LANDSCAPE</p><h2>Areas of <em>exploration.</em></h2></div><p class="section-summary">Interdisciplinary perspectives for modelling, analysing, and improving complex systems.</p></div>
    <div class="research-grid">${researchCards.map(c=>`<article class="research-card"><div class="card-top"><span class="card-number">${c.n}</span><span class="card-icon">${icon(c.icon)}</span></div><h3>${c.title}</h3><p>${c.desc}</p><span class="card-bottom">RESEARCH AREA <i>↗</i></span></article>`).join('')}</div>
  </div>
</section>
<section class="approach-section section-pad" id="approach"><div class="wrap approach-grid"><div class="approach-copy"><p class="eyebrow"><span></span> RESEARCH APPROACH</p><h2>From a complex question to a <em>structured solution.</em></h2><p>Decision problems often involve competing objectives, limited resources, uncertain inputs, and interconnected components. A systematic research approach helps translate these challenges into models that can be analysed and improved.</p><a class="btn btn-outline" href="#spotlight">View research focus ${icon('arrow')}</a></div><div class="method-flow"><div class="flow-line"></div><div class="method-step"><span>01</span><div><b>Understand the system</b><small>Define the problem, stakeholders, constraints, and sources of uncertainty.</small></div></div><div class="method-step"><span>02</span><div><b>Build the model</b><small>Represent system behaviour through mathematical and computational models.</small></div></div><div class="method-step"><span>03</span><div><b>Optimise decisions</b><small>Explore feasible strategies using analytical and algorithmic methods.</small></div></div><div class="method-step"><span>04</span><div><b>Evaluate outcomes</b><small>Interpret performance and assess implications for practical systems.</small></div></div></div></div></section>
<section class="spotlight-section section-pad" id="spotlight"><div class="wrap spotlight-grid"><div class="spotlight-art"><div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div><div class="art-core">${icon('bolt')}<span>HYBRID<br>ENERGY</span></div><div class="art-tag tag-a">SOLAR</div><div class="art-tag tag-b">WIND</div><div class="art-tag tag-c">STORAGE</div><div class="art-tag tag-d">GRID</div></div><div class="spotlight-copy"><p class="eyebrow dark"><span></span> FEATURED RESEARCH DIRECTION</p><h2>Robust modelling and scheduling of <em>hybrid renewable microgrids.</em></h2><p>A research direction focused on mathematical modelling and scheduling of hybrid renewable microgrids for critical infrastructure under uncertainty.</p><div class="focus-points"><div><b>System integration</b><small>Coordinating renewable generation, storage, and demand.</small></div><div><b>Uncertainty-aware planning</b><small>Considering uncertain operating conditions in system decisions.</small></div><div><b>Robust optimisation</b><small>Developing resilient schedules for critical energy needs.</small></div></div><p class="small-note">This section describes a research direction, not a claim of completed project results.</p></div></div></section>
<section class="statement-band"><div class="wrap statement-inner"><span class="quote-mark">“</span><p>Good models do more than explain a system.<br><em>They help us make better decisions about it.</em></p><span class="statement-label">MODELLING · OPTIMISATION · IMPACT</span></div></section>
<section class="academic-section section-pad"><div class="wrap academic-grid"><div><p class="eyebrow"><span></span> ACADEMIC & RESEARCH</p><h2>Knowledge grows through <em>exchange.</em></h2><p class="academic-lead">A research profile is built through continuous learning, rigorous inquiry, collaboration, and the sharing of ideas.</p></div><div class="academic-list"><article><span>${icon('book')}</span><div><h3>Publications</h3><p>Publication records and scholarly links can be added here once the official list is available.</p><small>PUBLICATION PROFILE</small></div><b>01</b></article><article><span>${icon('chart')}</span><div><h3>Projects & collaborations</h3><p>Research projects, funded work, and collaboration details can be presented in this section.</p><small>RESEARCH ECOSYSTEM</small></div><b>02</b></article><article><span>${icon('brain')}</span><div><h3>Teaching & mentorship</h3><p>Course information, student guidance, and academic activities can be added here.</p><small>ACADEMIC ENGAGEMENT</small></div><b>03</b></article></div></div></section>
<section class="contact-section section-pad" id="contact"><div class="wrap contact-inner"><div><p class="eyebrow"><span></span> CONNECT & COLLABORATE</p><h2>Have a research idea?<br><em>Let's explore it.</em></h2><p>For academic enquiries, research discussions, and potential collaborations, use the official contact details provided by the School of Decision Science and Engineering.</p></div><div class="contact-card"><span class="contact-icon">${icon('mail')}</span><small>ACADEMIC AFFILIATION</small><h3>Dr. Saurabh Pratap</h3><p>Associate Professor<br>School of Decision Science and Engineering<br>Indian Institute of Technology (BHU), Varanasi</p><div class="contact-divider"></div><a href="https://www.iitbhu.ac.in/" target="_blank" rel="noreferrer">IIT (BHU) official website ${icon('arrow')}</a></div></div></section>
</main>
<footer><div class="wrap footer-inner"><a class="brand footer-brand" href="#top"><span class="brand-mark">DS<span>&</span>E</span><span class="brand-copy"><b>Decision Science</b><small>& Engineering · IIT (BHU)</small></span></a><p>Research · Innovation · Sustainable Future</p><a class="back-top" href="#top">BACK TO TOP ↑</a></div><div class="wrap footer-bottom"><span>© <span id="year"></span> Academic profile concept</span><span>Designed for the School of Decision Science and Engineering, IIT (BHU), Varanasi</span></div></footer>
`;

document.querySelector('#year').textContent = new Date().getFullYear();
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.innerHTML = icon(open ? 'close' : 'menu');
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); toggle.innerHTML = icon('menu');
}));
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.research-card, .method-step, .academic-list article, .intro-grid, .spotlight-grid').forEach(el => { el.classList.add('reveal'); observer.observe(el); });
