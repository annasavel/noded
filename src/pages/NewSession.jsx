import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Nav from '../components/Nav'
import styles from './NewSession.module.css'

const STEPS = [
  { num: 1, label: 'Session setup' },
  { num: 2, label: 'Assign nodes' },
]

const DEFAULT_TOPICS = ['British Industrial Revolution', 'French Revolution', 'World War I']
const today = new Date().toISOString().split('T')[0]
const DATE_PRECISION = ['Precise year', 'Span', 'Process']
const NODE_TYPES = ['Event', 'Person', 'Artefact', 'Concept']

const NODE_ICONS = {
  Event: ({ color = '#252525' }) => (
    <svg width="24" height="21" viewBox="0 0 36 31" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M22.7502 0.619225C23.7307 0.814841 25.3801 2.68746 25.0932 3.73278C24.8847 4.49079 21.9719 6.23096 21.4332 7.2661C21.043 8.01188 21.0265 9.35674 20.9935 10.1942C20.1966 10.4021 20.8923 8.78008 20.0687 8.97366C19.5423 9.09796 18.3346 12.6394 18.3016 13.3485C18.2417 14.5834 18.9684 15.755 18.9292 16.3928C18.8631 17.4544 16.8628 20.1238 17.0733 21.6052H12.9447L13.4629 22.2144L17.4821 22.1105C18.8755 20.6862 19.951 18.8197 20.626 16.9593C22.521 16.78 24.1271 15.8752 25.537 14.6771V24.7635C25.537 24.8267 25.8198 25.0529 25.7434 25.273H12.6351C11.9807 26.1695 12.5422 27.3371 12.1685 28.4782C11.2045 31.4145 7.03255 31.1251 6.22128 28.14L6.13252 3.36804C6.00246 2.23306 5.42446 1.43225 4.6875 0.617188H22.7502V0.619225ZM17.4862 6.52846H8.81611V6.93599H17.4862V6.52846ZM12.5319 8.97366H8.91933L8.61381 9.27931L8.91933 9.58496H12.5319V8.97366ZM16.2476 11.6226H8.60968V12.0302H16.2476V11.6226ZM8.91933 14.0678L8.61381 14.3735L8.91933 14.6791H12.8415L13.147 14.3735L12.8415 14.0678H8.91933ZM14.3897 19.5695L14.0801 18.9582H8.91933L8.61381 19.2639L8.91933 19.5695H14.3897ZM11.9126 21.6072H8.91933C8.88424 21.6072 8.59523 21.8823 8.60968 22.0127C8.72529 22.1696 12.1273 22.6647 11.9126 21.6072Z" fill={color}/>
      <path d="M35.445 0.0157791L33.1391 3.34125L31.4154 6.93773L27.3962 8.67587C27.8462 8.9917 28.4862 8.9754 29.0064 9.12823C29.2851 9.20973 29.5493 9.06098 29.4585 9.48889C28.0898 11.3065 26.1122 11.7609 24.0954 12.5515C24.0004 13.065 24.4794 12.8001 24.8096 12.8572C25.3257 12.9468 25.8315 13.1017 26.3641 13.0589C25.0305 14.5647 23.0942 16.1969 20.9989 16.2173C22.9992 12.2377 25.5156 8.60251 28.5275 5.30964C28.8288 4.98157 30.3668 4.13594 29.3614 3.88938C26.6304 6.34885 24.3679 9.24845 22.4832 12.3824C20.8648 15.0741 19.7872 18.1021 17.9045 20.5962C17.8818 19.4327 19.4961 17.285 19.5519 16.4027C19.5849 15.8831 19.0461 15.2025 18.9532 14.5668C18.7488 13.1628 19.108 11.2046 20.1711 10.2041C20.3198 10.8419 20.3466 11.7303 20.6232 12.307C20.7347 12.5393 20.9122 12.8042 21.1063 12.4496C21.4902 11.7446 21.4139 9.3055 21.6698 8.31927C21.9877 7.10279 24.3823 5.15274 25.4434 4.30099C28.2612 2.03307 31.6404 -0.210402 35.445 0.0157791Z" fill={color}/>
      <path d="M29.8717 25.8906C29.9915 27.3965 29.8655 28.831 28.6166 29.8478C28.4143 30.0128 27.4586 30.5773 27.2914 30.5773H11.293C12.6967 29.263 13.1612 27.8121 12.9444 25.8906H29.8717Z" fill={color}/>
      <path d="M5.51311 6.33075H0.145916C-0.246302 4.29308 0.00554301 0.806631 2.75107 0.631392C3.82864 0.562111 5.51105 1.95588 5.51105 2.9686V6.33075H5.51311Z" fill={color}/>
    </svg>
  ),
  Person: ({ color = '#252525' }) => (
    <svg width="20" height="21" viewBox="0 0 20 31" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19.8129 18.1936V18.8726C17.7149 20.118 16.2621 22.3767 14.4435 23.8814C13.9203 24.3148 13.3209 24.3574 12.9772 24.9818L6.96269 24.9938C6.64436 25.0057 6.66806 24.6253 6.44794 24.4956C4.55149 23.3679 3.43393 21.8086 1.84904 20.3124C1.45451 19.9405 0.0406383 19.0381 0 18.6167C0.247216 16.8868 0.78398 15.4725 2.51788 14.8856C3.20534 14.6536 4.31782 14.6314 4.85966 14.3687C5.32023 14.1452 5.96367 12.9715 6.47164 12.9271C7.16757 12.864 9.2469 15.092 9.82938 15.1517C10.5575 15.2251 12.5589 12.7036 13.4767 12.9612C13.8695 13.0721 14.5079 14.1281 14.9532 14.3653C15.5611 14.6894 16.6685 14.6553 17.422 14.9248C19.0306 15.4998 19.3083 16.7145 19.8095 18.1953L19.8129 18.1936Z" fill={color}/>
      <path d="M13.9367 30.5766H5.87676C5.64817 29.8823 5.50593 28.6403 5.96142 28.0312H13.8537C14.3075 28.6403 14.167 29.8823 13.9384 30.5766H13.9367Z" fill={color}/>
      <path d="M12.8066 1.35428C13.0284 1.49588 13.4246 1.37987 13.765 1.65965C14.7369 2.45807 14.3017 4.52576 14.4287 5.56643C14.4643 5.86328 14.7081 5.78481 14.8029 6.04241C15.0383 6.67364 14.8453 8.1067 14.3576 8.52979C14.0935 8.7601 13.7413 8.63386 13.6295 8.72427C13.5465 8.79081 13.3857 10.0072 13.2756 10.3194C12.6745 12.0118 11.2132 12.9125 9.84675 13.943L7.37459 12.0186C7.11891 11.6552 6.68544 9.13884 6.52288 8.89317C6.45346 8.7891 5.92855 8.76692 5.71689 8.60485C5.16658 8.18517 4.83978 6.73506 5.06329 6.08848C5.14287 5.85646 5.50015 5.87352 5.54587 5.69609C5.81849 4.63666 5.16658 3.50045 5.96919 2.26017C7.22051 0.320429 10.2481 -0.771423 12.2512 0.64116C12.5577 0.857825 12.6948 1.28262 12.8066 1.35257V1.35428Z" fill={color}/>
      <path d="M6.54883 27.529L6.88579 25.6643L12.8325 25.6523L13.266 27.529H6.54883Z" fill={color}/>
    </svg>
  ),
  Artefact: ({ color = '#252525' }) => (
    <svg width="21" height="21" viewBox="0 0 21 31" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16.0171 0C16.5588 1.10563 15.1581 1.43256 14.433 1.5039C13.3032 1.61386 5.79314 1.61386 5.23986 1.34043C4.7652 1.10563 4.61378 0.505261 4.66037 0H16.0171Z" fill={color}/>
      <path d="M17.7657 14.5586C17.8996 18.3183 16.8134 21.1329 14.8042 24.1704C14.4402 24.7173 13.9364 25.0651 13.5666 25.5822C13.0046 26.3698 13.5258 27.1872 12.1048 27.3595C11.4932 27.4338 8.17356 27.4279 7.85325 27.208C7.45721 25.5525 6.10605 24.5806 5.29652 23.2788C3.70366 20.7168 2.80968 17.6229 3.21735 14.5735L17.7686 14.5616L17.7657 14.5586Z" fill={color}/>
      <path d="M13.9791 2.67188C13.4549 4.27682 13.088 6.42864 13.4578 8.10789C13.7723 9.52857 16.9668 11.4694 17.1823 13.3715H3.78711C4.00842 11.1751 6.43702 10.224 7.20579 8.09303C7.91923 6.11657 7.19705 4.57404 6.6991 2.67188H13.9791Z" fill={color}/>
      <path d="M18.923 13.0763C18.2649 13.2368 18.4512 12.9693 18.259 12.7078C16.4944 10.2885 20.0994 6.97457 18.658 4.06486C18.0144 3.36641 16.6458 3.35155 16.3633 4.37099C15.9527 5.85408 16.7856 6.45742 14.5608 7.13507C13.8736 4.12728 16.2934 0.0465472 19.4413 2.29942C22.2951 4.34127 19.7121 10.3509 18.923 13.0793V13.0763Z" fill={color}/>
      <path d="M6.11363 7.13037C6.05539 7.21062 4.60521 6.14362 4.51203 5.94449C3.97622 4.79131 4.6751 2.48494 2.01645 4.06016C0.810889 5.99204 3.19872 9.51401 3.17543 11.1487C3.1696 11.5499 2.47655 13.1014 2.04266 13.3689C1.41367 11.2289 0.234315 8.89284 0.0362994 6.64888C-0.598515 -0.549605 7.31919 0.609524 6.11363 7.13037Z" fill={color}/>
      <path d="M15.1428 28.5303V30.3136C11.9949 30.8783 8.86161 30.3611 5.70792 30.3433L5.5332 28.5273H15.1428V28.5303Z" fill={color}/>
    </svg>
  ),
  Concept: ({ color = '#252525' }) => (
    <svg width="25" height="21" viewBox="0 0 25 31" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M16.1755 22.5637H13.5102V19.0303C16.9551 19.6579 15.814 14.0919 13.4236 15.8317C12.6257 16.4122 12.8656 17.4016 12.8473 18.263C12.8189 18.4851 12.0627 18.3859 12.036 18.0813C12.121 17.0247 12.026 15.4245 10.6101 15.4985C8.40797 15.6146 8.81442 19.7891 11.513 19.0303V22.5637H8.93102L8.70614 22.2861C8.66783 17.9282 4.78823 17.0061 5.18469 12.2192C5.98093 2.64526 20.9879 3.83485 19.6686 14.0633C19.2222 17.5193 15.8157 18.894 16.1755 22.5637Z" fill={color}/>
      <path d="M16.1746 23.2383C16.073 23.7515 16.4328 25.5636 15.9014 25.7386L8.83518 25.6881C8.59531 25.5199 8.52535 23.5176 8.92847 23.2383H16.1746Z" fill={color}/>
      <path d="M16.1746 26.4336C16.073 26.9468 16.4328 28.7589 15.9014 28.9339L8.83518 28.8834C8.59531 28.7152 8.52535 26.7129 8.92847 26.4336H16.1746Z" fill={color}/>
      <path d="M14.1764 29.6312C13.9116 30.9285 12.4774 31.3895 11.4279 30.6408C11.258 30.5196 10.68 29.8517 10.6816 29.7137C10.6883 29.3048 11.0731 29.6312 11.0948 29.6312H14.1764Z" fill={color}/>
      <path d="M11.5119 18.3585L9.99942 18.0775C9.29313 15.3214 12.0483 15.7437 11.5119 18.3585Z" fill={color}/>
      <path d="M13.5095 18.3588L13.6627 16.4524C14.8921 15.6464 15.2819 16.9269 14.9254 18.0222C14.6955 18.5018 13.9426 18.347 13.5078 18.3588H13.5095Z" fill={color}/>
      <path d="M12.8429 19.029V22.5625H12.1766C12.19 21.3762 11.8951 20.2203 12.0084 19.0273H12.8429V19.029Z" fill={color}/>
      <path d="M12.1777 0.0170862C12.371 -0.0502174 12.844 0.0911201 12.844 0.269474V3.29813L12.5925 3.54884L12.1777 3.29813V0.0170862Z" fill={color}/>
      <path d="M0.0169155 12.3008H3.26518L3.51338 12.7197L3.26518 12.9738H0.266782C0.0902097 12.9738 -0.0497157 12.496 0.0169155 12.3008Z" fill={color}/>
      <path d="M24.8368 12.9738H21.7551C21.5785 12.9738 21.4386 12.496 21.5052 12.3008H24.7535L25 12.5532L24.8368 12.9738Z" fill={color}/>
      <path d="M20.4318 17.0144C20.675 16.9488 22.5907 18.0879 22.9571 18.3252C23.6268 18.7593 23.2803 19.1648 22.6656 18.9595C22.4407 18.8838 20.2086 17.5747 20.1753 17.4317C20.127 17.282 20.3302 17.0414 20.4318 17.0144Z" fill={color}/>
      <path d="M23.3386 6.24294C23.6351 6.60638 21.308 7.87673 21.0115 8.01302C20.6767 8.16782 20.4651 8.44208 20.1753 8.00629C20.1086 7.68155 22.3691 6.36745 22.7539 6.22443C23.0287 6.1218 23.0654 6.19246 23.3369 6.24294H23.3386Z" fill={color}/>
      <path d="M4.67625 7.59704C4.75954 7.85784 4.60962 8.32392 4.28312 8.24989C4.15153 8.2196 2.13927 7.03842 1.95437 6.89709C1.50627 6.55552 1.59289 6.02046 2.12761 6.21227C2.94051 6.50336 3.79005 7.37662 4.67625 7.59873V7.59704Z" fill={color}/>
      <path d="M6.66252 1.71992C6.78746 1.79227 7.95183 4.01497 8.04345 4.28082C8.21503 4.77886 7.76194 4.92693 7.4621 4.52143C6.92405 3.79623 6.54592 2.71265 6.01953 1.95043C6.15613 1.73674 6.4443 1.59204 6.66419 1.71992H6.66252Z" fill={color}/>
      <path d="M18.8403 1.70137C19.0152 1.88141 17.7226 4.20506 17.4844 4.4524C17.2612 4.6846 17.2495 4.80575 16.843 4.72835C16.6698 4.55336 17.8825 2.31552 18.099 2.04462C18.3156 1.77373 18.4572 1.64248 18.8403 1.70137Z" fill={color}/>
      <path d="M4.6821 17.0126C4.75873 17.4231 4.64046 17.4349 4.40891 17.6603C4.14739 17.9161 1.88359 19.2285 1.68537 19.03C1.60874 18.6194 1.72701 18.6076 1.95855 18.3822C2.22008 18.1264 4.48387 16.814 4.6821 17.0126Z" fill={color}/>
    </svg>
  ),
}

const ArrowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 82 89" fill="none">
    <path d="M6 38.1836C2.68629 38.1836 2.89694e-07 40.8699 0 44.1836C-2.89694e-07 47.4973 2.68629 50.1836 6 50.1836L6 44.1836L6 38.1836ZM80.2426 48.4262C82.5858 46.0831 82.5858 42.2841 80.2426 39.941L42.0589 1.75719C39.7157 -0.585957 35.9167 -0.585958 33.5736 1.75719C31.2305 4.10034 31.2305 7.89932 33.5736 10.2425L67.5147 44.1836L33.5736 78.1247C31.2304 80.4679 31.2304 84.2669 33.5736 86.61C35.9167 88.9532 39.7157 88.9532 42.0589 86.61L80.2426 48.4262ZM6 44.1836L6 50.1836L76 50.1836L76 44.1836L76 38.1836L6 38.1836L6 44.1836Z" fill="#ECECEC"/>
  </svg>
)

const EMPTY_PUCK = () => ({
  title: '', datePrecision: 'Precise year', year: '', yearStart: '', yearEnd: '', nodeType: 'Event'
})

function PuckCard({ num, puck, onChange }) {
  const { title, datePrecision, year, yearStart, yearEnd, nodeType } = puck
  const set = (field, val) => onChange({ ...puck, [field]: val })

  return (
    <div className={styles.puckCard}>
      <div className={styles.puckHeader}>
        <span className={styles.puckTitle}>Puck {num}</span>
      </div>
      <div className={styles.puckDivider} />

      <div className={styles.puckFieldLabel}>Title</div>
      <input
        className={styles.puckInput}
        placeholder="e.g. Steam engine"
        value={title}
        onChange={e => set('title', e.target.value)}
      />

      <div className={styles.puckFieldLabel}>Date precision</div>
      <div className={styles.segmentedControl}>
        {DATE_PRECISION.map(opt => (
          <button
            key={opt}
            className={`${styles.segmentBtn} ${datePrecision === opt ? styles.segmentActive : ''}`}
            onClick={() => set('datePrecision', opt)}
          >
            {opt}
          </button>
        ))}
      </div>

      {datePrecision === 'Precise year' && (
        <>
          <div className={styles.puckFieldLabel}>Year</div>
          <input
            className={styles.puckInput}
            placeholder="1764"
            value={year}
            onChange={e => set('year', e.target.value)}
          />
        </>
      )}

      {datePrecision === 'Span' && (
        <>
          <div className={styles.puckFieldLabel}>From — to</div>
          <div className={styles.spanRow}>
            <input
              className={styles.puckInputHalf}
              placeholder="1760"
              value={yearStart}
              onChange={e => set('yearStart', e.target.value)}
            />
            <span className={styles.spanDash}>—</span>
            <input
              className={styles.puckInputHalf}
              placeholder="1840"
              value={yearEnd}
              onChange={e => set('yearEnd', e.target.value)}
            />
          </div>
        </>
      )}

      {datePrecision === 'Process' && (
        <>
          <div className={styles.puckFieldLabel}>Approximate era</div>
          <input
            className={styles.puckInput}
            placeholder="e.g. 1760s–1800s"
            value={year}
            onChange={e => set('year', e.target.value)}
          />
        </>
      )}

      <div className={styles.puckFieldLabel}>Type of node</div>
      <div className={styles.nodeTypeRow}>
        {NODE_TYPES.map(type => {
          const isActive = nodeType === type
          const Icon = NODE_ICONS[type]
          return (
            <button
              key={type}
              className={`${styles.nodeTypeBtn} ${isActive ? styles.nodeTypeActive : ''}`}
              onClick={() => set('nodeType', type)}
            >
              <span className={styles.nodeIcon}>
                <Icon color={isActive ? '#ECECEC' : '#252525'} />
              </span>
              <span className={styles.nodeLabel}>{type}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default function NewSession() {
  const navigate = useNavigate()
  const [step, setStep] = useState(0)
  const [topics, setTopics] = useState(DEFAULT_TOPICS)
  const [selectedTopic, setSelectedTopic] = useState('')
  const [selectOpen, setSelectOpen] = useState(false)
  const [showNewTopic, setShowNewTopic] = useState(false)
  const [newTopicValue, setNewTopicValue] = useState('')
  const [workMode, setWorkMode] = useState('same')
  const [groups, setGroups] = useState(2)
  const [sessionDate, setSessionDate] = useState(today)
  const [puckData, setPuckData] = useState(Array.from({ length: 5 }, EMPTY_PUCK))
  const [scanning, setScanning] = useState(false)
  const [scanError, setScanError] = useState(null)
  const [showCameraModal, setShowCameraModal] = useState(false)

  const updatePuck = (i, data) => {
    setPuckData(prev => {
      const next = [...prev]
      next[i] = data
      return next
    })
  }

  const handleTopicSelect = (val) => {
    if (val === '__new') {
      setShowNewTopic(true)
      setSelectedTopic('')
    } else {
      setSelectedTopic(val)
      setShowNewTopic(false)
    }
    setSelectOpen(false)
  }

  const handleAddTopic = () => {
    if (newTopicValue.trim()) {
      setTopics([...topics, newTopicValue.trim()])
      setSelectedTopic(newTopicValue.trim())
      setNewTopicValue('')
      setShowNewTopic(false)
    }
  }

  const handleScan = async () => {
    setScanning(true)
    setScanError(null)
    try {
      const response = await fetch('http://127.0.0.1:5001/scan')
      if (!response.ok) throw new Error('Scan failed')
      const scanData = await response.json()
      const mergedNodes = scanData.pucks.map(scannedPuck => {
        const puckIndex = scannedPuck.puck_id - 1
        const userPuck = puckData[puckIndex] || {}
        return {
          puck_id: scannedPuck.puck_id,
          title: userPuck.title || `Puck ${scannedPuck.puck_id}`,
          nodeType: userPuck.nodeType || 'Event',
          datePrecision: userPuck.datePrecision || 'Precise year',
          year: userPuck.year || '',
          yearStart: userPuck.yearStart || '',
          yearEnd: userPuck.yearEnd || '',
          grid_position: scannedPuck.grid_position,
          row_label: scannedPuck.row_label,
          row_color: scannedPuck.row_color,
          timeline_order: scannedPuck.timeline_order,
          impact_categories: scannedPuck.impact_categories,
          confidence: scannedPuck.confidence,
        }
      })
      navigate('/session/map', {
        state: {
          nodes: mergedNodes,
          topic: selectedTopic,
          sessionDate,
          workMode,
        }
      })
    } catch (err) {
      setScanError('Could not connect to the scanner. Make sure the scan server is running.')
      setScanning(false)
    }
  }

  const pageTitle = step === 0
    ? "Let's start a new session."
    : step === 1
    ? "Assign what each puck will represent."
    : "Time to connect physically!"

  return (
    <div className={styles.page}>
      <Nav variant="app" />
      <div className={styles.container}>

        <h1 className={styles.title}>{pageTitle}</h1>

        {step < 2 && (
          <div className={styles.progress}>
            <div className={styles.progressTrack}>
              {STEPS.map((s, i) => (
                <div
                  key={s.num}
                  className={`${styles.progressStep} ${i === step ? styles.active : ''} ${i < step ? styles.done : ''}`}
                >
                  <div className={styles.dot}>{i < step ? '✓' : s.num}</div>
                  <span className={styles.stepLabel}>{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {step === 0 && (
          <div className={styles.card}>
            <div className={styles.field}>
              <label className={styles.fieldLabel}>Which topic is this session part of?</label>
              <div className={styles.customSelect} onClick={() => setSelectOpen(!selectOpen)}>
                <span className={selectedTopic ? styles.selectValue : styles.selectPlaceholder}>
                  {selectedTopic || 'Select'}
                </span>
                <span className={`${styles.triangle} ${selectOpen ? styles.triangleUp : ''}`}>▼</span>
              </div>
              {selectOpen && (
                <div className={styles.dropdown}>
                  {topics.map(t => (
                    <div
                      key={t}
                      className={`${styles.dropdownItem} ${selectedTopic === t ? styles.dropdownItemSelected : ''}`}
                      onClick={() => handleTopicSelect(t)}
                    >
                      {t}
                    </div>
                  ))}
                  <div className={`${styles.dropdownItem} ${styles.dropdownNew}`} onClick={() => handleTopicSelect('__new')}>
                    + Create new topic…
                  </div>
                </div>
              )}
            </div>

            {showNewTopic && (
              <div className={styles.newTopicBox}>
                <input
                  className={styles.newTopicInput}
                  type="text"
                  placeholder="e.g. Cold War"
                  value={newTopicValue}
                  onChange={e => setNewTopicValue(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && handleAddTopic()}
                  autoFocus
                />
                <button className={styles.addTopicBtn} onClick={handleAddTopic}>Add topic</button>
              </div>
            )}

            <div className={styles.field}>
              <label className={styles.fieldLabel}>How do you want students to work?</label>
              <div className={styles.modeRow}>
                <div
                  className={`${styles.modeCard} ${workMode === 'same' ? styles.modeSelected : ''}`}
                  onClick={() => setWorkMode('same')}
                >
                  <div className={styles.modeTitle}>Same micro-system</div>
                  <div className={styles.modeDesc}>Everyone works on the same 5 nodes together.</div>
                </div>
                <div
                  className={`${styles.modeCard} ${workMode === 'different' ? styles.modeSelected : ''}`}
                  onClick={() => setWorkMode('different')}
                >
                  <div className={styles.modeTitle}>Different micro-systems</div>
                  <div className={styles.modeDesc}>Each group explores a different set of nodes.</div>
                </div>
              </div>
            </div>

            {workMode === 'different' && (
              <div className={styles.field}>
                <label className={styles.fieldLabel}>How many groups?</label>
                <div className={styles.groupsRow}>
                  <button className={styles.groupBtn} onClick={() => setGroups(Math.max(2, groups - 1))}>−</button>
                  <span className={styles.groupNum}>{groups}</span>
                  <button className={styles.groupBtn} onClick={() => setGroups(groups + 1)}>+</button>
                  <span className={styles.groupDesc}>groups, each with their own micro-system</span>
                </div>
                <div className={styles.groupHint}>Each group will work on 5 nodes that feed into the shared class map</div>
              </div>
            )}

            <div className={styles.field}>
              <label className={styles.fieldLabel}>Session date</label>
              <input
                className={styles.dateInput}
                type="date"
                value={sessionDate}
                onChange={e => setSessionDate(e.target.value)}
              />
            </div>

            <div className={styles.nextRow}>
              <button className={styles.nextBtn} onClick={() => setStep(1)}>
                Next — choose nodes
                <div className={styles.arrowCircle}><ArrowIcon /></div>
              </button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div>
            <div className={styles.pucksGrid}>
              {puckData.map((puck, i) => (
                <PuckCard
                  key={i}
                  num={i + 1}
                  puck={puck}
                  onChange={(data) => updatePuck(i, data)}
                />
              ))}
            </div>
            <div className={styles.btnRow}>
              <button className={styles.backBtn} onClick={() => setStep(0)}>← Back</button>
              <div className={styles.nextRow}>
                <button className={styles.nextBtn} onClick={() => setStep(2)}>
                  Done — ready to connect physically
                  <div className={styles.arrowCircle}><ArrowIcon /></div>
                </button>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className={styles.connectPage}>
            <div className={styles.puckDisplayGrid}>
              {puckData.map((puck, i) => {
                const Icon = NODE_ICONS[puck.nodeType]
                return (
                  <div key={i} className={styles.puckDisplay}>
                    <div className={styles.puckDisplayNum}>{i + 1}</div>
                    <div className={styles.puckDisplayDivider} />
                    {(puck.year || puck.yearStart) ? (
                      <div className={styles.puckDisplayYear}>
                        {puck.datePrecision === 'Span'
                          ? `${puck.yearStart} — ${puck.yearEnd}`
                          : puck.year}
                      </div>
                    ) : (
                      <div className={styles.puckDisplayYear}>—</div>
                    )}
                    {puck.title && (
                      <div className={styles.puckDisplayTitle}>{puck.title}</div>
                    )}
                    <div className={styles.puckDisplayIcon}>
                      <Icon color="#E7E7E7" />
                    </div>
                  </div>
                )
              })}
            </div>

            <div className={styles.connectDivider} />

            <div className={styles.stepsRow}>
              <div className={styles.stepBlock}>
                <div className={styles.stepTag}>STEP 1</div>
                <div className={styles.stepHeading}>Place your pucks on the board.</div>
                <div className={styles.stepDesc}>Position each puck based on when it happened (left to right) and what kind of phenomenon it is — use the rows on the board to guide you.</div>
              </div>
              <div className={styles.stepBlock}>
                <div className={styles.stepTag}>STEP 2</div>
                <div className={styles.stepHeading}>Add the impact segments.</div>
                <div className={styles.stepDesc}>Think about the different types of impact each node had — social, economic, environmental and so on. Clip the matching coloured segments onto each puck.</div>
              </div>
              <div className={styles.stepBlock}>
                <div className={styles.stepTag}>STEP 3</div>
                <div className={styles.stepHeading}>Connect the nodes.</div>
                <div className={styles.stepDesc}>Use the connectors to link pucks that influenced each other. Think about the kind of connection you're making since this will be discussed later in class.</div>
              </div>
            </div>

            {scanError && (
              <div className={styles.scanError}>{scanError}</div>
            )}

            <div className={styles.btnRow}>
              <button className={styles.backBtn} onClick={() => setStep(1)}>← Back</button>
              <div className={styles.nextRow}>
                <button
                  className={styles.nextBtn}
                  onClick={() => setShowCameraModal(true)}
                  disabled={scanning}
                >
                  Scan board
                  <div className={styles.arrowCircle}><ArrowIcon /></div>
                </button>
              </div>
            </div>
          </div>
        )}

        {showCameraModal && (
          <div className={styles.modalOverlay}>
            <div className={styles.modalBox}>
              <h2 className={styles.modalTitle}>Position your board.</h2>
              <p className={styles.modalDesc}>Make sure the board sits inside the green rectangle, then scan.</p>
              <img
                src="http://127.0.0.1:5001/video_feed"
                alt="Camera feed"
                className={styles.cameraFeed}
              />
              {scanError && <div className={styles.scanError}>{scanError}</div>}
              <div className={styles.modalBtns}>
                <button
                  className={styles.backBtn}
                  onClick={() => setShowCameraModal(false)}
                >
                  Cancel
                </button>
                <button
                  className={styles.nextBtn}
                  onClick={() => {
                    setShowCameraModal(false)
                    handleScan()
                  }}
                  disabled={scanning}
                >
                  {scanning ? 'Scanning…' : 'Ready? Scan now!'}
                  <div className={styles.arrowCircle}><ArrowIcon /></div>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}