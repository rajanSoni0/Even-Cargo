import { useState } from 'react'
import { impactSections } from '../../content/impact.js'
import { Link } from 'react-router'
import india from '../../assets/maps/india.svg'

// Approximate city points in the outline’s 612 × 696 viewBox.
const groups = [
  {
    title: "Women’s stories",
    target: '#womens-stories',
    locations: [
      { name: 'Ludhiana', point: [153, 158] },
      { name: 'Delhi', point: [185, 211] },
      { name: 'Udaipur', point: [111, 299] },
      { name: 'Indore', point: [154, 342] },
      { name: 'Nagpur', point: [222, 382] },
      { name: 'Beed', point: [154, 432] },
      { name: 'Cuttack', point: [359, 398] },
    ],
  },
  {
    title: 'GIZ India research',
    target: '#giz-india',
    locations: [
      { name: 'Surat', point: [96, 381] },
      { name: 'Bhubaneswar', point: [357, 404] },
    ],
  },
]

const locations = groups.flatMap(group => group.locations)
const researchCities = new Set(groups[1].locations.map(({ name }) => name))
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
  const [selected, setSelected] = useState(null)
  const selectedResearch = researchCities.has(selected)

  function controls(city) {
    return {
      type: 'button',
      'aria-pressed': researchCities.has(city) ? selectedResearch : selected === city,
      onClick: () => setSelected(city),
    }
  }

  return (
    <figure className="location-map">
      <div className="map-intro">
        <h3>Places named in the stories and research</h3>
        <p>Select a pin or city to explore the people and projects behind it.</p>
      </div>
      <div className="map-stage" role="group" aria-label="City pins">
        <svg viewBox="0 0 612 696" aria-hidden="true">
          <image href={india} width="612" height="696" />
        </svg>
        {locations.map(({ name, point: [x, y] }) => (
          <button key={name} {...controls(name)} aria-label={name}
            className="city-pin" style={{ left: `${x / 612 * 100}%`, top: `${y / 696 * 100}%` }}>
            <svg viewBox="0 0 24 32" aria-hidden="true">
              <path fill="currentColor" stroke="#302d29" d="M12 31C9 26 1 20 1 12a11 11 0 1 1 22 0c0 8-8 14-11 19Z" />
              <circle cx="12" cy="12" r="4" fill="#302d29" />
            </svg>
          </button>
        ))}
      </div>
      <figcaption>
        {groups.map(({ title, target, locations: cities }) => (
          <div key={target}>
            <Link to={target}>{title} <span aria-hidden="true">↓</span></Link>
            <div className="city-options">
              {cities.map(({ name }) => <button key={name} {...controls(name)}>{name}</button>)}
            </div>
          </div>
        ))}
        <div className="city-detail" role="status" aria-atomic="true">
          {selectedResearch ? (
            <div>
              <strong>GIZ India research · Surat and Bhubaneswar</strong>
              <p>{cityDetail(selected)}</p>
            </div>
          ) : selected ? (
            <div>
              <strong>{selected}</strong>
              <p>{cityDetail(selected)}</p>
            </div>
          ) : <p>Select a city to see its context.</p>}
        </div>
        <p className="map-credit">
          Approximate locations · Adapted from <a href="https://mapsvg.com/maps/india">MapSVG</a> via @svg-maps/india · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>
        </p>
      </figcaption>
    </figure>
  )
}
