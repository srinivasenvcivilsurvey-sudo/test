import { useMemo, useState } from 'react'
import { Routes, Route, NavLink, useNavigate, useLocation } from 'react-router-dom'
import {
  Bell, Home, ClipboardList, User, ArrowLeft, CheckCircle2, Circle,
  Search, ChevronRight, Phone, LogOut, Camera, Image, Mic, Upload,
  LayoutDashboard, Users, Settings, IndianRupee, Clock3, ShieldCheck,
  FileText, Eye, AlertTriangle, Briefcase, Wallet, BarChart3, PauseCircle
} from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'

const glass = 'bg-card border border-white/10 rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.4)]'
const primaryBtn = 'bg-gold text-black font-bold rounded-xl min-h-[52px] px-4'

const phoneRoles = {
  '9876543210': '/surveyor',
  '8888888888': '/admin',
  '9999999999': '/super-admin',
  '7777777777': '/operator'
}

const statusMap = {
  in_progress: ['In Progress', 'bg-statusBlue/20 text-statusBlue'],
  payment_pending: ['Payment Pending', 'bg-statusAmber/20 text-statusAmber'],
  completed: ['Completed', 'bg-statusGreen/20 text-statusGreen'],
  qc_review: ['QC Review', 'bg-purple-500/20 text-purple-300'],
  cancelled: ['Cancelled', 'bg-statusRed/20 text-statusRed']
}

const orders = [
  { id: 'NC-2602-00042', location: 'Chikkaballapura', status: 'in_progress', date: '26 Feb, 10:12 AM', percent: 60, surveyor: 'Ramesh', phone: '9876543210' },
  { id: 'NC-2602-00038', location: 'Tumkuru', status: 'payment_pending', date: '26 Feb, 09:42 AM', surveyor: 'Ramesh', phone: '9876543210' },
  { id: 'NC-2602-00035', location: 'Gauribidanur', status: 'completed', date: '25 Feb, 05:30 PM', surveyor: 'Nagaraj', phone: '9000011111' },
  { id: 'NC-2602-00033', location: 'Madhugiri', status: 'qc_review', date: '25 Feb, 01:00 PM', surveyor: 'Sathish', phone: '9888777666' },
  { id: 'NC-2602-00031', location: 'Bagepalli', status: 'cancelled', date: '24 Feb, 06:44 PM', surveyor: 'Ravi', phone: '9898989898' }
]

