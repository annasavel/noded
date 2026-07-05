import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Nav from '../components/Nav'
import { useClasses } from '../context/ClassesContext'
import styles from './Classes.module.css'

const ArrowIcon = () => (
  <svg width="28" height="28" viewBox="0 0 82 89" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 38.1836C2.68629 38.1836 2.89694e-07 40.8699 0 44.1836C-2.89694e-07 47.4973 2.68629 50.1836 6 50.1836L6 44.1836L6 38.1836ZM80.2426 48.4262C82.5858 46.0831 82.5858 42.2841 80.2426 39.941L42.0589 1.75719C39.7157 -0.585957 35.9167 -0.585958 33.5736 1.75719C31.2305 4.10034 31.2305 7.89932 33.5736 10.2425L67.5147 44.1836L33.5736 78.1247C31.2304 80.4679 31.2304 84.2669 33.5736 86.61C35.9167 88.9532 39.7157 88.9532 42.0589 86.61L80.2426 48.4262ZM6 44.1836L6 50.1836L76 50.1836L76 44.1836L76 38.1836L6 38.1836L6 44.1836Z" fill="#ECECEC"/>
  </svg>
)

export default function Classes() {
  const navigate = useNavigate()
  const { classes } = useClasses()

  return (
    <div className={styles.page}>
      <Nav variant="app" />
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Your classes.</h1>
          <button className={styles.addBtn} onClick={() => navigate('/classes/new')}>
            Add class
          </button>
        </div>

        <div className={styles.list}>
          {classes.map(c => (
           <div key={c.id} className={styles.row} onClick={() => navigate('/map')}>
              <span className={styles.className}>{c.name}</span>
              <div className={styles.meta}>
                <span className={styles.metaText}>{c.sessions} sessions</span>
                <span className={styles.metaText}>Last session: {c.lastSession}</span>
              </div>
              <div className={styles.arrowCircle}><ArrowIcon /></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}