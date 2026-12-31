import EditorialIntro from '../../components/ui/EditorialIntro.jsx'
import { impactSections } from '../../content/impact.js'

function EmploymentModel() {
  const { label, title, intro, steps } = impactSections.model

  return (
    <section className="editorial-section surface-blue" aria-labelledby="employment-model">
      <div className="page-container">
        <EditorialIntro id="employment-model" label={label} title={title}><p>{intro}</p></EditorialIntro>
        <ol className="employment-steps" role="list">
          {steps.map((step, index) => (
            <li key={step}>
              <span className="employment-step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
              <p>{step}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

const formatReach = new Intl.NumberFormat('en-US')

function CampaignReach({ editions }) {
  const reference = editions.at(-1).reach

  return (
    <figure className="campaign-reach" aria-labelledby="campaign-reach-title">
      <figcaption><h3 id="campaign-reach-title">Mobilisation reach</h3><p className="campaign-distinction">Women reached through outreach and training. These figures do not count confirmed jobs.</p></figcaption>
      <ul className="campaign-reach-list" role="list">
        {editions.map(({ edition, reach, minimum, states }) => (
          <li key={edition}>
            <span className="campaign-edition">{edition}</span>
            <div className="campaign-reach-detail">
              <div className="campaign-reach-label">
                <strong>{formatReach.format(reach)}{minimum && '+'}</strong>{' '}
                <span>women reached across {states} states</span>
              </div>
              <div className="campaign-track" aria-hidden="true">
                <div className="campaign-bar" style={{ '--reach': `${reach / reference * 100}%` }} />
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="campaign-scale" aria-hidden="true"><span>0</span><span>{formatReach.format(reference)}</span></div>
      <p className="editorial-note">These figures count women reached through mobilisation. Employment outcomes are measured separately. A plus sign marks a lower bound.</p>
    </figure>
  )
}

function Campaign() {
  const { title, lead, intro, stageIntro, stages, editions } = impactSections.campaign

  return (
    <section className="editorial-section" aria-labelledby="mahila-rozgar-maah">
      <div className="page-container campaign-grid grid gap-8 lg:grid-cols-[5fr_6fr] lg:gap-16">
        <div>
          <EditorialIntro id="mahila-rozgar-maah" title={title} lead={lead}>
            <p>{intro}</p>
            <p>{stageIntro}</p>
          </EditorialIntro>
          <dl className="campaign-stages">
            {stages.map((stage) => (
              <div key={stage.title}>
                <dt>{stage.title}</dt>
                <dd>{stage.description}</dd>
              </div>
            ))}
          </dl>
        </div>
        <CampaignReach editions={editions} />
      </div>
    </section>
  )
}

function Inclusion() {
  const { label, title, intro, projects } = impactSections.inclusion

  return (
    <section className="editorial-section surface-white" aria-labelledby="institutionalising-inclusion">
      <div className="page-container">
        <EditorialIntro id="institutionalising-inclusion" label={label} title={title}><p>{intro}</p></EditorialIntro>
        <ul className="inclusion-projects" role="list">
          {projects.map((project) => (
            <li key={project.name}>
              <time dateTime={project.year}>{project.year}</time>
              <div>
                <h3 id={project.id} tabIndex={-1}>{project.name}</h3>
                <p>{project.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export default function ImpactProgrammes() {
  return (
    <>
      <EmploymentModel />
      <Campaign />
      <Inclusion />
    </>
  )
}