function App() {
  return (
    <div className="min-h-screen bg-navy text-white">
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/surveyor/*" element={<SurveyorPortal />} />
        <Route path="/admin/*" element={<AdminPortal />} />
        <Route path="/operator/*" element={<OperatorPortal />} />
        <Route path="/super-admin/*" element={<SuperAdminPortal />} />
      </Routes>
    </div>
  )
}

function LoginPage() {
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [show, setShow] = useState(false)
  const [err, setErr] = useState('')
  const navigate = useNavigate()

  const submit = (e) => {
    e.preventDefault()
    const next = phoneRoles[phone.trim()]
    if (!next) return setErr('Invalid demo credentials')
    if (!password) return setErr('Enter password')
    navigate(next)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#090e1a] via-[#0d1630] to-[#111936] pattern-bg flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-4 animate-fade">
        <div className="text-center">
          <h1 className="text-4xl font-extrabold">North-cot <span className="text-gold">Surveyors</span></h1>
          <p className="text-slate-300 mt-2 text-lg">Your CAD Drawing, Delivered in 48 Hours</p>
        </div>
        <form onSubmit={submit} className={`${glass} p-6 space-y-4 backdrop-blur`}>
          <div className="text-lg font-semibold">Login</div>
          <label className="text-slate-300 text-sm">Phone Number</label>
          <div className="flex items-center rounded-xl bg-white/5 border border-white/10 h-[52px] px-3 text-lg">🇮🇳 +91
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="bg-transparent outline-none ml-2 w-full" placeholder="9876543210" />
          </div>
          <label className="text-slate-300 text-sm">Password</label>
          <div className="flex items-center rounded-xl bg-white/5 border border-white/10 h-[52px] px-3">
            <input type={show ? 'text' : 'password'} value={password} onChange={(e) => setPassword(e.target.value)} className="bg-transparent outline-none w-full text-lg" placeholder="••••••" />
            <button type="button" onClick={() => setShow(!show)} className="text-slate-300">{show ? 'Hide' : 'Show'}</button>
          </div>
          {err && <p className="text-statusRed">{err}</p>}
          <button className={`${primaryBtn} w-full`}>Login</button>
          <p className="text-center text-slate-300">Don't have an account? <span className="text-gold">Register</span></p>
        </form>
        <div className="text-xs text-slate-400 bg-white/5 p-4 rounded-xl border border-white/10">
          Surveyor: 9876543210 / 123456 | Admin: 8888888888 / 123456<br />
          Super Admin: 9999999999 / 123456 | Operator: 7777777777 / northcot@123
        </div>
      </div>
    </div>
  )
}

function SurveyorPortal() {
  return <div className="mx-auto max-w-[430px] min-h-screen pb-24 text-base animate-fade"> <SurveyorContent /></div>
}

function SurveyorContent() {
  const location = useLocation()
  const navigate = useNavigate()
  const [tab, setTab] = useState('home')
  const [wizard, setWizard] = useState(1)
  const [paid, setPaid] = useState(false)
  const [uploaded, setUploaded] = useState({ moola: true, hissa: true, sketch: false, other: false })

  if (location.pathname.includes('/order/')) return <SurveyorOrderDetail />

  const nav = [
    ['home', <Home size={20} />, 'Home'], ['requests', <ClipboardList size={20} />, 'Requests'], ['profile', <User size={20} />, 'Profile']
  ]
  return <>
    <div className="p-4 space-y-4">
      {tab === 'home' && <>
        <div className="flex justify-between items-center"><h2 className="text-xl font-bold">ನಮಸ್ಕಾರ, Ramesh 👋</h2><Bell /></div>
        <div className="grid grid-cols-3 gap-2">{[['2 Active','statusBlue'],['5 Completed','statusGreen'],['₹2,500 Spent','gold']].map(([t,c]) => <div key={t} className={`${glass} p-3 text-center`}><p className={`text-${c} font-bold text-lg`}>{t.split(' ')[0]}</p><p className="text-slate-300 text-sm">{t.split(' ').slice(1).join(' ')}</p></div>)}</div>
        <button className={`${primaryBtn} w-full`} onClick={() => setTab('new')}>New CAD Request</button>
        <div className="h-8 flex items-center text-slate-400">↓ Pull to refresh</div>
        <h3 className="font-semibold text-lg">Active Orders</h3>
        {orders.slice(0,2).map(o => <OrderCard key={o.id} order={o} onClick={() => navigate(`/surveyor/order/${o.id}`)} />)}
      </>}
      {tab === 'requests' && <RequestsTab navigate={navigate} />}
      {tab === 'profile' && <ProfileTab />}
      {tab === 'new' && !paid && <NewOrderWizard wizard={wizard} setWizard={setWizard} uploaded={uploaded} setUploaded={setUploaded} setPaid={setPaid} />}
      {tab === 'new' && paid && <SuccessScreen />}
    </div>
    <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-white/10 max-w-[430px] mx-auto flex justify-around py-2">{nav.map(([k,i,l]) =>
      <button key={k} className={`min-h-[52px] w-full flex flex-col items-center justify-center ${tab===k?'text-gold':'text-slate-300'}`} onClick={() => setTab(k)}>{i}<span>{l}</span></button>
    )}</div>
  </>
}

const OrderCard = ({ order, onClick }) => {
  const [label, cls] = statusMap[order.status]
  return <button onClick={onClick} className={`${glass} w-full p-4 text-left space-y-2 min-h-[52px]`}>
    <div className="flex justify-between"><p className="font-bold text-lg">{order.id}</p><span className={`px-3 py-1 rounded-lg ${cls}`}>{label}</span></div>
    <p className="text-slate-300 text-base">{order.location}</p>
    {order.percent && <div className="h-2 bg-white/10 rounded-full"><div className="h-full bg-statusBlue rounded-full" style={{width:`${order.percent}%`}} /></div>}
    <div className="text-slate-300">{order.status==='payment_pending'?'Awaiting admin verification':'Expected by: 27 Feb, 11:00 AM'}</div>
  </button>
}

function SurveyorOrderDetail() {
  return <div className="p-4 space-y-4 animate-fade">
    <button className="min-h-[52px] flex items-center gap-2" onClick={() => history.back()}><ArrowLeft /> NC-2602-00042</button>
    <div className={`${glass} p-4 space-y-3`}>
      <div className="flex text-sm justify-between">{['Order Placed','Payment Verified','CAD In Progress','QC Review','Ready'].map((s,i) => <div key={s} className="text-center flex-1"><div className="flex justify-center">{i<2?<CheckCircle2 className="text-statusGreen"/>:i===2?<Circle className="text-statusBlue fill-statusBlue"/>:<Circle className="text-slate-600"/>}</div><p>{s}</p></div>)}</div>
      <p>Expected by: 27 Feb, 11:00 AM</p>
    </div>
    <div className={`${glass} p-4`}>Assigned to: Ravi K. ⭐ 4.8 (23 jobs)</div>
    <div className={`${glass} p-4 space-y-2`}><h3>Documents</h3>{['ಮೂಲ ಟಿಪ್ಪಣಿ.jpg','ಹಿಸ್ಸಾ ಟಿಪ್ಪಣಿ.jpg','sketch.png'].map(f=><p key={f} className="flex gap-2 items-center text-statusGreen"><CheckCircle2 size={16}/>{f}</p>)}</div>
    <div className="bg-statusAmber/20 border border-statusAmber rounded-xl p-4 text-statusAmber">Reason for revision: Measurements in Page 2 are unclear. Please retake photo in better lighting.</div>
  </div>
}

function RequestsTab({ navigate }) {
  return <div className="space-y-3">
    <div className="flex items-center h-[52px] rounded-xl bg-white/5 border border-white/10 px-3"><Search /><input className="bg-transparent outline-none ml-2 w-full" placeholder="Search" /></div>
    <div className="flex gap-2">{['All','Active','Completed','Cancelled'].map(f=><span key={f} className="px-3 py-2 rounded-lg bg-white/10">{f}</span>)}</div>
    <div className="h-8 flex items-center text-slate-400">↓ Pull to refresh</div>
    {orders.map(o => <button key={o.id} onClick={()=>navigate(`/surveyor/order/${o.id}`)} className={`${glass} w-full p-3 flex justify-between items-center`}><div><p className="font-semibold">{o.id}</p><p className="text-slate-300">{o.location} • {o.date}</p></div><ChevronRight/></button>)}
  </div>
}

function ProfileTab() { return <div className="space-y-4 text-base"><div className="w-24 h-24 rounded-full bg-gold text-black font-bold text-3xl grid place-items-center mx-auto">RS</div><div className={`${glass} p-4 space-y-2`}><p className="text-xl font-bold">Ramesh Subramaniam</p><p>Phone: 9876543210</p><p>Type: Government Surveyor</p><p>District: Chikkaballapura</p><p>7 Total Orders | ⭐ 4.9 Avg Rating Given</p></div><button className={`${primaryBtn} w-full`}>Contact Support (+91 98765 00000)</button><button className="w-full min-h-[52px] border border-statusRed text-statusRed rounded-xl font-bold flex items-center justify-center gap-2"><LogOut size={18}/>Logout</button></div> }

function NewOrderWizard({ wizard, setWizard, uploaded, setUploaded, setPaid }) {
  const requiredDone = uploaded.moola && uploaded.hissa
  return <div className="space-y-4 animate-fade"><div className="flex gap-2">{[1,2,3].map(s=><div key={s} className={`h-2 rounded-full flex-1 ${s<=wizard?'bg-gold':'bg-white/10'}`}/>)}</div>
  {wizard===1 && <div className={`${glass} p-4 space-y-3`}><h3 className="font-bold text-lg">Order Details</h3>{['Survey Type','District','Taluk','Survey Number','Applicant Name'].map(t=><input key={t} className="w-full h-[52px] rounded-xl bg-white/5 border border-white/10 px-3" placeholder={t}/>)}<textarea className="w-full rounded-xl bg-white/5 border border-white/10 p-3" placeholder="Notes"/><button className={`${primaryBtn} w-full`} onClick={()=>setWizard(2)}>Continue →</button></div>}
  {wizard===2 && <div className={`${glass} p-4 space-y-3`}><h3 className="font-bold text-lg">ದಾಖಲೆಗಳನ್ನು ಅಪ್ಲೋಡ್ ಮಾಡಿ / Upload Documents</h3>{[['moola','ಮೂಲ ಟಿಪ್ಪಣಿ / Moola Tippani'],['hissa','ಹಿಸ್ಸಾ ಟಿಪ್ಪಣಿ / Hissa Tippani'],['sketch','ಸ್ಕೆಚ್ / Sketch'],['other','ಇತರ / Other Documents']].map(([k,t])=><div key={k} className="p-3 border border-white/10 rounded-xl"><p>{uploaded[k]?'✅':'⬜'} {t}</p><div className="flex gap-2 mt-2"><button className={`${primaryBtn} flex-1 min-h-[52px]`} onClick={()=>setUploaded(v=>({...v,[k]:true}))}><Camera size={18}/> ಫೋಟೋ ತೆಗೆಯಿರಿ</button><button className="flex-1 min-h-[52px] rounded-xl border border-white/20"><Image className="inline" size={18}/> ಗ್ಯಾಲರಿ</button></div>{uploaded[k]&&<p className="text-statusGreen mt-2">{k}.jpg Uploaded ✓</p>}</div>)}<div className="p-3 border border-white/10 rounded-xl"><p className="flex items-center gap-2"><Mic/>ಧ್ವನಿ ಸಂದೇಶ / Record Voice Note</p><div className="h-8 mt-2 rounded bg-statusBlue/30"/></div><p>{Object.values(uploaded).filter(Boolean).length} of 4 required files uploaded</p><button className={`${primaryBtn} w-full disabled:opacity-40`} disabled={!requiredDone} onClick={()=>setWizard(3)}>Continue →</button></div>}
  {wizard===3 && <div className={`${glass} p-4 space-y-3`}><h3 className="font-bold text-lg">Payment</h3><div className="rounded-xl bg-white/5 p-3 border border-white/10 space-y-1"><p>Survey Type: Mutation Survey</p><p>Location: Chikkaballapura — Gauribidanur</p><hr className="border-white/10"/><p>Booking fee: ₹100</p><p>Download fee: ₹400</p><p className="font-bold">Total: ₹500</p><p>Delivery: Within 48 hours ⏱</p></div><div className="h-36 rounded-xl border-2 border-dashed border-gold grid place-items-center">Scan to Pay</div><p>UPI ID: northcot@upi</p><button className={`${primaryBtn} w-full`} onClick={()=>setPaid(true)}>ನಾನು ಪಾವತಿಸಿದ್ದೇನೆ / I Have Paid</button></div>}
  </div>
}

function SuccessScreen(){return <div className="min-h-[80vh] grid place-items-center text-center space-y-3"><CheckCircle2 className="text-statusGreen animate-pulse" size={72}/><h3 className="text-3xl font-bold">Payment Submitted!</h3><p>Order ID: NC-2602-00045</p><p>Admin will verify within 1-2 hours</p><p>Questions? WhatsApp: +91 98765 00000</p><button className={`${primaryBtn} w-full`}>Track My Order →</button></div>}

function DesktopShell({ items, title, children }) {
  return <div className="min-h-screen flex animate-fade"><aside className="w-64 p-4 border-r border-white/10 bg-card/50"><h2 className="text-2xl font-bold mb-6">{title}</h2><nav className="space-y-2">{items.map(i=><NavLink key={i.to} to={i.to} className={({isActive})=>`flex items-center gap-2 rounded-xl px-3 py-3 min-h-[52px] ${isActive?'bg-gold text-black':'text-slate-300 hover:bg-white/10'}`}>{i.icon}{i.label}</NavLink>)}</nav></aside><main className="flex-1 p-6">{children}</main></div>
}

function AdminPortal() {
  const items=[{to:'/admin',label:'Dashboard',icon:<LayoutDashboard/>},{to:'/admin/orders',label:'Orders',icon:<ClipboardList/>},{to:'/admin/operators',label:'Operators',icon:<Users/>},{to:'/admin/settings',label:'Settings',icon:<Settings/>}]
  return <DesktopShell items={items} title="Admin Portal"><Routes><Route index element={<AdminDash/>}/><Route path="orders" element={<AdminOrders/>}/><Route path="operators" element={<OperatorsPage/>}/><Route path="settings" element={<div className={glass+" p-6"}>Admin settings placeholder</div>}/></Routes></DesktopShell>
}

function AdminDash(){return <div className="space-y-4"><h1 className="text-3xl font-bold">Good morning, Admin 👋 | Today: 26 Feb 2026</h1><div className="grid grid-cols-4 gap-3">{[['12','Total Orders Today','statusBlue'],['3','Need Action','statusAmber'],['₹5,200','Collected','statusGreen'],['2','Operators Active','purple-400']].map(([v,l,c])=><div key={l} className={`${glass} p-4`}><p className={`text-2xl text-${c} font-bold`}>{v}</p><p className="text-slate-300">{l}</p></div>)}</div><div className={`${glass} sticky top-2 p-3 flex gap-2`}>{['🔴 2 need payment verification','🟡 1 needs assignment','🔵 1 under QC review'].map(x=><button key={x} className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20">{x}</button>)}</div><div className={glass+" p-4"}><h3 className="font-bold mb-2">Recent Orders</h3><table className="w-full text-left"><thead><tr className="text-slate-300"><th>Order ID</th><th>Surveyor</th><th>Location</th><th>Status</th><th>Action</th></tr></thead><tbody>{orders.slice(0,5).map(o=><tr key={o.id} className="border-t border-white/10"><td>{o.id}</td><td>{o.surveyor}</td><td>{o.location}</td><td><StatusBadge s={o.status}/></td><td><button className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20">Open</button></td></tr>)}</tbody></table></div></div>}

const StatusBadge=({s})=>{const [label,cls]=statusMap[s]||['Unknown','bg-white/10'];return <span className={`inline-flex px-3 py-1 rounded-lg ${cls}`}>{label}</span>}

function AdminOrders(){
  const [sheet,setSheet]=useState('')
  return <div className="space-y-4"><div className="h-[52px] rounded-xl bg-white/5 border border-white/10 px-3 flex items-center"><Search/><input className="bg-transparent ml-2 outline-none w-full" placeholder="Search by order ID or phone..."/></div><div className="flex flex-wrap gap-2">{['All(12)','Payment Pending(2)','Needs Assignment(1)','In Progress(4)','QC Review(1)','Completed(4)'].map(f=><span className="px-3 py-2 rounded-lg bg-white/10">{f}</span>)}</div>{orders.map(o=><div key={o.id} className={`${glass} p-4`}><div className="flex justify-between"><p className="font-bold text-xl">{o.id}</p><div className="flex gap-2"><StatusBadge s={o.status}/><span>{o.date}</span></div></div><p className="text-slate-300">{o.surveyor} • {o.phone} | {o.location}</p><div className="mt-3 flex gap-2">{o.status==='payment_pending'&&<button className="px-4 min-h-[52px] rounded-xl bg-statusGreen">✅ Verify Payment</button>}{o.status==='qc_review'&&<><button className="px-4 min-h-[52px] rounded-xl bg-statusGreen">✅ Approve</button><button className="px-4 min-h-[52px] rounded-xl border border-statusRed text-statusRed" onClick={()=>setSheet('qc')}>❌ Request Revision</button></>}{o.status==='in_progress'&&<button className="px-4 min-h-[52px] rounded-xl border border-white/20">View Details</button>}<button className="px-4 min-h-[52px] rounded-xl bg-statusBlue" onClick={()=>setSheet('assign')}>👷 Assign Operator</button></div></div>)}
  {sheet && <div className="fixed inset-0 bg-black/70 flex items-end" onClick={()=>setSheet('')}><div className={`${glass} w-full p-5 rounded-b-none`} onClick={e=>e.stopPropagation()}>{sheet==='assign'?<AssignSheet/>:<QCSheet/>}</div></div>}
  </div>
}

function AssignSheet(){return <div><h3 className="text-xl font-bold mb-3">Assign Operator — NC-2602-00042</h3><div className="space-y-3">{['Ravi K','Suresh M','Anita P'].map(n=><div key={n} className="p-3 border border-white/10 rounded-xl flex justify-between items-center"><div><p>{n} • Chikkaballapura</p><p className="text-slate-300">3 active jobs • ⭐ 4.7</p></div><button className={primaryBtn}>Assign</button></div>)}</div></div>}
function QCSheet(){const [show,setShow]=useState(false);return <div className="space-y-3"><h3 className="text-xl font-bold">QC Review</h3><div className={glass+" p-3"}>drawing_v2.pdf <button className="ml-2 underline">View Drawing</button></div><button className="w-full min-h-[52px] rounded-xl bg-statusGreen font-bold">✅ Approve Drawing</button><button className="w-full min-h-[52px] rounded-xl border border-statusRed text-statusRed font-bold" onClick={()=>setShow(true)}>❌ Request Revision</button>{show&&<><textarea className="w-full bg-white/5 border border-white/10 rounded-xl p-3" placeholder="Describe the revision needed..."/><button className={primaryBtn+" w-full"}>Send to Operator</button></>}</div>}

function OperatorsPage(){return <div className="space-y-4"><div className="flex justify-between"><h1 className="text-2xl font-bold">Operators</h1><button className={primaryBtn}>Create New Operator</button></div><div className="grid grid-cols-2 gap-3">{['Ravi K','Suresh M','Anita P','Mahesh T'].map(n=><div key={n} className={`${glass} p-4`}><p className="font-bold">{n}</p><p className="text-slate-300">Phone: 9000000000 • District: Tumkuru</p><p className="text-statusBlue">Active Jobs: 3</p><p>⭐ 4.8</p><label className="flex gap-2 mt-2"><input type="checkbox" defaultChecked/>Active</label></div>)}</div></div>}

function OperatorPortal(){
  const items=[{to:'/operator',label:'Jobs',icon:<Briefcase/>},{to:'/operator/earnings',label:'Earnings',icon:<Wallet/>},{to:'/operator/profile',label:'Profile',icon:<User/>}]
  return <DesktopShell items={items} title="CAD Operator"><Routes><Route index element={<OperatorJobs/>}/><Route path="job/:id" element={<OperatorJobDetail/>}/><Route path="earnings" element={<OperatorEarnings/>}/><Route path="profile" element={<OperatorProfile/>}/></Routes></DesktopShell>
}

function OperatorJobs(){const navigate=useNavigate();return <div className="space-y-4"><div className="text-2xl">2 New | 1 In Progress | 8 Completed</div><h3 className="text-statusAmber text-xl">New Jobs</h3><div className={glass+" p-4"}><p className="font-bold">NC-2602-00042</p><p>Type: Mutation Survey</p><p>Location: Chikkaballapura — Gauribidanur</p><p className="text-statusRed">Deadline: 27 Feb, 11:00 AM ⏰</p><p>Documents: 3 files + 1 voice note</p><div className="flex gap-2 mt-2"><button className="px-4 min-h-[52px] rounded-xl bg-statusGreen">✅ Accept</button><button className="px-4 min-h-[52px] rounded-xl border border-statusRed text-statusRed">❌ Decline</button></div></div><h3 className="text-statusBlue text-xl">In Progress</h3><div className={glass+" p-4"}><p className="font-bold">NC-2602-00033</p><button className={primaryBtn+" mt-2"} onClick={()=>navigate('/operator/job/NC-2602-00033')}>Upload Drawing</button></div></div>}

function OperatorJobDetail(){return <div className="space-y-4"><h1 className="text-2xl font-bold">NC-2602-00033 • Mutation Survey</h1><p className="text-statusRed text-xl">Deadline: 27 Feb, 11:00 AM</p><div className={glass+" p-4 space-y-2"}><h3 className="font-bold">Reference Documents</h3>{['ಮೂಲ ಟಿಪ್ಪಣಿ.jpg','ಹಿಸ್ಸಾ ಟಿಪ್ಪಣಿ.jpg'].map(f=><div key={f} className="flex justify-between"><span>{f}</span><button className="underline">View</button></div>)}<div className="flex justify-between"><span>Voice Note 🎤</span><button className="underline">Play</button></div></div><div className="bg-statusAmber/20 border border-statusAmber rounded-xl p-3">Revision Requested: Measurements on Page 2 unclear</div><div className={glass+" p-4 space-y-3"}><h3>Upload Completed DWG/PDF Drawing</h3><div className="h-40 border-2 border-dashed border-gold rounded-xl grid place-items-center"><Upload/>Drop DWG/PDF here</div><div className="h-2 rounded-full bg-white/10"><div className="h-full w-1/2 rounded-full bg-gold"/></div><button className={primaryBtn}>Submit Drawing</button></div></div>}

function OperatorEarnings(){const data=[{w:'W1',v:700},{w:'W2',v:900},{w:'W3',v:600},{w:'W4',v:1000}];return <div className="space-y-4"><div className={glass+" p-6"}><p>This month</p><p className="text-4xl text-gold font-bold">₹3,200 Earned</p></div><div className={glass+" p-4 h-64"}><ResponsiveContainer width="100%" height="100%"><BarChart data={data}><CartesianGrid strokeDasharray="3 3" stroke="#334155"/><XAxis dataKey="w" stroke="#94A3B8"/><YAxis stroke="#94A3B8"/><Tooltip/><Bar dataKey="v" fill="#F5A623" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></div><div className={glass+" p-4"}>{['NC-2602-00020 ₹450','NC-2602-00018 ₹600','NC-2602-00017 ₹700','NC-2602-00014 ₹500','NC-2602-00012 ₹950'].map(x=><p key={x}>{x}</p>)}</div></div>}
function OperatorProfile(){return <div className={glass+" p-4 space-y-2"}><p className="text-2xl font-bold">Ravi Kumar</p><p>Phone: 9000090000 • District: Chikkaballapura</p><p>Acceptance rate: 87%</p><p>On-time delivery: 94%</p><p>Avg rating: ⭐ 4.8</p></div>}

function SuperAdminPortal(){
  const items=[{to:'/super-admin',label:'Dashboard',icon:<LayoutDashboard/>},{to:'/super-admin/settings',label:'Settings',icon:<Settings/>}]
  return <DesktopShell items={items} title="Super Admin"><Routes><Route index element={<SADash/>}/><Route path="settings" element={<SASettings/>}/></Routes></DesktopShell>
}

function SADash(){const data=[{d:'Mon',o:5},{d:'Tue',o:7},{d:'Wed',o:6},{d:'Thu',o:8},{d:'Fri',o:9},{d:'Sat',o:7},{d:'Sun',o:5}];return <div className="space-y-4"><div className="grid grid-cols-4 gap-3">{[['47','Total Orders'],['₹23,500','Revenue'],['6','Active Operators'],['98%','Uptime']].map(([v,l])=><div key={l} className={`${glass} p-4`}><p className="text-2xl font-bold text-gold">{v}</p><p className="text-slate-300">{l}</p></div>)}</div><div className={glass+" p-4 h-72"}><h3 className="font-bold mb-2">Orders per day (7d)</h3><ResponsiveContainer width="100%" height="90%"><BarChart data={data}><CartesianGrid strokeDasharray="3 3" stroke="#334155"/><XAxis dataKey="d" stroke="#94A3B8"/><YAxis stroke="#94A3B8"/><Tooltip/><Bar dataKey="o" fill="#3B82F6" radius={[8,8,0,0]}/></BarChart></ResponsiveContainer></div><div className={glass+" p-4"}><h3 className="font-bold">Top operators</h3><table className="w-full"><tbody><tr><td>Ravi K.</td><td>14 jobs</td><td>⭐4.8</td><td>94% on-time</td></tr><tr><td>Suresh M.</td><td>11 jobs</td><td>⭐4.6</td><td>89% on-time</td></tr></tbody></table></div></div>}

function SASettings(){const [skip,setSkip]=useState(true);const [pause,setPause]=useState(false);const [confirm,setConfirm]=useState('');const toggle=(k)=>setConfirm(k);const apply=()=>{if(confirm==='skip')setSkip(!skip);if(confirm==='pause')setPause(!pause);setConfirm('')};return <div className="space-y-4"><div className={glass+" p-5"}><h3 className="text-xl font-bold">Skip Mode</h3><p>Current status: <span className={`px-2 py-1 rounded-lg ${skip?'bg-statusGreen/20 text-statusGreen':'bg-white/10'}`}>{skip?'ON':'OFF'}</span></p><p className="text-slate-300">Drawings go directly to surveyor without admin QC review</p><p className="mt-2">[Operator submits] → [Delivered to Surveyor] vs [Operator submits] → [Admin QC] → [Delivered]</p><button className={`${primaryBtn} mt-3`} onClick={()=>toggle('skip')}>Toggle Skip Mode</button></div><div className={glass+" p-5"}><h3 className="text-xl font-bold">Pause Admin Portal</h3><p>Current status: <span className={`px-2 py-1 rounded-lg ${pause?'bg-statusAmber/20 text-statusAmber':'bg-white/10'}`}>{pause?'ON':'OFF'}</span></p><p className="text-slate-300">Temporarily disable admin login</p><p className="text-statusAmber">⚠️ All admins will be logged out instantly</p><button className={`${primaryBtn} mt-3`} onClick={()=>toggle('pause')}>Toggle Pause</button></div>{confirm&&<div className="fixed inset-0 bg-black/70 grid place-items-center"><div className={glass+" p-6 w-[420px]"}><p className="text-xl mb-4">Confirm {confirm} toggle?</p><div className="flex gap-2"><button className={primaryBtn+" flex-1"} onClick={apply}>Confirm</button><button className="flex-1 min-h-[52px] rounded-xl border border-white/20" onClick={()=>setConfirm('')}>Cancel</button></div></div></div>}</div>}

export default App
