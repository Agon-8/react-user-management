import React, { useState } from 'react'
export default function AddUserForm({onAdd}){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [error, setError] = useState('')
  function submit(e){
    e.preventDefault()
    if(!name.trim() || !email.trim()){ setError('Name and email are required'); return }
    const id = Date.now()
    const newUser = { id, name, email, company: { name: company || '' }, address: { street:'', suite:'', city:'', zipcode:'' }, phone:'', website:''}
    onAdd(newUser)
    setName(''); setEmail(''); setCompany(''); setError('')
  }
  return (
    <form className="add-form" onSubmit={submit}>
      {error && <div className="error">{error}</div>}
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Company" value={company} onChange={e=>setCompany(e.target.value)} />
      <button type="submit">Add User</button>
    </form>
  )
}
