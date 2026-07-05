import { Link, useNavigate } from 'react-router-dom'
import Logo from './Logo'
import styles from './Nav.module.css'

export default function Nav({ variant = 'landing' }) {
  const navigate = useNavigate()
  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logo}>
        <Logo />
        <span>noded</span>
      </Link>
      {variant === 'landing' && (
        <div className={styles.actions}>
          <button className={styles.ghost} onClick={() => navigate('/dashboard')}>Sign in</button>
          <button className={styles.primary} onClick={() => navigate('/signup')}>Sign up</button>
        </div>
      )}
      {variant === 'app' && null}
    </nav>
  )
}
