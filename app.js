const { useMemo, useState } = React;

const categories = ["All", "World", "Technology", "Business", "Climate"];

const featuredStory = {
  category: "World",
  title: "City transport overhaul cuts commute times across major districts",
  summary:
    "A new public transit timetable and bus-lane rollout has shortened average rush-hour travel by 18%, according to the latest civic mobility report.",
  details:
    "Transport officials say the next phase will focus on weekend reliability, station accessibility, and real-time passenger alerts. Independent analysts describe the early results as strong but note that long-term impact depends on maintenance and route coverage.",
  imageLabel: "Transit Update",
};

const stories = [
  {
    category: "Technology",
    title: "AI tools move deeper into small business operations",
    summary: "Local firms are adopting lightweight automation for support, scheduling, and internal reporting.",
    time: "Updated 2h ago",
  },
  {
    category: "Business",
    title: "Retail confidence edges upward after stronger April sales",
    summary: "Store owners report steadier footfall and modest gains in household spending.",
    time: "Updated 4h ago",
  },
  {
    category: "Climate",
    title: "Regional water plan expands drought-readiness measures",
    summary: "Reservoir monitoring and conservation targets are being updated ahead of summer demand.",
    time: "Updated 5h ago",
  },
  {
    category: "World",
    title: "Education summit prioritizes digital access in public schools",
    summary: "Policy leaders are focusing on device access, teacher training, and core infrastructure.",
    time: "Updated 7h ago",
  },
  {
    category: "Technology",
    title: "Cybersecurity guide issued for community organizations",
    summary: "The guidance covers password hygiene, phishing response, and backup planning.",
    time: "Updated 9h ago",
  },
  {
    category: "Business",
    title: "Manufacturing survey points to steady hiring intentions",
    summary: "Employers remain cautious, but recruitment plans are holding in key industrial areas.",
    time: "Updated 11h ago",
  },
];

const briefings = [
  {
    label: "Morning Brief",
    text: "Markets opened mixed, with energy shares leading early gains and transport remaining steady.",
  },
  {
    label: "Public Health",
    text: "Clinics are extending weekend appointments to reduce backlog pressure in urban areas.",
  },
  {
    label: "Explainer",
    text: "A simple guide to inflation, interest rates, and how they affect household budgets.",
  },
];

const facts = [
  { value: "24", label: "Daily brief items" },
  { value: "6", label: "Topic sections" },
  { value: "100%", label: "Static front-end" },
];

function App() {
  const [activeCategory, setActiveCategory] = useState("All");

  const visibleStories = useMemo(() => {
    if (activeCategory === "All") {
      return stories;
    }

    return stories.filter((story) => story.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="site-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Independent news and information</p>
          <h1>Signal Desk</h1>
        </div>
        <nav className="topnav" aria-label="Primary">
          <a href="#top-story">Top Story</a>
          <a href="#latest">Latest</a>
          <a href="#briefings">Briefings</a>
          <a href="#facts">Facts</a>
        </nav>
      </header>

      <main className="page-grid">
        <section className="hero-panel">
          <div className="hero-copy">
            <p className="eyebrow">Today&apos;s focus</p>
            <h2>Clear headlines, quick context, and a clean reading experience.</h2>
            <p className="hero-text">
              This simple React and JavaScript static site is designed for news summaries, public-interest updates,
              and easy scanning across desktop and mobile.
            </p>
            <div className="hero-actions">
              <a className="primary-link" href="#latest">
                Browse latest stories
              </a>
              <a className="secondary-link" href="#briefings">
                Read quick briefings
              </a>
            </div>
          </div>
          <div className="hero-stats">
            {facts.map((fact) => (
              <article key={fact.label} className="stat-card">
                <strong>{fact.value}</strong>
                <span>{fact.label}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="top-story" className="feature-panel">
          <div className="feature-visual">
            <span>{featuredStory.imageLabel}</span>
          </div>
          <div className="feature-copy">
            <p className="story-tag">{featuredStory.category}</p>
            <h3>{featuredStory.title}</h3>
            <p>{featuredStory.summary}</p>
            <p className="feature-detail">{featuredStory.details}</p>
          </div>
        </section>

        <section id="latest" className="stories-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Latest coverage</p>
              <h3>News by topic</h3>
            </div>
            <div className="filter-row" role="tablist" aria-label="News categories">
              {categories.map((category) => (
                <button
                  key={category}
                  type="button"
                  className={category === activeCategory ? "filter-chip active" : "filter-chip"}
                  onClick={() => setActiveCategory(category)}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
          <div className="stories-grid">
            {visibleStories.map((story) => (
              <article key={story.title} className="story-card">
                <p className="story-tag">{story.category}</p>
                <h4>{story.title}</h4>
                <p>{story.summary}</p>
                <span>{story.time}</span>
              </article>
            ))}
          </div>
        </section>

        <section id="briefings" className="briefings-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Fast reads</p>
              <h3>Essential briefings</h3>
            </div>
          </div>
          <div className="briefings-list">
            {briefings.map((item) => (
              <article key={item.label} className="briefing-item">
                <h4>{item.label}</h4>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="facts" className="info-panel">
          <div>
            <p className="eyebrow">About this site</p>
            <h3>Built as a static React website with plain JavaScript.</h3>
          </div>
          <p>
            There is no build pipeline required here. The page runs from `index.html`, `app.js`, and `styles.css`,
            making it straightforward to host on GitHub Pages or any static web server.
          </p>
        </section>
      </main>

      <footer className="footer">
        <p>Signal Desk</p>
        <p>Static React news site template for information-led publishing.</p>
      </footer>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
