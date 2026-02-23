import { useState } from 'react'
import { Link } from 'react-router-dom'

const counselors = [
  { id: 1, name: 'Dr. Kavitha Rao', title: 'Senior Career Counselor', specialization: 'Technology', exp: '12 years', rating: 4.9, sessions: 340, avatar: 'KR', bio: 'Former Google recruiter turned career coach. Specializes in tech industry placement, coding interview prep, and helping CS students land their dream roles.', slots: ['Mon 10AM', 'Wed 2PM', 'Fri 11AM'], price: 'Free', badge: 'badge-teal' },
  { id: 2, name: 'Prof. Rajesh Kumar', title: 'MBA & Business Coach', specialization: 'Business', exp: '18 years', rating: 4.8, sessions: 520, avatar: 'RK', bio: 'IIM alumnus and visiting faculty. Expert in MBA admissions, entrepreneurship, finance careers, and business strategy for students.', slots: ['Tue 3PM', 'Thu 10AM', 'Sat 9AM'], price: 'Free', badge: 'badge-gold' },
  { id: 3, name: 'Ms. Ananya Pillai', title: 'Creative Careers Mentor', specialization: 'Creative Arts', exp: '9 years', rating: 4.7, sessions: 190, avatar: 'AP', bio: 'Award-winning designer with experience at Ogilvy and Publicis. Guides students into design, advertising, media, and creative industries.', slots: ['Mon 2PM', 'Wed 11AM', 'Fri 3PM'], price: 'Free', badge: 'badge-teal' },
  { id: 4, name: 'Dr. Sanjay Mehta', title: 'Healthcare Careers Expert', specialization: 'Healthcare', exp: '15 years', rating: 4.9, sessions: 280, avatar: 'SM', bio: 'AIIMS physician turned academic counselor. Helps students navigate NEET, medical specializations, and allied healthcare career paths.', slots: ['Tue 11AM', 'Thu 4PM', 'Sun 10AM'], price: 'Free', badge: 'badge-purple' },
  { id: 5, name: 'Ms. Deepa Nair', title: 'STEM & Research Coach', specialization: 'Technology', exp: '11 years', rating: 4.8, sessions: 225, avatar: 'DN', bio: 'PhD holder from IIT Madras. Specializes in research careers, data science paths, and opportunities in AI/ML for engineering students.', slots: ['Mon 4PM', 'Wed 9AM', 'Fri 2PM'], price: 'Free', badge: 'badge-teal' },
  { id: 6, name: 'Mr. Vikram Singh', title: 'Finance & CA Mentor', specialization: 'Business', exp: '14 years', rating: 4.6, sessions: 310, avatar: 'VS', bio: 'Chartered Accountant and ex-Deloitte consultant. Provides guidance on CA, CFA, investment banking, and financial planning careers.', slots: ['Tue 9AM', 'Thu 2PM', 'Sat 11AM'], price: 'Free', badge: 'badge-gold' },
]

const specializations = ['All', 'Technology', 'Business', 'Healthcare', 'Creative Arts']

