import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Nav from '../components/Nav'
import { useClasses } from '../context/ClassesContext'
import styles from './NewClass.module.css'

export default function NewClass() {
  const navigate = useNavigate()
  const { addClass } = useClasses()
  const [newClass, setNewClass] = useState({ name: '', topic: '', year: '' })
  const [error, setError] = useState('')

  const handleCreate = () => {
    if (!newClass.name.trim()) {
      setError('Please enter a class name.')
      return
    }
    addClass(newClass)
    navigate('/classes')
  }

  return (
    <div className={styles.page}>
      <Nav variant="app" />
      <div className={styles.container}>
        <h1 className={styles.title}>Let's set up a new class.</h1>
        <div className={styles.form}>
          <div className={styles.field}>
            <label>Name</label>
            <input
              type="text"
              placeholder="e.g. Year 7B"
              value={newClass.name}
              onChange={e => { setNewClass({...newClass, name: e.target.value}); setError('') }}
            />
          </div>
          <div className={styles.field}>
            <label>Starting topic</label>
            <input
              type="text"
              placeholder="e.g. British Industrial Revolution"
              value={newClass.topic}
              onChange={e => setNewClass({...newClass, topic: e.target.value})}
            />
          </div>
          <div className={styles.field}>
            <label>Starting year</label>
            <input
              type="text"
              placeholder="e.g. 1760"
              value={newClass.year}
              onChange={e => setNewClass({...newClass, year: e.target.value})}
            />
          </div>
          {error && <p className={styles.error}>{error}</p>}
          <div className={styles.actions}>
            <button className={styles.cancel} onClick={() => navigate('/classes')}>Cancel</button>
            <button className={styles.submit} onClick={handleCreate}>Create class</button>
          </div>
        </div>
      </div>
    </div>
  )
}