import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const DEMO_USERS = [
  { email: 'student@pathwise.com', password: 'student123', role: 'user' },
  { email: 'admin@pathwise.com',   password: 'admin123',   role: 'admin' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen]   = useState(false)
  const [role, setRole]           = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [modalTab, setModalTab]   = useState('login')
  const [form, setForm]           = useState({ name:'', email:'', password:'', college:'', year:'' })
  const [error, setError]         = useState('')
  const [loading, setLoading]     = useState(false)
  const location  = useLocation()
  const navigate  = useNavigate()

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/careers', label: 'Career Paths' },
    { path: '/counselors', label: 'Counselors' },
    { path: '/schedule', label: 'Schedule' },
    { path: '/dashboard', label: 'Dashboard' },
  ]

  const handleLogin = (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      const found = DEMO_USERS.find(u => u.email === form.email && u.password === form.password)
      if (found) {
        setRole(found.role)
        setShowModal(false)
        setForm({ name:'', email:'', password:'', college:'', year:'' })
        navigate(found.role === 'admin' ? '/admin' : '/dashboard')
      } else {
        setError('Wrong email or password. Use the demo credentials below.')
      }
    }, 800)
  }

  const handleSignup = (e) => {
    e.preventDefault()
    setError('')
    if (!form.name || !form.email || !form.password) { setError('Please fill all required fields.'); return }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setRole('user')
      setShowModal(false)
      setForm({ name:'', email:'', password:'', college:'', year:'' })
      navigate('/dashboard')
    }, 800)
  }

  const openModal = (tab = 'login') => {
    setModalTab(tab); setError('')
    setForm({ name:'', email:'', password:'', college:'', year:'' })
    setShowModal(true)
  }

  return (
    <>
      <nav style={S.nav}>
        <div style={S.inner}>
          <Link to="/" style={S.logo}><span style={{color:'var(--teal)'}}>◈</span>&nbsp;PathWise</Link>

          <div style={S.links}>
            {navLinks.map(l => (
              <Link key={l.path} to={l.path} style={{...S.link, color: location.pathname===l.path ? 'var(--teal)' : 'var(--muted)'}}>
                {l.label}
              </Link>
            ))}
          </div>

          <div style={S.authArea}>
            {role ? (
              <div style={S.chip}>
                <span style={{color:'var(--teal)'}}>●</span>&nbsp;
                {role === 'admin' ? 'Admin' : 'Student'}
                <button onClick={()=>{setRole(null);navigate('/')}} style={S.logoutBtn}>Logout</button>
              </div>
            ) : (
              <div style={{display:'flex',gap:'10px'}}>
                <button className="btn-outline" style={{padding:'8px 18px',fontSize:'0.85rem'}} onClick={()=>openModal('login')}>Sign In</button>
                <button className="btn-primary"  style={{padding:'8px 18px',fontSize:'0.85rem'}} onClick={()=>openModal('signup')}>Get Started</button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* MODAL */}
      {showModal && (
        <div style={S.overlay} onClick={()=>setShowModal(false)}>
          <div style={S.modal} onClick={e=>e.stopPropagation()}>
            <button style={S.closeBtn} onClick={()=>setShowModal(false)}>✕</button>

            <div style={{textAlign:'center',marginBottom:'20px'}}>
              <div style={{fontFamily:'var(--font-display)',fontSize:'1.5rem',fontWeight:'700'}}>◈ PathWise</div>
              <p style={{color:'var(--muted)',fontSize:'0.85rem',marginTop:'4px'}}>
                {modalTab==='login' ? 'Welcome back! Sign in to continue.' : 'Create your free student account.'}
              </p>
            </div>

            {/* Tabs */}
            <div style={S.tabRow}>
              {['login','signup'].map(t => (
                <button key={t} onClick={()=>{setModalTab(t);setError('')}}
                  style={{...S.tab,...(modalTab===t ? S.tabActive : {})}}>
                  {t==='login' ? 'Sign In' : 'Sign Up'}
                </button>
              ))}
            </div>

            {/* LOGIN */}
            {modalTab==='login' && (
              <form onSubmit={handleLogin}>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" required placeholder="your@email.com"
                    value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Password</label>
                  <input type="password" required placeholder="Enter your password"
                    value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
                </div>
                {error && <div style={S.error}>{error}</div>}
                <button type="submit" className="btn-primary"
                  style={{width:'100%',padding:'13px',marginTop:'8px',opacity:loading?0.7:1}}>
                  {loading ? 'Signing in...' : 'Sign In →'}
                </button>

                {/* Demo credentials */}
                <div style={S.demoBox}>
                  <p style={{color:'var(--teal)',fontWeight:'600',fontSize:'0.8rem',marginBottom:'8px'}}>
                    🔑 Demo Credentials (use these for review)
                  </p>
                  <div style={S.demoRow}>
                    <span style={S.demoLabel}>Student:</span>
                    <code style={S.demoVal}>student@pathwise.com / student123</code>
                  </div>
                  <div style={S.demoRow}>
                    <span style={S.demoLabel}>Admin:</span>
                    <code style={S.demoVal}>admin@pathwise.com / admin123</code>
                  </div>
                  <div style={{display:'flex',gap:'8px',marginTop:'10px'}}>
                    <button type="button" style={S.quickBtn}
                      onClick={()=>setForm({...form,email:'student@pathwise.com',password:'student123'})}>
                      Auto-fill Student
                    </button>
                    <button type="button" style={{...S.quickBtn,color:'var(--gold)',borderColor:'rgba(244,168,37,0.3)'}}
                      onClick={()=>setForm({...form,email:'admin@pathwise.com',password:'admin123'})}>
                      Auto-fill Admin
                    </button>
                  </div>
                </div>

                <p style={{textAlign:'center',color:'var(--muted)',fontSize:'0.85rem',marginTop:'14px'}}>
                  No account?{' '}
                  <span style={{color:'var(--teal)',cursor:'pointer'}} onClick={()=>{setModalTab('signup');setError('')}}>
                    Sign up free
                  </span>
                </p>
              </form>
            )}

            {/* SIGNUP */}
            {modalTab==='signup' && (
              <form onSubmit={handleSignup}>
                <div className="form-group">
                  <label>Full Name *</label>
                  <input required placeholder="Your full name"
                    value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" required placeholder="your@email.com"
                    value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
                </div>
                <div className="form-group">
                  <label>Password * (min 6 characters)</label>
                  <input type="password" required placeholder="Create a password"
                    value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
                </div>
                <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'14px'}}>
                  <div className="form-group">
                    <label>College</label>
                    <input placeholder="Your college name"
                      value={form.college} onChange={e=>setForm({...form,college:e.target.value})} />
                  </div>
                  <div className="form-group">
                    <label>Year</label>
                    <select value={form.year} onChange={e=>setForm({...form,year:e.target.value})}>
                      <option value="">Select year</option>
                      <option>1st Year</option><option>2nd Year</option>
                      <option>3rd Year</option><option>4th Year</option>
                      <option>Recent Graduate</option>
                    </select>
                  </div>
                </div>
                {error && <div style={S.error}>{error}</div>}
                <button type="submit" className="btn-primary"
                  style={{width:'100%',padding:'13px',marginTop:'4px',opacity:loading?0.7:1}}>
                  {loading ? 'Creating account...' : 'Create Account →'}
                </button>
                <p style={{textAlign:'center',color:'var(--muted)',fontSize:'0.85rem',marginTop:'14px'}}>
                  Already have an account?{' '}
                  <span style={{color:'var(--teal)',cursor:'pointer'}} onClick={()=>{setModalTab('login');setError('')}}>
                    Sign in
                  </span>
                </p>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  )
}

const S = {
  nav: { position:'fixed',top:0,left:0,right:0,zIndex:1000, background:'rgba(10,22,40,0.92)', backdropFilter:'blur(20px)', borderBottom:'1px solid var(--border)' },
  inner: { maxWidth:'1200px',margin:'0 auto',padding:'0 24px', height:'68px',display:'flex',alignItems:'center',gap:'32px' },
  logo: { display:'flex',alignItems:'center',gap:'8px', fontFamily:'var(--font-display)',fontSize:'1.4rem',fontWeight:'700', color:'var(--white)',flexShrink:0 },
  links: { display:'flex',gap:'28px',flex:1 },
  link: { fontSize:'0.9rem',fontWeight:'500',transition:'color 0.2s',letterSpacing:'0.02em' },
  authArea: { display:'flex',alignItems:'center',gap:'12px',marginLeft:'auto' },
  chip: { display:'flex',alignItems:'center',gap:'6px', background:'rgba(100,255,218,0.08)',border:'1px solid var(--border)', borderRadius:'20px',padding:'6px 14px',fontSize:'0.85rem' },
  logoutBtn: { background:'none',border:'none',color:'var(--muted)', fontSize:'0.8rem',cursor:'pointer',marginLeft:'8px',textDecoration:'underline' },
  overlay: { position:'fixed',inset:0,background:'rgba(0,0,0,0.82)', zIndex:2000,display:'flex',alignItems:'center',justifyContent:'center',padding:'24px' },
  modal: { background:'#0d1e35',border:'1px solid rgba(100,255,218,0.15)', borderRadius:'16px',padding:'36px',width:'100%',maxWidth:'440px', position:'relative',maxHeight:'90vh',overflowY:'auto' },
  closeBtn: { position:'absolute',top:'14px',right:'14px', background:'none',border:'1px solid var(--border)',borderRadius:'6px', color:'var(--muted)',padding:'5px 10px',cursor:'pointer',fontSize:'0.85rem' },
  tabRow: { display:'flex',background:'rgba(10,22,40,0.7)',borderRadius:'8px', padding:'4px',marginBottom:'22px',gap:'4px' },
  tab: { flex:1,padding:'9px',background:'none',border:'none', color:'var(--muted)',borderRadius:'6px',cursor:'pointer', fontSize:'0.9rem',fontFamily:'var(--font-body)',transition:'all 0.2s' },
  tabActive: { background:'rgba(100,255,218,0.12)',color:'var(--white)',fontWeight:'600' },
  error: { background:'rgba(240,98,146,0.12)',border:'1px solid rgba(240,98,146,0.3)', color:'#f48fb1',borderRadius:'8px',padding:'10px 14px', fontSize:'0.85rem',marginBottom:'12px' },
  demoBox: { background:'rgba(100,255,218,0.04)',border:'1px solid rgba(100,255,218,0.15)', borderRadius:'10px',padding:'14px',marginTop:'16px' },
  demoRow: { display:'flex',gap:'8px',alignItems:'center',marginBottom:'5px',flexWrap:'wrap' },
  demoLabel: { color:'var(--muted)',fontSize:'0.78rem',minWidth:'60px' },
  demoVal: { color:'var(--white)',fontSize:'0.75rem',fontFamily:'monospace',background:'rgba(0,0,0,0.3)',padding:'2px 6px',borderRadius:'4px' },
  quickBtn: { flex:1,background:'rgba(100,255,218,0.07)',border:'1px solid rgba(100,255,218,0.2)', color:'var(--teal)',borderRadius:'6px',padding:'7px 10px', fontSize:'0.78rem',cursor:'pointer',fontFamily:'var(--font-body)' },
}