export default function Counselors() {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = counselors.filter(c => filter === 'All' || c.specialization === filter)

  return (
    <div style={{ paddingTop: '88px', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      <div className="orb orb-1" />
      
      <div style={{ background: 'rgba(17,34,64,0.4)', borderBottom: '1px solid var(--border)', padding: '40px 0' }}>
        <div className="container">
          <p style={styles.eyebrow}>OUR EXPERTS</p>
          <h1 className="section-title">Meet Your Career Counselors</h1>
          <p className="section-subtitle">All sessions are free. Our certified counselors are here to help you find your path.</p>
          {/* Filter tabs */}
          <div style={styles.tabRow}>
            {specializations.map(s => (
              <button key={s} onClick={() => setFilter(s)} style={{ ...styles.tab, ...(filter === s ? styles.tabActive : {}) }}>
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px' }}>
        <div className="grid-3">
          {filtered.map(c => (
            <div key={c.id} className="card" style={{ textAlign: 'left' }}>
              <div style={styles.cardTop}>
                <div style={styles.avatar}>{c.avatar}</div>
                <div style={{ flex: 1 }}>
                  <h3 style={styles.name}>{c.name}</h3>
                  <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{c.title}</p>
                  <span className={`badge ${c.badge}`} style={{ marginTop: '6px' }}>{c.specialization}</span>
                </div>
              </div>
              <p style={styles.bio}>{c.bio}</p>
              <div style={styles.metaRow}>
                <div style={styles.metaItem}><span style={styles.metaLabel}>Experience</span><span style={styles.metaValue}>{c.exp}</span></div>
                <div style={styles.metaItem}><span style={styles.metaLabel}>Sessions</span><span style={styles.metaValue}>{c.sessions}+</span></div>
                <div style={styles.metaItem}>
                  <span style={styles.metaLabel}>Rating</span>
                  <span style={{ ...styles.metaValue, color: 'var(--gold)' }}>⭐ {c.rating}</span>
                </div>
              </div>
              <div style={styles.slotPreview}>
                <span style={{ color: 'var(--muted)', fontSize: '0.8rem', display: 'block', marginBottom: '8px' }}>Available Slots</span>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {c.slots.map(slot => (
                    <span key={slot} style={styles.slot}>{slot}</span>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                <button className="btn-primary" style={{ flex: 1, padding: '10px' }} onClick={() => setSelected(c)}>
                  View Profile
                </button>
                <Link to="/schedule" className="btn-outline" style={{ flex: 1, padding: '10px', textAlign: 'center', fontSize: '0.9rem' }}>
                  Book Session
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Profile Modal */}
      {selected && (
        <div style={styles.overlay} onClick={() => setSelected(null)}>
          <div style={styles.modal} onClick={e => e.stopPropagation()}>
            <button style={styles.closeBtn} onClick={() => setSelected(null)}>✕</button>
            <div style={styles.modalHeader}>
              <div style={{ ...styles.avatar, width: '72px', height: '72px', fontSize: '1.4rem' }}>{selected.avatar}</div>
              <div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', marginBottom: '4px' }}>{selected.name}</h2>
                <p style={{ color: 'var(--muted)' }}>{selected.title}</p>
                <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                  <span className={`badge ${selected.badge}`}>{selected.specialization}</span>
                  <span style={{ color: 'var(--gold)' }}>⭐ {selected.rating}</span>
                </div>
              </div>
            </div>
            <p style={{ color: 'var(--muted)', lineHeight: '1.7', marginBottom: '24px' }}>{selected.bio}</p>
            <div style={{ background: 'rgba(10,22,40,0.6)', borderRadius: '10px', padding: '20px', marginBottom: '24px' }}>
              <h4 style={{ marginBottom: '12px', fontSize: '0.9rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Available Time Slots</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {selected.slots.map(slot => (
                  <div key={slot} style={{ ...styles.slot, padding: '8px 16px', fontSize: '0.9rem', cursor: 'pointer' }}>{slot}</div>
                ))}
              </div>
            </div>
            <Link to="/schedule" className="btn-primary" style={{ width: '100%', display: 'block', textAlign: 'center', padding: '14px' }} onClick={() => setSelected(null)}>
              Book a Free Session →
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}

const styles = {
  eyebrow: { fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.15em', color: 'var(--teal)', textTransform: 'uppercase', marginBottom: '12px' },
  tabRow: { display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '24px' },
  tab: { background: 'rgba(10,22,40,0.7)', border: '1px solid var(--border)', color: 'var(--muted)', borderRadius: '6px', padding: '8px 20px', fontSize: '0.88rem', cursor: 'pointer', transition: 'all 0.2s' },
  tabActive: { background: 'rgba(100,255,218,0.12)', borderColor: 'var(--teal)', color: 'var(--teal)' },
  cardTop: { display: 'flex', gap: '14px', alignItems: 'flex-start', marginBottom: '16px' },
  avatar: { width: '54px', height: '54px', borderRadius: '50%', background: 'linear-gradient(135deg, #1d3557, var(--teal))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--white)', fontWeight: '700', fontSize: '1rem', flexShrink: 0 },
  name: { fontSize: '1.05rem', fontWeight: '600', fontFamily: 'var(--font-body)', marginBottom: '2px' },
  bio: { color: 'var(--muted)', fontSize: '0.87rem', lineHeight: '1.65', marginBottom: '16px' },
  metaRow: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '8px', padding: '12px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', marginBottom: '14px' },
  metaItem: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' },
  metaLabel: { fontSize: '0.72rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.08em' },
  metaValue: { fontSize: '0.92rem', fontWeight: '600' },
  slotPreview: { background: 'rgba(10,22,40,0.5)', borderRadius: '8px', padding: '12px' },
  slot: { background: 'rgba(100,255,218,0.07)', border: '1px solid rgba(100,255,218,0.2)', color: 'var(--teal)', borderRadius: '6px', padding: '4px 10px', fontSize: '0.8rem' },
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' },
  modal: { background: '#0d1e35', border: '1px solid rgba(100,255,218,0.2)', borderRadius: '16px', padding: '36px', maxWidth: '560px', width: '100%', maxHeight: '90vh', overflowY: 'auto', position: 'relative' },
  closeBtn: { position: 'absolute', top: '16px', right: '16px', background: 'none', border: '1px solid var(--border)', borderRadius: '6px', color: 'var(--muted)', padding: '6px 10px', cursor: 'pointer' },
  modalHeader: { display: 'flex', gap: '20px', alignItems: 'flex-start', marginBottom: '20px' },
}
