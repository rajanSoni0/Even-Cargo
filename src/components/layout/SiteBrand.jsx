import { Link } from 'react-router'
import mark from '../../assets/brand/even-cargo-mark.png'
import { siteName } from '../../content/site.js'

export default function SiteBrand() {
  return (
    <Link className="site-brand" to="/">
      <img src={mark} width="97" height="138" alt="" />
      <span>{siteName}</span>
    </Link>
  )
}
