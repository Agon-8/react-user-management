import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { updateUser, deleteUser } from '../store/usersSlice'
export default function UserDetails(){
  const { id } = useParams()
  const user = useSelector(state => state.users.items.find(u => String(u.id) === id))
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(user ? {name:user.name, email:user.email, company:user.company?.name || '', phone:user.phone || '', website:user.website || '', address:user.address||{}} : {})
  if(!user) return <div className="container">User not found</div>
  function save(){
    const updated = {...user, name: form.name, email: form.email, company:{name: form.company}, phone: form.phone, website: form.website, address: form.address}
    dispatch(updateUser(updated))
    setEditing(false)
  }
  return (
    <div className="details">
      {editing ? (
        <div className="edit-form">
          <input value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
          <input value={form.email} onChange={e=>setForm({...form, email:e.target.value})} />
          <input value={form.company} onChange={e=>setForm({...form, company:e.target.value})} />
          <input value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})} />
          <input value={form.website} onChange={e=>setForm({...form, website:e.target.value})} />
          <div style={{display:'flex', gap:8}}>
            <button onClick={save}>Save</button>
            <button onClick={()=>setEditing(false)}>Cancel</button>
          </div>
        </div>
      ) : (
        <div>
          <h2>{user.name}</h2>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Phone:</b> {user.phone}</p>
          <p><b>Website:</b> {user.website}</p>
          <p><b>Address:</b> {user.address?.street} {user.address?.suite}, {user.address?.city} {user.address?.zipcode}</p>
          <p><b>Company:</b> {user.company?.name}</p>
          <div style={{display:'flex', gap:8, marginTop:12}}>
            <button onClick={()=>setEditing(true)}>Edit</button>
            <button onClick={()=>{
              dispatch(deleteUser(user.id))
              navigate('/')
            }}>Delete</button>
          </div>
        </div>
      )}
    </div>
  )
}
