import { useState } from 'react'
import { Link } from 'react-router-dom'

const allCareers = [
  { id: 1, title: 'Software Engineer', domain: 'Technology', icon: '💻', salary: '₹8L – ₹40L', growth: 'Very High', skills: ['Programming', 'Problem Solving', 'DSA', 'System Design'], desc: 'Build software applications, systems, and services that power the digital world.', duration: '4 years', badge: 'badge-teal', popular: true },
  { id: 2, title: 'Data Scientist', domain: 'Technology', icon: '📊', salary: '₹10L – ₹45L', growth: 'Very High', skills: ['Python', 'ML', 'Statistics', 'SQL'], desc: 'Extract insights from large datasets to drive business decisions using AI/ML.', duration: '4 years', badge: 'badge-teal', popular: true },
  { id: 3, title: 'UX/UI Designer', domain: 'Technology', icon: '🎨', salary: '₹5L – ₹25L', growth: 'High', skills: ['Figma', 'User Research', 'Prototyping', 'Wireframing'], desc: 'Design intuitive and beautiful digital products that users love to interact with.', duration: '3 years', badge: 'badge-teal', popular: false },
  { id: 4, title: 'Product Manager', domain: 'Business', icon: '🚀', salary: '₹12L – ₹50L', growth: 'Very High', skills: ['Strategy', 'Communication', 'Analytics', 'Leadership'], desc: 'Lead the vision, strategy and execution of products from concept to launch.', duration: '3 years', badge: 'badge-gold', popular: true },
  { id: 5, title: 'Marketing Manager', domain: 'Business', icon: '📢', salary: '₹6L – ₹28L', growth: 'Moderate', skills: ['Digital Marketing', 'Analytics', 'SEO', 'Content'], desc: 'Develop and execute strategies to promote brands, products and services.', duration: '3 years', badge: 'badge-gold', popular: false },
  { id: 6, title: 'Financial Analyst', domain: 'Business', icon: '💰', salary: '₹7L – ₹35L', growth: 'High', skills: ['Excel', 'Financial Modeling', 'Accounting', 'Valuation'], desc: 'Analyze financial data to help businesses make informed investment decisions.', duration: '4 years', badge: 'badge-gold', popular: false },
  { id: 7, title: 'Doctor (MBBS)', domain: 'Healthcare', icon: '🩺', salary: '₹8L – ₹60L', growth: 'Steady', skills: ['Medicine', 'Diagnosis', 'Patient Care', 'Research'], desc: 'Diagnose and treat illnesses to improve patients\' health and quality of life.', duration: '5.5 years', badge: 'badge-purple', popular: true },
  { id: 8, title: 'Clinical Psychologist', domain: 'Healthcare', icon: '🧠', salary: '₹5L – ₹25L', growth: 'High', skills: ['Counseling', 'CBT', 'Assessment', 'Empathy'], desc: 'Help individuals overcome mental health challenges through therapy and support.', duration: '6 years', badge: 'badge-purple', popular: false },
  { id: 9, title: 'Graphic Designer', domain: 'Creative Arts', icon: '🖌️', salary: '₹4L – ₹20L', growth: 'Moderate', skills: ['Photoshop', 'Illustrator', 'Typography', 'Branding'], desc: 'Create visual content to communicate messages and build brand identities.', duration: '3 years', badge: 'badge-teal', popular: false },
  { id: 10, title: 'Cybersecurity Analyst', domain: 'Technology', icon: '🛡️', salary: '₹8L – ₹40L', growth: 'Very High', skills: ['Network Security', 'Ethical Hacking', 'SIEM', 'Threat Analysis'], desc: 'Protect organizations from cyber threats and security breaches.', duration: '4 years', badge: 'badge-teal', popular: true },
  { id: 11, title: 'Civil Engineer', domain: 'Engineering', icon: '🏗️', salary: '₹5L – ₹25L', growth: 'Steady', skills: ['AutoCAD', 'Structural Design', 'Project Management', 'Surveying'], desc: 'Design and supervise construction of infrastructure like bridges and buildings.', duration: '4 years', badge: 'badge-gold', popular: false },
  { id: 12, title: 'Chartered Accountant', domain: 'Business', icon: '📋', salary: '₹8L – ₹40L', growth: 'High', skills: ['Accounting', 'Taxation', 'Auditing', 'Finance'], desc: 'Provide financial advice, audit accounts, and ensure legal compliance for businesses.', duration: '5 years', badge: 'badge-gold', popular: true },
]

