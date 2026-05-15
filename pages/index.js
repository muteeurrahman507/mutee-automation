import Head from 'next/head'
import { useEffect, useState } from 'react'

const contact = {
  phone: '+92 3007006495',
  email: 'muteeurrehman720@gmail.com',
  calendly: 'https://calendly.com/muteeurrehman720',
  linkedin: 'https://www.linkedin.com/in/youtubepromotionexpert/',
  x: 'https://x.com/muteeautomation?s=21',
  whatsapp: 'https://wa.me/923007006495',
}

const SITE_URL = 'https://muteeautomation.com'
const PREVIEW_IMAGE = `${SITE_URL}/hero-youtube-1.jpg`

const stats = [
  { value: '2B+', label: 'views generated across strategies' },
  { value: '24/7', label: 'client support and execution' },
  { value: '100%', label: 'you remain owner of your content' },
  { value: 'A-Z', label: 'complete automation solution' },
]

const seoTerms = ['YouTube automation', 'video editor', 'faceless content creator']

const pros = [
  {
    title: 'Professional Editor Team',
    text: 'A skilled production pipeline for scripts, editing, pacing, and retention-focused storytelling.',
  },
  {
    title: '2B+ View Systems',
    text: 'Frameworks designed to scale views with repeatable formats and high-performing content structures.',
  },
  {
    title: 'You Own the Channel',
    text: 'Every upload, asset, and growth result stays with you and your business.',
  },
  {
    title: '24/7 Support',
    text: 'Fast communication and proactive support so your channel keeps moving.',
  },
  {
    title: 'A to Z in One Place',
    text: 'From niche research to publishing and optimization, the full process is handled end-to-end.',
  },
  {
    title: 'Worldwide Client Model',
    text: 'Built to support creators, founders, and businesses in international markets.',
  },
]

const whyWorks = [
  {
    title: 'Better than real estate',
    text: 'Lower barrier to start, faster to scale, and easier to optimize than property-based investing.',
  },
  {
    title: 'Always in your pocket',
    text: 'Your channel, content, and growth system stay accessible from anywhere in the world.',
  },
  {
    title: 'Passive income engine',
    text: 'A structured content workflow that keeps building attention while you focus on bigger goals.',
  },
  {
    title: 'Light effort, stronger output',
    text: 'Once the system is active, the day-to-day workload stays lean while output remains consistent.',
  },
]

const packages = [
  {
    name: 'Basic Package',
    price: '$800 / month',
    featured: false,
    items: [
      '7 Long-Form Videos (Faceless & Fully Automated)',
      'Topic Research (trending + evergreen)',
      'Scriptwriting',
      'Professional Video Editing',
      'Custom Thumbnail Design',
      'SEO Optimized Title, Tags & Description',
      'Full Channel Management Support',
      '1 Channel Performance Report / Month',
    ],
  },
  {
    name: 'Standard Package',
    price: '$1000 / month',
    featured: true,
    items: [
      '10 Long-Form Videos (Faceless & Fully Automated)',
      'Topic Research',
      'Scriptwriting',
      'Advanced Video Editing',
      'Custom Thumbnails',
      'SEO Optimized Title, Tags & Description',
      'Dedicated Channel Management',
      '2 Channel Performance Reports / Month',
    ],
  },
  {
    name: 'Premium Package',
    price: '$1400 / month',
    featured: false,
    items: [
      '15 Long-Form Videos (High Quality & Automated)',
      'Topic Research (profitable niches)',
      'Scriptwriting with Strong Hooks',
      'Premium Video Editing + Motion Graphics',
      'Eye-Catching Thumbnails',
      'SEO Optimized Metadata (titles, tags, descriptions)',
      'Full Channel Growth & Monetization Strategy',
      '3 Channel Performance Reports / Month',
    ],
  },
]

