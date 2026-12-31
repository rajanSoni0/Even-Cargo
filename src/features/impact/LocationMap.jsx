import { Link } from 'react-router'
import india from '../../assets/maps/india.svg'

// Approximate points in the outline's 612 × 696 viewBox. Offset the
// numbered labels so nearby cities remain distinct on small screens.
const groups = [
  {
    title: "Women’s stories",
    target: '#womens-stories',
    locations: [
      { name: 'Ludhiana', point: [153, 158], label: [91, 123] },
      { name: 'Delhi', point: [185, 211], label: [270, 167] },
      { name: 'Udaipur', point: [111, 299], label: [47, 259] },
      { name: 'Indore', point: [154, 342], label: [211, 286] },
      { name: 'Nagpur', point: [222, 382], label: [287, 344] },
      { name: 'Beed', point: [154, 432], label: [81, 485] },
      { name: 'Cuttack', point: [359, 398], label: [452, 382] },
    ],
  },
  {
    title: 'GIZ India research',
    target: '#giz-india',
    locations: [
      { name: 'Surat', point: [96, 381], label: [28, 410] },
      { name: 'Bhubaneswar', point: [357, 404], label: [412, 458] },
    ],
  },
]

const locations = groups.flatMap(group => group.locations)

export default function LocationMap() {
  return (
    <figure className="location-map">
      <svg viewBox="0 0 612 696" aria-hidden="true">
        <image href={india} width="612" height="696" />
        {locations.map(({ name, point: [x, y], label: [cx, cy] }, index) => (
          <g key={name}>
            <line x1={x} y1={y} x2={cx} y2={cy} stroke="var(--color-link)" strokeWidth="4" />
            <circle cx={x} cy={y} r="5" fill="var(--color-link)" />
            <circle cx={cx} cy={cy} r="25" fill="var(--color-brand-orange)" />
            <text x={cx} y={cy + 11} textAnchor="middle" fontSize="33" fontWeight="700" fill="var(--color-ink)">
              {index + 1}
            </text>
          </g>
        ))}
      </svg>
      <figcaption>
        <h3>Stories and research across India</h3>
        <p>These locations come from the women’s stories and the GIZ India study. The full list of 18 employment cities awaits confirmation.</p>
        {groups.map(({ title, target, locations: cities }) => (
          <div key={target}>
            <Link to={target}>{title} <span aria-hidden="true">↓</span></Link>
            <ol>
              {cities.map(city => (
                <li key={city.name} value={locations.indexOf(city) + 1}>{city.name}</li>
              ))}
            </ol>
          </div>
        ))}
        <p className="editorial-note">
          Approximate locations · Outline adapted from <a href="https://mapsvg.com/maps/india">MapSVG</a> via @svg-maps/india · <a href="/licenses/india-cc-by-4.0.txt">CC BY 4.0</a>
        </p>
      </figcaption>
    </figure>
  )
}
