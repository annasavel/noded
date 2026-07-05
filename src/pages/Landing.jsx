import { useNavigate } from 'react-router-dom'
import styles from './Landing.module.css'

function NodeCircle({ cx, cy, r, innerR, color, segments, label, fontSize = 25, rotationDeg = 0 }) {
  const TOTAL = 5
  const rotationRad = (rotationDeg * Math.PI) / 180
  const paths = segments.map((seg, i) => {
    if (!seg) return null
    const slotAngle = (2 * Math.PI) / TOTAL
    const startAngle = i * slotAngle - Math.PI / 2 + rotationRad
    const endAngle = startAngle + slotAngle
    const x1 = cx + r * Math.cos(startAngle)
    const y1 = cy + r * Math.sin(startAngle)
    const x2 = cx + r * Math.cos(endAngle)
    const y2 = cy + r * Math.sin(endAngle)
    const ix1 = cx + innerR * Math.cos(startAngle)
    const iy1 = cy + innerR * Math.sin(startAngle)
    const ix2 = cx + innerR * Math.cos(endAngle)
    const iy2 = cy + innerR * Math.sin(endAngle)
    return {
      d: `M ${ix1} ${iy1} L ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2} L ${ix2} ${iy2} A ${innerR} ${innerR} 0 0 0 ${ix1} ${iy1} Z`,
      color: seg
    }
  }).filter(Boolean)

  return (
    <g>
      {paths.map((p, i) => (
        <path key={i} d={p.d} fill={p.color} />
      ))}
      <circle cx={cx} cy={cy} r={innerR} fill={color} />
      <text
        x={cx}
        y={cy + fontSize * 0.35}
        textAnchor="middle"
        fontSize={fontSize}
        fontWeight="400"
        fill="white"
        fontFamily="Satoshi, sans-serif"
      >
        {label}
      </text>
    </g>
  )
}

