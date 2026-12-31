export default function EditorialIntro({ id, label, title, lead, children }) {
  return (
    <div className="editorial-intro min-w-0">
      {label && <p className="editorial-label">{label}</p>}
      <h2 className="editorial-title" id={id} tabIndex={-1}>{title}</h2>
      {lead && <p className="editorial-lead">{lead}</p>}
      {children && <div className="editorial-copy">{children}</div>}
    </div>
  )
}
