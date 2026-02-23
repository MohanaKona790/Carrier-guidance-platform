import { useState } from 'react'

const counselors = [
  { id: 1, name: 'Dr. Kavitha Rao', specialization: 'Technology', avatar: 'KR' },
  { id: 2, name: 'Prof. Rajesh Kumar', specialization: 'Business', avatar: 'RK' },
  { id: 3, name: 'Ms. Ananya Pillai', specialization: 'Creative Arts', avatar: 'AP' },
  { id: 4, name: 'Dr. Sanjay Mehta', specialization: 'Healthcare', avatar: 'SM' },
  { id: 5, name: 'Ms. Deepa Nair', specialization: 'Technology', avatar: 'DN' },
  { id: 6, name: 'Mr. Vikram Singh', specialization: 'Business', avatar: 'VS' },
]

const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM']

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const dates = [24, 25, 26, 27, 28, 29]

const sessionTypes = [
  { id: 'discovery', label: '🗺️ Career Discovery', desc: 'Explore what careers match your interests and strengths' },
  { id: 'guidance', label: '🧭 Pathway Guidance', desc: 'Get a roadmap for your chosen career path' },
  { id: 'resume', label: '📄 Resume Review', desc: 'Get expert feedback on your resume and portfolio' },
  { id: 'mock', label: '🎯 Mock Interview', desc: 'Practice with real interview questions and get feedback' },
]

