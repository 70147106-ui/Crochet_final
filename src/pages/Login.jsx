import React, { useState } from 'react'

function Login({ onLogin }) {
  const [isSignup, setIsSignup]   = useState(false)
  const [name, setName]           = useState('')
  const [email, setEmail]         = useState('')
  const [password, setPassword]   = useState('')
  const [error, setError]         = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    setError('')

    const users = JSON.parse(localStorage.getItem('michiUsers') || '[]')

    if (isSignup) {
      if (!name.trim() || !email.trim() || !password.trim()) {
        setError('Please fill in all fields.')
        return
      }
      if (password.length < 6) {
        setError('Password must be at least 6 characters.')
        return
      }
      if (users.find(u => u.email === email.trim().toLowerCase())) {
        setError('Email already registered. Please login.')
        return
      }
      const newUser = { name: name.trim(), email: email.trim().toLowerCase(), password }
      localStorage.setItem('michiUsers', JSON.stringify([...users, newUser]))
      onLogin({ name: newUser.name, email: newUser.email })
    } else {
      const found = users.find(u => u.email === email.trim().toLowerCase() && u.password === password)
      if (found) {
        onLogin({ name: found.name, email: found.email })
      } else {
        setError('Incorrect email or password.')
      }
    }
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'linear-gradient(135deg, #FDF0F3 0%, #ECF7F7 55%, #FEF8EF 100%)',
      padding: '2rem',
    }}>
      <div style={{
        background: '#fff', borderRadius: 24, boxShadow: '0 12px 48px rgba(0,0,0,.12)',
        padding: '2.5rem 2rem', width: '100%', maxWidth: 420,
      }}>

        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ fontSize: 40, marginBottom: 8 }}>🧶</div>
          <h1 style={{ fontFamily: "'Fraunces', serif", color: '#D95F7A', fontSize: 28, fontWeight: 900 }}>
            MichiCrochet
          </h1>
          <p style={{ color: '#888', fontSize: 14, marginTop: 4 }}>
            {isSignup ? 'Create your account' : 'Welcome back! Please login.'}
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          {isSignup && (
            <div className="input-group">
              <label>Full Name</label>
              <input
                className="input"
                type="text"
                placeholder="Your name"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
          )}

          <div className="input-group">
            <label>Email</label>
            <input
              className="input"
              type="email"
              placeholder="you@email.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              className="input"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <p style={{
              color: '#D95F7A', fontSize: 13, marginBottom: 12,
              background: '#FFF0F3', padding: '10px 14px', borderRadius: 10,
            }}>
              ⚠️ {error}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-primary btn-full"
            style={{ marginTop: 8, width: '100%', justifyContent: 'center' }}
          >
            {isSignup ? 'Create Account' : 'Login'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 20, fontSize: 14, color: '#888' }}>
          {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
          <button
            onClick={() => { setIsSignup(!isSignup); setError('') }}
            style={{ background: 'none', color: '#D95F7A', fontWeight: 700, fontSize: 14, border: 'none', cursor: 'pointer' }}
          >
            {isSignup ? 'Login' : 'Sign Up'}
          </button>
        </p>
      </div>
    </div>
  )
}

export default Login
