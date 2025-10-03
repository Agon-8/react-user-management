import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import UserList from './components/UserList'
import UserDetails from './components/UserDetails'
export default function App(){
  return (
    <div className="app">
      <header className="header">
        <Link to="/"><h1>User Management</h1></Link>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<UserList/>} />
          <Route path="/users/:id" element={<UserDetails/>} />
        </Routes>
      </main>
    </div>
  )
}
