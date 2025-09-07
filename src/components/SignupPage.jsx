import React, { useState } from 'react'
import './SignupPage.css'

export default function SignupPage(){
  const [ok, setOk] = useState(false)
  const [name, setName] = useState('')
  function submit(e){ e.preventDefault(); setOk(true) }
  return (
    <div className="container">
      <h2>Sign up</h2>
      <div className="card" style={{padding:12,maxWidth:520}}>
        {ok ? <div style={{color:'#22c55e'}}>Thanks {name || 'friend'}, signup success!</div> : (
          <form onSubmit={submit} style={{display:'grid',gap:8}}>
            <input required placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
            <input required placeholder="Email" type="email" />
            <button className="btn" type="submit">Create account</button>
          </form>
        )}
      </div>
    </div>
  )
}