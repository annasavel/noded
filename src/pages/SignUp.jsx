import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Nav from '../components/Nav'
import styles from './SignUp.module.css'

export default function SignUp() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', school: '', password: '' })

  return (
    <div className={styles.page}>
      <Nav variant="app" />
      <div className={styles.container}>
        <div className={styles.left}>
          <div className={styles.welcome}>Welcome.</div>
          <h1 className={styles.headline}>Where classroom<br/>thinking takes shape.</h1>
          <p className={styles.sub}>Join teachers already using Noded to make thinking visible in their classrooms.</p>
        </div>

        <div className={styles.form}>
          <h2 className={styles.formTitle}>Create your account</h2>

          <div className={styles.field}>
            <label>Full name</label>
            <input
              type="text"
              placeholder="e.g. Sarah Jones"
              value={form.name}
              onChange={e => setForm({...form, name: e.target.value})}
            />
          </div>

          <div className={styles.field}>
            <label>Email</label>
            <input
              type="email"
              placeholder="your@school.ac.uk"
              value={form.email}
              onChange={e => setForm({...form, email: e.target.value})}
            />
          </div>

          <div className={styles.field}>
            <label>School</label>
            <input
              type="text"
              placeholder="e.g. Northfield Academy"
              value={form.school}
              onChange={e => setForm({...form, school: e.target.value})}
            />
          </div>

          <div className={styles.field}>
            <label>Password</label>
            <input
              type="password"
              placeholder="Min. 8 characters"
              value={form.password}
              onChange={e => setForm({...form, password: e.target.value})}
            />
          </div>

          <button className={styles.submit} onClick={() => navigate('/dashboard')}>
            Create account
          </button>

          <p className={styles.signin}>
            Already have an account? <span onClick={() => navigate('/dashboard')}>Sign in</span>
          </p>
        </div>
      </div>
    </div>
  )
}