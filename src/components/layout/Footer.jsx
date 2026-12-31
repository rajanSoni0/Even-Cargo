import { Link } from 'react-router'
import { contactEmail, footer, navigation, siteActions, siteName } from '../../content/site.js'
import SiteBrand from './SiteBrand.jsx'
import useCurrentPage from './useCurrentPage.js'

export default function Footer() {
  const currentPage = useCurrentPage()

  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-columns">
          <div className="footer-brand">
            <SiteBrand />
            <p>{footer.description}</p>
          </div>
          <nav aria-label="Footer navigation">
            <h2>Quick links</h2>
            {navigation.map(({ label, to }) => (
              <Link key={to} to={to} aria-current={currentPage?.to === to ? 'page' : undefined}>
                {label}
              </Link>
            ))}
            <Link to={siteActions.explore.to}>What We Do</Link>
          </nav>
          <div>
            <h2>Follow us</h2>
            {footer.social.map(({ label, href }) => (
              <a key={label} href={href}>
                {label}
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none">
                  <path d="M3 13 13 3M4 3h9v9" stroke="currentColor" strokeWidth="1.75" />
                </svg>
              </a>
            ))}
          </div>
          <div className="footer-contact">
            <h2>Contact us</h2>
            <address>
              <a href={siteActions.contact.href}>{contactEmail}</a>
              <p>{footer.address}</p>
            </address>
          </div>
        </div>
        <div className="footer-base">
          <small>© {new Date().getFullYear()} {siteName}</small>
          <a href="#page-top">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  )
}
