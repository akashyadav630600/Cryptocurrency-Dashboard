import React, { useState } from 'react'
import Header from './components/Header'
import Home from './components/Home'
import BlogPage from './components/BlogPage'
import SignupPage from './components/SignupPage'
import { Routes, Route } from 'react-router-dom'

export default function App(){
  const [currency, setCurrency] = useState('usd')
  return (
    <div>
      <Header currency={currency} setCurrency={setCurrency} />
      <Routes>
        <Route path="/" element={<Home currency={currency} />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/signup" element={<SignupPage />} />
      </Routes>
    </div>
  )
}