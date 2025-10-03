import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { fetchUsersAsync, addUser, deleteUser } from '../store/usersSlice'
import { Link } from 'react-router-dom'
import AddUserForm from './AddUserForm'
export default function UserList(){
  const dispatch = useDispatch()
  const users = useSelector(state => state.users.items)
  const status = useSelector(state => state.users.status)
  const [query, setQuery] = useState('')
  const [sortBy, setSortBy] = useState('')
  useEffect(()=> { if(status === 'idle') dispatch(fetchUsersAsync()) }, [status, dispatch])
  const filtered = users.filter(u=>{
    const q = query.toLowerCase()
    return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q)
  })
  const sorted = [...filtered].sort((a,b)=>{
    if(sortBy === 'name') return a.name.localeCompare(b.name)
    if(sortBy === 'company') return (a.company?.name || '').localeCompare(b.company?.name || '')
    return 0
  })
  return (
    <div className="container">
      <div className="controls">
        <input placeholder="Search by name or email" value={query} onChange={e=>setQuery(e.target.value)} />
        <select value={sortBy} onChange={e=>setSortBy(e.target.value)}>
          <option value="">No sort</option>
          <option value="name">Sort by name</option>
          <option value="company">Sort by company</option>
        </select>
      </div>
      <AddUserForm onAdd={user=> dispatch(addUser(user))} />
      <div className="list">
        {status === 'loading' && <div>Loading...</div>}
        {sorted.map(user=>(
          <div key={user.id} className="card">
            <div className="card-left">
              <Link to={`/users/${user.id}`}><h3>{user.name}</h3></Link>
              <p>{user.email}</p>
              <p>{user.company?.name}</p>
            </div>
            <div className="card-right">
              <button onClick={()=>dispatch(deleteUser(user.id))}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
