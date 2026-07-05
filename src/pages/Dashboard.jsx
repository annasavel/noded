import { useNavigate } from 'react-router-dom'
import Nav from '../components/Nav'
import styles from './Dashboard.module.css'

const ArrowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 82 89" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 38.1836C2.68629 38.1836 2.89694e-07 40.8699 0 44.1836C-2.89694e-07 47.4973 2.68629 50.1836 6 50.1836L6 44.1836L6 38.1836ZM80.2426 48.4262C82.5858 46.0831 82.5858 42.2841 80.2426 39.941L42.0589 1.75719C39.7157 -0.585957 35.9167 -0.585958 33.5736 1.75719C31.2305 4.10034 31.2305 7.89932 33.5736 10.2425L67.5147 44.1836L33.5736 78.1247C31.2304 80.4679 31.2304 84.2669 33.5736 86.61C35.9167 88.9532 39.7157 88.9532 42.0589 86.61L80.2426 48.4262ZM6 44.1836L6 50.1836L76 50.1836L76 44.1836L76 38.1836L6 38.1836L6 44.1836Z" fill="#ECECEC"/>
  </svg>
)

const PlusIcon = () => (
  <svg width="20" height="20" viewBox="0 0 79 79" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M39.5059 6L39.5059 73" stroke="#ECECEC" strokeWidth="12" strokeLinecap="round"/>
    <path d="M73 39.5059L6 39.5059" stroke="#ECECEC" strokeWidth="12" strokeLinecap="round"/>
  </svg>
)

export default function Dashboard() {
  const navigate = useNavigate()
  return (
    <div className={styles.page}>
      <Nav variant="app" />
      <div className={styles.container}>
        <h1 className={styles.greeting}>Hi there, let's work!</h1>

        <div className={styles.topRow}>
          <div className={styles.classesCard} onClick={() => navigate('/classes')}>
            <div className={styles.cardTitle}>Your classes</div>
        
            <div className={styles.cardFooter}>
              <span className={styles.cardDesc}>See your active classes and classroom work.</span>
              <div className={styles.arrowCircle}><ArrowIcon /></div>
            </div>
          </div>

          <div className={styles.resourcesCard} onClick={() => navigate('/resources')}>
            <div className={styles.cardTitle}>Resources</div>
            <div className={styles.cardFooter}>
              <span className={styles.cardDesc}>How-to guides and tips & tricks.</span>
              <div className={styles.arrowCircle}><ArrowIcon /></div>
            </div>
          </div>
        </div>

<div className={styles.newClassCard} onClick={() => navigate('/classes/new')}>
          <div className={styles.cardTitle}>Set up a<br/>new class</div>
          <div className={styles.newClassRight}>
            <span className={styles.cardDesc}>Name it, add current topic and get started with a session!</span>
            <div className={styles.plusCircle}><PlusIcon /></div>
          </div>
        </div>
      </div>
    </div>
  )
}