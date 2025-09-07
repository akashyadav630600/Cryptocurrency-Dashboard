import React from 'react'
import { Link } from 'react-router-dom'
import './Header.css'
import logo from '../assets/logo.svg'

export default function Header({currency, setCurrency}){
  return (
    <header className="container header">
      <div className="brand">
        <img src={logo} alt="logo" />
        <div>
          <h3>CryptoDashoard</h3>
          <div style={{fontSize:12,color:'#9aa3b2'}}>Crypto Marketplace</div>
        </div>
      </div>

      <div className="controls">
        <select className="select" value={currency} onChange={e=>setCurrency(e.target.value)}>
          <option value="usd">USD</option>
          <option value="inr">INR</option>
          <option value="eur">EUR</option>
        </select>
        <Link to="/blog" className="link">Blog</Link>
        <Link to="/signup"><button className="btn">Sign up</button></Link>
      </div>
    </header>
  )
}