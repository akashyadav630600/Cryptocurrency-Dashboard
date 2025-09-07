import React from 'react'
import numeral from 'numeral'

export default function MarketTable({data=[], currency='usd'}){
  const sym = currency==='inr'?'₹':currency==='eur'? '€':'$'
  function fmt(n){ if(n===null||n===undefined) return '—'; if(Math.abs(n)<1) return Number(n).toFixed(6); return numeral(n).format('0,0.[00]') }
  return (
    <div className="card">
      <table className="table" role="table">
        <thead>
          <tr><th>#</th><th>Coin</th><th>Price</th><th>24h</th><th>Market Cap</th></tr>
        </thead>
        <tbody>
          {data.map((c, i)=> (
            <tr key={c.id}>
              <td>{c.market_cap_rank || i+1}</td>
              <td style={{display:'flex',gap:10,alignItems:'center'}}>
                <img src={c.image} width="28" height="28" alt="" />
                <div>
                  <div style={{fontWeight:600}}>{c.name}</div>
                  <div style={{fontSize:12,color:'#9aa3b2'}}>{c.symbol?.toUpperCase()}</div>
                </div>
              </td>
              <td>{sym}{fmt(c.current_price)}</td>
              <td className={ (c.price_change_percentage_24h||0) >=0 ? 'row-positive' : 'row-negative'}>{c.price_change_percentage_24h? c.price_change_percentage_24h.toFixed(2)+'%':'—'}</td>
              <td>{sym}{fmt(c.market_cap)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}