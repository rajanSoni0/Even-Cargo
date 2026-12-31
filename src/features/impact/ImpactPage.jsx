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
      <div className="impact-intro-grid grid items-end gap-8 lg:grid-cols-[7fr_4fr] lg:gap-16">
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
