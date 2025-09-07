import React, { useEffect, useState } from 'react'
import { getMarkets, getTrending, getGlobal } from '../api/coingecko'
import MarketTable from './MarketTable'
import './Home.css'

export default function Home({currency}){
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [global, setGlobal] = useState(null)

  useEffect(()=>{
    setLoading(true)
    getMarkets({vs_currency:currency, page, per_page:50}).then(d=>{ setData(d); setLoading(false) })
    getGlobal().then(g=>setGlobal(g.data||g))
  },[currency,page])

  return (
    <div className="container">
      <h2>Largest Crypto Marketplace</h2>
      <p style={{color:'#9aa3b2'}}>Welcome to the GreatStack crypto dashboard.</p>

      <div style={{marginTop:18}}>
        {loading ? <div>Loading...</div> : <MarketTable data={data} currency={currency} />}
      </div>

      <div style={{display:'flex',justifyContent:'center',gap:8,marginTop:12}}>
        <button className="card" onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}>Prev</button>
        <div className="card">Page {page}</div>
        <button className="card" onClick={()=>setPage(p=>p+1)}>Next</button>
      </div>

      <div style={{marginTop:20}} className="card">
        <strong>Global:</strong> Active cryptos: {global?.active_cryptocurrencies || '—'} • Markets: {global?.markets || '—'}
      </div>
    </div>
  )
}