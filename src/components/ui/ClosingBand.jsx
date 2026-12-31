import ActionLink from './ActionLink.jsx'
import EditorialIntro from './EditorialIntro.jsx'

export default function ClosingBand({ id, title, paragraphs, actions, tone = 'ink' }) {
  return (
    <section className={`editorial-section closing-band surface-${tone}`} aria-labelledby={id}>
      <div className="page-container closing-band-grid">
        <EditorialIntro id={id} title={title}>
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </EditorialIntro>
        <div className="closing-band-actions flex flex-wrap">
          {actions.map(({ label, to, href }, index) => (
            <ActionLink key={label} to={to} href={href} variant={index === 0 ? 'primary' : 'secondary'}>
              {label}
            </ActionLink>
          ))}
        </div>
      </div>
    </section>
  )
}
