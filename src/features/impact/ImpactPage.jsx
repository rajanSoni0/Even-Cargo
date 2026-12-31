import { Link } from 'react-router'
import ClosingBand from '../../components/ui/ClosingBand.jsx'
import { impactHero, impactSections } from '../../content/impact.js'
import { siteActions } from '../../content/site.js'
import teamPhoto from '../../assets/photos/even-cargo-delivery-team.webp'
import ImpactEvidence from './ImpactEvidence.jsx'
import ImpactProgrammes from './ImpactProgrammes.jsx'
import ImpactStories from './ImpactStories.jsx'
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
            {impactLinks.map(({ label, to }, index) => (
              <li key={to}><Link to={to}><span className="impact-jump-number">{String(index + 1).padStart(2, '0')}</span><span>{label}</span></Link></li>
            ))}
          </ul>
        </nav>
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
      <ImpactStories />
      <ClosingBand id="impact-closing" {...impactSections.closing} actions={[siteActions.partner, siteActions.explore]} tone="orange" />
    </>
  )
}
