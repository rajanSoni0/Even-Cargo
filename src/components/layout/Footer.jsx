import SiteBrand from './SiteBrand.jsx'
import SiteNav from './SiteNav.jsx'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-container site-footer-inner flex flex-wrap items-center justify-between">
        <SiteBrand />
        <SiteNav label="Footer navigation" />
      </div>
    </footer>
  )
}
