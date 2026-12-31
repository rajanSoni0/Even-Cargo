import presence from '../../assets/maps/presence.png'
import LocationMap from './LocationMap.jsx'
import scooterGroup from '../../assets/photos/even-cargo-scooter-group.webp'
import EditorialIntro from '../../components/ui/EditorialIntro.jsx'
import MetricList from '../../components/ui/MetricList.jsx'
import { impactSections } from '../../content/impact.js'

function ImpactNumbers() {
  const { title, metrics } = impactSections.numbers

  return (
    <section className="editorial-section impact-numbers surface-ink" aria-labelledby="by-the-numbers">
      <div className="page-container">
        <EditorialIntro id="by-the-numbers" title={title} />
        <div className="impact-numbers-grid grid items-end gap-8 lg:grid-cols-[7fr_4fr] lg:gap-16">
          <MetricList metrics={metrics.slice(0, 3)} className="impact-numbers-metrics" />
          <div className="impact-footprint">
            <MetricList metrics={metrics.slice(3)} />
            <p className="editorial-note">The assignment confirms the total, but does not name all 18 employment cities. The locations below are identified separately in published presence, women’s stories and research.</p>
          </div>
        </div>
        <details className="published-presence">
          <summary>Even Cargo’s published presence map · 10 cities</summary>
          <figure>
            <img src={presence} width="626" height="608" loading="lazy" alt="" />
            <figcaption>
              <p>The map on <a className="underline" href="https://evencargo.in/">Even Cargo’s website</a> names ten cities. The 18-city employment figure above is a separate measure.</p>
              <ul role="list">
                {impactSections.numbers.publishedCities.map(city => <li key={city}>{city}</li>)}
              </ul>
            </figcaption>
          </figure>
        </details>
        <LocationMap />
      </div>
    </section>
  )
}

function Mobility() {
  const { label, title, intro, metrics, conclusion } = impactSections.mobility

  return (
    <section className="editorial-section" aria-labelledby="mobility">
      <div className="page-container impact-mobility-grid grid gap-8 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div>
          <EditorialIntro id="mobility" label={label} title={title}><p>{intro}</p></EditorialIntro>
          <figure className="editorial-photo impact-mobility-photo">
            <img src={scooterGroup} width="700" height="413" loading="lazy" decoding="async" alt="Four women pose on scooters lined up side by side." />
            <figcaption>Photograph from Even Cargo</figcaption>
          </figure>
        </div>
        <div>
          <MetricList metrics={metrics} className="metric-rows mobility-metrics" />
          <p className="evidence-conclusion">{conclusion}</p>
        </div>
      </div>
    </section>
  )
}

function WorkplaceImpact() {
  const { label, title, intro, metrics, conclusion } = impactSections.workplaces

  return (
    <section className="editorial-section impact-workplaces" aria-labelledby="workplace-outcomes">
      <div className="page-container">
        <EditorialIntro id="workplace-outcomes" label={label} title={title}><p>{intro}</p></EditorialIntro>
        <MetricList metrics={metrics} className="workplace-metrics" />
        <p className="evidence-conclusion">{conclusion}</p>
      </div>
    </section>
  )
}

function Agency() {
  const { label, title, intro, metrics, conclusion } = impactSections.agency

  return (
    <section className="editorial-section surface-white" aria-labelledby="beyond-income">
      <div className="page-container">
        <EditorialIntro id="beyond-income" label={label} title={title}><p>{intro}</p></EditorialIntro>
        <MetricList metrics={metrics} className="agency-metrics" />
        <p className="evidence-conclusion">{conclusion}</p>
      </div>
    </section>
  )
}

export default function ImpactEvidence() {
  return (
    <>
      <ImpactNumbers />
      <Mobility />
      <WorkplaceImpact />
      <Agency />
    </>
  )
}
