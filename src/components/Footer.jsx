import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div className="container">
        <div style={styles.top}>
          <div style={styles.brand}>
            <h3 style={styles.logo}>◈ PathWise</h3>
            <p style={styles.tagline}>
              Empowering students to discover their calling through expert guidance, 
              mentorship, and smart career tools.
            </p>
          </div>
          <div style={styles.links}>
            <div>
              <h4 style={styles.colTitle}>Platform</h4>
              <Link to="/careers" style={styles.link}>Career Paths</Link>
              <Link to="/counselors" style={styles.link}>Counselors</Link>
              <Link to="/schedule" style={styles.link}>Schedule Session</Link>
              <Link to="/dashboard" style={styles.link}>Dashboard</Link>
            </div>
            <div>
              <h4 style={styles.colTitle}>Company</h4>
              <span style={styles.link}>About Us</span>
              <span style={styles.link}>Blog</span>
              <span style={styles.link}>Careers</span>
              <span style={styles.link}>Contact</span>
            </div>
            <div>
              <h4 style={styles.colTitle}>Support</h4>
              <span style={styles.link}>Help Center</span>
              <span style={styles.link}>Privacy Policy</span>
              <span style={styles.link}>Terms of Service</span>
            </div>
          </div>
        </div>
        <div style={styles.bottom}>
          <p style={styles.copy}>© 2025 PathWise Career Guidance Platform. All rights reserved.</p>
          <p style={styles.copy}>Built with ❤️ for students worldwide.</p>
        </div>
      </div>
    </footer>
  )
}

const styles = {
  footer: {
    background: 'rgba(5,12,25,0.95)',
    borderTop: '1px solid var(--border)',
    padding: '64px 0 32px',
    marginTop: '80px',
    position: 'relative', zIndex: 1,
  },
  top: { display: 'flex', gap: '64px', flexWrap: 'wrap', marginBottom: '48px' },
  brand: { flex: '1', minWidth: '220px', maxWidth: '300px' },
  logo: {
    fontFamily: 'var(--font-display)', fontSize: '1.5rem',
    color: 'var(--white)', marginBottom: '14px',
  },
  tagline: { color: 'var(--muted)', fontSize: '0.88rem', lineHeight: '1.7' },
  links: { display: 'flex', gap: '48px', flexWrap: 'wrap' },
  colTitle: {
    fontFamily: 'var(--font-display)', color: 'var(--white)',
    fontSize: '0.95rem', marginBottom: '16px',
  },
  link: {
    display: 'block', color: 'var(--muted)', fontSize: '0.88rem',
    marginBottom: '10px', cursor: 'pointer', transition: 'color 0.2s',
  },
  bottom: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    flexWrap: 'wrap', gap: '8px',
    borderTop: '1px solid var(--border)', paddingTop: '28px',
  },
  copy: { color: 'var(--muted)', fontSize: '0.82rem' },
}
