import { useEffect, useRef, useState } from 'react'
import EditorialIntro from '../../components/ui/EditorialIntro.jsx'
import portraitPlaceholder from '../../assets/photos/portrait-placeholder.svg'
import { impactSections } from '../../content/impact.js'

export default function ImpactStories() {
  const { label, title, roster } = impactSections.stories
  const [activeIndex, setActiveIndex] = useState(null)
  const dialogRef = useRef(null)
  const triggerRef = useRef(null)
  const person = activeIndex === null ? null : roster[activeIndex]

  useEffect(() => {
    if (activeIndex !== null && !dialogRef.current?.open) dialogRef.current?.showModal()
  }, [activeIndex])

  function openStory(index, event) {
    triggerRef.current = event.currentTarget
    setActiveIndex(index)
  }

  function closeStory() {
    dialogRef.current?.close()
  }

  function handleClose() {
    setActiveIndex(null)
    triggerRef.current?.focus()
  }

  function handleKeyDown(event) {
    if (activeIndex === null) return
    if (event.key === 'ArrowRight' && activeIndex < roster.length - 1) {
      event.preventDefault()
      setActiveIndex(activeIndex + 1)
    }
    if (event.key === 'ArrowLeft' && activeIndex > 0) {
      event.preventDefault()
      setActiveIndex(activeIndex - 1)
    }
  }

  return (
    <section className="editorial-section surface-ink" aria-labelledby="womens-stories">
      <div className="page-container stories-layout">
        <div className="stories-header">
          <EditorialIntro id="womens-stories" label={label} title={title} />
          <p className="editorial-note">Select a name to open the story viewer. Portraits, personal narratives and quotations are preview placeholders until the original book material is available.</p>
        </div>
        <div className="stories-index">
          <div className="stories-index-heading"><h3>Women featured in the coffee-table book</h3><span>11 women</span></div>
          <ul className="story-roster" aria-label="Women featured and their cities" role="list">
            {roster.map(({ name, city }, index) => (
              <li key={name}>
                <button className="story-open" type="button" onClick={(event) => openStory(index, event)} aria-label={`Open ${name}'s story preview, ${city}`}>
                  <span className="story-order" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><strong>{name}</strong><span className="story-city">{city}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <dialog ref={dialogRef} className="story-dialog" aria-labelledby="story-dialog-title" aria-describedby="story-dialog-note" onClose={handleClose} onKeyDown={handleKeyDown} onClick={(event) => { if (event.target === dialogRef.current) closeStory() }}>
        {person && (
          <div className="story-dialog-inner">
            <div className="story-dialog-topline">
              <span>Women's stories / {String(activeIndex + 1).padStart(2, '0')} of {String(roster.length).padStart(2, '0')}</span>
              <button type="button" className="story-dialog-close" onClick={closeStory} aria-label="Close story viewer">Close <span aria-hidden="true">×</span></button>
            </div>
            <div className="story-dialog-grid">
              <figure className="story-dialog-portrait">
                <img src={portraitPlaceholder} width="640" height="800" alt={`Placeholder image for ${person.name}; her original portrait has not been supplied.`} />
                <figcaption>Placeholder image · Original portrait pending</figcaption>
              </figure>
              <div className="story-dialog-content">
                <p className="editorial-label">From {person.city}</p>
                <h2 id="story-dialog-title" aria-live="polite">{person.name}</h2>
                <p className="story-dialog-intro">Featured in Even Cargo's coffee-table book.</p>
                <div className="story-dialog-pending" id="story-dialog-note">
                  <h3>Story preview</h3>
                  <p>The assignment identifies {person.name} and {person.city}. Her personal narrative and direct quotation will appear here when the original material is supplied.</p>
                </div>
                <div className="story-dialog-navigation" aria-label="Browse women's stories">
                  <button type="button" onClick={() => setActiveIndex(activeIndex - 1)} disabled={activeIndex === 0}>← {activeIndex === 0 ? 'Previous person' : roster[activeIndex - 1].name}</button>
                  <button type="button" onClick={() => setActiveIndex(activeIndex + 1)} disabled={activeIndex === roster.length - 1}>{activeIndex === roster.length - 1 ? 'Next person' : roster[activeIndex + 1].name} →</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
