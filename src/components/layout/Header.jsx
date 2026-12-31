import SiteBrand from './SiteBrand.jsx'
import SiteNav from './SiteNav.jsx'

export default function Header() {
  return (
    <header className="site-header">
      <div className="page-container site-header-inner flex flex-wrap items-center justify-between">
        <SiteBrand />
        <SiteNav label="Main navigation" />
      </div>
    </header>
  )
}
