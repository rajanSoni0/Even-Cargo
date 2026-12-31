import { matchPath, useLocation } from 'react-router'
import { navigation } from '../../content/site.js'

export default function useCurrentPage() {
  const { pathname } = useLocation()
  return navigation.find(({ to }) => matchPath(to, pathname))
}
