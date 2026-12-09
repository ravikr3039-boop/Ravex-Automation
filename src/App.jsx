import { useEffect, useState } from 'react'
import {
  ArrowRight, Award, BarChart3, CheckCircle2, ChevronDown, ChevronRight, CircuitBoard,
  ClipboardCheck, Factory, Gauge, Mail, Menu, MonitorCog, Play, Settings,
  ShieldCheck, Users, X, Zap
} from 'lucide-react'
import './App.css'

const courses = [
  { id: 'plc', title: 'PLC Programming', short: 'Logic, I/O, timers, counters and real machine control.', icon: CircuitBoard, duration: '2 Months', level: 'Beginner', image: '/siemens-plc.webp', topics: ['PLC architecture', 'Ladder Logic', 'Timers and counters', 'Analog I/O', 'Diagnostics'], project: 'Automatic bottle filling and sorting system', modules: [
    { title: 'PLC Fundamentals', topics: ['PLC architecture', 'CPU, I/O and power supplies', 'Programming languages', 'Manufacturer selection'] },
    { title: 'Ladder Logic', topics: ['Contacts and coils', 'Bit logic', 'Seal-in circuits', 'Logic troubleshooting'] },
    { title: 'Industrial Instructions', topics: ['Timers and counters', 'Compare instructions', 'Move and math operations', 'Sequence control'] },
    { title: 'Analog & Sensors', topics: ['Digital and analog I/O', 'Sensor interfacing', 'Scaling values', 'Limit and alarm setup'] },
    { title: 'Project & Diagnostics', topics: ['Program organization', 'Online monitoring', 'Fault diagnostics', 'Bottle-filling project'] }
  ] },
  { id: 'hmi', title: 'HMI Programming', short: 'Build operator screens with alarms, trends and navigation.', icon: MonitorCog, duration: '1 Month', level: 'Beginner', image: '/simatic-hmi-comfort-panel.jpg', topics: ['Screen design', 'Tags and scripting', 'Alarms and recipes', 'Trends', 'Remote access'], project: 'Conveyor and tank operator station', modules: [
    { title: 'HMI Fundamentals', topics: ['HMI hardware', 'Project structure', 'Device and PC connection', 'Screen planning'] },
    { title: 'Graphics & Navigation', topics: ['Buttons and indicators', 'Text and numeric displays', 'Pop-ups', 'Navigation'] },
    { title: 'PLC-HMI Communication', topics: ['Tag creation', 'Data mapping', 'Read/write variables', 'Address verification'] },
    { title: 'Process Features', topics: ['Alarm management', 'Recipes', 'Historical trends', 'User levels'] },
    { title: 'Application Project', topics: ['Conveyor visualization', 'Tank control', 'Event reporting', 'Operator simulation'] }
  ] },
  { id: 'scada', title: 'SCADA Training', short: 'Design plant monitoring, historical data and alarm systems.', icon: BarChart3, duration: '1 Month', level: 'Intermediate', image: '/scada.jpg', topics: ['SCADA architecture', 'Tag database', 'Graphics', 'Alarming', 'Historical trends'], project: 'Water treatment plant supervisory system', modules: [
    { title: 'SCADA Concepts', topics: ['System architecture', 'RTU, PLC and server roles', 'Redundancy basics', 'Security'] },
    { title: 'Project Configuration', topics: ['New project setup', 'Communication drivers', 'Tag database', 'Data types'] },
    { title: 'Visualization', topics: ['Plant graphics', 'Animated objects', 'Navigation', 'Trend displays'] },
    { title: 'Alarms & Events', topics: ['Alarm configuration', 'Priorities', 'Acknowledgement', 'Event logs'] },
    { title: 'Reporting & Project', topics: ['Historical data', 'Reports and trends', 'Recipes', 'Water treatment simulation'] }
  ] },
  { id: 'vfd', title: 'VFD Programming', short: 'Configure drives for speed, torque and motor protection.', icon: Gauge, duration: '5 Weeks', level: 'Beginner', image: '/sinamics-training.jpg', topics: ['Drive fundamentals', 'Motor parameters', 'PID control', 'PLC networking', 'Fault diagnosis'], project: 'Variable-speed pump and fan control', modules: [
    { title: 'VFD Fundamentals', topics: ['AC motor principles', 'Drive components', 'Control modes', 'Safe isolation'] },
    { title: 'Parameter Setup', topics: ['Motor nameplate data', 'Ramp times', 'Limits', 'Control sources'] },
    { title: 'Drive Operation', topics: ['Local and remote control', 'Digital I/O', 'Analog speed reference', 'Braking'] },
    { title: 'PID & Communication', topics: ['PID fundamentals', 'Process tuning', 'PLC integration', 'Fieldbus basics'] },
    { title: 'Service & Project', topics: ['Fault logs', 'Maintenance checks', 'Pump and fan control', 'Commissioning report'] }
  ] },
  { id: 'wiring', title: 'Industrial Hardware Wiring', short: 'Panel layout, sensors, relays, MCBs and safe termination.', icon: Zap, duration: '6 Weeks', level: 'Beginner', image: '/sinamics-drives.webp', topics: ['Power distribution', 'Sensor wiring', 'Relay panels', 'Cable routing', 'Panel testing'], project: 'Complete motor control and I/O panel', modules: [
    { title: 'Electrical Safety', topics: ['Lockout and tagout', 'Panel PPE', 'Testing instruments', 'Fault prevention'] },
    { title: 'Power Distribution', topics: ['MCB and fuse selection', 'Contactor and overload', 'SMPS wiring', 'Earthing'] },
    { title: 'Field Devices', topics: ['Sensors and switches', 'Limit switches', 'Solenoid valves', 'Cable glands'] },
    { title: 'Panel Assembly', topics: ['Layout planning', 'DIN rail mounting', 'Ferrules and termination', 'Cable routing'] },
    { title: 'Testing', topics: ['Continuity testing', 'Insulation checks', 'I/O testing', 'Final panel inspection'] }
  ] },
  { id: 'troubleshooting', title: 'Troubleshooting', short: 'Diagnose faults logically using instruments and PLC data.', icon: Settings, duration: '4 Weeks', level: 'Intermediate', image: '/automation.jpg', topics: ['Electrical safety', 'Voltage and continuity', 'PLC diagnosis', 'I/O forcing', 'Fault reports'], project: 'Simulated production line fault hunt', modules: [
    { title: 'Fault Diagnosis', topics: ['Troubleshooting process', 'Symptom analysis', 'Root-cause method', 'Safety checks'] },
    { title: 'Electrical Testing', topics: ['Voltage and continuity', 'Measuring instruments', 'Sensor testing', 'Supply faults'] },
    { title: 'PLC Troubleshooting', topics: ['Online monitoring', 'Status indicators', 'I/O forcing', 'Program traces'] },
    { title: 'HMI & Network Faults', topics: ['Tag mismatch', 'Communication errors', 'Alarm interpretation', 'Network checks'] },
    { title: 'Fault Resolution', topics: ['Fault hunt exercises', 'Spare and replacement checks', 'Documentation', 'Shift handover'] }
  ] },
  { id: 'commissioning', title: 'PLC/HMI/VFD Commissioning', short: 'Commission complete automation systems at the site.', icon: ClipboardCheck, duration: '6 Weeks', level: 'Advanced', image: '/robot-system.webp', topics: ['Pre-commission checks', 'I/O verification', 'Loop testing', 'Safety validation', 'Handover'], project: 'End-to-end machine commissioning checklist', modules: [
    { title: 'Commission Planning', topics: ['Scope and drawings', 'Method statements', 'Pre-commission checklist', 'Team coordination'] },
    { title: 'Power & Safety', topics: ['Isolation checks', 'Earthing', 'Safety circuits', 'Interlock validation'] },
    { title: 'Device Checkout', topics: ['Sensor testing', 'Actuator testing', 'PLC I/O verification', 'Drive setup'] },
    { title: 'Loop & System Testing', topics: ['Dry run', 'Control-loop tuning', 'HMI verification', 'Alarms and trips'] },
    { title: 'Handover', topics: ['As-built documents', 'Spares and backups', 'Operator training', 'Commissioning report'] }
  ] },
  { id: 'communication', title: 'Industrial Communication', short: 'Connect devices with Modbus, Profibus, Ethernet/IP and OPC UA.', icon: CircuitBoard, duration: '7 Weeks', level: 'Intermediate', image: '/industrial-automation.webp', topics: ['Network topology', 'Modbus RTU/TCP', 'Ethernet/IP', 'Profibus', 'Network diagnostics'], project: 'Multi-device PLC and HMI network', modules: [
    { title: 'Network Basics', topics: ['OSI fundamentals', 'Network topologies', 'IP addressing', 'Industrial cables'] },
    { title: 'Modbus', topics: ['Modbus RTU', 'Modbus TCP', 'Registers', 'Master and slave setup'] },
    { title: 'Fieldbuses', topics: ['Profibus', 'Device configuration', 'Network addressing', 'Master and slave devices'] },
    { title: 'Ethernet/IP', topics: ['Ethernet concepts', 'Switch setup', 'Device discovery', 'Tag communication'] },
    { title: 'Diagnostics & Project', topics: ['Network monitoring', 'Packet and status checks', 'Troubleshooting', 'Integrated device network'] }
  ] },
  { id: 'software', title: 'Industrial Software Training', short: 'Hands-on Siemens, Allen-Bradley, Mitsubishi and design tools.', icon: MonitorCog, duration: '10 Weeks', level: 'All Levels', image: '/robotics-realistic.png', topics: ['TIA Portal', 'Studio 5000', 'GX Works', 'WinCC', 'CAD basics'], project: 'Vendor-neutral compact workstation', modules: [
    { title: 'Siemens Tools', topics: ['TIA Portal setup', 'Hardware configuration', 'Step 7 programming', 'WinCC basics'] },
    { title: 'Allen-Bradley Tools', topics: ['Studio 5000 project', 'RSLogix concepts', 'Tags and routines', 'HMI integration'] },
    { title: 'Mitsubishi Tools', topics: ['GX Works3 project', 'Device mapping', 'Instruction sets', 'Simulation'] },
    { title: 'Other Platforms', topics: ['Delta ISPSoft', 'LS XG5000', 'KincoBuilder', 'Vendor comparisons'] },
    { title: 'Integrated Practice', topics: ['Vendor-neutral design', 'Cross-platform I/O', 'Software backup', 'Compact workstation'] }
  ] },
  { id: 'projects', title: 'Practical Industrial Projects', short: 'Apply skills to realistic, fully integrated automation projects.', icon: Factory, duration: '12 Weeks', level: 'Advanced', image: '/bottle-filling.png', topics: ['Project planning', 'Panel assembly', 'PLC/HMI integration', 'VFD control', 'Testing and documentation'], project: 'Automated sorting and packaging cell', modules: [
    { title: 'Project Planning', topics: ['Requirement study', 'Electrical drawings', 'Bill of materials', 'Project schedule'] },
    { title: 'Panel Building', topics: ['Panel layout', 'Power distribution', 'I/O termination', 'Cable labeling'] },
    { title: 'Control Development', topics: ['PLC logic', 'HMI screens', 'Safety interlocks', 'Sequence control'] },
    { title: 'Motion & Networks', topics: ['VFD commissioning', 'Motor control', 'Industrial networks', 'Sensor integration'] },
    { title: 'Testing & Delivery', topics: ['Dry and live testing', 'Troubleshooting', 'Documentation', 'Sorting and packaging demo'] }
  ] }
]

