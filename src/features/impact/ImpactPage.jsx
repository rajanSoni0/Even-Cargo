import { Link } from 'react-router'
import ClosingBand from '../../components/ui/ClosingBand.jsx'
import EditorialIntro from '../../components/ui/EditorialIntro.jsx'
import { impactHero, impactSections } from '../../content/impact.js'
import { siteActions } from '../../content/site.js'
import teamPhoto from '../../assets/photos/even-cargo-delivery-team.webp'
import ImpactEvidence from './ImpactEvidence.jsx'
import ImpactProgrammes from './ImpactProgrammes.jsx'
import './impact.css'

const impactLinks = [
  { label: 'By the numbers', to: '#by-the-numbers' },
  { label: 'Employment model', to: '#employment-model' },
  { label: 'Mahila Rozgar Maah', to: '#mahila-rozgar-maah' },
  { label: "Women's Stories", to: '#womens-stories' },
]

function ImpactIntro() {
  const { headline, lead, description } = impactHero

  return (
    <section className="impact-intro" aria-labelledby="impact-heading">
      <div className="page-container impact-hero-grid">
        <div className="impact-hero-copy">
          <p className="editorial-label">Our Impact / Ten years of work</p>
          <h1 id="impact-heading"><span>{headline[0]}</span>{' '}<span>{headline[1]}</span></h1>
          <p className="impact-intro-lead">{lead}</p>
        </div>
        <figure className="impact-hero-photo">
          <img src={teamPhoto} width="640" height="331" alt="Even Cargo delivery team members with their scooters in front of a mural." fetchPriority="high" />
          <figcaption>Even Cargo delivery team</figcaption>
        </figure>
      </div>
      <div className="page-container impact-hero-after">
        <p className="impact-intro-body">{description}</p>
        <nav className="impact-jump-nav" aria-label="On this page">
          <ul role="list">
            {impactLinks.map(({ label, to }) => (
              <li key={to}><Link to={to}>{label}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  )
}

function Stories() {
  const { label, title, roster } = impactSections.stories

  return (
    <section className="editorial-section surface-ink" aria-labelledby="womens-stories">
      <div className="page-container stories-grid grid gap-8 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div>
          <EditorialIntro id="womens-stories" label={label} title={title} />
          <p className="editorial-note">The brief names these women and their cities. Their original portraits, narratives and quotations are needed to publish individual profiles.</p>
        </div>
        <div>
          <h3 className="mb-4 font-bold">Women featured in the coffee-table book</h3>
          <ul className="story-roster" aria-label="Women featured and their cities" role="list">
            {roster.map(({ name, city }) => (
              <li key={name}><details><summary><strong>{name}</strong><span>{city}</span></summary><p className="story-source">Featured in Even Cargo’s coffee-table book. The original profile material has not been supplied.</p></details></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

export default function ImpactPage() {
  return (
    <>
      <ImpactIntro />
      <ImpactEvidence />
      <ImpactProgrammes />
      <Stories />
      <ClosingBand id="impact-closing" {...impactSections.closing} actions={[siteActions.partner, siteActions.explore]} tone="orange" />
    </>
  )
}
