import { useEffect, useRef } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router'
import { siteName } from '../../content/site.js'
import Footer from './Footer.jsx'
import Header from './Header.jsx'
import useCurrentPage from './useCurrentPage.js'

export default function RootLayout() {
  const { pathname, hash, key } = useLocation()
  const navigationType = useNavigationType()
  const title = useCurrentPage()?.title ?? siteName
  const previousEntry = useRef(null)
  const main = useRef(null)

  useEffect(() => {
    document.title = title

    const previous = previousEntry.current
    previousEntry.current = { key, pathname, hash }

    const destination = hash && document.getElementById(hash.slice(1))
    if (destination) {
      // Let the browser finish its history restoration before placing a fragment.
      const frame = window.requestAnimationFrame(() => {
        destination.focus({ preventScroll: true })
        destination.scrollIntoView({ block: 'start' })
      })
      return () => window.cancelAnimationFrame(frame)
    }

    if (previous && previous.key !== key && (previous.pathname !== pathname || previous.hash)) {
      if (navigationType !== 'POP') window.scrollTo(0, 0)
      main.current?.focus({ preventScroll: true })
    }
  }, [pathname, hash, key, navigationType, title])

  return (
    <div className="flex min-h-dvh flex-col">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main className="grow" id="main-content" ref={main} tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
