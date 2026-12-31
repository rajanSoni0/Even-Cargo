import { Link } from 'react-router'
import { partnerGroups } from '../../content/partners.js'
import { projects } from '../../content/projects.js'
import teamPhoto from '../../assets/photos/even-cargo-delivery-team.webp'
import ActionLink from '../../components/ui/ActionLink.jsx'
import ClosingBand from '../../components/ui/ClosingBand.jsx'
import EditorialIntro from '../../components/ui/EditorialIntro.jsx'
import MetricList from '../../components/ui/MetricList.jsx'
import { homeSections } from '../../content/home.js'
import { siteActions } from '../../content/site.js'

function Decade() {
  const { title, lead, paragraphs, metrics } = homeSections.decade

  return (
    <section className="editorial-section home-decade surface-ink" aria-labelledby="ten-years">
      <div className="page-container">
        <div className="home-decade-intro grid gap-8 lg:grid-cols-[5fr_6fr] lg:gap-16">
          <EditorialIntro id="ten-years" title={title} />
          <div>
            <p className="editorial-lead">{lead}</p>
            <div className="editorial-copy">
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              <ActionLink variant="text" href={siteActions.video.href}>{siteActions.video.label}</ActionLink>
            </div>
          </div>
        </div>
        <div className="home-decade-evidence grid items-center gap-8 lg:grid-cols-[5fr_6fr] lg:gap-16">
          <MetricList metrics={metrics} className="home-decade-metrics" />
          <figure className="editorial-photo">
            <img src={teamPhoto} width="640" height="331" loading="lazy" decoding="async" alt="Even Cargo team members with scooters lined up in front of a mural." />
            <figcaption>Even Cargo delivery team</figcaption>
          </figure>
        </div>
      </div>
    </section>
  )
}

function Journey() {
  const { title, lead, eras } = homeSections.journey

  return (
    <section className="editorial-section" aria-labelledby="our-journey">
      <div className="page-container home-journey-grid grid gap-8 lg:grid-cols-[6fr_5fr] lg:gap-16">
        <EditorialIntro id="our-journey" label={title} title={lead} />
        <ol className="home-timeline" role="list">
          {eras.map((era) => (
            <li key={era.date}>
              <p className="home-timeline-date">{era.date}</p>
              <h3>{era.title}</h3>
              <p className="editorial-copy">{era.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function Philosophy() {
  const { label, paragraphs, terms } = homeSections.philosophy
  const [mobility, skills, livelihoods] = terms

  return (
    <section className="editorial-section home-philosophy surface-blue" aria-labelledby="our-philosophy">
      <div className="page-container">
        <p className="editorial-label">{label}</p>
        <h2 id="our-philosophy" className="editorial-title philosophy-equation" tabIndex={-1}>
          <span>{mobility.term}</span>{' '}<span className="philosophy-operator">+</span>{' '}
          <span>{skills.term}</span>{' '}<span className="philosophy-operator">=</span>{' '}
          <span>{livelihoods.term}</span>
        </h2>
        <div className="editorial-copy philosophy-intro">
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <dl className="philosophy-terms">
          {terms.map(({ term, definition }) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{definition}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function Work() {
  const { label, title, areas } = homeSections.work

  return (
    <section className="editorial-section surface-white" aria-labelledby="what-we-do">
      <div className="page-container">
        <EditorialIntro id="what-we-do" label={label} title={title} />
        <ul className="work-rows" role="list">
          {areas.map((area) => (
            <li key={area.title}>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function NextChapter() {
  const { label, title, paragraphs } = homeSections.nextChapter
  const { explore } = siteActions

  return (
    <section className="editorial-section home-chapter surface-orange" aria-labelledby="our-next-chapter">
      <div className="page-container home-chapter-grid grid items-end gap-8 lg:grid-cols-[6fr_5fr] lg:gap-16">
        <EditorialIntro id="our-next-chapter" label={label} title={title} />
        <div>
          <div className="editorial-copy">
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <ActionLink to={explore.to} variant="text">{explore.label}</ActionLink>
        </div>
      </div>
    </section>
  )
}

function Partners() {
  const { label, title, categories } = homeSections.partners

  return (
    <section className="editorial-section" aria-labelledby="our-partners">
      <div className="page-container home-partners-grid grid gap-8 lg:grid-cols-[6fr_5fr] lg:gap-16">
        <div>
          <EditorialIntro id="our-partners" label={label} title={title} />
          <h3 className="mt-6 font-bold">Our work</h3>
          <ul className="project-links" role="list">
            {projects.map(({ id, name, year }) => (
              <li key={id}>
                <Link to={`/impact#${id}`}>{name} · {year} <span aria-hidden="true">→</span></Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <ul className="partner-categories" role="list">
            {categories.map((category) => <li key={category}>{category}</li>)}
          </ul>
          <p className="editorial-note">The logos below follow the groupings published by <a className="underline" href="https://evencargo.in/">Even Cargo</a>.</p>
        </div>
        <ul className="partner-artwork" role="list" aria-label="Published partner groups">
          {partnerGroups.map(({ label, image, width, height, names }) => (
            <li key={label}>
              <h3>{label}</h3>
              <img src={image} width={width} height={height} alt={names} loading="lazy" decoding="async" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function HomeSections() {
  return (
    <>
      <Decade />
      <Journey />
      <Philosophy />
      <Work />
      <NextChapter />
      <Partners />
      <ClosingBand id="partner-with-us" {...homeSections.closing} actions={[siteActions.partner, siteActions.contact]} />
    </>
  )
}
