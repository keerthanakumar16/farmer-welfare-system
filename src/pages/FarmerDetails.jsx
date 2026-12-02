import { ArrowLeft, MapPin, Phone, Sprout } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getFarmer } from '../services/farmerService.js'

export default function FarmerDetails() {
  const { farmerId } = useParams()
  const [farmer, setFarmer] = useState(undefined)
  useEffect(() => { getFarmer(farmerId).then(setFarmer) }, [farmerId])
  if (farmer === undefined) return <div className="loading-state">Loading farmer profile…</div>
  if (!farmer) return <div className="content-page"><Link to="/farmers" className="back-link"><ArrowLeft size={16} /> Back to farmers</Link><div className="empty-state">Farmer not found.</div></div>
  return <div className="content-page"><Link to="/farmers" className="back-link"><ArrowLeft size={16} /> Back to farmers</Link><div className="profile-header panel"><span className="avatar profile-avatar">{farmer.initials}</span><div><div className="eyebrow plain-eyebrow">FARMER PROFILE · {farmer.id}</div><h1>{farmer.name}</h1><p><MapPin size={15} />{farmer.location} <span>·</span><Sprout size={15} />{farmer.crop} farmer</p></div><span className={`status-pill status-${farmer.status.toLowerCase()}`}>{farmer.status}</span></div><div className="detail-grid"><section className="panel detail-card"><h3>Farm information</h3><dl><div><dt>Primary crop</dt><dd>{farmer.crop}</dd></div><div><dt>Farm size</dt><dd>{farmer.acreage} acres</dd></div><div><dt>District</dt><dd>{farmer.location}</dd></div><div><dt>Farmer ID</dt><dd>{farmer.id}</dd></div></dl></section><section className="panel detail-card"><h3>Welfare support</h3><div className="support-highlight"><span>₹</span><div><small>Total benefits received</small><strong>₹{farmer.amount.toLocaleString('en-IN')}</strong></div></div><p className="muted-copy">Support payments are recorded transparently against this farmer profile.</p><button className="button button-primary">View transactions</button></section></div></div>
}
