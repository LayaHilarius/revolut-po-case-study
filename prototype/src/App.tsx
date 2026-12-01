import { useEffect, useState } from 'react'
import Hub from './Hub'
import Tracker from './Tracker'
import Fraud from './Fraud'
import Breakdown from './Breakdown'
import Why from './Why'

export default function App() {
  const [hash, setHash] = useState(window.location.hash)
  useEffect(() => {
    const on = () => {
      setHash(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  if (hash.startsWith('#/fraud')) return <Fraud />
  if (hash.startsWith('#/tracker')) return <Tracker />
  if (hash.startsWith('#/revolut')) return <Breakdown />
  if (hash.startsWith('#/why')) return <Why />
  return <Hub />
}
