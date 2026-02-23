import { useState } from 'react'
import { Link } from 'react-router-dom'

const upcomingSessions = [
  { counselor: 'Dr. Kavitha Rao', type: 'Career Discovery', date: 'Mon, Feb 24', time: '10:00 AM', avatar: 'KR', status: 'confirmed' },
  { counselor: 'Prof. Rajesh Kumar', type: 'Pathway Guidance', date: 'Thu, Feb 27', time: '3:00 PM', avatar: 'RK', status: 'pending' },
]

const pastSessions = [
  { counselor: 'Ms. Ananya Pillai', type: 'Resume Review', date: 'Feb 15', avatar: 'AP', notes: 'Discussed portfolio structure. Recommended adding 2 more projects.' },
  { counselor: 'Dr. Kavitha Rao', type: 'Mock Interview', date: 'Feb 8', avatar: 'KR', notes: 'Practiced DSA questions. Work on time complexity explanations.' },
]

const resources = [
  { title: 'How to Choose Your First Job', type: 'Article', time: '5 min', icon: '📝', category: 'Career Planning' },
  { title: 'Cracking FAANG Interviews in 2025', type: 'Guide', time: '15 min', icon: '🎯', category: 'Technology' },
  { title: 'Building a Standout Resume', type: 'Video', time: '12 min', icon: '▶️', category: 'Resume Tips' },
  { title: 'Top 10 High-Growth Careers Right Now', type: 'Article', time: '7 min', icon: '📈', category: 'Trends' },
]

