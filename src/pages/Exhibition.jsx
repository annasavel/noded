import { useState, useEffect } from 'react'
import styles from './Exhibition.module.css'

const BRIEFS = [
  {
    id: 1,
    topic: "Let's connect history!",
    subtitle: "Map out your nodes and visualise their impact.",
    nodes: [
      { num: 1, title: 'Steam Engine',      year: '1764',      type: 'Artefact', icon: 'artefact' },
      { num: 2, title: 'Trade Unions',      year: '1799',      type: 'Concept',  icon: 'concept'  },
      { num: 3, title: 'James Watt',        year: '1736',      type: 'Person',   icon: 'person'   },
      { num: 4, title: 'Urbanisation',      year: '1760s',     type: 'Concept',  icon: 'concept'  },
      { num: 5, title: 'The Luddite Riots', year: '1811–1816', type: 'Event',    icon: 'event'    },
    ]
  },
  {
    id: 2,
    topic: "What started World War One?",
    subtitle: "Map out your nodes and visualise their impact.",
    nodes: [
      { num: 1, title: 'Assassination of Franz Ferdinand', year: '1914',  type: 'Event',   icon: 'event'    },
      { num: 2, title: 'Alliance System',                  year: '1900s', type: 'Concept', icon: 'concept'  },
      { num: 3, title: 'Nationalism',                      year: '1800s', type: 'Concept', icon: 'concept'  },
      { num: 4, title: 'The Arms Race',                    year: '1890s', type: 'Event',   icon: 'event'    },
      { num: 5, title: 'Kaiser Wilhelm II',                year: '1859',  type: 'Person',  icon: 'person'   },
    ]
  },
  {
    id: 3,
    topic: "How did the Roman Empire fall?",
    subtitle: "Map out your nodes and visualise their impact.",
    nodes: [
      { num: 1, title: 'Barbarian Invasions', year: '376 AD',  type: 'Event',    icon: 'event'    },
      { num: 2, title: 'Economic Crisis',     year: '200s AD', type: 'Concept',  icon: 'concept'  },
      { num: 3, title: 'Julius Caesar',       year: '100 BC',  type: 'Person',   icon: 'person'   },
      { num: 4, title: 'The Colosseum',       year: '80 AD',   type: 'Artefact', icon: 'artefact' },
      { num: 5, title: 'Political Corruption',year: '300s AD', type: 'Concept',  icon: 'concept'  },
    ]
  },
  {
    id: 4,
    topic: "What drove the Civil Rights Movement?",
    subtitle: "Map out your nodes and visualise their impact.",
    nodes: [
      { num: 1, title: 'Rosa Parks',           year: '1955', type: 'Person',   icon: 'person'   },
      { num: 2, title: 'Segregation Laws',     year: '1876', type: 'Concept',  icon: 'concept'  },
      { num: 3, title: 'March on Washington',  year: '1963', type: 'Event',    icon: 'event'    },
      { num: 4, title: 'Martin Luther King',   year: '1929', type: 'Person',   icon: 'person'   },
      { num: 5, title: '"I Have a Dream"',     year: '1963', type: 'Artefact', icon: 'artefact' },
    ]
  },
]

