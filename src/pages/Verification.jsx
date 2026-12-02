import { ArrowRight, Check, Clock3, Search, ShieldCheck, X } from 'lucide-react'
import { useState } from 'react'

const initialQueue = [
  { id: 'F-2402', name: 'Meera Devi', location: 'Jaipur, Rajasthan', crop: 'Mustard', submitted: '2 hours ago', documents: 3, initials: 'MD' },
  { id: 'F-2417', name: 'Lakshmi Narayan', location: 'Mysuru, Karnataka', crop: 'Millet', submitted: '5 hours ago', documents: 4, initials: 'LN' },
  { id: 'F-2421', name: 'Bharat Yadav', location: 'Vidisha, Madhya Pradesh', crop: 'Soybean', submitted: 'Yesterday', documents: 3, initials: 'BY' },
  { id: 'F-2423', name: 'Sana Khan', location: 'Nanded, Maharashtra', crop: 'Cotton', submitted: 'Yesterday', documents: 2, initials: 'SK' },
]

export default function Verification() {
  const [queue, setQueue] = useState(initialQueue)
  const [message, setMessage] = useState('')
  function review(name, approved) {
    setQueue((items) => items.filter((item) => item.name !== name))
    setMessage(`${name}'s profile was ${approved ? 'approved' : 'sent back for review'}.`)
  }
  return <div className="content-page"><div className="page-title-row"><div><div className="eyebrow plain-eyebrow">KEEP SUPPORT SECURE</div><h1>Farmer verification</h1><p>Review submitted farmer profiles before approving welfare benefits.</p></div><div className="verification-count"><Clock3 size={16} /> {queue.length} awaiting review</div></div><div className="verification-banner"><span><ShieldCheck size={23} /></span><div><b>Good verification protects everyone.</b><p>Check that identity and land records match the details submitted by each farmer.</p></div></div>{message && <div className="form-message">{message}</div>}<div className="verification-list">{queue.map((farmer, index) => <article className="panel verification-card" key={farmer.id}><div className={`avatar verification-avatar color-${index + 1}`}>{farmer.initials}</div><div className="verification-person"><span className="eyebrow plain-eyebrow">{farmer.id} · SUBMITTED {farmer.submitted.toUpperCase()}</span><h3>{farmer.name}</h3><p>{farmer.location} <span>·</span> {farmer.crop} farmer</p></div><div className="verification-docs"><b>{farmer.documents} documents</b><small>Identity, land record, bank details</small></div><button className="button button-outline review-docs" onClick={() => setMessage(`Document review opened for ${farmer.name}.`)}>Review documents <ArrowRight size={15} /></button><div className="verification-actions"><button title="Approve" aria-label={`Approve ${farmer.name}`} onClick={() => review(farmer.name, true)}><Check size={17} /></button><button title="Send back" aria-label={`Send back ${farmer.name}`} onClick={() => review(farmer.name, false)}><X size={17} /></button></div></article>)}</div>{queue.length === 0 && <div className="empty-state panel"><ShieldCheck size={28} /><h3>All caught up</h3><p>There are no profiles waiting for verification.</p></div>}<div className="verification-tip"><Search size={16} /> Need to find a specific farmer? <a href="/farmers">Browse the farmer directory</a></div></div>
}
