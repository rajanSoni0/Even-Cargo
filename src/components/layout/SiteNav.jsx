import { NavLink } from 'react-router'
import { navigation } from '../../content/site.js'

export default function SiteNav({ label }) {
  return (
    <nav aria-label={label}>
      <ul className="site-nav flex flex-wrap items-center">
        {navigation.map(({ label: name, to }) => (
          <li key={to}>
            <NavLink className="site-nav-link" end to={to}>{name}</NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