const domains = ['All', 'Technology', 'Business', 'Healthcare', 'Creative Arts', 'Engineering']
const growthLevels = ['All Growth', 'Very High', 'High', 'Moderate', 'Steady']

export default function CareerPaths() {
  const [search, setSearch] = useState('')
  const [domain, setDomain] = useState('All')
  const [growth, setGrowth] = useState('All Growth')
  const [selected, setSelected] = useState(null)

  const filtered = allCareers.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.skills.some(s => s.toLowerCase().includes(search.toLowerCase()))
    const matchDomain = domain === 'All' || c.domain === domain
    const matchGrowth = growth === 'All Growth' || c.growth === growth
    return matchSearch && matchDomain && matchGrowth
  })

  const growthColor = { 'Very High': 'var(--teal)', 'High': '#81c784', 'Moderate': 'var(--gold)', 'Steady': 'var(--muted)' }

  return (
    <div style={{ paddingTop: '88px', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      <div className="orb orb-1" />

      {/* Header */}
      <div style={{ background: 'rgba(17,34,64,0.4)', borderBottom: '1px solid var(--border)', padding: '40px 0' }}>
        <div className="container">
          <p style={styles.eyebrow}>EXPLORE CAREERS</p>
          <h1 className="section-title">Find Your Career Path</h1>
          <p className="section-subtitle">Discover {allCareers.length}+ career paths with detailed salary info, required skills, and growth potential.</p>
          {/* Search & Filters */}
          <div style={styles.filterRow}>
            <input
              type="text" placeholder="🔍 Search by title or skill..."
              value={search} onChange={e => setSearch(e.target.value)}
              style={styles.search}
            />
            <select value={domain} onChange={e => setDomain(e.target.value)} style={styles.select}>
              {domains.map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select value={growth} onChange={e => setGrowth(e.target.value)} style={styles.select}>
              {growthLevels.map(g => <option key={g} value={g}>{g}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px' }}>
        <p style={{ color: 'var(--muted)', marginBottom: '28px', fontSize: '0.9rem' }}>
          Showing <strong style={{ color: 'var(--white)' }}>{filtered.length}</strong> career paths
        </p>

        <div className="grid-3">
          {filtered.map(career => (
            <div key={career.id} className="card" style={{ cursor: 'pointer', position: 'relative' }}
              onClick={() => setSelected(career)}>
              {career.popular && (
                <div style={styles.popularBadge}>⭐ Popular</div>
              )}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <span style={{ fontSize: '2rem' }}>{career.icon}</span>
                <div>
                  <h3 style={styles.cardTitle}>{career.title}</h3>
                  <span style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>{career.domain}</span>
                </div>
              </div>
              <p style={styles.cardDesc}>{career.desc}</p>
              <div style={styles.cardMeta}>
                <div><span style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>Salary</span><br /><strong style={{ color: 'var(--gold)' }}>{career.salary}</strong></div>
                <div><span style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>Growth</span><br /><strong style={{ color: growthColor[career.growth] }}>{career.growth}</strong></div>
                <div><span style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>Prep Time</span><br /><strong>{career.duration}</strong></div>
              </div>
              <div style={styles.skillsRow}>
                {career.skills.slice(0, 3).map(s => <span key={s} className="tag">{s}</span>)}
                {career.skills.length > 3 && <span style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>+{career.skills.length - 3}</span>}
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--muted)' }}>
            <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🔎</div>
            <p>No careers match your search. Try different filters.</p>
          </div>
        )}
      </div>

      {/* Career Detail Modal */}
      {selected && (
        <div style={styles.modalOverlay} onClick={() => setSelected(null)}>
          <div style={styles.modal} onClick={e => e.stopPropagation()}>
            <button style={styles.closeBtn} onClick={() => setSelected(null)}>✕</button>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '20px' }}>
              <span style={{ fontSize: '3rem' }}>{selected.icon}</span>
              <div>
                <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>{selected.title}</h2>
                <span className={`badge ${selected.badge}`}>{selected.domain}</span>
              </div>
            </div>
            <p style={{ color: 'var(--muted)', marginBottom: '28px', lineHeight: '1.7' }}>{selected.desc}</p>
            <div style={styles.modalGrid}>
              <div style={styles.modalStat}><div style={{ color: 'var(--muted)', fontSize: '0.8rem', marginBottom: '4px' }}>SALARY RANGE</div><div style={{ color: 'var(--gold)', fontWeight: '700', fontSize: '1.2rem' }}>{selected.salary}</div></div>
              <div style={styles.modalStat}><div style={{ color: 'var(--muted)', fontSize: '0.8rem', marginBottom: '4px' }}>GROWTH</div><div style={{ color: growthColor[selected.growth], fontWeight: '700', fontSize: '1.2rem' }}>{selected.growth}</div></div>
              <div style={styles.modalStat}><div style={{ color: 'var(--muted)', fontSize: '0.8rem', marginBottom: '4px' }}>PREPARATION</div><div style={{ fontWeight: '700', fontSize: '1.2rem' }}>{selected.duration}</div></div>
            </div>
            <h4 style={{ marginBottom: '12px', fontFamily: 'var(--font-body)' }}>Key Skills Required</h4>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '28px' }}>
              {selected.skills.map(s => <span key={s} className="tag" style={{ padding: '6px 14px' }}>{s}</span>)}
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <Link to="/counselors" className="btn-primary" onClick={() => setSelected(null)}>Find a {selected.domain} Counselor</Link>
              <Link to="/schedule" className="btn-outline" onClick={() => setSelected(null)}>Schedule Session</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const styles = {
  eyebrow: { fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.15em', color: 'var(--teal)', textTransform: 'uppercase', marginBottom: '12px' },
  filterRow: { display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '24px' },
  search: { flex: '1', minWidth: '220px', background: 'rgba(10,22,40,0.8)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px 16px', color: 'var(--white)', fontFamily: 'var(--font-body)', fontSize: '0.95rem', outline: 'none' },
  select: { background: 'rgba(10,22,40,0.9)', border: '1px solid var(--border)', borderRadius: '8px', padding: '12px 16px', color: 'var(--white)', fontFamily: 'var(--font-body)', fontSize: '0.9rem', cursor: 'pointer' },
  cardTitle: { fontSize: '1.05rem', fontWeight: '600', color: 'var(--white)', fontFamily: 'var(--font-body)', marginBottom: '2px' },
  cardDesc: { color: 'var(--muted)', fontSize: '0.87rem', lineHeight: '1.6', marginBottom: '16px' },
  cardMeta: { display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', marginBottom: '16px', paddingTop: '12px', borderTop: '1px solid var(--border)' },
  skillsRow: { display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' },
  popularBadge: { position: 'absolute', top: '12px', right: '12px', fontSize: '0.72rem', color: 'var(--gold)', background: 'rgba(244,168,37,0.12)', padding: '3px 10px', borderRadius: '10px', fontWeight: '600' },
  modalOverlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' },
  modal: { background: '#0d1e35', border: '1px solid rgba(100,255,218,0.2)', borderRadius: '16px', padding: '40px', maxWidth: '600px', width: '100%', maxHeight: '90vh', overflowY: 'auto', position: 'relative' },
  closeBtn: { position: 'absolute', top: '20px', right: '20px', background: 'none', border: '1px solid var(--border)', borderRadius: '6px', color: 'var(--muted)', padding: '6px 10px', cursor: 'pointer' },
  modalGrid: { display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '16px', background: 'rgba(10,22,40,0.6)', borderRadius: '10px', padding: '20px', marginBottom: '24px' },
  modalStat: { textAlign: 'center' },
}