const videoShorts = [
  { title: 'Inside an automated factory', topic: 'Factory automation', id: '32386569', file: '13814712_3840_2160_50fps.mp4', slug: 'high-tech-automated-manufacturing-process' },
  { title: 'Industrial robotics in action', topic: 'Robotics', id: '32386518', file: '13814737_3840_2160_100fps.mp4', slug: 'industrial-robotics-in-action-in-modern-facility' },
  { title: 'Production line in motion', topic: 'Manufacturing', id: '32386533', file: '13814695_3840_2160_50fps.mp4', slug: 'automated-industrial-production-line-in-action' }
]

const technologies = ['PLC', 'HMI', 'SCADA', 'VFD', 'Ethernet/IP', 'Profibus', 'Modbus', 'Safety Systems', 'Industrial IoT']
const currentYear = new Date().getFullYear()

const software = [
  { name: 'STEP-7 MICROWIN SMART', logo: '/microwin-logo.jpg', logoAlt: 'STEP 7 Micro/WIN SMART software', tone: 'blue' },
  { name: 'WPLSOFT', logo: '/wplsoft-logo.jpg', logoAlt: 'WPLSoft software', tone: 'orange' },
  { name: 'ISPSOFT', logo: '/ispsoft-logo.jpg', logoAlt: 'ISPSoft software', tone: 'cyan' },
  { name: 'RS-LOGIX', logo: '/rs-logix-logo.png', logoAlt: 'RSLogix software', tone: 'navy' },
  { name: 'GX-WORKS', logo: '/gx-works-logo.jpg', logoAlt: 'GX Works software', tone: 'green' },
  { name: 'KINCO BUILDER', logo: '/kinco-builder-logo.png', logoAlt: 'KincoBuilder V8.5En software logo', tone: 'red' },
  { name: 'TIA PORTAL', logo: '/tia-portal-logo.jpg', logoAlt: 'TIA Portal software', tone: 'blue' },
  { name: 'XG5000', logo: '/xg5000-logo.jpg', logoAlt: 'XG5000 software', tone: 'ink' }
]