const careerMatches = [
  { title: 'Software Engineer', match: 92, icon: '💻' },
  { title: 'Data Scientist', match: 87, icon: '📊' },
  { title: 'Product Manager', match: 78, icon: '🚀' },
]

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <div style={{ paddingTop: '88px', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      <div className="orb orb-1" />

      {/* Header */}
      <div style={{ background: 'rgba(17,34,64,0.4)', borderBottom: '1px solid var(--border)', padding: '32px 0' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <p style={{ color: 'var(--teal)', fontSize: '0.8rem', letterSpacing: '0.12em', textTransform: 'uppercase', marginBottom: '4px' }}>Welcome back</p>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem' }}>Mohana Kona</h1>
            <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>Computer Science · 2nd Year · KL University</p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <Link to="/schedule" className="btn-primary">+ Book Session</Link>
            <Link to="/careers" className="btn-outline">Explore Careers</Link>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ borderBottom: '1px solid var(--border)', background: 'rgba(10,22,40,0.5)' }}>
        <div className="container" style={{ display: 'flex', gap: '0' }}>
          {['overview', 'sessions', 'resources', 'assessment'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{ ...styles.tab, ...(activeTab === tab ? styles.tabActive : {}) }}>
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="container" style={{ padding: '36px 24px' }}>

        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div>
            {/* Stats */}
            <div style={styles.statsGrid}>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={styles.statNum}>4</div>
                <div style={styles.statLabel}>Sessions Completed</div>
              </div>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ ...styles.statNum, color: 'var(--gold)' }}>2</div>
                <div style={styles.statLabel}>Upcoming Sessions</div>
              </div>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ ...styles.statNum, color: 'var(--teal)' }}>12</div>
                <div style={styles.statLabel}>Resources Read</div>
              </div>
              <div className="card" style={{ textAlign: 'center' }}>
                <div style={{ ...styles.statNum, color: '#b39ddb' }}>92%</div>
                <div style={styles.statLabel}>Top Career Match</div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginTop: '28px' }}>
              {/* Upcoming */}
              <div className="card">
                <h3 style={styles.cardHeading}>Upcoming Sessions</h3>
                {upcomingSessions.map((s, i) => (
                  <div key={i} style={styles.sessionItem}>
                    <div style={styles.smallAvatar}>{s.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>{s.counselor}</div>
                      <div style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>{s.type} · {s.date} · {s.time}</div>
                    </div>
                    <span style={{ ...styles.statusBadge, background: s.status === 'confirmed' ? 'rgba(100,255,218,0.1)' : 'rgba(244,168,37,0.1)', color: s.status === 'confirmed' ? 'var(--teal)' : 'var(--gold)' }}>
                      {s.status}
                    </span>
                  </div>
                ))}
                <Link to="/schedule" style={{ color: 'var(--teal)', fontSize: '0.85rem', marginTop: '12px', display: 'block' }}>+ Schedule another →</Link>
              </div>

              {/* Career Matches */}
              <div className="card">
                <h3 style={styles.cardHeading}>Your Career Matches</h3>
                <p style={{ color: 'var(--muted)', fontSize: '0.85rem', marginBottom: '20px' }}>Based on your profile and assessment</p>
                {careerMatches.map((c, i) => (
                  <div key={i} style={{ marginBottom: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '6px' }}>
                      <span style={{ fontWeight: '600', fontSize: '0.95rem' }}>{c.icon} {c.title}</span>
                      <span style={{ color: 'var(--gold)', fontWeight: '700', fontSize: '0.9rem' }}>{c.match}%</span>
                    </div>
                    <div style={styles.progressBar}>
                      <div style={{ ...styles.progressFill, width: `${c.match}%`, background: i === 0 ? 'var(--teal)' : i === 1 ? 'var(--gold)' : '#b39ddb' }} />
                    </div>
                  </div>
                ))}
                <button className="btn-outline" style={{ width: '100%', marginTop: '8px', padding: '10px' }} onClick={() => setActiveTab('assessment')}>
                  Take Full Assessment →
                </button>
              </div>
            </div>

            {/* Resources */}
            <div style={{ marginTop: '24px' }}>
              <div className="card">
                <h3 style={styles.cardHeading}>Recommended Resources</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '12px', marginTop: '8px' }}>
                  {resources.slice(0, 4).map((r, i) => (
                    <div key={i} style={styles.resourceItem}>
                      <span style={{ fontSize: '1.4rem' }}>{r.icon}</span>
                      <div>
                        <div style={{ fontWeight: '600', fontSize: '0.9rem', marginBottom: '2px' }}>{r.title}</div>
                        <div style={{ color: 'var(--muted)', fontSize: '0.78rem' }}>{r.type} · {r.time} read</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SESSIONS TAB */}
        {activeTab === 'sessions' && (
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '20px' }}>Upcoming Sessions</h3>
            {upcomingSessions.map((s, i) => (
              <div key={i} className="card" style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                <div style={styles.bigAvatar}>{s.avatar}</div>
                <div style={{ flex: 1 }}>
                  <h4 style={{ fontFamily: 'var(--font-body)', fontWeight: '600', marginBottom: '4px' }}>{s.counselor}</h4>
                  <p style={{ color: 'var(--muted)', fontSize: '0.9rem' }}>{s.type}</p>
                  <p style={{ color: 'var(--teal)', fontSize: '0.85rem', marginTop: '4px' }}>📅 {s.date} at {s.time}</p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ ...styles.statusBadge, background: s.status === 'confirmed' ? 'rgba(100,255,218,0.1)' : 'rgba(244,168,37,0.1)', color: s.status === 'confirmed' ? 'var(--teal)' : 'var(--gold)' }}>
                    {s.status}
                  </span>
                  <div style={{ color: 'var(--muted)', fontSize: '0.78rem', marginTop: '6px', cursor: 'pointer' }}>Reschedule · Cancel</div>
                </div>
              </div>
            ))}
            <div className="divider" />
            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '20px' }}>Past Sessions</h3>
            {pastSessions.map((s, i) => (
              <div key={i} className="card" style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '12px' }}>
                  <div style={styles.bigAvatar}>{s.avatar}</div>
                  <div>
                    <h4 style={{ fontFamily: 'var(--font-body)', fontWeight: '600' }}>{s.counselor}</h4>
                    <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{s.type} · {s.date}</p>
                  </div>
                </div>
                <div style={{ background: 'rgba(10,22,40,0.5)', borderRadius: '8px', padding: '12px' }}>
                  <p style={{ color: 'var(--muted)', fontSize: '0.85rem' }}><strong style={{ color: 'var(--white)' }}>Session Notes:</strong> {s.notes}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* RESOURCES TAB */}
        {activeTab === 'resources' && (
          <div>
            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '20px' }}>Learning Resources</h3>
            <div className="grid-3">
              {[...resources, ...resources].map((r, i) => (
                <div key={i} className="card" style={{ cursor: 'pointer' }}>
                  <div style={{ fontSize: '2rem', marginBottom: '12px' }}>{r.icon}</div>
                  <span className="badge badge-teal" style={{ marginBottom: '10px' }}>{r.category}</span>
                  <h4 style={{ fontFamily: 'var(--font-body)', fontWeight: '600', marginBottom: '8px', lineHeight: '1.4' }}>{r.title}</h4>
                  <p style={{ color: 'var(--muted)', fontSize: '0.82rem' }}>{r.type} · {r.time} read</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ASSESSMENT TAB */}
        {activeTab === 'assessment' && (
          <div style={{ maxWidth: '600px' }}>
            <h3 style={{ fontFamily: 'var(--font-display)', marginBottom: '8px' }}>Career Interests Assessment</h3>
            <p style={{ color: 'var(--muted)', marginBottom: '28px' }}>Answer these questions to get better career matches. Takes about 5 minutes.</p>
            
            {[
              { q: 'Which activities do you enjoy most?', options: ['Building/Coding things', 'Helping/Advising people', 'Analyzing data', 'Creating art/design'] },
              { q: 'What type of work environment do you prefer?', options: ['Startup/Fast-paced', 'Corporate/Structured', 'Research/Academic', 'Freelance/Independent'] },
              { q: 'What matters most to you in a career?', options: ['High salary', 'Social impact', 'Creative freedom', 'Work-life balance'] },
              { q: 'Which subjects did you enjoy most?', options: ['Math & Science', 'Commerce & Economics', 'Arts & Literature', 'Social Studies'] },
            ].map((item, i) => (
              <div key={i} className="card" style={{ marginBottom: '16px' }}>
                <p style={{ fontWeight: '600', marginBottom: '14px', fontSize: '0.95rem' }}>Q{i + 1}. {item.q}</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {item.options.map((opt, j) => (
                    <button key={j} style={styles.quizOption}>{opt}</button>
                  ))}
                </div>
              </div>
            ))}
            <button className="btn-primary" style={{ width: '100%', marginTop: '8px' }}>
              Get My Career Matches →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  tab: { padding: '14px 20px', background: 'none', border: 'none', color: 'var(--muted)', fontSize: '0.9rem', cursor: 'pointer', borderBottom: '2px solid transparent', transition: 'all 0.2s' },
  tabActive: { color: 'var(--white)', borderBottomColor: 'var(--teal)' },
  statsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '16px' },
  statNum: { fontSize: '2.4rem', fontWeight: '700', fontFamily: 'var(--font-display)', color: 'var(--teal)', lineHeight: '1', marginBottom: '6px' },
  statLabel: { color: 'var(--muted)', fontSize: '0.85rem' },
  cardHeading: { fontFamily: 'var(--font-body)', fontSize: '1rem', fontWeight: '700', marginBottom: '16px', color: 'var(--white)' },
  sessionItem: { display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: '1px solid var(--border)' },
  smallAvatar: { width: '36px', height: '36px', borderRadius: '50%', background: 'linear-gradient(135deg, #1d3557, var(--teal))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--white)', fontWeight: '700', fontSize: '0.75rem', flexShrink: 0 },
  bigAvatar: { width: '52px', height: '52px', borderRadius: '50%', background: 'linear-gradient(135deg, #1d3557, var(--teal))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--white)', fontWeight: '700', fontSize: '1rem', flexShrink: 0 },
  statusBadge: { padding: '3px 10px', borderRadius: '12px', fontSize: '0.75rem', fontWeight: '600' },
  progressBar: { height: '6px', background: 'rgba(255,255,255,0.07)', borderRadius: '3px', overflow: 'hidden' },
  progressFill: { height: '100%', borderRadius: '3px', transition: 'width 0.5s ease' },
  resourceItem: { display: 'flex', gap: '12px', alignItems: 'flex-start', padding: '12px', background: 'rgba(10,22,40,0.5)', borderRadius: '8px', border: '1px solid var(--border)', cursor: 'pointer' },
  quizOption: { background: 'rgba(10,22,40,0.7)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px 14px', color: 'var(--muted)', cursor: 'pointer', fontSize: '0.88rem', transition: 'all 0.2s', textAlign: 'left' },
}
