
import { useEffect, useState } from 'react'
import './App.css'

import {
  sigs,
  events,
  achievements,
  navItems,
} from './data/content'

function Navbar({ navItems, activeSection, menuOpen, setMenuOpen }) {
  const closeMenu = () => setMenuOpen(false)

  return (
    <nav className="navbar">
      <a href="#home" className="brand" onClick={closeMenu}>
        <span className="brand-mark">ACM</span>
        <span className="brand-text">
          AMRITAPURI
          <small>STUDENT CHAPTER</small>
        </span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
        {navItems.map(([label, id]) => (
          <a
            key={id}
            href={`#${id}`}
            onClick={closeMenu}
            className={activeSection === id ? 'active' : ''}
          >
            {label}
          </a>
        ))}
        <a className="nav-join" href="#join" onClick={closeMenu}>
          JOIN ↗
        </a>
      </div>
    </nav>
  )
}

function SIGCard({ sig, expandedSig, setExpandedSig }) {
  const isExpanded = expandedSig === sig.id

  const icon =
    sig.id === 'ai' ? '⌘' :
    sig.id === 'cyber' ? '♙' :
    sig.id === 'web' ? '</>' : '▱'

  return (
    <article
      className={`sig-card revealed ${isExpanded ? 'expanded' : ''}`}
      key={sig.id}
    >
      <div className="sig-top">
        <span>{sig.tag} / {sig.number}</span>
        <span className="sig-icon">{icon}</span>
      </div>

      <h3>{sig.name}</h3>
      <p>{sig.description}</p>

      {isExpanded && (
        <div className="sig-details">
          <span className="detail-label">AREAS OF EXPLORATION</span>
          <div className="sig-topics">
            {sig.topics.map(topic => (
              <span key={topic}>{topic}</span>
            ))}
          </div>
          <p className="detail-message">
            Explore ideas, learn through practice, and build projects
            with the community.
          </p>
        </div>
      )}

      <button
        className="sig-expand"
        onClick={() => setExpandedSig(isExpanded ? null : sig.id)}
        aria-expanded={isExpanded}
      >
        {isExpanded ? 'SHOW LESS −' : 'EXPLORE DOMAIN +'}
      </button>
    </article>
  )
}

function EventCard({ event, index }) {
  return (
    <article className={`event-card event-card-${index + 1} revealed`}>
      <div className="event-card-top">
        <span>{event.number} / {event.year}</span>
        <span className="event-symbol">
          {index === 0 ? '⌘' : index === 1 ? '✳' : '▤'}
        </span>
      </div>

      <div className="event-category">{event.category}</div>
      <h3>{event.name}</h3>
      <p>{event.description}</p>

      <div className="event-tags">
        {event.tags.map(tag => <span key={tag}>{tag}</span>)}
      </div>

      <div className="event-card-footer">
        <span>ACM AMRITAPURI</span>
        <span>EVENT / {event.number}</span>
      </div>
    </article>
  )
}

