import { siteConfig } from "../config/content";
import Script from "next/script";
import Image from "next/image";
export default function Home() {
  return (
    <>
      <Script src="https://tally.so/widgets/embed.js" strategy="lazyOnload" />
      <main className="container">
      {/* Header */}
      <header className="header">
        <div className="logo" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
          <Image src="/logo.svg" alt="Flavoland Logo" width={48} height={48} priority />
          <span>{siteConfig.name}</span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="coming-soon-badge">{siteConfig.copy.comingSoon}</div>
        <h1 className="mb-4">{siteConfig.copy.headline}</h1>
        <p className="hero-subtitle">{siteConfig.copy.subheadline}</p>
      </section>

      {/* What is Flavoland */}
      <section>
        <ul className="features-list">
          {siteConfig.copy.whatIsFlavoland.map((feature, idx) => (
            <li key={idx} className="feature-item">
              <div className="feature-icon">✓</div>
              <div>
                <h3 className="text-lg font-bold mb-1">{feature.title}</h3>
                <p className="text-secondary">{feature.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Founding Member Incentive */}
      <section className="founding-member-card">
        <h2 className="text-xl font-bold mb-1">{siteConfig.copy.foundingMember.title}</h2>
        <p className="text-secondary mb-4">{siteConfig.copy.foundingMember.subtitle}</p>
        <ul className="benefits-list">
          {siteConfig.copy.foundingMember.benefits.map((benefit, idx) => (
            <li key={idx} className="benefit-item">
              <div className="benefit-icon">✦</div>
              <span>{benefit}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Waitlist Form */}
      <section className="waitlist-section" id="waitlist">
        <div className="tally-container">
          <iframe
            data-tally-src="https://tally.so/embed/Ek7yNA?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
            loading="lazy"
            width="100%"
            height="250"
            frameBorder="0"
            marginHeight={0}
            marginWidth={0}
            title="Join the Flavoland waiting list"
          ></iframe>
        </div>
        <p className="consent-note">{siteConfig.copy.consentNote}</p>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-links">
          <a href={siteConfig.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={`mailto:${siteConfig.contactEmail}`}>Contact</a>
        </div>
        <p>{siteConfig.copy.copyright}</p>
      </footer>
    </main>
    </>
  );
}
