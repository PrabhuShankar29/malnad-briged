const focusAreas = [
  {
    number: "01",
    title: "Farmers & Agriculture",
    text: "Championing resilient farming, fair opportunities, local knowledge and sustainable livelihoods."
  },
  {
    number: "02",
    title: "Infrastructure & Connectivity",
    text: "Highlighting the need for reliable roads, transport, digital access and essential infrastructure."
  },
  {
    number: "03",
    title: "Education & Healthcare",
    text: "Working towards accessible education, dependable healthcare and stronger public facilities."
  },
  {
    number: "04",
    title: "Employment & Livelihoods",
    text: "Encouraging local enterprise, skills, dignified work and opportunities for the next generation."
  },
  {
    number: "05",
    title: "Environment & Natural Heritage",
    text: "Supporting the protection of forests, rivers, biodiversity and the ecological character of Malnad."
  },
  {
    number: "06",
    title: "Community Welfare",
    text: "Bringing attention to the everyday needs, concerns and aspirations of people across our region."
  }
];

const districts = ["Chikkamagaluru", "Hassan", "Shivamogga", "Uttara Kannada"];

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <a className="brand" href="/" aria-label="Malnad Brigade home">
          <span className="brand-mark">MB</span>
          <span className="brand-name">MALNAD <b>BRIGADE</b></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#focus">Our Focus</a>
          <a href="#region">Our Region</a>
          <a href="#voices">People&apos;s Voices</a>
        </nav>
        <a className="nav-cta" href="#join">Join the Brigade <span>↗</span></a>
      </header>

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow hero-eyebrow"><span /> A PEOPLE-LED REGIONAL INITIATIVE</p>
          <h1>WELCOME TO<br /><em>MALNAD BRIGADE</em></h1>
          <p className="hero-tagline">OUR LAND. OUR PEOPLE. OUR FUTURE.</p>
          <p className="hero-copy">A collective voice for the people, livelihoods, heritage and sustainable development of our region.</p>
          <div className="hero-actions">
            <a className="button button-gold" href="#about">Explore our mission <span>↗</span></a>
            <a className="button button-outline" href="#join">Join the Brigade</a>
          </div>
        </div>
        <div className="hero-bottom">
          <span>KARNATAKA · WESTERN GHATS</span>
          <span>01 — 04 DISTRICTS</span>
        </div>
        <div className="hero-scroll">SCROLL TO EXPLORE <span>↓</span></div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="section-kicker">01 / WHO WE ARE</div>
        <div className="intro-grid">
          <h2>Together, we can<br /><em>make a difference.</em></h2>
          <div className="intro-copy">
            <p className="lead">Malnad Brigade is a proposed people&apos;s initiative bringing communities together for a stronger, more inclusive and sustainable region.</p>
            <p>We aim to listen to local concerns, understand challenges on the ground, highlight issues that matter and encourage constructive engagement. From livelihoods and public facilities to the protection of our natural heritage, every community has a place in shaping the future of Malnad.</p>
            <a className="text-link" href="/about">Discover our purpose <span>↗</span></a>
          </div>
        </div>
      </section>

      <section className="focus-section section-pad" id="focus">
        <div className="section-topline">
          <div><div className="section-kicker">02 / WHAT MATTERS</div><h2>Our areas of <em>focus.</em></h2></div>
          <p>Progress means more when it reaches every household, protects what makes this region unique and creates opportunity for generations to come.</p>
        </div>
        <div className="focus-grid">
          {focusAreas.map((area) => (
            <article className="focus-card" key={area.number}>
              <span className="focus-number">{area.number}</span>
              <div><h3>{area.title}</h3><p>{area.text}</p></div>
              <span className="card-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="region-section" id="region">
        <div className="region-photo" />
        <div className="region-panel">
          <div className="section-kicker">03 / OUR REGION</div>
          <h2>Rooted in Malnad.<br /><em>Connected by purpose.</em></h2>
          <p>Our initial focus is on four districts of Karnataka&apos;s Western Ghats region. Each has its own landscape, identity, challenges and aspirations.</p>
          <div className="district-list">
            {districts.map((district, index) => <div key={district}><span>0{index + 1}</span>{district}<b>↗</b></div>)}
          </div>
          <a className="text-link" href="/our-region">Explore our region <span>↗</span></a>
        </div>
      </section>

      <section className="voices-section section-pad" id="voices">
        <div className="section-kicker">04 / PEOPLE FIRST</div>
        <div className="voices-layout">
          <h2>Every voice<br /><em>deserves to be heard.</em></h2>
          <div><p className="lead">Real progress begins by listening.</p><p>Community stories, ground realities and local perspectives can help bring important issues into focus. We believe every voice deserves to be heard with dignity and respect.</p><a className="text-link" href="#join">Share your perspective <span>↗</span></a></div>
        </div>
      </section>

      <section className="process-section section-pad">
        <div className="section-kicker">05 / FROM CONCERN TO ACTION</div>
        <h2>Listen. Document. <em>Engage. Follow up.</em></h2>
        <div className="process-grid">
          {[["01","Listen","Understand community concerns and lived experiences."],["02","Document","Record issues clearly, responsibly and with context."],["03","Engage","Encourage constructive dialogue with relevant stakeholders."],["04","Follow up","Share verified updates and keep attention on the issue."]].map(([n,t,d]) => <article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}
        </div>
      </section>

      <section className="join-section" id="join">
        <div className="join-inner">
          <div className="section-kicker">06 / BE PART OF THE CONVERSATION</div>
          <h2>The future of Malnad<br />is a <em>collective responsibility.</em></h2>
          <p>Whether you are a farmer, worker, student, professional or resident, your perspective matters.</p>
          <a className="button button-gold" href="mailto:hello@malnadbrigade.org?subject=Joining%20Malnad%20Brigade">Join the Brigade <span>↗</span></a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="/"><span className="brand-mark">MB</span><span className="brand-name">MALNAD <b>BRIGADE</b></span></a>
          <p>OUR LAND. OUR PEOPLE. OUR FUTURE.</p>
          <div className="footer-links"><a href="/about">About</a><a href="/our-region">Our Region</a><a href="/issues-and-initiatives">Issues & Initiatives</a><a href="/join">Join Us</a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Malnad Brigade</span><span>A proposed, nonpartisan people's initiative.</span><a href="#top" onClick={(event) => { event.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Back to top ↑</a></div>
      </footer>
    </main>
  );
}