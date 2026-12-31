import { Link } from 'react-router'
import ClosingBand from '../../components/ui/ClosingBand.jsx'
import EditorialIntro from '../../components/ui/EditorialIntro.jsx'
import { impactHero, impactSections } from '../../content/impact.js'
import { siteActions } from '../../content/site.js'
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
    <section className="impact-intro page-container" aria-labelledby="impact-heading">
      <div className="impact-intro-grid">
        <div>
          <p className="editorial-label">Our Impact</p>
          <h1 id="impact-heading"><span>{headline[0]}</span>{' '}<span>{headline[1]}</span></h1>
        </div>
        <div className="impact-intro-copy">
          <p className="impact-intro-lead">{lead}</p>
          <p className="impact-intro-body">{description}</p>
        </div>
      </div>
      <nav className="impact-jump-nav" aria-label="On this page">
        <ul className="flex flex-wrap" role="list">
          {impactLinks.map(({ label, to }) => (
            <li key={to}><Link to={to}>{label}<span aria-hidden="true">↓</span></Link></li>
          ))}
        </ul>
      </nav>
    </section>
  )
}

function Stories() {
  const { label, title, roster } = impactSections.stories

  return (
    <section className="editorial-section surface-ink" aria-labelledby="womens-stories">
      <div className="page-container stories-grid">
        <EditorialIntro id="womens-stories" label={label} title={title}>
          <p>The portraits, personal narratives and quotations from the coffee-table book are pending approval.</p>
        </EditorialIntro>
        <ul className="story-roster" aria-label="Women featured and their cities" role="list">
          {roster.map(({ name, city }) => (
            <li key={name}><strong>{name}</strong>{' '}<span>{city}</span></li>
          ))}
        </ul>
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