const caseStudies = [
  {
    title: 'Revenue Snapshot',
    metric: '$224,511.51',
    description: '365-day channel revenue trend and stable long-term performance.',
    image: '/proof-revenue-2.jpg',
  },
  {
    title: 'Video Performance',
    metric: '$4,888.93',
    description: 'Strong monthly RPM and monetization-ready publishing structure.',
    image: '/proof-revenue-3.jpg',
  },
  {
    title: 'Channel Growth Surge',
    metric: '144.9M Views',
    description: 'High-volume traffic phase with scalable content framework.',
    image: '/proof-revenue-4.jpg',
  },
]

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const items = document.querySelectorAll('.reveal-on-scroll')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.16, rootMargin: '0px 0px -80px 0px' }
    )

    items.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Head>
        <title>MUTEE AUTOMATION | Turn Youtube into a Money Making Machine</title>
        <meta
          name="description"
          content="MUTEE AUTOMATION is a YouTube automation agency for creators, brands, and founders. Turn Youtube into a Money Making Machine with faceless content systems, video editor support, research, and full channel growth."
        />
        <meta
          name="keywords"
          content="YouTube automation, video editor, faceless content creator, faceless YouTube, passive income, YouTube growth, YouTube editing, channel monetization, MUTEE AUTOMATION"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href={SITE_URL} />
        <meta property="og:title" content="MUTEE AUTOMATION" />
        <meta
          property="og:description"
          content="Turn Youtube into a Money Making Machine with a premium YouTube automation agency."
        />
        <meta property="og:url" content={SITE_URL} />
        <meta property="og:site_name" content="MUTEE AUTOMATION" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content={PREVIEW_IMAGE} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="MUTEE AUTOMATION" />
        <meta
          name="twitter:description"
          content="YouTube automation agency for faceless content creator growth, video editor support, and channel monetization."
        />
        <meta name="twitter:image" content={PREVIEW_IMAGE} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'MUTEE AUTOMATION',
            url: SITE_URL,
            description:
              'YouTube automation agency focused on faceless content creation, video editing, and channel growth.',
            sameAs: [contact.linkedin, contact.x],
            contactPoint: [
              {
                '@type': 'ContactPoint',
                contactType: 'customer support',
                telephone: contact.phone,
                email: contact.email,
              },
            ],
          }),
        }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'ProfessionalService',
            name: 'MUTEE AUTOMATION',
            url: SITE_URL,
            areaServed: 'Worldwide',
            serviceType: ['YouTube automation', 'Video editor service', 'Faceless content creator service'],
          }),
        }} />
      </Head>

      <header className="site-header">
        <div className="container nav-shell">
          <a className="brand" href="#home" aria-label="MUTEE AUTOMATION home" onClick={() => setMenuOpen(false)}>
            <img src="/logo-photo.jpg" alt="MUTEE AUTOMATION logo" className="brand-mark" />
            <span>
              <strong>MUTEE AUTOMATION</strong>
              <small>YouTube Automation Agency</small>
            </span>
          </a>

          <button
            className={`menu-toggle ${menuOpen ? 'is-open' : ''}`}
            type="button"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>

          <div className={`nav-panel ${menuOpen ? 'is-open' : ''}`}>
            <nav className="site-nav" aria-label="Main navigation">
              <a href="#pros" onClick={() => setMenuOpen(false)}>Pros</a>
              <a href="#packages" onClick={() => setMenuOpen(false)}>Packages</a>
              <a href="#case-studies" onClick={() => setMenuOpen(false)}>Case Studies</a>
              <a href="#contact" onClick={() => setMenuOpen(false)}>Contact Us</a>
            </nav>
            <a
              className="button button-primary nav-cta"
              href={contact.calendly}
              target="_blank"
              rel="noreferrer"
              onClick={() => setMenuOpen(false)}
            >
              Book Call
            </a>
          </div>
        </div>
      </header>

      <main id="home">
        <section className="hero reveal-on-scroll">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">YouTube automation agency</span>
              <h1>Turn Youtube into a Money Making machine</h1>
              <p className="hero-text">
                A premium and conversion-focused YouTube automation service for creators and brands who want a
                channel that performs like a digital asset. Built for the modern faceless content creator and
                teams who need a reliable video editor workflow.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href={contact.calendly} target="_blank" rel="noreferrer">
                  Start Now
                </a>
                <a className="button button-secondary" href="#packages">
                  View Plans
                </a>
              </div>
              <div className="hero-mini">
                <p>
                  If you are camera-shy but want to build a profitable YouTube channel, this agency is built for
                  you.
                </p>
              </div>
              <div className="seo-strip" aria-label="SEO keywords highlight">
                {seoTerms.map((term) => (
                  <span key={term}>{term}</span>
                ))}
              </div>
            </div>

            <aside className="hero-card reveal-on-scroll">
              <video
                className="hero-video"
                src="/hero-showcase.mp4"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/hero-youtube-1.jpg"
                aria-label="YouTube themed showcase video"
              />
              <div className="hero-card-content">
                <p className="panel-label">Gateway to passive income</p>
                <h2>Clean design. Strong message. Better conversions.</h2>
                <p>Strategy, production, optimization, and growth support in one complete workflow.</p>
              </div>
            </aside>
          </div>
        </section>

        <section className="section visual-story reveal-on-scroll">
          <div className="container split-layout visual-story-grid">
            <div className="visual-story-card image-card reveal-on-scroll">
              <img src="/hero-youtube-2.jpg" alt="YouTube workflow and brand showcase" className="visual-story-image" />
            </div>
            <div className="visual-story-copy reveal-on-scroll">
              <span className="eyebrow">Creative workflow</span>
              <h2>One channel. One system. One clear growth direction.</h2>
              <p>
                This extra visual section helps the homepage move from the hero into the proof stack with a cleaner
                rhythm while keeping the media separate and easy to scan.
              </p>
              <div className="visual-story-pills">
                <span>Faceless content</span>
                <span>Editing workflow</span>
                <span>Brand consistency</span>
              </div>
            </div>
          </div>
        </section>

        <section className="container stats-grid reveal-on-scroll" aria-label="Key highlights">
          {stats.map((stat, index) => (
            <article key={stat.label} className="stat-card reveal-on-scroll" style={{ '--delay': `${index * 0.08}s` }}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </section>

        <section id="pros" className="section">
          <div className="container section-head reveal-on-scroll">
            <span className="eyebrow">Pros of working with us</span>
            <h2>Built to be professional, scalable, and easy to trust.</h2>
            <p>Every section is structured to highlight outcomes and remove decision friction.</p>
          </div>

          <div className="container card-grid card-grid-3">
            {pros.map((item, index) => (
              <article
                key={item.title}
                className="info-card reveal-on-scroll"
                style={{ '--delay': `${0.05 * (index + 1)}s` }}
              >
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section section-soft section-motion">
          <div className="container split-layout">
            <div className="section-head split-head reveal-on-scroll">
              <span className="eyebrow">Why this works</span>
              <h2>Positioned as an income engine, not just a service page.</h2>
              <p>
                The offer is framed around ownership, scale, and passive income so the business feels like a system,
                not a simple service.
              </p>
            </div>
            <div className="benefit-grid">
              {whyWorks.map((item, index) => (
                <article
                  key={item.title}
                  className="benefit-item benefit-item-card reveal-on-scroll"
                  style={{ '--delay': `${0.07 * (index + 1)}s` }}
                >
                  <div className="benefit-topline">
                    <span className="benefit-index">0{index + 1}</span>
                    <span className="benefit-dot" aria-hidden="true" />
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="packages" className="section">
          <div className="container section-head reveal-on-scroll">
            <span className="eyebrow">YouTube Automation Packages</span>
            <h2>Clear package options with milestone-based delivery.</h2>
            <p>Designed to help clients choose quickly with transparent deliverables and pricing.</p>
          </div>

          <div className="container card-grid card-grid-3 package-grid">
            {packages.map((pack, index) => (
              <article
                key={pack.name}
                className={`package-card reveal-on-scroll ${pack.featured ? 'package-card-featured' : ''}`}
                style={{ '--delay': `${0.06 * (index + 1)}s` }}
              >
                <div className="package-top">
                  <span className="package-name">{pack.name}</span>
                  <strong className="package-price">{pack.price}</strong>
                </div>
                <ul className="check-list">
                  {pack.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <a className="button button-dark full-width" href={contact.calendly} target="_blank" rel="noreferrer">
                  Select Plan
                </a>
              </article>
            ))}
          </div>

          <div className="container payment-card reveal-on-scroll">
            <div>
              <span className="eyebrow">Payment module</span>
              <h3>20% upfront, then milestone-based installments.</h3>
            </div>
            <div className="payment-steps">
              <span>20% upfront to begin research and setup</span>
              <span>40% after the first video upload</span>
              <span>40% after half of the videos are uploaded</span>
            </div>
          </div>
        </section>

        <section id="case-studies" className="section section-soft">
          <div className="container section-head reveal-on-scroll">
            <span className="eyebrow">Case studies</span>
            <h2>Proof that builds trust before the first call.</h2>
            <p>Real result snapshots, presented in a cleaner and more professional case format.</p>
          </div>

          <div className="container case-grid">
            {caseStudies.map((study, index) => (
              <article key={study.title} className="case-card reveal-on-scroll" style={{ '--delay': `${0.08 * (index + 1)}s` }}>
                <img src={study.image} alt={study.title} className="case-image" />
                <div className="case-body">
                  <span className="case-metric">{study.metric}</span>
                  <h3>{study.title}</h3>
                  <p>{study.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section contact-section-wrap">
          <div className="container contact-band reveal-on-scroll" id="contact">
            <div className="contact-col">
              <h3>Contact Us</h3>
              <p>Feel comfortable booking a call with us directly.</p>
              <div className="contact-icon-row">
                <a href={`tel:${contact.phone}`} aria-label="Phone">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1 .3 2 .5 3.1.5.6 0 1 .4 1 1v3.5c0 .6-.4 1-1 1C10.3 21 3 13.7 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.1.2 2.1.5 3.1.1.4 0 .8-.2 1.1L6.6 10.8Z"/></svg>
                </a>
                <a href={contact.calendly} target="_blank" rel="noreferrer" aria-label="Book a call">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h2v2h6V2h2v2h3c.6 0 1 .4 1 1v16c0 .6-.4 1-1 1H4c-.6 0-1-.4-1-1V5c0-.6.4-1 1-1h3V2Zm13 8H4v10h16V10ZM6 12h4v4H6v-4Z"/></svg>
                </a>
              </div>
            </div>

            <div className="contact-col">
              <h3>Email</h3>
              <p>For project details, proposals, and quick questions.</p>
              <div className="contact-icon-row">
                <a href={`mailto:${contact.email}`} aria-label="Email">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16c.6 0 1 .4 1 1v14c0 .6-.4 1-1 1H4c-.6 0-1-.4-1-1V5c0-.6.4-1 1-1Zm8 7L5.2 6h13.6L12 11ZM5 18h14V8l-7 5-7-5v10Z"/></svg>
                </a>
              </div>
            </div>

            <div className="contact-col">
              <h3>Social</h3>
              <p>Follow us on social media for updates and insights.</p>
              <div className="contact-icon-row">
                <a href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.94 6.5A1.94 1.94 0 1 1 3.06 6.5a1.94 1.94 0 0 1 3.88 0ZM3.5 8.75H6.4V20H3.5V8.75Zm5.3 0h2.78v1.54h.04c.39-.74 1.34-1.52 2.76-1.52 2.95 0 3.5 1.94 3.5 4.47V20h-2.9v-5.3c0-1.26-.02-2.87-1.75-2.87-1.76 0-2.03 1.37-2.03 2.78V20H8.8V8.75Z"/></svg>
                </a>
                <a href={contact.x} target="_blank" rel="noreferrer" aria-label="X / Twitter">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h4.2l4.1 5.3L16.9 4H21l-6.3 8.1L21 20h-4.2l-4.5-5.8L7.7 20H3.6l6.7-8.5L4 4Zm9.8 11.4 1.3 1.7H18l-3-4-1.2 1.5Z"/></svg>
                </a>
                <a href={contact.whatsapp} target="_blank" rel="noreferrer" aria-label="WhatsApp">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a9.9 9.9 0 0 0-8.6 14.8L2 22l5.4-1.4A9.9 9.9 0 1 0 12 2Zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3.2.8.8-3.1-.2-.3A8 8 0 1 1 12 20Zm4.6-5.7c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.6.1l-.7.8c-.1.2-.3.2-.5.1-.8-.3-1.6-.9-2.2-1.5-.7-.7-1.2-1.5-1.5-2.2-.1-.2 0-.4.1-.5l.6-.7c.2-.2.2-.4.1-.6-.1-.2-.7-1.4-.8-1.6-.1-.2-.3-.2-.5-.2h-.7c-.2 0-.5.1-.7.3-.2.2-.8.8-.8 1.8s.8 2.1.9 2.3c.1.2 1.3 2 3.2 3.1.5.3.9.5 1.2.6.6.2 1.1.2 1.5.1.5-.1 1.2-.6 1.4-1.1.2-.5.2-1 .1-1.1-.1-.1-.3-.2-.5-.3Z"/></svg>
                </a>
                <a href="#packages" aria-label="View Packages">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7.5 12 3l8 4.5V16l-8 5-8-5V7.5Zm8 1.4L8.3 6.7 5.5 8.3 12 12l6.5-3.7-2.8-1.6L12 8.9ZM6 10.2V15l5 3.1v-4.9l-5-3Zm12 0-5 3.2V18l5-3.1v-4.7Z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer reveal-on-scroll">
        <div className="container footer-grid">
          <div>
            <a className="brand footer-brand" href="#home">
              <img src="/logo-photo.jpg" alt="MUTEE AUTOMATION logo" className="brand-mark" />
              <span>
                <strong>MUTEE AUTOMATION</strong>
                <small>Turn Youtube into a Money Making machine</small>
              </span>
            </a>
          </div>
          <div>
            <h3>Quick links</h3>
            <a href="#pros">Pros</a>
            <a href="#packages">Packages</a>
            <a href="#case-studies">Case Studies</a>
            <a href="#contact">Contact Us</a>
          </div>
          <div>
            <h3>Contact</h3>
            <a href={`tel:${contact.phone}`}>Phone</a>
            <a href={`mailto:${contact.email}`}>Email</a>
            <a href={contact.calendly} target="_blank" rel="noreferrer">
              Schedule Call
            </a>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>© {new Date().getFullYear()} MUTEE AUTOMATION. All rights reserved.</p>
        </div>
      </footer>

      <a className="whatsapp-fab" href={contact.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          <path d="M19.11 17.13c-.28-.14-1.64-.8-1.9-.89-.26-.1-.45-.14-.64.14-.18.28-.73.89-.9 1.07-.16.18-.33.2-.61.07-.28-.14-1.17-.43-2.22-1.37-.82-.73-1.37-1.63-1.53-1.91-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.49.14-.16.18-.28.28-.47.09-.18.05-.35-.02-.49-.07-.14-.64-1.54-.88-2.1-.23-.55-.47-.48-.64-.49h-.55c-.18 0-.47.07-.72.35s-.96.94-.96 2.3c0 1.36.98 2.67 1.11 2.86.14.18 1.95 2.98 4.74 4.17.66.29 1.17.46 1.57.59.66.21 1.26.18 1.74.11.53-.08 1.64-.67 1.87-1.33.23-.66.23-1.22.16-1.34-.07-.11-.26-.18-.54-.32Z" fill="currentColor"/>
          <path d="M16.02 3C8.83 3 3 8.83 3 16.02c0 2.31.61 4.57 1.77 6.56L3 29l6.62-1.73a12.94 12.94 0 0 0 6.4 1.66c7.19 0 13.02-5.83 13.02-13.02C29.04 8.83 23.21 3 16.02 3Zm0 23.59c-2.1 0-4.16-.56-5.97-1.63l-.43-.26-3.93 1.03 1.05-3.83-.28-.44a10.85 10.85 0 0 1-1.72-5.83c0-6 4.88-10.88 10.88-10.88 6 0 10.88 4.88 10.88 10.88 0 6-4.88 10.96-10.48 10.96Z" fill="currentColor"/>
        </svg>
      </a>
    </>
  )
}