const ARROW_PATH = "M1.45842 0.0426093C0.630315 0.0655711 -0.0223855 0.7555 0.000576258 1.58361C0.023538 2.41172 0.713467 3.06442 1.54158 3.04146L1.5 1.54203L1.45842 0.0426093ZM113.836 65.8449C114.578 66.2118 115.478 65.9071 115.845 65.1643L121.824 53.0605C122.191 52.3178 121.886 51.4182 121.143 51.0513C120.401 50.6844 119.501 50.9891 119.134 51.7319L113.819 62.4908L103.061 57.1762C102.318 56.8093 101.418 57.114 101.051 57.8567C100.684 58.5995 100.989 59.499 101.732 59.8659L113.836 65.8449ZM1.5 1.54203L1.54158 3.04146C16.5066 2.62651 40.1035 5.24681 62.1212 14.4474C84.1268 23.6429 104.392 39.3345 113.079 64.9812L114.5 64.5L115.921 64.0188C106.865 37.2844 85.7682 21.0774 63.2779 11.6793C40.7996 2.28629 16.7675 -0.381881 1.45842 0.0426093L1.5 1.54203Z"

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      <nav className={styles.nav}>
        <div className={styles.navLeft}>
          <svg width="44" height="33" viewBox="0 0 66 49" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12.7285 47C12.7285 48.1046 13.6239 49 14.7285 49C15.8331 49 16.7285 48.1046 16.7285 47L14.7285 47L12.7285 47ZM16.1427 19.5858C15.3617 18.8047 14.0954 18.8047 13.3143 19.5858L0.586382 32.3137C-0.194667 33.0948 -0.194667 34.3611 0.586382 35.1421C1.36743 35.9232 2.63376 35.9232 3.41481 35.1421L14.7285 23.8284L26.0422 35.1421C26.8233 35.9232 28.0896 35.9232 28.8707 35.1421C29.6517 34.3611 29.6517 33.0948 28.8707 32.3137L16.1427 19.5858ZM14.7285 47L16.7285 47L16.7285 21L14.7285 21L12.7285 21L12.7285 47L14.7285 47Z" fill="#252525"/>
            <circle cx="14.2285" cy="7.5" r="7" fill="#252525" stroke="#252525"/>
            <path d="M30.7285 47C30.7285 48.1046 31.6239 49 32.7285 49C33.8331 49 34.7285 48.1046 34.7285 47L32.7285 47L30.7285 47ZM34.1427 19.5858C33.3617 18.8047 32.0954 18.8047 31.3143 19.5858L18.5864 32.3137C17.8053 33.0948 17.8053 34.3611 18.5864 35.1421C19.3674 35.9232 20.6338 35.9232 21.4148 35.1421L32.7285 23.8284L44.0422 35.1421C44.8233 35.9232 46.0896 35.9232 46.8707 35.1421C47.6517 34.3611 47.6517 33.0948 46.8707 32.3137L34.1427 19.5858ZM32.7285 47L34.7285 47L34.7285 21L32.7285 21L30.7285 21L30.7285 47L32.7285 47Z" fill="#252525"/>
            <circle cx="32.2285" cy="7.5" r="7" fill="#252525" stroke="#252525"/>
            <path d="M48.7285 47C48.7285 48.1046 49.6239 49 50.7285 49C51.8331 49 52.7285 48.1046 52.7285 47L50.7285 47L48.7285 47ZM52.1427 19.5858C51.3617 18.8047 50.0954 18.8047 49.3143 19.5858L36.5864 32.3137C35.8053 33.0948 35.8053 34.3611 36.5864 35.1421C37.3674 35.9232 38.6338 35.9232 39.4148 35.1421L50.7285 23.8284L62.0422 35.1421C62.8233 35.9232 64.0896 35.9232 64.8707 35.1421C65.6517 34.3611 65.6517 33.0948 64.8707 32.3137L52.1427 19.5858ZM50.7285 47L52.7285 47L52.7285 21L50.7285 21L48.7285 21L48.7285 47L50.7285 47Z" fill="#252525"/>
            <circle cx="50.2285" cy="7.5" r="7" fill="#252525" stroke="#252525"/>
          </svg>
          <span className={styles.wordmark}>noded</span>
        </div>
        <div className={styles.navCenter}>
          <span className={styles.navLink}>Product</span>
          <span className={styles.navLink}>Pricing</span>
          <span className={styles.navLink}>About Us</span>
        </div>
        <div className={styles.navRight}>
          <button className={styles.signIn} onClick={() => navigate('/dashboard')}>Sign in</button>
          <button className={styles.getStartedDark} onClick={() => navigate('/signup')}>Get started</button>
        </div>
      </nav>

      <div className={styles.hero}>
        <div className={styles.heroLeft}>
          <h1 className={styles.headline}>
            Make students' thinking <span className={styles.blue}>visible</span>.
          </h1>
          <p className={styles.sub}>
            A hands-on tool that turns classroom discussions into a growing map of connected ideas.
          </p>
          <button className={styles.getStartedBlue} onClick={() => navigate('/signup')}>
            Get started
          </button>
        </div>

        <div className={styles.heroRight}>
          <svg width="100%" height="100%" viewBox="0 0 700 760" fill="none" xmlns="http://www.w3.org/2000/svg">

            {/* Arrow 1: Explore → Connect */}
            <g transform="translate(218, 148) scale(0.85)">
              <path d={ARROW_PATH} fill="#252525" />
            </g>

            {/* Arrow 2: Connect → Understand */}
            <g transform="translate(368, 428) scale(0.85) rotate(120, 61, 33)">
              <path d={ARROW_PATH} fill="#252525" />
            </g>

            {/* Explore — small, top */}
            <NodeCircle
              cx={160} cy={95}
              r={78} innerR={56}
              color="#0D76FF"
              segments={[null, '#F55892', '#3FC672', '#F9B429', null]}
              label="Explore"
              fontSize={17}
              rotationDeg={0}
            />

            {/* Connect — medium, right */}
            <NodeCircle
              cx={440} cy={340}
              r={108} innerR={78}
              color="#3FC672"
              segments={['#FE5900', null, '#F9B429', '#9B70C0', null]}
              label="Connect"
              fontSize={22}
              rotationDeg={72}
            />

            {/* Understand — large, bottom left */}
            <NodeCircle
              cx={220} cy={580}
              r={148} innerR={108}
              color="#F55892"
              segments={['#3FC672', '#FE5900', '#9B70C0', '#F9B429', null]}
              label="Understand"
              fontSize={25}
              rotationDeg={72}
            />

          </svg>
        </div>
      </div>
    </div>
  )
}