function AchievementCard({ item }) {
  return (
    <article className="timeline-row revealed">
      <div className="timeline-marker">
        <span>{item.number}</span>
        <i />
      </div>

      <div className="timeline-year">{item.year}</div>

      <div className="timeline-content">
        <span className="achievement-category">{item.category}</span>
        <h3>{item.title}</h3>
        <p>{item.detail}</p>
      </div>

      <span className="timeline-arrow">↗</span>
    </article>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [progress, setProgress] = useState(0)
  const [expandedSig, setExpandedSig] = useState(null)
  const [networkActive, setNetworkActive] = useState('sigs')
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const updateScroll = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight

      setProgress(
        scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0
      )
      setShowTop(window.scrollY > 500)
    }

    window.addEventListener('scroll', updateScroll, { passive: true })
    updateScroll()

    const sections = document.querySelectorAll('main section[id], footer[id]')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id)
          }
        })
      },
      { rootMargin: '-35% 0px -55% 0px' }
    )

    sections.forEach(section => observer.observe(section))

    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12 }
    )

    document.querySelectorAll('.reveal').forEach(item => {
      revealObserver.observe(item)
    })

    return () => {
      window.removeEventListener('scroll', updateScroll)
      observer.disconnect()
      revealObserver.disconnect()
    }
  }, [])

  return (
    <main>
      <div className="reading-progress" style={{ width: `${progress}%` }} />

      <Navbar
        navItems={navItems}
        activeSection={activeSection}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <section className="hero-section" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="pink-dot" />
            ACM STUDENT CHAPTER · AMRITAPURI
            <span className="muted">EST. 2021</span>
          </div>

          <h1>
            FUELING
            <br />
            <span className="outline-text">CURIOSITY.</span>
            <br />
            IGNITING
            <br />
            IDEAS.
          </h1>

          <p className="hero-description">
            A community for curious minds who want to build the future,
            explore technology, and learn alongside a seriously talented crew.
          </p>

          <div className="hero-actions">
            <a href="#join" className="button-primary">JOIN THE COMMUNITY ↗</a>
            <a href="#achievements" className="button-link">EXPLORE OUR IMPACT ↗</a>
          </div>
        </div>

        <div className="orbit-area" aria-label="ACM Amritapuri graphic">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="orbit-core">
            <span>ACM</span>
            <small>AMRITAPURI</small>
          </div>
          <div className="orbit-label label-one">⌘ &nbsp; BUILD / CREATE</div>
          <div className="orbit-label label-two">✳ &nbsp; INTELLIGENCE</div>
          <div className="orbit-spark spark-one">⌁</div>
          <div className="orbit-spark spark-two">↗</div>
          <div className="orbit-particle particle-one" />
          <div className="orbit-particle particle-two" />
        </div>

        <div className="hero-index">01 / 08 — EXPLORE WHAT'S POSSIBLE</div>
      </section>

      <section className="about-section section-wrap" id="about">
        <div className="section-label reveal">[ 001 — OUR MISSION ]</div>
        <div className="about-content reveal">
          <h2>Not another club.<br />A <span>launchpad</span> for<br />the relentlessly curious.</h2>
          <div className="about-side">
            <p>
              From a first line of code to ambitious projects, ACM brings
              students together to explore computer science on their own terms.
            </p>
            <div className="pink-line"><span>● ● ●</span></div>
          </div>
        </div>
      </section>

      <section className="sig-section section-wrap" id="sigs">
        <div className="section-heading reveal">
          <div>
            <div className="section-label">[ 002 — STUDENT INTEREST GROUPS ]</div>
            <h2>Pick a signal.<br /><span>Go deeper.</span></h2>
          </div>
          <p>Small focused communities where beginners and experienced builders learn side by side by making things.</p>
        </div>

        <div className="sig-grid">
          {sigs.map(sig => (
            <SIGCard
              key={sig.id}
              sig={sig}
              expandedSig={expandedSig}
              setExpandedSig={setExpandedSig}
            />
          ))}
        </div>
      </section>

      <section className="events-section section-wrap" id="events">
        <div className="section-heading reveal">
          <div>
            <div className="section-label">[ 003 — EVENTS / FIELD LOG ]</div>
            <h2>Ideas became<br /><span>experiences.</span></h2>
          </div>
          <p>Hackathons, outreach programs, and learning experiences designed to turn curiosity into confident action.</p>
        </div>

        <div className="event-grid">
          {events.map((event, index) => (
            <EventCard key={event.number} event={event} index={index} />
          ))}
        </div>
      </section>

      <section className="impact-section section-wrap" id="achievements">
        <div className="impact-heading reveal">
          <div>
            <div className="section-label">[ 004 — SIGNALS OF IMPACT ]</div>
            <h2>We don't just<br />participate. <span>We<br />make a mark.</span></h2>
          </div>
          <p>People, projects, and moments that moved the chapter forward.</p>
        </div>

        <div className="timeline">
          {achievements.map(item => (
            <AchievementCard key={item.number} item={item} />
          ))}
        </div>
      </section>

      <section className="team-section section-wrap" id="core">
        <div className="section-label reveal">[ 005 — THE PEOPLE BEHIND IT ]</div>

        <div className="section-heading reveal">
          <h2>People make<br /><span>the chapter.</span></h2>
          <p>
            Meet the students who organise, lead, contribute
            and build the ACM community.
          </p>
        </div>

        <div className="team-feature revealed">
          <div className="team-feature-main">
            <span className="team-note-icon">✳</span>
            <span className="section-label">THE PEOPLE BEHIND ACM</span>
            <h3>Ideas need<br /><span>people.</span></h3>
            <p>
              A community of student leaders, organisers and builders
              bringing the ACM chapter to life.
            </p>
            <a
              href="https://aseam.acm.org/"
              target="_blank"
              rel="noreferrer"
              className="team-link"
            >
              EXPLORE THE TEAM <span>↗</span>
            </a>
          </div>

          <div className="team-feature-side">
            <div className="team-orbit orbit-one" />
            <div className="team-orbit orbit-two" />
            <div className="team-orbit orbit-three" />
            <div className="team-orbit-center">ACM</div>
            <span className="orbit-caption">BUILT BY STUDENTS</span>
          </div>
        </div>
      </section>

      <section className="alumni-section section-wrap" id="alumni">
        <div className="section-heading reveal">
          <div>
            <div className="section-label">[ 006 — THE COMMUNITY CONTINUES ]</div>
            <h2>Once ACM.<br /><span>Always ACM.</span></h2>
          </div>
          <p>
            The ACM community extends beyond campus,
            connecting past members through shared experiences
            and a continued passion for technology.
          </p>
        </div>

        <div className="alumni-panel revealed">
          <div className="alumni-copy">
            <span className="section-label">ALUMNI NETWORK</span>
            <h3>Our community<br />reaches beyond campus.</h3>
            <p>
              Explore the alumni network and discover the journeys
              of former ACM Amritapuri members.
            </p>
            <a
              href="https://aseam.acm.org/"
              target="_blank"
              rel="noreferrer"
              className="team-link"
            >
              EXPLORE ACM <span>↗</span>
            </a>
          </div>

          <div className="alumni-stats">
            <span className="alumni-symbol">∞</span>
            <span>BEYOND CAMPUS</span>
            <small>One connected community</small>
          </div>
        </div>
      </section>

      <section className="faculty-section section-wrap" id="faculty">
        <div className="section-heading reveal">
          <div>
            <div className="section-label">[ 007 — EXPERIENCE MEETS EXPERIMENT ]</div>
            <h2>Guidance to<br /><span>go further.</span></h2>
          </div>
          <p>Faculty mentors who support exploration, open doors, and help student ambition become lasting impact.</p>
        </div>
        <div className="faculty-note reveal">
          <span>FACULTY MENTORS</span>
          <p>Meet the faculty members supporting the ACM student chapter.</p>
        </div>
      </section>

      <section className="network-section section-wrap" id="network">
        <div className="section-label reveal">[ 008 — HOW WE CONNECT ]</div>
        <div className="section-heading reveal">
          <h2>One community.<br /><span>Many directions.</span></h2>
          <p>Explore how people, ideas and opportunities connect across the chapter.</p>
        </div>

        <div className="network-board reveal">
          <div className="network-lines" />
          <div className="network-center">ACM<br /><small>AMRITAPURI</small></div>
          {[
            ['SIGs', 'sigs', '01'],
            ['Events', 'events', '02'],
            ['Projects', 'achievements', '03'],
            ['People', 'core', '04'],
          ].map(([label, id, number]) => (
            <a
              href={`#${id}`}
              key={id}
              className={`network-node node-${number} ${networkActive === id ? 'selected' : ''}`}
              onMouseEnter={() => setNetworkActive(id)}
              onFocus={() => setNetworkActive(id)}
            >
              <small>{number}</small>
              <strong>{label}</strong>
              <span>↗</span>
            </a>
          ))}
        </div>
      </section>

      <section className="resources-section section-wrap" id="resources">
        <div className="section-label reveal">[ 009 — KEEP EXPLORING ]</div>
        <h2 className="reveal">Curiosity doesn't<br />stop at the classroom.</h2>
        <p className="reveal">Discover communities and resources that can help you keep learning and building.</p>
        <div className="resource-grid">
          <a href="https://www.acm.org/" target="_blank" rel="noreferrer" className="reveal">
            <span>01 / ACM</span>
            <h3>ACM ↗</h3>
            <p>Explore the global computing community.</p>
          </a>
          <a href="https://dl.acm.org/" target="_blank" rel="noreferrer" className="reveal">
            <span>02 / RESEARCH</span>
            <h3>Digital Library ↗</h3>
            <p>Discover computing research and publications.</p>
          </a>
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="reveal">
            <span>03 / BUILD</span>
            <h3>GitHub ↗</h3>
            <p>Explore code and collaborate on projects.</p>
          </a>
        </div>
      </section>

      <section className="join-section section-wrap" id="join">
        <div className="section-label">[ THE DOOR IS OPEN ]</div>
        <div className="join-content">
          <h2>Your next big idea<br />starts <span>here.</span></h2>
          <div>
            <p>You don't need to be an expert. Bring your curiosity, your ideas, and the will to make something real.</p>
            <a href="#contact" className="button-dark">CONNECT WITH ACM ↗</a>
          </div>
        </div>
      </section>

      <footer id="contact">
        <div className="footer-main">
          <div>
            <a href="#home" className="brand footer-brand">
              <span className="brand-mark">ACM</span>
              <span className="brand-text">AMRITAPURI<small>STUDENT CHAPTER</small></span>
            </a>
            <p>Fueling curiosity. Igniting ideas.</p>
          </div>

          <div className="footer-links">
            <span>EXPLORE</span>
            <a href="#about">About</a>
            <a href="#sigs">SIGs</a>
            <a href="#events">Events</a>
            <a href="#achievements">Achievements</a>
          </div>

          <div className="footer-links">
            <span>CONNECT</span>
            <a href="https://www.acm.org/" target="_blank" rel="noreferrer">ACM Global ↗</a>
            <a href="https://github.com/ACM-Amrita-Amritapuri" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://www.amrita.edu/" target="_blank" rel="noreferrer">Amrita University ↗</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© ACM STUDENT CHAPTER · AMRITAPURI</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>

      {showTop && (
        <button
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          ↑
        </button>
      )}
    </main>
  )
}

export default App
