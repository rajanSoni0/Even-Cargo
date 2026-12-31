import heroPhoto from '../../assets/photos/even-cargo-scooter-1440.webp'
import heroPhotoSmall from '../../assets/photos/even-cargo-scooter-800.webp'
import ActionLink from '../../components/ui/ActionLink.jsx'
import { homeHero } from '../../content/home.js'
import { siteActions } from '../../content/site.js'
import './home.css'

export default function HomeHero() {
  const { headline, lead, paragraphs, photo } = homeHero
  const { explore, partner } = siteActions

  return (
    <section className="home-hero page-container grid" aria-labelledby="home-heading">
      <div className="home-hero-copy min-w-0">
        <h1 className="home-hero-heading" id="home-heading">
          <span>{headline[0]}</span>{' '}
          <span>{headline[1]}</span>
        </h1>
        <p className="home-hero-lead">{lead}</p>
        <div className="home-hero-body">
          {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <div className="home-hero-actions flex flex-wrap">
          <ActionLink to={explore.to}>{explore.label}</ActionLink>
          <ActionLink href={partner.href} variant="secondary">{partner.label}</ActionLink>
        </div>
      </div>

      <figure className="home-hero-figure min-w-0">
        <div className="home-hero-image">
          <img
            src={heroPhoto}
            srcSet={`${heroPhotoSmall} 800w, ${heroPhoto} 1440w`}
            sizes="(min-width: 1440px) 737px, (min-width: 1024px) 56vw, (min-width: 768px) calc(100vw - 64px), (min-width: 480px) calc(100vw - 48px), calc(100vw - 32px)"
            width="1440"
            height="960"
            alt={photo.alt}
            fetchPriority="high"
          />
        </div>
        <figcaption>{photo.caption}</figcaption>
      </figure>
    </section>
  )
}
