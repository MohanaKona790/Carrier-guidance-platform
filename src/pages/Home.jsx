import { Link } from 'react-router-dom'

const features = [
  { icon: '🗺️', title: 'Career Path Explorer', desc: 'Browse 50+ detailed career paths with salary insights, required skills, and growth potential in today\'s market.' },
  { icon: '🧭', title: 'Expert Counselors', desc: 'Connect 1-on-1 with certified career counselors who specialize in your field of interest.' },
  { icon: '📅', title: 'Easy Scheduling', desc: 'Book counseling sessions at your convenience with flexible time slots and instant confirmation.' },
  { icon: '🎯', title: 'Skills Assessment', desc: 'Take our smart assessment to discover careers that match your strengths and personality.' },
  { icon: '📚', title: 'Resource Library', desc: 'Access curated articles, videos, and guides on resume building, interview prep, and more.' },
  { icon: '📊', title: 'Progress Tracking', desc: 'Track your career exploration journey and get personalized recommendations over time.' },
]

const careers = [
  { title: 'Technology', roles: ['Software Engineer', 'Data Scientist', 'UX Designer', 'Cybersecurity'], color: '#64ffda', icon: '💻' },
  { title: 'Business', roles: ['Marketing Manager', 'Financial Analyst', 'Entrepreneur', 'Consultant'], color: '#f4a825', icon: '📈' },
  { title: 'Healthcare', roles: ['Doctor', 'Nurse Practitioner', 'Pharmacist', 'Therapist'], color: '#b39ddb', icon: '🩺' },
  { title: 'Creative Arts', roles: ['Graphic Designer', 'Film Director', 'Writer', 'Architect'], color: '#f06292', icon: '🎨' },
]

const testimonials = [
  { name: 'Priya Sharma', role: 'Now: Software Engineer at Google', text: 'PathWise helped me discover my passion for tech. My counselor\'s guidance on preparing for FAANG interviews was invaluable.', avatar: 'PS' },
  { name: 'Arjun Mehta', role: 'Now: MBA at IIM Bangalore', text: 'I was confused between medicine and management. The career assessments here made my decision crystal clear. Best investment of my time!', avatar: 'AM' },
  { name: 'Sneha Reddy', role: 'Now: UX Designer at Swiggy', text: 'The counselor assigned to me had 10+ years of design industry experience. Her mentorship literally changed my career trajectory.', avatar: 'SR' },
]

