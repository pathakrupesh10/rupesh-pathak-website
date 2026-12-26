import './Contact.css'

export default function Contact() {
  return (
    <div className="contact">
      <div className="contact-header">
        <div className="contact-header-copy">
          <p className="section-label light">Contact</p>
          <h1>Start a conversation around mountains, stories, or collaboration.</h1>
          <p>Whether you want to discuss a project, commission imagery, or simply share a story from the road, this page now follows the same atmospheric tone as the homepage.</p>
        </div>
        <div className="contact-side-card">
          <p>
            Best suited for thoughtful outreach: expedition ideas, photography work, editorial projects, speaking, and meaningful collaborations.
          </p>
        </div>
      </div>

      <div className="contact-container">
        <div className="contact-info-section">
          <div className="contact-info">
            <h3>Connect With Me</h3>
            <p>Follow the work or reach out directly by email.</p>

            <div className="social-section">
              <h4>Social Platforms</h4>
              <div className="social-links">
                <a 
                  href="https://www.instagram.com/_rupeshpathak_/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link-item"
                >
                  <span className="social-icon">📷</span>
                  <span>Instagram</span>
                  <span>View</span>
                </a>
                <a 
                  href="https://x.com/_rupeshpathak_" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link-item"
                >
                  <span className="social-icon">𝕏</span>
                  <span>X (Twitter)</span>
                  <span>Follow</span>
                </a>
                <a 
                  href="https://www.linkedin.com/in/pathak-rupesh/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="social-link-item"
                >
                  <span className="social-icon">💼</span>
                  <span>LinkedIn</span>
                  <span>Connect</span>
                </a>
              </div>
            </div>

            <div className="email-section">
              <h4>Email</h4>
              <a href="mailto:pathakrupesh@zohomail.in" className="email-link">
                pathakrupesh@zohomail.in
              </a>
            </div>

            <div className="info-text">
              <p>
                Whether the message is practical or personal, the goal here is simple: keep the tone human, direct, and aligned with the rest of the site.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