export default function Schedule() {
  const [step, setStep] = useState(1)
  const [selectedCounselor, setSelectedCounselor] = useState(null)
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [sessionType, setSessionType] = useState(null)
  const [form, setForm] = useState({ name: '', email: '', phone: '', goal: '', year: '' })
  const [submitted, setSubmitted] = useState(false)

  const canProceed = {
    1: selectedCounselor && sessionType,
    2: selectedDate !== null && selectedTime,
    3: form.name && form.email && form.goal,
  }

  const handleSubmit = () => {
    if (canProceed[3]) setSubmitted(true)
  }

  if (submitted) {
    return (
      <div style={{ paddingTop: '88px', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 1 }}>
        <div className="orb orb-1" />
        <div style={styles.successBox}>
          <div style={styles.successIcon}>✅</div>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '12px' }}>Session Booked!</h2>
          <p style={{ color: 'var(--muted)', marginBottom: '24px', lineHeight: '1.7', textAlign: 'center' }}>
            Your session with <strong style={{ color: 'var(--white)' }}>{counselors.find(c => c.id === selectedCounselor)?.name}</strong> has been confirmed.<br />
            A confirmation will be sent to <strong style={{ color: 'var(--teal)' }}>{form.email}</strong>.
          </p>
          <div style={styles.confirmCard}>
            <div style={styles.confirmRow}><span style={{ color: 'var(--muted)' }}>Counselor</span><span>{counselors.find(c => c.id === selectedCounselor)?.name}</span></div>
            <div style={styles.confirmRow}><span style={{ color: 'var(--muted)' }}>Date & Time</span><span>{days[selectedDate]} · {selectedTime}</span></div>
            <div style={styles.confirmRow}><span style={{ color: 'var(--muted)' }}>Session Type</span><span>{sessionTypes.find(s => s.id === sessionType)?.label}</span></div>
            <div style={styles.confirmRow}><span style={{ color: 'var(--muted)' }}>Fee</span><span style={{ color: 'var(--teal)' }}>Free</span></div>
          </div>
          <button className="btn-primary" style={{ width: '100%' }} onClick={() => { setSubmitted(false); setStep(1); setSelectedCounselor(null); setSelectedDate(null); setSelectedTime(null); setSessionType(null); setForm({ name:'', email:'', phone:'', goal:'', year:'' }) }}>
            Book Another Session
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={{ paddingTop: '88px', minHeight: '100vh', position: 'relative', zIndex: 1 }}>
      <div className="orb orb-1" />

      <div style={{ background: 'rgba(17,34,64,0.4)', borderBottom: '1px solid var(--border)', padding: '40px 0' }}>
        <div className="container">
          <p style={styles.eyebrow}>BOOK A SESSION</p>
          <h1 className="section-title">Schedule Your Free Counseling</h1>
          <p className="section-subtitle">All sessions are completely free. Choose your counselor and preferred time.</p>

          {/* Step indicator */}
          <div style={styles.steps}>
            {['Choose Counselor', 'Pick Time', 'Your Details'].map((s, i) => (
              <div key={i} style={styles.stepItem}>
                <div style={{ ...styles.stepCircle, ...(step > i + 1 ? styles.stepDone : step === i + 1 ? styles.stepActive : {}) }}>
                  {step > i + 1 ? '✓' : i + 1}
                </div>
                <span style={{ fontSize: '0.85rem', color: step === i + 1 ? 'var(--white)' : 'var(--muted)' }}>{s}</span>
                {i < 2 && <div style={styles.stepLine} />}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="container" style={{ padding: '40px 24px', maxWidth: '800px' }}>

        {/* STEP 1 */}
        {step === 1 && (
          <div>
            <h3 style={styles.stepTitle}>Select a Counselor</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '14px', marginBottom: '36px' }}>
              {counselors.map(c => (
                <div key={c.id} className="card" style={{ ...styles.optionCard, ...(selectedCounselor === c.id ? styles.optionSelected : {}) }}
                  onClick={() => setSelectedCounselor(c.id)}>
                  <div style={{ ...styles.smallAvatar }}>{c.avatar}</div>
                  <div style={{ fontWeight: '600', fontSize: '0.95rem', marginBottom: '2px' }}>{c.name}</div>
                  <div style={{ color: 'var(--muted)', fontSize: '0.8rem' }}>{c.specialization}</div>
                  {selectedCounselor === c.id && <div style={styles.checkmark}>✓</div>}
                </div>
              ))}
            </div>

            <h3 style={styles.stepTitle}>Select Session Type</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '12px', marginBottom: '36px' }}>
              {sessionTypes.map(s => (
                <div key={s.id} className="card" style={{ ...styles.optionCard, ...(sessionType === s.id ? styles.optionSelected : {}) }}
                  onClick={() => setSessionType(s.id)}>
                  <div style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '4px' }}>{s.label}</div>
                  <div style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>{s.desc}</div>
                  {sessionType === s.id && <div style={styles.checkmark}>✓</div>}
                </div>
              ))}
            </div>

            <button className="btn-primary" disabled={!canProceed[1]} onClick={() => setStep(2)} style={{ opacity: canProceed[1] ? 1 : 0.4 }}>
              Continue to Time Selection →
            </button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div>
            <h3 style={styles.stepTitle}>Choose Date</h3>
            <div style={{ display: 'flex', gap: '10px', marginBottom: '32px', flexWrap: 'wrap' }}>
              {days.map((day, i) => (
                <button key={i} onClick={() => setSelectedDate(i)}
                  style={{ ...styles.dateBtn, ...(selectedDate === i ? styles.dateBtnActive : {}) }}>
                  <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>{day}</div>
                  <div style={{ fontSize: '1.3rem', fontWeight: '700' }}>{dates[i]}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--muted)' }}>Feb</div>
                </button>
              ))}
            </div>

            <h3 style={styles.stepTitle}>Select Time</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginBottom: '36px' }}>
              {timeSlots.map(slot => (
                <button key={slot} onClick={() => setSelectedTime(slot)}
                  style={{ ...styles.timeBtn, ...(selectedTime === slot ? styles.timeBtnActive : {}) }}>
                  {slot}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button className="btn-outline" onClick={() => setStep(1)}>← Back</button>
              <button className="btn-primary" disabled={!canProceed[2]} onClick={() => setStep(3)} style={{ opacity: canProceed[2] ? 1 : 0.4 }}>
                Continue to Details →
              </button>
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div>
            <h3 style={styles.stepTitle}>Your Information</h3>
            <div style={{ background: 'var(--card-bg)', border: '1px solid var(--border)', borderRadius: '12px', padding: '28px', marginBottom: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <div className="form-group">
                  <label>Full Name *</label>
                  <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your full name" />
                </div>
                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="your@email.com" />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+91 XXXXX XXXXX" />
                </div>
                <div className="form-group">
                  <label>Academic Year</label>
                  <select value={form.year} onChange={e => setForm({...form, year: e.target.value})}>
                    <option value="">Select year</option>
                    <option>1st Year</option>
                    <option>2nd Year</option>
                    <option>3rd Year</option>
                    <option>4th Year</option>
                    <option>Recent Graduate</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Your Career Goal / Question *</label>
                <textarea value={form.goal} onChange={e => setForm({...form, goal: e.target.value})} placeholder="What would you like to discuss? What are your main concerns about your career direction?" rows="4" style={{ resize: 'vertical' }} />
              </div>
            </div>

            {/* Booking summary */}
            <div style={styles.summary}>
              <h4 style={{ marginBottom: '14px', fontSize: '0.9rem', color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Session Summary</h4>
              <div style={styles.summaryRow}><span>Counselor</span><strong>{counselors.find(c => c.id === selectedCounselor)?.name}</strong></div>
              <div style={styles.summaryRow}><span>Session Type</span><strong>{sessionTypes.find(s => s.id === sessionType)?.label}</strong></div>
              <div style={styles.summaryRow}><span>Date & Time</span><strong>{selectedDate !== null ? days[selectedDate] : ''} · {selectedTime}</strong></div>
              <div style={styles.summaryRow}><span>Fee</span><strong style={{ color: 'var(--teal)' }}>FREE</strong></div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button className="btn-outline" onClick={() => setStep(2)}>← Back</button>
              <button className="btn-primary" disabled={!canProceed[3]} onClick={handleSubmit} style={{ flex: 1, opacity: canProceed[3] ? 1 : 0.4 }}>
                Confirm Booking →
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

const styles = {
  eyebrow: { fontSize: '0.75rem', fontWeight: '700', letterSpacing: '0.15em', color: 'var(--teal)', textTransform: 'uppercase', marginBottom: '12px' },
  steps: { display: 'flex', alignItems: 'center', gap: '0', marginTop: '28px', flexWrap: 'wrap', gap: '8px' },
  stepItem: { display: 'flex', alignItems: 'center', gap: '8px' },
  stepCircle: { width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', border: '2px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.85rem', fontWeight: '700', flexShrink: 0 },
  stepActive: { background: 'var(--teal)', border: '2px solid var(--teal)', color: 'var(--navy)' },
  stepDone: { background: 'rgba(100,255,218,0.15)', border: '2px solid var(--teal)', color: 'var(--teal)' },
  stepLine: { width: '32px', height: '2px', background: 'var(--border)' },
  stepTitle: { fontSize: '1.1rem', fontWeight: '600', marginBottom: '16px', fontFamily: 'var(--font-body)' },
  optionCard: { cursor: 'pointer', position: 'relative', transition: 'all 0.2s', textAlign: 'center', padding: '20px 16px' },
  optionSelected: { borderColor: 'var(--teal)', background: 'rgba(100,255,218,0.06)' },
  checkmark: { position: 'absolute', top: '10px', right: '10px', width: '20px', height: '20px', borderRadius: '50%', background: 'var(--teal)', color: 'var(--navy)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: '700' },
  smallAvatar: { width: '44px', height: '44px', borderRadius: '50%', background: 'linear-gradient(135deg, #1d3557, var(--teal))', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--white)', fontWeight: '700', margin: '0 auto 10px' },
  dateBtn: { background: 'rgba(10,22,40,0.8)', border: '1px solid var(--border)', borderRadius: '10px', padding: '14px 18px', color: 'var(--white)', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'center', minWidth: '70px' },
  dateBtnActive: { background: 'rgba(100,255,218,0.12)', borderColor: 'var(--teal)', color: 'var(--teal)' },
  timeBtn: { background: 'rgba(10,22,40,0.8)', border: '1px solid var(--border)', borderRadius: '8px', padding: '10px 18px', color: 'var(--muted)', cursor: 'pointer', transition: 'all 0.2s', fontSize: '0.9rem' },
  timeBtnActive: { background: 'rgba(100,255,218,0.12)', borderColor: 'var(--teal)', color: 'var(--teal)' },
  summary: { background: 'rgba(10,22,40,0.6)', border: '1px solid var(--border)', borderRadius: '10px', padding: '20px' },
  summaryRow: { display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: '0.9rem', color: 'var(--muted)' },
  successBox: { background: 'var(--card-bg)', border: '1px solid rgba(100,255,218,0.2)', borderRadius: '20px', padding: '48px', maxWidth: '480px', width: '100%', textAlign: 'center', position: 'relative', zIndex: 1 },
  successIcon: { fontSize: '4rem', marginBottom: '16px' },
  confirmCard: { background: 'rgba(10,22,40,0.6)', borderRadius: '10px', padding: '16px', marginBottom: '28px', textAlign: 'left' },
  confirmRow: { display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: '0.9rem', borderBottom: '1px solid var(--border)', color: 'var(--muted)' },
}
