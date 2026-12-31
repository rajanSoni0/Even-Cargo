import { useState } from 'react'
import { impactSections } from '../../content/impact.js'
import { Link } from 'react-router'
import india from '../../assets/maps/india.svg'

// Approximate points in the outline's 612 × 696 viewBox. Offset the
// pins so nearby cities remain distinct on small screens.
const groups = [
  {
    title: "Women’s stories",
    target: '#womens-stories',
    locations: [
      { name: 'Ludhiana', point: [153, 158], label: [127, 112] },
      { name: 'Delhi', point: [185, 211], label: [242, 163] },
      { name: 'Udaipur', point: [111, 299], label: [65, 259] },
      { name: 'Indore', point: [154, 342], label: [175, 273] },
      { name: 'Nagpur', point: [222, 382], label: [260, 372] },
      { name: 'Beed', point: [154, 432], label: [123, 473] },
      { name: 'Cuttack', point: [359, 398], label: [415, 350] },
    ],
  },
  {
    title: 'GIZ India research',
    target: '#giz-india',
    locations: [
      { name: 'Surat', point: [96, 381], label: [54, 375] },
      { name: 'Bhubaneswar', point: [357, 404], label: [384, 462] },
    ],
  },
]

const locations = groups.flatMap(group => group.locations)
const names = new Intl.ListFormat('en-IN')

function cityDetail(city) {
  const women = impactSections.stories.roster.filter(person => person.city === city)
  if (women.length) {
    const people = names.format(women.map(person => person.name))
    return `${people} ${women.length === 1 ? 'is' : 'are'} featured in Even Cargo’s coffee-table book.`
  }
  return 'The 2026 GIZ India study examines barriers to employment for women and transgender persons in transport and logistics.'
}

export default function LocationMap() {
  const [selected, setSelected] = useState('Delhi')
  const [preview, setPreview] = useState(null)
  const active = preview ?? selected

  function controls(city) {
    return {
      type: 'button',
      'aria-pressed': selected === city,
      'data-active': active === city,
      onClick: () => {
        setSelected(city)
        setPreview(null)
      },
      onPointerEnter: event => {
        if (event.pointerType === 'mouse') setPreview(city)
      },
      onPointerLeave: () => setPreview(null),
      onKeyDown: () => setPreview(null),
    }
  }

  return (
    <figure className="location-map">
      <div className="map-stage" role="group" aria-label="City pins">
        <svg viewBox="0 0 612 696" aria-hidden="true">
          <image href={india} width="612" height="696" />
          {locations.map(({ name, point: [x, y], label: [cx, cy] }) => (
            <g key={name} stroke={active === name ? 'var(--color-brand-orange)' : '#cde4fb'}>
              <line x1={x} y1={y} x2={cx} y2={cy} strokeWidth="2" />
              <circle cx={x} cy={y} r="4" fill="currentColor" />
            </g>
          ))}
        </svg>
        {locations.map(({ name, label: [x, y] }) => (
          <button key={name} {...controls(name)} aria-label={name}
            className="city-pin" data-south={y > 430} style={{ left: `${x / 612 * 100}%`, top: `${y / 696 * 100}%` }}>
            <svg viewBox="0 0 24 32" aria-hidden="true">
              <path fill="currentColor" stroke="#17212b" d="M12 31C9 26 1 20 1 12a11 11 0 1 1 22 0c0 8-8 14-11 19Z" />
              <circle cx="12" cy="12" r="4" fill="#17212b" />
            </svg>
            {active === name && <span aria-hidden="true">{name}</span>}
          </button>
        ))}
      </div>
      <figcaption>
        <h3>Stories and research across India</h3>
        <p>Select a pin or city to explore the people and projects behind it.</p>
        {groups.map(({ title, target, locations: cities }) => (
          <div key={target}>
            <Link to={target}>{title} <span aria-hidden="true">↓</span></Link>
            <div className="city-options">
              {cities.map(({ name }) => <button key={name} {...controls(name)}>{name}</button>)}
            </div>
          </div>
        ))}
        <div className="city-detail" role="status" aria-atomic="true">
          <strong>{active}</strong>
          <p>{cityDetail(active)}</p>
        </div>
        <p className="map-credit">
          Approximate locations · Adapted from <a href="https://mapsvg.com/maps/india">MapSVG</a> via @svg-maps/india · <a href="/licenses/india-cc-by-4.0.txt">CC BY 4.0</a>
        </p>
      </figcaption>
    </figure>
  )
}