const NodeIcon = ({ type }) => {
  if (type === 'person') return (
    <svg width="28" height="34" viewBox="0 0 20 31" fill="none">
      <path d="M19.8129 18.1936V18.8726C17.7149 20.118 16.2621 22.3767 14.4435 23.8814C13.9203 24.3148 13.3209 24.3574 12.9772 24.9818L6.96269 24.9938C6.64436 25.0057 6.66806 24.6253 6.44794 24.4956C4.55149 23.3679 3.43393 21.8086 1.84904 20.3124C1.45451 19.9405 0.0406383 19.0381 0 18.6167C0.247216 16.8868 0.78398 15.4725 2.51788 14.8856C3.20534 14.6536 4.31782 14.6314 4.85966 14.3687C5.32023 14.1452 5.96367 12.9715 6.47164 12.9271C7.16757 12.864 9.2469 15.092 9.82938 15.1517C10.5575 15.2251 12.5589 12.7036 13.4767 12.9612C13.8695 13.0721 14.5079 14.1281 14.9532 14.3653C15.5611 14.6894 16.6685 14.6553 17.422 14.9248C19.0306 15.4998 19.3083 16.7145 19.8095 18.1953L19.8129 18.1936Z" fill="#E7E7E7"/>
      <path d="M13.9367 30.5766H5.87676C5.64817 29.8823 5.50593 28.6403 5.96142 28.0312H13.8537C14.3075 28.6403 14.167 29.8823 13.9384 30.5766H13.9367Z" fill="#E7E7E7"/>
      <path d="M12.8066 1.35428C13.0284 1.49588 13.4246 1.37987 13.765 1.65965C14.7369 2.45807 14.3017 4.52576 14.4287 5.56643C14.4643 5.86328 14.7081 5.78481 14.8029 6.04241C15.0383 6.67364 14.8453 8.1067 14.3576 8.52979C14.0935 8.7601 13.7413 8.63386 13.6295 8.72427C13.5465 8.79081 13.3857 10.0072 13.2756 10.3194C12.6745 12.0118 11.2132 12.9125 9.84675 13.943L7.37459 12.0186C7.11891 11.6552 6.68544 9.13884 6.52288 8.89317C6.45346 8.7891 5.92855 8.76692 5.71689 8.60485C5.16658 8.18517 4.83978 6.73506 5.06329 6.08848C5.14287 5.85646 5.50015 5.87352 5.54587 5.69609C5.81849 4.63666 5.16658 3.50045 5.96919 2.26017C7.22051 0.320429 10.2481 -0.771423 12.2512 0.64116C12.5577 0.857825 12.6948 1.28262 12.8066 1.35257V1.35428Z" fill="#E7E7E7"/>
      <path d="M6.54883 27.529L6.88579 25.6643L12.8325 25.6523L13.266 27.529H6.54883Z" fill="#E7E7E7"/>
    </svg>
  )
  if (type === 'event') return (
    <svg width="30" height="30" viewBox="0 0 36 31" fill="none">
      <path d="M22.7502 0.619225C23.7307 0.814841 25.3801 2.68746 25.0932 3.73278C24.8847 4.49079 21.9719 6.23096 21.4332 7.2661C21.043 8.01188 21.0265 9.35674 20.9935 10.1942C20.1966 10.4021 20.8923 8.78008 20.0687 8.97366C19.5423 9.09796 18.3346 12.6394 18.3016 13.3485C18.2417 14.5834 18.9684 15.755 18.9292 16.3928C18.8631 17.4544 16.8628 20.1238 17.0733 21.6052H12.9447L13.4629 22.2144L17.4821 22.1105C18.8755 20.6862 19.951 18.8197 20.626 16.9593C22.521 16.78 24.1271 15.8752 25.537 14.6771V24.7635C25.537 24.8267 25.8198 25.0529 25.7434 25.273H12.6351C11.9807 26.1695 12.5422 27.3371 12.1685 28.4782C11.2045 31.4145 7.03255 31.1251 6.22128 28.14L6.13252 3.36804C6.00246 2.23306 5.42446 1.43225 4.6875 0.617188H22.7502V0.619225Z" fill="#E7E7E7"/>
      <path d="M5.51311 6.33075H0.145916C-0.246302 4.29308 0.00554301 0.806631 2.75107 0.631392C3.82864 0.562111 5.51105 1.95588 5.51105 2.9686V6.33075H5.51311Z" fill="#E7E7E7"/>
    </svg>
  )
  if (type === 'artefact') return (
    <svg width="26" height="32" viewBox="0 0 21 31" fill="none">
      <path d="M16.0171 0C16.5588 1.10563 15.1581 1.43256 14.433 1.5039C13.3032 1.61386 5.79314 1.61386 5.23986 1.34043C4.7652 1.10563 4.61378 0.505261 4.66037 0H16.0171Z" fill="#E7E7E7"/>
      <path d="M17.7657 14.5586C17.8996 18.3183 16.8134 21.1329 14.8042 24.1704C14.4402 24.7173 13.9364 25.0651 13.5666 25.5822C13.0046 26.3698 13.5258 27.1872 12.1048 27.3595C11.4932 27.4338 8.17356 27.4279 7.85325 27.208C7.45721 25.5525 6.10605 24.5806 5.29652 23.2788C3.70366 20.7168 2.80968 17.6229 3.21735 14.5735L17.7686 14.5616L17.7657 14.5586Z" fill="#E7E7E7"/>
      <path d="M13.9791 2.67188C13.4549 4.27682 13.088 6.42864 13.4578 8.10789C13.7723 9.52857 16.9668 11.4694 17.1823 13.3715H3.78711C4.00842 11.1751 6.43702 10.224 7.20579 8.09303C7.91923 6.11657 7.19705 4.57404 6.6991 2.67188H13.9791Z" fill="#E7E7E7"/>
      <path d="M15.1428 28.5303V30.3136C11.9949 30.8783 8.86161 30.3611 5.70792 30.3433L5.5332 28.5273H15.1428V28.5303Z" fill="#E7E7E7"/>
    </svg>
  )
  // concept / default
  return (
    <svg width="30" height="30" viewBox="0 0 25 31" fill="none">
      <path d="M16.1755 22.5637H13.5102V19.0303C16.9551 19.6579 15.814 14.0919 13.4236 15.8317C12.6257 16.4122 12.8656 17.4016 12.8473 18.263C12.8189 18.4851 12.0627 18.3859 12.036 18.0813C12.121 17.0247 12.026 15.4245 10.6101 15.4985C8.40797 15.6146 8.81442 19.7891 11.513 19.0303V22.5637H8.93102L8.70614 22.2861C8.66783 17.9282 4.78823 17.0061 5.18469 12.2192C5.98093 2.64526 20.9879 3.83485 19.6686 14.0633C19.2222 17.5193 15.8157 18.894 16.1755 22.5637Z" fill="#E7E7E7"/>
      <path d="M16.1746 23.2383C16.073 23.7515 16.4328 25.5636 15.9014 25.7386L8.83518 25.6881C8.59531 25.5199 8.52535 23.5176 8.92847 23.2383H16.1746Z" fill="#E7E7E7"/>
      <path d="M14.1764 29.6312C13.9116 30.9285 12.4774 31.3895 11.4279 30.6408C11.258 30.5196 10.68 29.8517 10.6816 29.7137C10.6883 29.3048 11.0731 29.6312 11.0948 29.6312H14.1764Z" fill="#E7E7E7"/>
    </svg>
  )
}

