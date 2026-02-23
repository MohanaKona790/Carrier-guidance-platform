import { useState } from 'react'

const users = [
  { id: 1, name: 'Arjun Sharma', email: 'arjun@vit.ac.in', college: 'VIT University', year: '3rd Year', sessions: 4, status: 'active' },
  { id: 2, name: 'Priya Nair', email: 'priya@bits.ac.in', college: 'BITS Pilani', year: '2nd Year', sessions: 2, status: 'active' },
  { id: 3, name: 'Rohan Patel', email: 'rohan@nitk.ac.in', college: 'NIT Karnataka', year: '4th Year', sessions: 7, status: 'active' },
  { id: 4, name: 'Sneha Reddy', email: 'sneha@iit.ac.in', college: 'IIT Hyderabad', year: '1st Year', sessions: 1, status: 'inactive' },
  { id: 5, name: 'Karan Mehta', email: 'karan@srm.ac.in', college: 'SRM University', year: '3rd Year', sessions: 3, status: 'active' },
]

const pendingSessions = [
  { id: 'S001', student: 'Arjun Sharma', counselor: 'Dr. Kavitha Rao', date: 'Mon, Feb 24', time: '10:00 AM', type: 'Career Discovery' },
  { id: 'S002', student: 'Priya Nair', counselor: 'Prof. Rajesh Kumar', date: 'Tue, Feb 25', time: '3:00 PM', type: 'Pathway Guidance' },
  { id: 'S003', student: 'Rohan Patel', counselor: 'Ms. Deepa Nair', date: 'Wed, Feb 26', time: '2:00 PM', type: 'Mock Interview' },
]

const resources = [
  { id: 1, title: 'How to Choose Your First Job', type: 'Article', category: 'Career Planning', views: 342, status: 'published' },
  { id: 2, title: 'Cracking FAANG Interviews', type: 'Guide', category: 'Technology', views: 891, status: 'published' },
  { id: 3, title: 'Building a Standout Resume', type: 'Video', category: 'Resume Tips', views: 654, status: 'published' },
  { id: 4, title: 'MBA Admissions Strategy 2025', type: 'Article', category: 'Business', views: 0, status: 'draft' },
]

