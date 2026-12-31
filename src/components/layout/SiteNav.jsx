import { Link } from 'react-router'
import { navigation } from '../../content/site.js'
import useCurrentPage from './useCurrentPage.js'

export default function SiteNav({ label }) {
  const currentPage = useCurrentPage()
  return (
    <nav aria-label={label}>
      <ul className="site-nav flex flex-wrap items-center">
        {navigation.map(({ label: name, to }) => (
          <li key={to}>
            <Link className="site-nav-link" to={to} aria-current={currentPage?.to === to ? 'page' : undefined}>
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
