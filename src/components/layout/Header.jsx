import SiteBrand from './SiteBrand.jsx'
import SiteNav from './SiteNav.jsx'

export default function Header() {
  return (
    <header id="page-top" tabIndex={-1} className="site-header">
      <div className="page-container site-header-inner flex flex-wrap items-center justify-between">
        <SiteBrand />
        <SiteNav label="Main navigation" />
      </div>
    </header>
  )
}
