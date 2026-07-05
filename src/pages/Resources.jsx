import { useNavigate } from 'react-router-dom'
import Nav from '../components/Nav'
import styles from './Resources.module.css'

const cards = [
  {
    title: 'How to assess connected understanding.',
    desc: 'Frameworks and rubrics for evaluating relational thinking.',
  },
  {
    title: 'Templates and printables.',
    desc: 'Ready-to-use session sheets, maps, and prompt cards.',
  },
  {
    title: 'How to use this tool for a rich lesson.',
    desc: 'Quick guidance on running sessions, reading student maps, and knowledge building over time.',
  },
]

export default function Resources() {
  const navigate = useNavigate()
  return (
    <div className={styles.page}>
      <Nav variant="app" />
      <div className={styles.container}>
        <h1 className={styles.title}>Resources.</h1>
        <div className={styles.grid}>
          {cards.map((card, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.cardTitle}>{card.title}</div>
              <div className={styles.cardDesc}>{card.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}