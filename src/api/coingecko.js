const BASE = import.meta.env.VITE_CG_API_BASE || 'https://api.coingecko.com/api/v3'

export async function getMarkets({vs_currency='usd', page=1, per_page=50} = {}){
  const params = new URLSearchParams({vs_currency, order:'market_cap_desc', per_page:String(per_page), page:String(page), sparkline:'false'})
  const url = `${BASE}/coins/markets?${params.toString()}`
  try{
    const res = await fetch(url)
    if(!res.ok) throw new Error('Network')
    return res.json()
  }catch(err){
    // fallback to local sample file
    const res = await fetch('/sample-markets.json')
    return res.json()
  }
}

export async function getTrending(){
  try{
    const res = await fetch(`${BASE}/search/trending`)
    if(!res.ok) throw new Error('Network')
    return res.json()
  }catch(err){
    const res = await fetch('/blogs.json').then(r=>r.json())
    return {coins: res}
  }
}

export async function getGlobal(){
  try{
    const res = await fetch(`${BASE}/global`)
    if(!res.ok) throw new Error('Network')
    return res.json()
  }catch(err){
    return {data:{active_cryptocurrencies:8000, markets:500, market_cap_percentage:{btc:45.3}}}
  }
}