export default function AdminDashboard() {
  const [tab, setTab] = useState('overview')
  const [showAddResource, setShowAddResource] = useState(false)

  return (
    <div style={{ paddingTop: '88px', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      <div className="orb orb-1" />

      {/* Header */}
      <div style={{ background: 'rgba(17,34,64,0.5)', borderBottom: '1px solid var(--border)', padding: '28px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
              <p style={{ color: 'var(--gold)', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase' }}>Admin Panel</p>
              <span style={{ background: 'rgba(244,168,37,0.15)', color: 'var(--gold)', padding: '2px 8px', borderRadius: '10px', fontSize: '0.72rem', fontWeight: '700' }}>ADMIN</span>
            </div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem' }}>PathWise Administration</h1>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>Last updated: Just now</div>
            <div style={{ color: 'var(--teal)', fontSize: '0.85rem', marginTop: '2px' }}>● All systems operational</div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: '1px solid var(--border)', background: 'rgba(10,22,40,0.5)' }}>
        <div className="container" style={{ display: 'flex' }}>
          {['overview', 'users', 'sessions', 'resources', 'counselors'].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ ...styles.tab, ...(tab === t ? styles.tabActive : {}) }}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="container" style={{ padding: '32px 24px' }}>

        {/* OVERVIEW */}
        {tab === 'overview' && (
          <div>
            <div style={styles.statsGrid}>
              {[
                { label: 'Total Students', value: '2,418', icon: '👩‍🎓', color: 'var(--teal)', change: '+12% this month' },
                { label: 'Sessions Booked', value: '847', icon: '📅', color: 'var(--gold)', change: '+8% this week' },
                { label: 'Active Counselors', value: '85', icon: '👨‍💼', color: '#b39ddb', change: '+3 new this month' },
                { label: 'Resources Published', value: '124', icon: '📚', color: '#f06292', change: '+5 this week' },
              ].map((s, i) => (
                <div key={i} className="card" style={{ borderLeft: `3px solid ${s.color}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                    <span style={{ fontSize: '2rem' }}>{s.icon}</span>
                    <span style={{ color: 'var(--teal)', fontSize: '0.78rem', background: 'rgba(100,255,218,0.08)', padding: '3px 8px', borderRadius: '10px' }}>↑ {s.change}</span>
                  </div>
                  <div style={{ fontSize: '2rem', fontWeight: '700', fontFamily: 'var(--font-display)', color: s.color }}>{s.value}</div>
                  <div style={{ color: 'var(--muted)', fontSize: '0.85rem', marginTop: '4px' }}>{s.label}</div>
                </div>
              ))}
            </div>

            {/* Engagement chart placeholder */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginTop: '28px' }}>
              <div className="card">
                <h3 style={styles.cardH}>Recent Registrations</h3>
                {users.slice(0, 4).map((u, i) => (
                  <div key={i} style={styles.listRow}>
                    <div style={styles.miniAvatar}>{u.name.split(' ').map(n => n[0]).join('')}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{u.name}</div>
                      <div style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{u.college} · {u.year}</div>
                    </div>
                    <span style={{ ...styles.pill, background: u.status === 'active' ? 'rgba(100,255,218,0.1)' : 'rgba(255,255,255,0.05)', color: u.status === 'active' ? 'var(--teal)' : 'var(--muted)' }}>
                      {u.status}
                    </span>
                  </div>
                ))}
              </div>
              <div className="card">
                <h3 style={styles.cardH}>Pending Session Approvals</h3>
                {pendingSessions.map((s, i) => (
                  <div key={i} style={styles.listRow}>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: '600', fontSize: '0.9rem' }}>{s.student}</div>
                      <div style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{s.type} with {s.counselor}</div>
                      <div style={{ color: 'var(--teal)', fontSize: '0.78rem' }}>{s.date} · {s.time}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <button style={styles.approveBtn}>✓</button>
                      <button style={styles.rejectBtn}>✕</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* USERS TAB */}
        {tab === 'users' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontFamily: 'var(--font-display)' }}>Registered Students</h3>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input placeholder="🔍 Search students..." style={styles.searchInput} />
              </div>
            </div>
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)', background: 'rgba(10,22,40,0.5)' }}>
                    {['Name', 'Email', 'College', 'Year', 'Sessions', 'Status', 'Actions'].map(h => (
                      <th key={h} style={styles.th}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map((u, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <td style={styles.td}><strong>{u.name}</strong></td>
                      <td style={{ ...styles.td, color: 'var(--muted)' }}>{u.email}</td>
                      <td style={{ ...styles.td, color: 'var(--muted)' }}>{u.college}</td>
                      <td style={styles.td}>{u.year}</td>
                      <td style={{ ...styles.td, color: 'var(--teal)', fontWeight: '700' }}>{u.sessions}</td>
                      <td style={styles.td}>
                        <span style={{ ...styles.pill, background: u.status === 'active' ? 'rgba(100,255,218,0.1)' : 'rgba(255,255,255,0.05)', color: u.status === 'active' ? 'var(--teal)' : 'var(--muted)' }}>
                          {u.status}
                        </span>
                      </td>
                      <td style={styles.td}>
                        <span style={{ color: 'var(--teal)', cursor: 'pointer', fontSize: '0.85rem' }}>View · </span>
                        <span style={{ color: '#f06292', cursor: 'pointer', fontSize: '0.85rem' }}>Suspend</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SESSIONS TAB */}
        {tab === 'sessions' && (
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '20px' }}>All Scheduled Sessions</h3>
            {pendingSessions.map((s, i) => (
              <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '12px' }}>
                <div style={{ background: 'rgba(100,255,218,0.08)', border: '1px solid rgba(100,255,218,0.2)', borderRadius: '8px', padding: '10px 14px', textAlign: 'center', minWidth: '60px' }}>
                  <div style={{ color: 'var(--teal)', fontWeight: '700', fontSize: '0.75rem', textTransform: 'uppercase' }}>ID</div>
                  <div style={{ color: 'var(--white)', fontWeight: '700', fontSize: '0.9rem' }}>{s.id}</div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: '600', marginBottom: '2px' }}>{s.student} → {s.counselor}</div>
                  <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{s.type} · {s.date} at {s.time}</div>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button style={styles.approveBtn}>Confirm</button>
                  <button style={styles.rejectBtn}>Cancel</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* RESOURCES TAB */}
        {tab === 'resources' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontFamily: 'var(--font-display)' }}>Career Resources</h3>
              <button className="btn-primary" onClick={() => setShowAddResource(true)}>+ Add Resource</button>
            </div>
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)', background: 'rgba(10,22,40,0.5)' }}>
                    {['Title', 'Type', 'Category', 'Views', 'Status', 'Actions'].map(h => <th key={h} style={styles.th}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {resources.map((r, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <td style={styles.td}><strong>{r.title}</strong></td>
                      <td style={{ ...styles.td, color: 'var(--muted)' }}>{r.type}</td>
                      <td style={styles.td}><span className="badge badge-teal">{r.category}</span></td>
                      <td style={{ ...styles.td, fontWeight: '700', color: 'var(--gold)' }}>{r.views}</td>
                      <td style={styles.td}><span style={{ ...styles.pill, background: r.status === 'published' ? 'rgba(100,255,218,0.1)' : 'rgba(244,168,37,0.1)', color: r.status === 'published' ? 'var(--teal)' : 'var(--gold)' }}>{r.status}</span></td>
                      <td style={styles.td}><span style={{ color: 'var(--teal)', cursor: 'pointer', fontSize: '0.85rem' }}>Edit · </span><span style={{ color: '#f06292', cursor: 'pointer', fontSize: '0.85rem' }}>Delete</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {showAddResource && (
              <div style={styles.modalOverlay} onClick={() => setShowAddResource(false)}>
                <div style={styles.modal} onClick={e => e.stopPropagation()}>
                  <button style={styles.closeBtn} onClick={() => setShowAddResource(false)}>✕</button>
                  <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '20px' }}>Add New Resource</h3>
                  <div className="form-group"><label>Resource Title</label><input placeholder="Enter resource title" /></div>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div className="form-group"><label>Type</label><select><option>Article</option><option>Guide</option><option>Video</option><option>PDF</option></select></div>
                    <div className="form-group"><label>Category</label><select><option>Career Planning</option><option>Technology</option><option>Business</option><option>Resume Tips</option></select></div>
                  </div>
                  <div className="form-group"><label>Description</label><textarea rows="3" placeholder="Short description of this resource..." /></div>
                  <div className="form-group"><label>URL / Link</label><input placeholder="https://..." /></div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button className="btn-primary" style={{ flex: 1 }} onClick={() => setShowAddResource(false)}>Publish Resource</button>
                    <button className="btn-outline" onClick={() => setShowAddResource(false)}>Save as Draft</button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* COUNSELORS TAB */}
        {tab === 'counselors' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
              <h3 style={{ fontFamily: 'var(--font-display)' }}>Counselor Management</h3>
              <button className="btn-primary">+ Add Counselor</button>
            </div>
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '12px', overflow: 'hidden' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border)', background: 'rgba(10,22,40,0.5)' }}>
                    {['Name', 'Specialization', 'Experience', 'Sessions', 'Rating', 'Status', 'Actions'].map(h => <th key={h} style={styles.th}>{h}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { name: 'Dr. Kavitha Rao', spec: 'Technology', exp: '12 yr', sessions: 340, rating: 4.9, status: 'active' },
                    { name: 'Prof. Rajesh Kumar', spec: 'Business', exp: '18 yr', sessions: 520, rating: 4.8, status: 'active' },
                    { name: 'Ms. Ananya Pillai', spec: 'Creative Arts', exp: '9 yr', sessions: 190, rating: 4.7, status: 'active' },
                    { name: 'Dr. Sanjay Mehta', spec: 'Healthcare', exp: '15 yr', sessions: 280, rating: 4.9, status: 'active' },
                  ].map((c, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <td style={styles.td}><strong>{c.name}</strong></td>
                      <td style={{ ...styles.td, color: 'var(--teal)' }}>{c.spec}</td>
                      <td style={{ ...styles.td, color: 'var(--muted)' }}>{c.exp}</td>
                      <td style={{ ...styles.td, fontWeight: '700' }}>{c.sessions}</td>
                      <td style={{ ...styles.td, color: 'var(--gold)', fontWeight: '700' }}>⭐ {c.rating}</td>
                      <td style={styles.td}><span style={{ ...styles.pill, background: 'rgba(100,255,218,0.1)', color: 'var(--teal)' }}>{c.status}</span></td>
                      <td style={styles.td}><span style={{ color: 'var(--teal)', cursor: 'pointer', fontSize: '0.85rem' }}>Edit · </span><span style={{ color: '#f06292', cursor: 'pointer', fontSize: '0.85rem' }}>Remove</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  tab: { padding: '14px 20px', background: 'none', border: 'none', color: 'var(--muted)', fontSize: '0.88rem', cursor: 'pointer', borderBottom: '2px solid transparent', transition: 'all 0.2s' },
  tabActive: { color: 'var(--gold)', borderBottomColor: 'var(--gold)' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' },
  cardH: { fontFamily: 'var(--font-body)', fontWeight: '700', marginBottom: '16px', fontSize: '1rem' },
  listRow: { display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 0', borderBottom: '1px solid var(--border)' },
  miniAvatar: { width: '32px', height: '32px', borderRadius: '50%', background: 'linear-gradient(135deg, #1d3557, var(--teal))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--white)', fontWeight: '700', fontSize: '0.68rem', flexShrink: 0 },
  pill: { padding: '3px 10px', borderRadius: '10px', fontSize: '0.75rem', fontWeight: '600' },
  approveBtn: { background: 'rgba(100,255,218,0.12)', border: '1px solid rgba(100,255,218,0.3)', color: 'var(--teal)', padding: '5px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' },
  rejectBtn: { background: 'rgba(240,98,146,0.1)', border: '1px solid rgba(240,98,146,0.3)', color: '#f06292', padding: '5px 12px', borderRadius: '6px', cursor: 'pointer', fontSize: '0.85rem' },
  th: { padding: '12px 16px', textAlign: 'left', fontSize: '0.78rem', color: 'var(--muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.06em' },
  td: { padding: '14px 16px', fontSize: '0.9rem', color: 'var(--white)' },
  searchInput: { background: 'rgba(10,22,40,0.8)', border: '1px solid var(--border)', borderRadius: '8px', padding: '9px 14px', color: 'var(--white)', fontFamily: 'var(--font-body)', fontSize: '0.9rem', outline: 'none' },
  modalOverlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.75)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px' },
  modal: { background: '#0d1e35', border: '1px solid rgba(100,255,218,0.2)', borderRadius: '16px', padding: '36px', maxWidth: '520px', width: '100%', position: 'relative' },
  closeBtn: { position: 'absolute', top: '16px', right: '16px', background: 'none', border: '1px solid var(--border)', borderRadius: '6px', color: 'var(--muted)', padding: '6px 10px', cursor: 'pointer' },
}