const brands = [
  { name: 'SIEMENS', logo: '/siemens-logo.svg', tone: 'cyan' },
  { name: 'ABB', logo: '/abb-logo.svg', tone: 'red' },
  { name: 'DELTA ELECTRONICS', logo: '/delta-logo.png', logoCrop: true, tone: 'blue' },
  { name: 'GE FANUC', logo: '/ge-fanuc-logo.png', tone: 'blue' },
  { name: 'YASKAWA', logo: '/yaskawa-logo.webp', tone: 'navy' },
  { name: 'KINCO AUTOMATION', logo: '/kinco-logo.png', tone: 'red' },
  { name: 'LS ELECTRIC', logo: '/ls-electric-logo.png', tone: 'blue' }
]

function openWhatsApp(message = 'Hello RAVEX Automation, I want to know more about your training.') {
  window.open(`https://wa.me/917973614285?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer')
}

function WhatsAppMark() {
  return (
    <svg className="whatsapp-mark" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.4 11.6a8.4 8.4 0 0 1-12.4 7.4L3 20l1.1-4.8a8.4 8.4 0 1 1 16.3-3.6Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M8.7 7.5 7.8 7c-.4-.2-.8-.1-1 .3-.6.8-.9 1.8-.7 2.9.4 2.5 3 5.4 5.8 6.7 1.1.5 2.1.5 3 .1.5-.2.6-.7.4-1.1l-.5-.8-1.8-.8-.9.9c-1.6-.8-2.8-2-3.5-3.5l.8-.9-.7-1.8Z" fill="currentColor" />
    </svg>
  )
}

function Logo({ light = false }) {
  return <img className={`logo ${light ? 'logo-light' : ''}`} src="/ravex-logo.jpeg" alt="RAVEX Automation Training Division" />
}

function Header({ menuOpen, setMenuOpen, onCourse }) {
  const go = (id) => { setMenuOpen(false); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }
  const openCourse = (course) => {
    setMenuOpen(false)
    document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })
    onCourse(course)
  }
  return (
    <header className="header">
      <div className="nav container">
        <button className="brand" onClick={() => go('home')} aria-label="RAVEX home"><Logo /></button>
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
          <button onClick={() => go('home')}>Home</button>
          <div className="nav-dropdown">
            <button className="nav-dropdown-toggle" onClick={() => go('courses')} aria-haspopup="true">
              Courses <ChevronDown size={15} />
            </button>
            <div className="nav-dropdown-menu">
              {courses.map(course => (
                <button key={course.id} onClick={() => openCourse(course)}>
                  <span>{course.title}</span>
                </button>
              ))}
            </div>
          </div>
          <button onClick={() => go('about')}>About</button>
          <button onClick={() => go('video-shorts')}>Videos</button>
          <button onClick={() => go('projects')}>Projects</button>
          <button onClick={() => go('contact')}>Contact</button>
        </nav>
        <button className="btn nav-cta" onClick={() => go('enquiry')}>Enquire Now <ArrowRight size={17} /></button>
        <button className="menu-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </header>
  )
}

function CourseCard({ course, onOpen }) {
  return (
    <article className="course-card reveal">
      <div className="course-image">
        <img src={course.image} alt={course.title} />
        <span className="course-category">{course.level}</span>
      </div>
      <div className="course-body">
        <div className="course-meta"><span>{course.duration}</span><span>{course.level}</span></div>
        <h3>{course.title}</h3>
        <p>{course.short}</p>
        <div className="course-card-actions">
          <button className="course-enquire" onClick={() => openWhatsApp(`Hello RAVEX Automation, I want to enquire about ${course.title}.`)}>Enquire <ArrowRight size={15} /></button>
          <button className="course-view" onClick={() => onOpen(course)}>View course <ChevronRight size={17} /></button>
        </div>
      </div>
    </article>
  )
}

function CourseModal({ course, onClose }) {
  useEffect(() => {
    if (!course) return
    const close = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', close)
    return () => window.removeEventListener('keydown', close)
  }, [course, onClose])
  if (!course) return null
  const Icon = course.icon
  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="course-modal" role="dialog" aria-modal="true" aria-label={course.title}>
        <button className="modal-close" onClick={onClose} aria-label="Close"><X /></button>
        <div className="modal-image"><img src={course.image} alt="" /><span><Icon /> {course.title}</span></div>
        <div className="modal-content">
          <p className="eyebrow">Course curriculum</p>
          <h2>{course.title}</h2>
          <p>{course.short} This program combines classroom concepts with hands-on panel and software practice.</p>
          <div className="modal-grid">
            <div><h4>What you will learn</h4><ul>{course.topics.map(topic => <li key={topic}><CheckCircle2 size={16} />{topic}</li>)}</ul></div>
            <div><h4>Practical project</h4><p className="project-box"><Factory size={18} />{course.project}</p></div>
          </div>
          <div className="curriculum-modules">
            <div className="curriculum-heading"><h4>Course modules</h4><span>{course.modules.length} modules</span></div>
            <div className="module-list">
              {course.modules.map((module, index) => (
                <article className={`module-card module-tone-${index % 5}`} key={module.title}>
                  <div className="module-number">{String(index + 1).padStart(2, '0')}</div>
                  <div>
                    <h5>{module.title}</h5>
                    <ul>{module.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <button className="btn" onClick={() => { onClose(); document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' }) }}>Register for this course <ArrowRight size={17} /></button>
        </div>
      </div>
    </div>
  )
}

function AdminPanel({ onExit }) {
  const [authed, setAuthed] = useState(sessionStorage.getItem('ravex-admin') === 'yes')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [tab, setTab] = useState('courses')
  const [updates, setUpdates] = useState(JSON.parse(localStorage.getItem('ravex-course-updates') || '{}'))
  const [enquiries, setEnquiries] = useState(JSON.parse(localStorage.getItem('ravex-enquiries') || '[]'))
  const [selectedId, setSelectedId] = useState(courses[0].id)

  const login = (event) => {
    event.preventDefault()
    if (password === 'ravexadmin') {
      sessionStorage.setItem('ravex-admin', 'yes')
      setAuthed(true)
      setLoginError('')
    } else setLoginError('Incorrect password')
  }

  const saveCourse = (event) => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    const next = { ...updates, [selectedId]: data }
    localStorage.setItem('ravex-course-updates', JSON.stringify(next))
    setUpdates(next)
  }

  const markStatus = (id, status) => {
    const next = enquiries.map(item => item.id === id ? { ...item, status } : item)
    localStorage.setItem('ravex-enquiries', JSON.stringify(next))
    setEnquiries(next)
  }

  if (!authed) return (
    <div className="admin-login">
      <form onSubmit={login}>
        <img src="/ravex-logo.jpeg" alt="RAVEX Automation" />
        <p className="eyebrow">Secure admin area</p>
        <h2>Dashboard login</h2>
        <input type="password" value={password} onChange={event => setPassword(event.target.value)} placeholder="Enter admin password" required />
        {loginError && <span className="admin-error">{loginError}</span>}
        <button className="btn" type="submit">Login <ArrowRight size={17} /></button>
        <button type="button" className="admin-back" onClick={onExit}>Back to website</button>
      </form>
    </div>
  )

  const active = courses.find(course => course.id === selectedId)
  const override = updates[selectedId] || {}
  return (
    <div className="admin-shell">
      <aside>
        <img src="/ravex-logo.jpeg" alt="RAVEX Automation" />
        <button className={tab === 'courses' ? 'active' : ''} onClick={() => setTab('courses')}><CircuitBoard /> Courses</button>
        <button className={tab === 'enquiries' ? 'active' : ''} onClick={() => setTab('enquiries')}><Users /> Enquiries <b>{enquiries.filter(item => item.status !== 'Resolved').length}</b></button>
        <button onClick={() => { sessionStorage.removeItem('ravex-admin'); onExit() }}><X /> Exit dashboard</button>
      </aside>
      <main>
        <header><div><p>RAVEX Dashboard</p><h1>{tab === 'courses' ? 'Course management' : 'Student enquiries'}</h1></div><button onClick={onExit}>View website</button></header>
        {tab === 'courses' ? (
          <section className="admin-content">
            <div className="admin-course-list">{courses.map(course => {
              const Icon = course.icon
              return <button key={course.id} className={selectedId === course.id ? 'active' : ''} onClick={() => setSelectedId(course.id)}><Icon /> <span>{course.title}</span></button>
            })}</div>
            <form className="admin-editor" onSubmit={saveCourse}>
              <h3>Edit {active.title}</h3>
              <label>Course title<input name="title" defaultValue={override.title || active.title} key={`title-${selectedId}`} /></label>
              <label>Short description<textarea name="short" rows="3" defaultValue={override.short || active.short} key={`short-${selectedId}`} /></label>
              <label>Course image URL<input name="image" defaultValue={override.image || active.image} key={`image-${selectedId}`} /></label>
              <button className="btn" type="submit">Save changes <ArrowRight size={17} /></button>
            </form>
          </section>
        ) : (
          <section className="admin-enquiries">
            {enquiries.length === 0 ? <div className="empty-state"><Users /><h3>No enquiries yet</h3><p>Submissions from the website will appear here.</p></div> : enquiries.map(item => (
              <article key={item.id}><div><h3>{item.name}</h3><p>{item.course || 'General enquiry'} · {item.phone} · {item.email}</p><small>{item.message || 'No message provided'}</small></div><select value={item.status || 'New'} onChange={event => markStatus(item.id, event.target.value)}><option>New</option><option>Contacted</option><option>Resolved</option></select></article>
            ))}
          </section>
        )}
      </main>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [isAdmin, setIsAdmin] = useState(window.location.hash === '#admin')
  const courseUpdates = JSON.parse(localStorage.getItem('ravex-course-updates') || '{}')
  const siteCourses = courses.map(course => ({ ...course, ...(courseUpdates[course.id] || {}) }))

  useEffect(() => {
    const onHash = () => setIsAdmin(window.location.hash === '#admin')
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (isAdmin) return
    const elements = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      elements.forEach(element => element.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })

    elements.forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [isAdmin])

  const submitEnquiry = (event) => {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget))
    const enquiries = JSON.parse(localStorage.getItem('ravex-enquiries') || '[]')
    localStorage.setItem('ravex-enquiries', JSON.stringify([{ ...data, id: Date.now(), date: new Date().toISOString(), status: 'New' }, ...enquiries]))
    event.currentTarget.reset()
    setSubmitted(true)
  }

  const requestDemoOnWhatsApp = (event) => {
    const form = event.currentTarget.form
    if (!form.reportValidity()) return

    const data = Object.fromEntries(new FormData(form))
    const details = [
      'Hello RAVEX Automation, I would like to request a demo class.',
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      data.email && `Email: ${data.email}`,
      data.course && `Interested in: ${data.course}`,
      data.message && `Message: ${data.message}`
    ].filter(Boolean).join('\n')
    openWhatsApp(details)
  }

  if (isAdmin) return <AdminPanel onExit={() => { window.location.hash = ''; setIsAdmin(false) }} />

  return (
    <>
      <Header menuOpen={menuOpen} setMenuOpen={setMenuOpen} onCourse={setSelectedCourse} />
      <main>
        <section className="hero-section" id="home">
          <div className="hero-grid container">
            <div className="hero-copy reveal">
              <p className="eyebrow"><span></span> Industrial automation training</p>
              <h1>Build skills.<br /><em>Control industries.</em></h1>
              <p className="hero-lead">From your first PLC program to commissioning on the plant floor—get practical automation skills built for students and working professionals.</p>
              <div className="audience-tags"><span><Users size={15} /> Students & freshers</span><span><Settings size={15} /> Working professionals</span></div>
              <div className="hero-actions">
                <button className="btn" onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}>Explore courses <ArrowRight size={18} /></button>
                <button className="play-btn" onClick={() => openWhatsApp()}><span><Play size={18} fill="currentColor" /></span> Talk to a counsellor</button>
              </div>
              <div className="trust-row">
                <div><strong>15+</strong><span>Years of<br />industrial insight</span></div>
                <div><strong>10</strong><span>Specialized<br />training tracks</span></div>
                <div><strong>100%</strong><span>Practical<br />learning</span></div>
                <div><strong>1000+</strong><span>Students<br />trained</span></div>
              </div>
            </div>
            <div className="hero-visual reveal">
              <div className="tech-ring ring-one"></div><div className="tech-ring ring-two"></div>
              <img src="/robotics-realistic.png" alt="Robotic arm working in an automated factory" />
              <div className="scanline" aria-hidden="true"></div>
              <span className="image-label"><span></span> INDUSTRY 4.0 / LIVE SYSTEMS</span>
              <div className="floating-card fc-one"><ShieldCheck /><div><strong>Industry Ready</strong><span>Safety-first learning</span></div></div>
              <div className="floating-card fc-two"><Award /><div><strong>Certified Skills</strong><span>Project-based training</span></div></div>
            </div>
          </div>
        </section>

        <section className="technology-section" aria-label="Tools and technologies covered">
          <div className="technology-label"><span>Tools used in the industry</span></div>
          <div className="technology-track" aria-label="Industrial automation technologies">
            {[...technologies, ...technologies].map((technology, index) => (
              <span key={`${technology}-${index}`}><Zap size={15} /> {technology}</span>
            ))}
          </div>
        </section>

        <section className="tools-section">
          <div className="container">
            <div className="section-heading tools-heading">
              <div><p className="eyebrow">Modern learning stack</p><h2>Industry brands &amp; <em>software</em></h2></div>
              <p>Practice with the platforms and frameworks used across industry and automation teams.</p>
            </div>
            <div className="vendor-marquees">
              <div className="vendor-marquee-row">
                <p className="vendor-row-label">Automation brands</p>
                <div className="tools-marquee brand-marquee" aria-label="Automation brands">
                  <div className="tools-track brand-track">
                    {[...brands, ...brands].map((brand, index) => (
                      <article className="tool-card" key={`${brand.name}-${index}`}>
                        <span className={`tool-mark tone-${brand.tone} tool-brand-mark ${brand.logoCrop ? 'tool-brand-mark--crop' : ''}`}>
                          <img src={brand.logo} alt={`${brand.name} logo`} />
                        </span>
                        <h3>{brand.name}</h3>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
              <div className="vendor-marquee-row">
                <p className="vendor-row-label">Automation software</p>
                <div className="tools-marquee software-marquee" aria-label="Automation software">
                  <div className="tools-track software-track">
                    {[...software, ...software].map((tool, index) => (
                      <article className="tool-card" key={`${tool.name}-${index}`}>
                        <span className={`tool-mark tone-${tool.tone} tool-brand-mark`}>
                          <img src={tool.logo} alt={tool.logoAlt} />
                        </span>
                        <h3>{tool.name}</h3>
                      </article>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="path-section">
          <div className="container path-grid">
            <div className="path-copy reveal">
              <p className="eyebrow">Confused about your next step?</p>
              <h2>Choose a path.<br /><em>Build it step by step.</em></h2>
              <p>Not sure where to begin? Start with the fundamentals and grow into a complete industrial automation role.</p>
              <button className="btn" onClick={() => openWhatsApp('Hello RAVEX Automation, I need help choosing the right training path.')}>Get career guidance <ArrowRight size={17} /></button>
            </div>
            <div className="path-options reveal">
              {[
                ['01', 'Start with PLC', 'Learn logic, I/O and machine control'],
                ['02', 'Add HMI & SCADA', 'Build operator and plant monitoring systems'],
                ['03', 'Master drives', 'Configure VFDs, motors and industrial networks'],
                ['04', 'Commission projects', 'Apply your skills on complete systems']
              ].map(([number, title, description]) => (
                <button key={number} onClick={() => document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' })}>
                  <strong>{number}</strong><span><b>{title}</b><small>{description}</small></span><ChevronRight size={18} />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="courses-section" id="courses">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">Our training programs</p><h2>Choose your <em>automation path</em></h2></div>
              <p>Focused modules designed for beginners, technicians and engineering professionals.</p>
            </div>
            <div className="course-grid">{siteCourses.map(course => <CourseCard key={course.id} course={course} onOpen={setSelectedCourse} />)}</div>
          </div>
        </section>

        <section className="shorts-section" id="video-shorts">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">Watch the real thing</p><h2>Automation <em>in motion</em></h2></div>
              <p>Short clips from modern manufacturing, factory automation and industrial robotics.</p>
            </div>
            <div className="shorts-grid">
              {videoShorts.map(short => (
                <article className="short-card reveal" key={short.id}>
                  <video controls muted loop playsInline preload="none" poster={short.id === '32386569' ? '/automation.jpg' : short.id === '32386518' ? '/robot.jpg' : '/industrial-automation.webp'}>
                    <source src={`https://videos.pexels.com/video-files/${short.id}/${short.file}`} type="video/mp4" />
                    Your browser does not support embedded video.
                  </video>
                  <div className="short-caption"><span>{short.topic}</span><h3>{short.title}</h3><a href={`https://www.pexels.com/video/${short.slug}-${short.id}/`} target="_blank" rel="noreferrer">Video: Pexels <ArrowRight size={14} /></a></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="container about-grid">
            <div className="about-image reveal">
              <img src="/automation.jpg" alt="Technicians monitoring machinery in an industrial control room" />
              <div className="experience-badge"><strong>Practical</strong><span>Industrial learning</span></div>
            </div>
            <div className="about-copy reveal">
              <p className="eyebrow">Why RAVEX</p>
              <h2>Learn by doing,<br /><em>not just watching.</em></h2>
              <p>Our training is structured around real equipment, clear theory and guided practice. Students move from fundamentals to commissioning with confidence.</p>
              <div className="feature-list">
                <div><span><CircuitBoard /></span><div><h4>Hands-on labs</h4><p>Practice with PLCs, drives and industrial I/O.</p></div></div>
                <div><span><Users /></span><div><h4>Expert guidance</h4><p>Learn from instructors with field experience.</p></div></div>
                <div><span><ClipboardCheck /></span><div><h4>Project portfolio</h4><p>Complete and document practical automation projects.</p></div></div>
              </div>
            </div>
          </div>
        </section>

        <section className="projects-section" id="projects">
          <div className="container">
            <div className="section-heading">
              <div><p className="eyebrow">Project gallery</p><h2>From classroom to <em>real applications</em></h2></div>
            </div>
            <div className="project-grid">
              {[
                ['Sorting Line', 'PLC + Robotics', '/robot.jpg'],
                ['Motor Control Panel', 'VFD + Protection', '/sinamics-drives.webp'],
                ['Process Monitoring', 'SCADA + HMI', '/scada.jpg']
              ].map(([title, tag, image]) => <article className="project-card reveal" key={title}><img src={image} alt={title} /><div><span>{tag}</span><h3>{title}</h3></div></article>)}
            </div>
          </div>
        </section>

        <section className="enquiry-section" id="enquiry">
          <div className="container enquiry-grid">
            <div className="enquiry-copy reveal">
              <p className="eyebrow">Start your journey</p>
              <h2>Ready to work in <em>industrial automation?</em></h2>
              <p>Tell us what you want to learn. Our team will help you choose the right course.</p>
              <div className="contact-points">
                <button className="contact-whatsapp" onClick={() => openWhatsApp()}><span><WhatsAppMark /></span><div><small>WhatsApp</small><strong>+91-7973614285</strong></div></button>
                <button onClick={() => window.location.href = 'mailto:ravexautomation@gmail.com'}><span><Mail /></span><div><small>Email</small><strong>ravexautomation@gmail.com</strong></div></button>
              </div>
            </div>
            <form className="enquiry-form reveal" onSubmit={submitEnquiry}>
              {submitted && <div className="success-message"><CheckCircle2 /> Your enquiry has been saved. Our team will contact you.</div>}
              <div className="form-row"><label>Full name<input name="name" required placeholder="Enter your name" /></label><label>Phone number<input name="phone" required type="tel" placeholder="+91-7973614285" /></label></div>
              <label>Email address<input name="email" type="email" placeholder="you@example.com" /></label>
              <label>Interested in<select name="course" defaultValue=""><option value="" disabled>Select a training program</option>{siteCourses.map(course => <option key={course.id}>{course.title}</option>)}</select></label>
              <label>Your message<textarea name="message" rows="3" placeholder="Tell us about your learning goals"></textarea></label>
              <div className="form-actions">
                <button className="btn form-btn" type="submit">Submit enquiry <ArrowRight size={18} /></button>
                <button className="form-whatsapp" type="button" onClick={requestDemoOnWhatsApp}><WhatsAppMark /> Request demo on WhatsApp</button>
              </div>
              <small className="privacy"><ShieldCheck size={14} /> Your details are kept private.</small>
            </form>
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="container footer-grid">
          <div><Logo light /><p>Practical industrial automation training for the engineers of tomorrow.</p></div>
          <div><h4>Training</h4>{siteCourses.slice(0, 5).map(course => <button key={course.id} onClick={() => setSelectedCourse(course)}>{course.title}</button>)}</div>
          <div><h4>Quick links</h4><button onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}>About RAVEX</button><button onClick={() => document.getElementById('video-shorts')?.scrollIntoView({ behavior: 'smooth' })}>Video shorts</button><button onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>Projects</button><button onClick={() => document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' })}>Admission</button></div>
          <div><h4>Contact</h4><button className="footer-whatsapp" onClick={() => openWhatsApp()}><WhatsAppMark /> +91-7973614285</button><button onClick={() => window.location.href = 'mailto:ravexautomation@gmail.com'}><Mail size={15} /> ravexautomation@gmail.com</button><button onClick={() => { window.location.hash = 'admin' }}>Admin dashboard</button><span>Learn. Practice. Automate.</span></div>
        </div>
        <div className="container copyright"><span>© {currentYear} RAVEX Automation Training Division</span><span>All rights reserved</span></div>
      </footer>
      <button className="whatsapp-float" onClick={() => openWhatsApp()} aria-label="Chat on WhatsApp"><WhatsAppMark /></button>
      <CourseModal course={selectedCourse} onClose={() => setSelectedCourse(null)} />
    </>
  )
}

export default App
