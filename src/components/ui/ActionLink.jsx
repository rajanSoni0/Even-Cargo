import { Link } from 'react-router'

export default function ActionLink({ to, href, variant = 'primary', children }) {
  const className = `action-link action-link--${variant}`
  const content = (
    <>
      <span>{children}</span>
      <span className="action-link-arrow" aria-hidden="true">{href ? '↗' : '→'}</span>
    </>
  )

  if (href) return <a className={className} href={href}>{content}</a>

  return <Link className={className} to={to}>{content}</Link>
}
