import EditorialIntro from '../../components/ui/EditorialIntro.jsx'
import { impactSections } from '../../content/impact.js'
import riderPhoto from '../../assets/photos/even-cargo-scooter-800.webp'

const journeyPhases = [
  { title: 'Mobilise', steps: [0, 1], note: 'Finding women and understanding their starting point.' },
  { title: 'Build capability', steps: [2, 3, 4], note: 'Mobility, industry and personal skills.' },
  { title: 'Employment', steps: [5], note: 'Matching and support after placement.' },
]

function EmploymentModel() {
  const { label, title, intro, steps } = impactSections.model

  return (
    <section className="editorial-section surface-blue" aria-labelledby="employment-model">
      <div className="page-container employment-layout">
        <div className="employment-heading">
          <EditorialIntro id="employment-model" label={label} title={title}><p>{intro}</p></EditorialIntro>
          <figure className="employment-photo">
            <img src={riderPhoto} width="800" height="533" loading="lazy" decoding="async" alt="An Even Cargo delivery associate on her scooter." />
            <figcaption>Mobility opens a path to work. Photograph from Even Cargo.</figcaption>
          </figure>
        </div>
        <div className="employment-phases">
          {journeyPhases.map(({ title: phase, steps: indices, note }, phaseIndex) => (
            <section className="employment-phase" key={phase} aria-label={`${phase} phase`}>
              <div className="employment-phase-heading"><span>0{phaseIndex + 1} / 03</span><h3>{phase}</h3><p>{note}</p></div>
              <ol className="employment-steps" start={indices[0] + 1}>
                {indices.map(index => <li key={steps[index]}><span className="employment-step-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><p>{steps[index]}</p></li>)}
              </ol>
            </section>
          ))}
        </div>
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
