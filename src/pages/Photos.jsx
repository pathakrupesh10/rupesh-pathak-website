import { useState } from 'react'
import './Photos.css'
import ImageLightbox from '../components/ImageLightbox'
import heroImage from '../../images/backgraund-image.jpg'

const allPhotos = [
  {
    id: 1,
    src: heroImage,
    alt: 'Expedition ridge at golden hour',
    tag: 'Featured'
  }
]

export default function Photos() {
  const [selectedPhoto, setSelectedPhoto] = useState(null)

  return (
    <div className="photos">
      <section className="photos-hero" style={{ backgroundImage: `url(${heroImage})` }}>
        <div className="photos-hero-overlay"></div>
        <div className="photos-hero-content">
          <p className="page-kicker">Photography</p>
          <h1>Images collected from long walks, changing weather, and attentive travel.</h1>
          <p>
            A more cinematic gallery layout to match the homepage: taller frames, warmer tones, and a stronger editorial rhythm.
          </p>
        </div>
      </section>

      <section className="photos-intro">
        <div>
          <p className="section-label">Archive</p>
          <h2 className="section-title">Through my lens.</h2>
        </div>
        <div className="photos-intro-copy">
          <p>
            My photographs are less about perfection and more about atmosphere, memory, and the feeling of being present in a place.
          </p>
          <a href="https://www.instagram.com/manual_eyes_/" target="_blank" rel="noopener noreferrer" className="photos-instagram">
            See my photography on Instagram, @manual_eyes_
          </a>
        </div>
      </section>

      <section className="photos-grid-section">
        <div className={`photos-grid ${allPhotos.length === 1 ? 'single' : ''}`}>
          {allPhotos.map((photo, index) => (
            <div
              key={photo.id}
              className={`photo-card ${index === 0 ? 'featured' : ''}`}
              onClick={() => setSelectedPhoto(photo)}
            >
              <img src={photo.src} alt={photo.alt} />
              <div className="photo-overlay">
                <span className="photo-tag">{photo.tag}</span>
                <span className="photo-open">Open image</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedPhoto && <ImageLightbox image={selectedPhoto} onClose={() => setSelectedPhoto(null)} />}
    </div>
  )
}