export default function Home() {
  return (
    <div style={{ position: 'relative' }}>
      <div className="orb orb-1" />
      <div className="orb orb-2" />

      {/* HERO */}
      <section style={styles.hero}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div className="fade-up" style={styles.heroTag}>
            <span className="badge badge-teal">🎓 Career Guidance Platform</span>
          </div>
          <h1 className="fade-up-delay-1" style={styles.heroTitle}>
            Find Your Path.<br />
            <span style={{ color: 'var(--gold)' }}>Shape Your Future.</span>
          </h1>
          <p className="fade-up-delay-2" style={styles.heroDesc}>
            PathWise connects students with expert career counselors, provides rich career 
            insights, and empowers you to make confident decisions about your professional journey.
          </p>
          <div className="fade-up-delay-3" style={styles.heroBtns}>
            <Link to="/careers" className="btn-primary">Explore Careers →</Link>
            <Link to="/counselors" className="btn-outline">Meet Counselors</Link>
          </div>

          <div className="fade-up-delay-3" style={styles.statsRow}>
            <div className="stat-item"><div className="stat-number">2,400+</div><div className="stat-label">Students Guided</div></div>
            <div style={{ width: '1px', background: 'var(--border)' }} />
            <div className="stat-item"><div className="stat-number">85+</div><div className="stat-label">Expert Counselors</div></div>
            <div style={{ width: '1px', background: 'var(--border)' }} />
            <div className="stat-item"><div className="stat-number">50+</div><div className="stat-label">Career Paths</div></div>
            <div style={{ width: '1px', background: 'var(--border)' }} />
            <div className="stat-item"><div className="stat-number">96%</div><div className="stat-label">Satisfaction Rate</div></div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section style={styles.section}>
        <div className="container">
          <p style={styles.eyebrow}>HOW IT WORKS</p>
          <h2 className="section-title">Your Journey in 4 Simple Steps</h2>
          <div style={styles.stepsRow}>
            {[
              { num: '01', title: 'Create your profile', desc: 'Sign up and tell us about your interests, academic background, and goals.' },
              { num: '02', title: 'Take the assessment', desc: 'Complete our skills & personality quiz to get personalized career matches.' },
              { num: '03', title: 'Explore & consult', desc: 'Browse career paths and book a session with a matched counselor.' },
              { num: '04', title: 'Build your roadmap', desc: 'Get a custom action plan with milestones to achieve your career goal.' },
            ].map((step, i) => (
              <div key={i} style={styles.step}>
                <div style={styles.stepNum}>{step.num}</div>
                <h3 style={styles.stepTitle}>{step.title}</h3>
                <p style={styles.stepDesc}>{step.desc}</p>
                {i < 3 && <div style={styles.stepArrow}>→</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section style={{ ...styles.section, background: 'rgba(17,34,64,0.3)' }}>
        <div className="container">
          <p style={styles.eyebrow}>PLATFORM FEATURES</p>
          <h2 className="section-title">Everything You Need to Decide</h2>
          <p className="section-subtitle">From exploration to action — we've built the tools to guide every step of your career journey.</p>
          <div className="grid-3">
            {features.map((f, i) => (
              <div key={i} className="card" style={{ cursor: 'default' }}>
                <div style={styles.featureIcon}>{f.icon}</div>
                <h3 style={styles.featureTitle}>{f.title}</h3>
                <p style={styles.featureDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREER CATEGORIES */}
      <section style={styles.section}>
        <div className="container">
          <p style={styles.eyebrow}>EXPLORE DOMAINS</p>
          <h2 className="section-title">Popular Career Domains</h2>
          <p className="section-subtitle">Choose from hundreds of roles across every industry. Find what excites you.</p>
          <div className="grid-2">
            {careers.map((cat, i) => (
              <Link to="/careers" key={i} style={{ textDecoration: 'none' }}>
                <div className="card" style={{ borderLeft: `3px solid ${cat.color}`, cursor: 'pointer' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                    <span style={{ fontSize: '2rem' }}>{cat.icon}</span>
                    <h3 style={{ ...styles.featureTitle, color: cat.color, margin: 0 }}>{cat.title}</h3>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {cat.roles.map((r, j) => <span key={j} className="tag">{r}</span>)}
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/careers" className="btn-outline">View All 50+ Careers →</Link>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ ...styles.section, background: 'rgba(17,34,64,0.3)' }}>
        <div className="container">
          <p style={styles.eyebrow}>SUCCESS STORIES</p>
          <h2 className="section-title">Students Who Found Their Way</h2>
          <div className="grid-3">
            {testimonials.map((t, i) => (
              <div key={i} className="card" style={{ position: 'relative' }}>
                <div style={styles.quote}>"</div>
                <p style={styles.testimonialText}>{t.text}</p>
                <div style={styles.testimonialAuthor}>
                  <div style={styles.avatar}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: '600', fontSize: '0.95rem' }}>{t.name}</div>
                    <div style={{ color: 'var(--teal)', fontSize: '0.8rem' }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.section}>
        <div className="container">
          <div style={styles.ctaBox}>
            <p style={styles.eyebrow}>GET STARTED TODAY</p>
            <h2 style={{ ...styles.heroTitle, fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', textAlign: 'center' }}>
              Ready to Discover Your <span style={{ color: 'var(--gold)' }}>Dream Career?</span>
            </h2>
            <p style={{ color: 'var(--muted)', textAlign: 'center', maxWidth: '500px', marginBottom: '36px' }}>
              Join 2,400+ students who've already found clarity and confidence in their career choices.
            </p>
            <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link to="/careers" className="btn-primary">Start Exploring Free</Link>
              <Link to="/counselors" className="btn-outline">Talk to a Counselor</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

const styles = {
  hero: {
    minHeight: '100vh', display: 'flex', alignItems: 'center',
    paddingTop: '100px', paddingBottom: '80px', position: 'relative', overflow: 'hidden',
  },
  heroTag: { marginBottom: '24px' },
  heroTitle: {
    fontSize: 'clamp(2.8rem, 6vw, 5rem)', fontWeight: '900',
    lineHeight: '1.1', marginBottom: '24px', maxWidth: '700px',
  },
  heroDesc: {
    color: 'var(--muted)', fontSize: '1.15rem', maxWidth: '560px',
    marginBottom: '36px', lineHeight: '1.75',
  },
  heroBtns: { display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '60px' },
  statsRow: {
    display: 'flex', gap: '32px', flexWrap: 'wrap', alignItems: 'center',
    background: 'var(--card-bg)', border: '1px solid var(--border)',
    borderRadius: '12px', padding: '28px 36px', display: 'inline-flex',
    backdropFilter: 'blur(10px)',
  },
  section: { padding: '80px 0', position: 'relative', zIndex: 1 },
  eyebrow: {
    fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.15em',
    color: 'var(--teal)', textTransform: 'uppercase', marginBottom: '12px',
  },
  stepsRow: {
    display: 'flex', gap: '0', flexWrap: 'wrap', position: 'relative',
    justifyContent: 'space-between',
  },
  step: {
    flex: '1', minWidth: '200px', padding: '28px 24px',
    background: 'var(--card-bg)', border: '1px solid var(--border)',
    borderRadius: '12px', margin: '0 4px', position: 'relative',
  },
  stepNum: {
    fontSize: '3rem', fontFamily: 'var(--font-display)', fontWeight: '900',
    color: 'rgba(244,168,37,0.15)', lineHeight: '1', marginBottom: '12px',
  },
  stepTitle: {
    fontSize: '1.05rem', fontWeight: '600', marginBottom: '8px', color: 'var(--white)',
    fontFamily: 'var(--font-body)',
  },
  stepDesc: { color: 'var(--muted)', fontSize: '0.88rem', lineHeight: '1.6' },
  stepArrow: {
    position: 'absolute', right: '-14px', top: '50%', transform: 'translateY(-50%)',
    color: 'var(--teal)', fontSize: '1.4rem', zIndex: 2,
    display: 'none',
  },
  featureIcon: { fontSize: '2.2rem', marginBottom: '16px' },
  featureTitle: { fontSize: '1.1rem', fontWeight: '600', marginBottom: '10px', color: 'var(--white)', fontFamily: 'var(--font-body)' },
  featureDesc: { color: 'var(--muted)', fontSize: '0.9rem', lineHeight: '1.65' },
  testimonialText: { color: 'var(--muted)', fontSize: '0.92rem', lineHeight: '1.75', marginBottom: '20px', position: 'relative', zIndex: 1 },
  testimonialAuthor: { display: 'flex', alignItems: 'center', gap: '12px' },
  avatar: {
    width: '44px', height: '44px', borderRadius: '50%',
    background: 'linear-gradient(135deg, var(--teal), var(--gold))',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: 'var(--navy)', fontWeight: '700', fontSize: '0.8rem', flexShrink: 0,
  },
  quote: {
    position: 'absolute', top: '16px', right: '20px',
    fontSize: '4rem', color: 'rgba(100,255,218,0.07)',
    fontFamily: 'Georgia, serif', lineHeight: '1',
  },
  ctaBox: {
    background: 'linear-gradient(135deg, rgba(17,34,64,0.9), rgba(10,22,40,0.9))',
    border: '1px solid rgba(244,168,37,0.2)',
    borderRadius: '20px', padding: '60px 40px',
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    position: 'relative', overflow: 'hidden',
  },
}