export default function Exhibition() {
  const [currentBrief, setCurrentBrief] = useState(BRIEFS[0])
  const [animating, setAnimating] = useState(false)

  const newBrief = () => {
    if (animating) return
    setAnimating(true)
    setTimeout(() => {
      const others = BRIEFS.filter(b => b.id !== currentBrief.id)
      setCurrentBrief(others[Math.floor(Math.random() * others.length)])
      setAnimating(false)
    }, 300)
  }

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.logo}>
          <svg width="36" height="27" viewBox="0 0 66 49" fill="none">
            <path d="M12.7285 47C12.7285 48.1046 13.6239 49 14.7285 49C15.8331 49 16.7285 48.1046 16.7285 47L14.7285 47L12.7285 47ZM16.1427 19.5858C15.3617 18.8047 14.0954 18.8047 13.3143 19.5858L0.586382 32.3137C-0.194667 33.0948 -0.194667 34.3611 0.586382 35.1421C1.36743 35.9232 2.63376 35.9232 3.41481 35.1421L14.7285 23.8284L26.0422 35.1421C26.8233 35.9232 28.0896 35.9232 28.8707 35.1421C29.6517 34.3611 29.6517 33.0948 28.8707 32.3137L16.1427 19.5858ZM14.7285 47L16.7285 47L16.7285 21L14.7285 21L12.7285 21L12.7285 47L14.7285 47Z" fill="#252525"/>
            <circle cx="14.2285" cy="7.5" r="7" fill="#252525"/>
            <path d="M30.7285 47C30.7285 48.1046 31.6239 49 32.7285 49C33.8331 49 34.7285 48.1046 34.7285 47L32.7285 47L30.7285 47ZM34.1427 19.5858C33.3617 18.8047 32.0954 18.8047 31.3143 19.5858L18.5864 32.3137C17.8053 33.0948 17.8053 34.3611 18.5864 35.1421C19.3674 35.9232 20.6338 35.9232 21.4148 35.1421L32.7285 23.8284L44.0422 35.1421C44.8233 35.9232 46.0896 35.9232 46.8707 35.1421C47.6517 34.3611 47.6517 33.0948 46.8707 32.3137L34.1427 19.5858ZM32.7285 47L34.7285 47L34.7285 21L32.7285 21L30.7285 21L30.7285 47L32.7285 47Z" fill="#252525"/>
            <circle cx="32.2285" cy="7.5" r="7" fill="#252525"/>
            <path d="M48.7285 47C48.7285 48.1046 49.6239 49 50.7285 49C51.8331 49 52.7285 48.1046 52.7285 47L50.7285 47L48.7285 47ZM52.1427 19.5858C51.3617 18.8047 50.0954 18.8047 49.3143 19.5858L36.5864 32.3137C35.8053 33.0948 35.8053 34.3611 36.5864 35.1421C37.3674 35.9232 38.6338 35.9232 39.4148 35.1421L50.7285 23.8284L62.0422 35.1421C62.8233 35.9232 64.0896 35.9232 64.8707 35.1421C65.6517 34.3611 65.6517 33.0948 64.8707 32.3137L52.1427 19.5858ZM50.7285 47L52.7285 47L52.7285 21L50.7285 21L48.7285 21L48.7285 47L50.7285 47Z" fill="#252525"/>
            <circle cx="50.2285" cy="7.5" r="7" fill="#252525"/>
          </svg>
          <span className={styles.wordmark}>noded</span>
        </div>

        <div className={styles.headerRight}>
          <span className={styles.newBriefHint}>Click the button to generate a new brief.</span>
          <button className={styles.newBriefBtn} onClick={newBrief}>
            New brief
          </button>
        </div>
      </div>

      {/* Brief content */}
      <div className={`${styles.content} ${animating ? styles.fadeOut : styles.fadeIn}`}>
        <div className={styles.topic}>{currentBrief.topic}</div>
        <div className={styles.subtitle}>{currentBrief.subtitle}</div>

        {/* Node cards */}
        <div className={styles.cards}>
          {currentBrief.nodes.map(node => (
            <div key={node.num} className={styles.card}>
              <div className={styles.cardNum}>{node.num}</div>
              <div className={styles.cardDivider} />
              <div className={styles.cardYear}>{node.year}</div>
              <div className={styles.cardTitle}>{node.title}</div>
              <div className={styles.cardIcon}>
                <NodeIcon type={node.icon} />
              </div>
              <div className={styles.cardType}>{node.type}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}