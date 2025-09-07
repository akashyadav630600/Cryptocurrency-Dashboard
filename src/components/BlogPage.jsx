import React, { useEffect, useState } from 'react'
import './BlogPage.css'

export default function BlogPage(){
  const [posts, setPosts] = useState([])
  useEffect(()=>{ fetch('/blogs.json').then(r=>r.json()).then(setPosts).catch(()=>setPosts([])) },[])
  return (
    <div className="container">
      <h2>Market Blog</h2>
      {posts.map(p=> (
        <article key={p.id} className="card" style={{marginBottom:12,padding:12}}>
          <h3><a href={p.url} target="_blank" rel="noreferrer">{p.title}</a></h3>
          <div style={{color:'#9aa3b2',fontSize:13}}>{p.published_at} • {p.author}</div>
          <p style={{marginTop:8}}>{p.summary}</p>
        </article>
      ))}
    </div>
  )
}