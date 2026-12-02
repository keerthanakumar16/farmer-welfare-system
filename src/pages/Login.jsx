import { ArrowRight, Leaf, ShieldCheck } from 'lucide-react'
import { useState } from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import logo from '../assets/logo.svg'

export default function Login() {
  const { user, login } = useAuth()
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('Administrator')
  if (user) return <Navigate to="/" replace />
  function handleSubmit(event) {
    event.preventDefault()
    login(email.trim(), role)
  }
  return (
    <main className="login-page">
      <section className="login-visual"><a className="brand login-brand" href="/"><img className="brand-mark" src={logo} alt="" /><span>field<span>fund</span><small>WELFARE PORTAL</small></span></a><div className="login-hero-copy"><span className="hero-kicker"><Leaf size={14} /> ROOTED IN TRUST</span><h1>Empowering the hands that <em>feed us all.</em></h1><p>A transparent, farmer-first platform connecting welfare programs to the communities that need them most.</p><div className="login-hero-note"><span><ShieldCheck size={18} /></span><div><b>Every contribution, accounted for.</b><small>Built on trust. Growing real impact.</small></div></div></div><div className="login-landscape"><div className="login-sun" /><div className="login-field field-a" /><div className="login-field field-b" /><div className="login-field field-c" /><div className="login-crop">♧　♧　♧　♧　♧　♧　♧</div></div><small className="visual-caption">Cultivating a fairer future, together.</small></section>
      <section className="login-form-side"><div className="login-form-wrap"><span className="login-mobile-mark"><Sprout size={23} /></span><div className="login-welcome">WELCOME BACK</div><h2>Sign in to your workspace</h2><p className="login-subtitle">Let’s keep making a difference today.</p><form onSubmit={handleSubmit}><label htmlFor="email">Work email</label><input id="email" type="email" placeholder="you@organization.org" value={email} onChange={(event) => setEmail(event.target.value)} required /><label htmlFor="role">I’m signing in as</label><select id="role" value={role} onChange={(event) => setRole(event.target.value)}><option>Administrator</option><option>Field officer</option><option>Farmer</option></select><button className="button login-submit" type="submit">Continue to dashboard <ArrowRight size={17} /></button></form><div className="login-security"><ShieldCheck size={16} /><span>Your information is protected with secure, encrypted access.</span></div><div className="login-demo"><b>Demo access</b><span>Enter any valid email to explore the portal.</span></div></div><footer className="login-footer"><span>© 2024 FieldFund</span><a href="#support">Need help?</a></footer></section>
    </main>
  )
}
