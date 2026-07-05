import { useState, useRef, useEffect, useCallback } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import styles from './ClassMap.module.css'

const IMPACT_CATEGORIES = [
  { id: 'social',        label: 'Social',        color: '#F55892' },
  { id: 'technological', label: 'Technological',  color: '#0D76FF' },
  { id: 'economical',    label: 'Economical',     color: '#F9B429' },
  { id: 'environmental', label: 'Environmental',  color: '#3FC672' },
  { id: 'political',     label: 'Political',      color: '#F24822' },
  { id: 'cultural',      label: 'Cultural',       color: '#AD6FF3' },
]

const NODE_TYPES = [
  { id: 'Event',    label: 'Events',    icon: '📜' },
  { id: 'Person',   label: 'People',    icon: '👤' },
  { id: 'Concept',  label: 'Ideas',     icon: '💡' },
  { id: 'Artefact', label: 'Artefacts', icon: '🏺' },
]

const CAT_MAP = Object.fromEntries(IMPACT_CATEGORIES.map(c => [c.id, c]))
const TOP_OFFSET = 40
const OUTER_RADIUS = 55
const MAX_SCALE = 3

const CONNECTION_TYPES = [
  'Caused', 'Triggered', 'Contributed to', 'Was a response to', 'Enabled', 'Influenced'
]

function getSegmentSlots(categoryId) {
  return IMPACT_CATEGORIES.filter(c => c.id !== categoryId).map(c => c.id)
}

function segmentPath(cx, cy, slotIndex, outerR, innerR, totalSlots) {
  const slotAngle = (2 * Math.PI) / totalSlots
  const startAngle = slotIndex * slotAngle - Math.PI / 2
  const endAngle = startAngle + slotAngle
  const x1 = cx + outerR * Math.cos(startAngle)
  const y1 = cy + outerR * Math.sin(startAngle)
  const x2 = cx + outerR * Math.cos(endAngle)
  const y2 = cy + outerR * Math.sin(endAngle)
  const ix1 = cx + innerR * Math.cos(startAngle)
  const iy1 = cy + innerR * Math.sin(startAngle)
  const ix2 = cx + innerR * Math.cos(endAngle)
  const iy2 = cy + innerR * Math.sin(endAngle)
  return `M ${ix1} ${iy1} L ${x1} ${y1} A ${outerR} ${outerR} 0 0 1 ${x2} ${y2} L ${ix2} ${iy2} A ${innerR} ${innerR} 0 0 0 ${ix1} ${iy1} Z`
}

function segmentMidAngle(slotIndex, totalSlots) {
  const slotAngle = (2 * Math.PI) / totalSlots
  return slotIndex * slotAngle - Math.PI / 2 + slotAngle / 2
}

const MOCK_SESSIONS = [
  {
    id: 's1',
    nodes: [
      { id: 'n1',  title: 'James Watt',        year: 1736, categoryId: 'technological', segments: ['economical', 'social', 'environmental'],    nodeType: 'Person' },
      { id: 'n2',  title: 'Steam Engine',      year: 1765, categoryId: 'technological', segments: ['economical', 'social', 'environmental'],    nodeType: 'Artefact' },
      { id: 'n3',  title: 'Trade Unions',      year: 1799, categoryId: 'social',        segments: ['political', 'economical', 'cultural'],      nodeType: 'Concept' },
      { id: 'n4',  title: 'Urbanisation',      year: 1780, categoryId: 'social',        segments: ['environmental', 'economical', 'political'],  nodeType: 'Concept' },
      { id: 'n5',  title: 'Luddite Riots',     year: 1811, categoryId: 'political',     segments: ['social', 'economical', 'cultural'],          nodeType: 'Event' },
    ],
    connections: [
      { fromId: 'n1', toId: 'n2' }, { fromId: 'n2', toId: 'n3' },
      { fromId: 'n2', toId: 'n4' }, { fromId: 'n4', toId: 'n5' },
    ]
  },
  {
    id: 's2',
    nodes: [
      { id: 'n6',  title: 'Spinning Jenny',  year: 1764, categoryId: 'technological', segments: ['economical', 'social'],                      nodeType: 'Artefact' },
      { id: 'n7',  title: 'Child Labour',    year: 1750, categoryId: 'social',        segments: ['political', 'economical', 'environmental'],   nodeType: 'Concept' },
      { id: 'n8',  title: 'Coal Mining',     year: 1740, categoryId: 'environmental', segments: ['economical', 'technological', 'social'],      nodeType: 'Event' },
      { id: 'n9',  title: 'Factory Act',     year: 1833, categoryId: 'political',     segments: ['social', 'economical'],                      nodeType: 'Event' },
      { id: 'n10', title: 'Iron Production', year: 1760, categoryId: 'technological', segments: ['economical', 'environmental'],                nodeType: 'Event' },
    ],
    connections: [
      { fromId: 'n7', toId: 'n6' }, { fromId: 'n8', toId: 'n10' },
      { fromId: 'n9', toId: 'n7' }, { fromId: 'n6', toId: 'n10' },
    ]
  },
  {
    id: 's3',
    nodes: [
      { id: 'n11', title: 'Enclosure Acts',  year: 1750, categoryId: 'political',     segments: ['social', 'environmental', 'economical'],     nodeType: 'Event' },
      { id: 'n12', title: 'Migration',       year: 1760, categoryId: 'social',        segments: ['economical', 'environmental'],                nodeType: 'Concept' },
      { id: 'n13', title: 'Canal Network',   year: 1770, categoryId: 'technological', segments: ['economical', 'environmental'],                nodeType: 'Artefact' },
      { id: 'n14', title: 'Bank of England', year: 1694, categoryId: 'economical',    segments: ['political', 'social'],                       nodeType: 'Artefact' },
      { id: 'n15', title: 'Corn Laws',       year: 1815, categoryId: 'political',     segments: ['economical', 'social', 'environmental'],      nodeType: 'Event' },
    ],
    connections: [
      { fromId: 'n11', toId: 'n12' }, { fromId: 'n12', toId: 'n13' },
      { fromId: 'n14', toId: 'n11' }, { fromId: 'n13', toId: 'n15' },
    ]
  },
  {
    id: 's4',
    nodes: [
      { id: 'n16', title: 'Newspaper Press',  year: 1702, categoryId: 'cultural',      segments: ['political', 'social'],                      nodeType: 'Artefact' },
      { id: 'n17', title: 'Methodist Church', year: 1739, categoryId: 'cultural',      segments: ['social', 'political'],                      nodeType: 'Concept' },
      { id: 'n18', title: 'Royal Society',    year: 1660, categoryId: 'technological', segments: ['cultural', 'economical'],                   nodeType: 'Artefact' },
      { id: 'n19', title: 'Public Schools',   year: 1780, categoryId: 'social',        segments: ['cultural', 'political'],                    nodeType: 'Concept' },
      { id: 'n20', title: 'Enlightenment',    year: 1715, categoryId: 'cultural',      segments: ['political', 'technological', 'social'],     nodeType: 'Concept' },
    ],
    connections: [
      { fromId: 'n18', toId: 'n20' }, { fromId: 'n20', toId: 'n16' },
      { fromId: 'n16', toId: 'n17' }, { fromId: 'n20', toId: 'n19' },
    ]
  },
]

const ALL_YEARS = MOCK_SESSIONS.flatMap(s => s.nodes.map(n => n.year))
const MIN_YEAR = Math.min(...ALL_YEARS) - 10
const MAX_YEAR = Math.max(...ALL_YEARS) + 10
const YEAR_SPAN = MAX_YEAR - MIN_YEAR

function NotePopup({ activeNote, onClose, savedNotes, onSave, annotating }) {
  const [text, setText] = useState(savedNotes[activeNote.key] || '')
  const saved = savedNotes[activeNote.key]
  return (
    <div
      style={{
        position: 'absolute', left: activeNote.x + 40, top: activeNote.y - 20,
        width: 230, background: '#8D8D8D', borderRadius: '0 36px 36px 36px',
        padding: '16px 18px', zIndex: 30, pointerEvents: 'auto',
      }}
      onMouseDown={e => e.stopPropagation()}
      onClick={e => e.stopPropagation()}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <div style={{ width: 16, height: 16, borderRadius: '50%', background: activeNote.color, border: '1.5px solid white', flexShrink: 0 }} />
        <div style={{ fontSize: 14, fontWeight: 700, color: 'white', fontFamily: 'var(--font)', lineHeight: 1.2 }}>{activeNote.title}</div>
      </div>
      <div style={{ height: 1, background: 'rgba(255,255,255,0.3)', marginBottom: 10 }} />
      {saved && !annotating && (
        <div style={{ fontSize: 12, color: 'white', fontFamily: 'var(--font)', lineHeight: 1.5 }}>{saved}</div>
      )}
      {!saved && !annotating && (
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontFamily: 'var(--font)', fontStyle: 'italic' }}>No note added.</div>
      )}
      {annotating && (
        <div style={{ display: 'flex', alignItems: 'center', background: '#D9D9D9', borderRadius: 12, padding: '8px 10px', gap: 6 }}>
          <input
            style={{ flex: 1, minWidth: 0, background: 'transparent', border: 'none', outline: 'none', fontSize: 12, fontFamily: 'var(--font)', color: '#252525' }}
            placeholder="Add note"
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={e => { e.stopPropagation(); if (e.key === 'Enter') { onSave(activeNote.key, text); onClose() } }}
            onMouseDown={e => e.stopPropagation()}
            autoFocus
          />
          <div
            style={{ width: 26, height: 26, minWidth: 26, borderRadius: '50%', background: '#ECECEC', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}
            onClick={() => { onSave(activeNote.key, text); onClose() }}
          >
            <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
              <path d="M7 12V2M2 7l5-5 5 5" stroke="#2C6DFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        </div>
      )}
    </div>
  )
}

export default function ClassMap() {
  const navigate = useNavigate()
  const location = useLocation()
  const canvasRef = useRef(null)
  const searchInputRef = useRef(null)

  const [sessions, setSessions] = useState(MOCK_SESSIONS)
  const [extraConnections, setExtraConnections] = useState([])
  const [scale, setScale] = useState(1)
  const [panX, setPanX] = useState(0)
  const [isPanning, setIsPanning] = useState(false)
  const [panStart, setPanStart] = useState(null)
  const [newSessionId, setNewSessionId] = useState(null)
  const [glowOpacity, setGlowOpacity] = useState(0)
  const [canvasW, setCanvasW] = useState(1000)
  const [canvasH, setCanvasH] = useState(700)
  const [menuOpen, setMenuOpen] = useState(false)
  const [annotating, setAnnotating] = useState(false)
  const [connectionStart, setConnectionStart] = useState(null)
  const [showConnectionPicker, setShowConnectionPicker] = useState(null)
  const [savedNotes, setSavedNotes] = useState({})
  const [activePopup, setActivePopup] = useState(null)
  const [filterOpen, setFilterOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategories, setActiveCategories] = useState([])
  const [activeNodeTypes, setActiveNodeTypes] = useState([])
  const [searchHighlight, setSearchHighlight] = useState(null)

  useEffect(() => {
    const update = () => {
      if (canvasRef.current) {
        setCanvasW(canvasRef.current.clientWidth)
        setCanvasH(canvasRef.current.clientHeight)
      }
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  useEffect(() => {
    if (location.state?.newSession) {
      const s = location.state.newSession
      setSessions(prev => [...prev, s])
      setNewSessionId(s.id)
      setGlowOpacity(1)
      const timeout = setTimeout(() => {
        let op = 1
        const iv = setInterval(() => {
          op -= 0.033
          setGlowOpacity(Math.max(0, op))
          if (op <= 0) { clearInterval(iv); setNewSessionId(null) }
        }, 50)
      }, 5000)
      return () => clearTimeout(timeout)
    }
  }, [])

  const handleWheel = useCallback((e) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? 0.97 : 1.03
    setScale(prev => Math.max(0.5, Math.min(MAX_SCALE, prev * delta)))
  }, [])

  useEffect(() => {
    const el = canvasRef.current
    if (el) el.addEventListener('wheel', handleWheel, { passive: false })
    return () => { if (el) el.removeEventListener('wheel', handleWheel) }
  }, [handleWheel])

  const handleMouseDown = (e) => {
    // Don't start panning if clicking inside the search input
    if (searchInputRef.current?.contains(e.target)) return
    if (e.button !== 0) return
    setIsPanning(true)
    setPanStart({ x: e.clientX - panX })
  }

  const handleMouseMove = useCallback((e) => {
    if (!isPanning || !panStart) return
    const newPanX = e.clientX - panStart.x
    const minPan = -(canvasW * scale - canvasW)
    setPanX(Math.min(0, Math.max(minPan, newPanX)))
  }, [isPanning, panStart, canvasW, scale])

  const handleMouseUp = () => { setIsPanning(false); setPanStart(null) }

  const yearToScreen = (year) => panX + ((year - MIN_YEAR) / YEAR_SPAN) * canvasW * scale
  const screenToYear = (screenX) => MIN_YEAR + ((screenX - panX) / (canvasW * scale)) * YEAR_SPAN

  const rowH = canvasH / IMPACT_CATEGORIES.length
  const getScreenY = (categoryId) => {
    const idx = IMPACT_CATEGORIES.findIndex(c => c.id === categoryId)
    return TOP_OFFSET + idx * rowH + rowH / 2
  }

  const maxNodeR = rowH * 0.42
  const detailProgress = Math.max(0, Math.min(1, (scale - 0.9) / 0.9))
  const dotR = Math.min(7 * scale, 10)
  const fullR = Math.min(OUTER_RADIUS * scale, maxNodeR)
  const nodeR = dotR + (fullR - dotR) * detailProgress
  const innerR = nodeR * 0.6
  const showArrows = detailProgress > 0.5

  const allNodes = sessions.flatMap(s => s.nodes)
  const allConnections = [
    ...sessions.flatMap(s => s.connections.map(c => ({ ...c, id: `${s.id}-${c.fromId}-${c.toId}` }))),
    ...extraConnections
  ]

  const nodeMatchesFilters = (node) => {
    if (activeCategories.length > 0) {
      const nodeCategories = [node.categoryId, ...node.segments]
      if (!activeCategories.every(cat => nodeCategories.includes(cat))) return false
    }
    if (activeNodeTypes.length > 0) {
      if (!activeNodeTypes.includes(node.nodeType)) return false
    }
    return true
  }

  const visibleNodes = allNodes.filter(nodeMatchesFilters)
  const visibleNodeIds = new Set(visibleNodes.map(n => n.id))

  const rawPos = {}
  allNodes.forEach(n => {
    rawPos[n.id] = { x: yearToScreen(n.year), y: getScreenY(n.categoryId) }
  })

  const nodeScreenPos = { ...rawPos }
  const minGap = nodeR * 2.2
  const byRow = {}
  allNodes.forEach(n => {
    if (!byRow[n.categoryId]) byRow[n.categoryId] = []
    byRow[n.categoryId].push({ id: n.id, x: rawPos[n.id].x })
  })
  Object.values(byRow).forEach(rowNodes => {
    rowNodes.sort((a, b) => a.x - b.x)
    for (let pass = 0; pass < 30; pass++) {
      let moved = false
      for (let i = 1; i < rowNodes.length; i++) {
        const prev = rowNodes[i - 1]; const curr = rowNodes[i]
        if (curr.x - prev.x < minGap) {
          const push = (minGap - (curr.x - prev.x)) / 2
          prev.x -= push; curr.x += push; moved = true
        }
      }
      if (!moved) break
    }
    rowNodes.forEach(n => { nodeScreenPos[n.id] = { ...nodeScreenPos[n.id], x: n.x } })
  })

  const visibleStartYear = screenToYear(0)
  const visibleEndYear = screenToYear(canvasW)
  const visibleSpan = visibleEndYear - visibleStartYear
  let tickInterval = 50
  if (visibleSpan < 5) tickInterval = 1
  else if (visibleSpan < 15) tickInterval = 2
  else if (visibleSpan < 30) tickInterval = 5
  else if (visibleSpan < 80) tickInterval = 10
  else if (visibleSpan < 200) tickInterval = 25
  const labelEvery = tickInterval * (visibleSpan < 50 ? 5 : visibleSpan < 150 ? 2 : 1)
  const tickStart = Math.floor(visibleStartYear / tickInterval) * tickInterval
  const tickEnd = Math.ceil(visibleEndYear / tickInterval) * tickInterval
  const timelineTicks = []
  for (let y = tickStart; y <= tickEnd; y += tickInterval) {
    timelineTicks.push({ year: y, x: yearToScreen(y), isLabel: y % labelEvery === 0 })
  }

  const smoothPanTo = (targetScreenX) => {
    const targetPanX = canvasW / 2 - (targetScreenX - panX)
    const startPanX = panX
    const minPan = -(canvasW * scale - canvasW)
    const clampedTarget = Math.min(0, Math.max(minPan, targetPanX))
    const duration = 600
    const start = performance.now()
    const animate = (now) => {
      const t = Math.min((now - start) / duration, 1)
      const ease = t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
      setPanX(startPanX + (clampedTarget - startPanX) * ease)
      if (t < 1) requestAnimationFrame(animate)
    }
    requestAnimationFrame(animate)
  }

  const handleSearchSubmit = () => {
    if (!searchQuery.trim()) return
    const match = allNodes.find(n => n.title.toLowerCase().includes(searchQuery.toLowerCase()))
    if (match) {
      setSearchHighlight(match.id)
      smoothPanTo(yearToScreen(match.year))
      setTimeout(() => setSearchHighlight(null), 4000)
    }
  }

  const toggleCategory = (id) => setActiveCategories(prev => prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id])
  const toggleNodeType = (id) => setActiveNodeTypes(prev => prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id])
  const clearAll = () => { setActiveCategories([]); setActiveNodeTypes([]) }
  const hasFilters = activeCategories.length > 0 || activeNodeTypes.length > 0

  const handleNodeClick = (node, x, y, e) => {
    e.stopPropagation()
    if (annotating && connectionStart) {
      if (connectionStart.id !== node.id) {
        setShowConnectionPicker({ fromId: connectionStart.id, toId: node.id, x, y })
        setConnectionStart(null)
      }
      return
    }
    if (annotating && !connectionStart) { setConnectionStart({ id: node.id }) }
    const key = `node-${node.id}`
    if (annotating || savedNotes[key]) {
      setActivePopup({ key, x, y, title: node.title, color: CAT_MAP[node.categoryId]?.color })
    }
  }

  const handleSegmentClick = (node, slotIndex, segId, x, y, e) => {
    e.stopPropagation()
    if (annotating && connectionStart) return
    const key = `seg-${node.id}-${slotIndex}`
    const cat = CAT_MAP[segId]
    if (annotating || savedNotes[key]) {
      setActivePopup({ key, x, y, title: `${node.title} · ${cat?.label}`, color: cat?.color })
    }
  }

  const handleConnectionClick = (connId, mx, my, connType, e) => {
    e.stopPropagation()
    if (annotating && connectionStart) return
    const key = `conn-${connId}`
    if (annotating || savedNotes[key]) {
      setActivePopup({ key, x: mx, y: my, title: connType || 'Connection', color: '#252525' })
    }
  }

  const handleAddConnectionType = (type) => {
    if (!showConnectionPicker) return
    setExtraConnections(prev => [...prev, {
      id: `extra-${Date.now()}`,
      fromId: showConnectionPicker.fromId,
      toId: showConnectionPicker.toId,
      type,
    }])
    setShowConnectionPicker(null)
  }

  const handlePageClick = () => {
    setActivePopup(null)
    setMenuOpen(false)
    setFilterOpen(false)
    if (document.activeElement !== searchInputRef.current) {
      setSearchOpen(false)
      setSearchQuery('')
      setSearchHighlight(null)
    }
    if (annotating) setConnectionStart(null)
  }

  return (
    <div className={styles.page} onClick={handlePageClick}>

      <div className={styles.topBar}>
        <div className={styles.topLeft}>

          {/* Menu button */}
          <button
            className={styles.menuTrigger}
            onMouseDown={e => e.stopPropagation()}
            onClick={e => { e.stopPropagation(); setMenuOpen(prev => !prev) }}
          >
            <svg width="22" height="16" viewBox="0 0 22 16" fill="none">
              <path d="M0 1h22M0 8h22M0 15h22" stroke="#252525" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span>Menu</span>
          </button>

          {/* Filter + Search bar */}
          <div
            className={styles.filterBar}
            onMouseDown={e => e.stopPropagation()}
            onClick={e => e.stopPropagation()}
          >
            <button
              className={`${styles.filterBtn} ${hasFilters ? styles.filterBtnActive : ''}`}
              onClick={() => { setFilterOpen(prev => !prev); setSearchOpen(false) }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M3 6h18M7 12h10M11 18h2" stroke={hasFilters ? '#2C6DFF' : '#252525'} strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <span>Filters</span>
              {hasFilters && <div className={styles.filterBadge}>{activeCategories.length + activeNodeTypes.length}</div>}
            </button>

            <div className={styles.filterDivider} />

            <div className={styles.searchArea}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
                <circle cx="11" cy="11" r="7" stroke="#252525" strokeWidth="2"/>
                <path d="M16.5 16.5L21 21" stroke="#252525" strokeWidth="2" strokeLinecap="round"/>
              </svg>
              <input
                ref={searchInputRef}
                className={styles.searchInput}
                placeholder="Search nodes…"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                onKeyDown={e => {
                  e.stopPropagation()
                  if (e.key === 'Enter') handleSearchSubmit()
                  if (e.key === 'Escape') {
                    setSearchQuery('')
                    setSearchHighlight(null)
                    searchInputRef.current?.blur()
                  }
                }}
                onMouseDown={e => e.stopPropagation()}
                onFocus={e => e.stopPropagation()}
              />
              {searchQuery && (
                <button
                  className={styles.searchGoBtn}
                  onMouseDown={e => e.stopPropagation()}
                  onClick={e => { e.stopPropagation(); handleSearchSubmit() }}
                >
                  <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
                    <path d="M7 12V2M2 7l5-5 5 5" stroke="#2C6DFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Filter dropdown */}
          {filterOpen && (
            <div
              className={styles.filterDropdown}
              onMouseDown={e => e.stopPropagation()}
              onClick={e => e.stopPropagation()}
            >
              <div className={styles.filterSection}>
                {IMPACT_CATEGORIES.map(cat => (
                  <label key={cat.id} className={styles.filterRow}>
                    <input
                      type="checkbox"
                      checked={activeCategories.includes(cat.id)}
                      onChange={() => toggleCategory(cat.id)}
                      className={styles.filterCheck}
                    />
                    <div className={styles.filterDot} style={{ background: cat.color }} />
                    <span className={styles.filterLabel}>{cat.label}</span>
                  </label>
                ))}
              </div>
              <div className={styles.filterSectionDivider} />
              <div className={styles.filterSection}>
                {NODE_TYPES.map(nt => (
                  <label key={nt.id} className={styles.filterRow}>
                    <input
                      type="checkbox"
                      checked={activeNodeTypes.includes(nt.id)}
                      onChange={() => toggleNodeType(nt.id)}
                      className={styles.filterCheck}
                    />
                    <span className={styles.filterIcon}>{nt.icon}</span>
                    <span className={styles.filterLabel}>{nt.label}</span>
                  </label>
                ))}
              </div>
              {hasFilters && (
                <>
                  <div className={styles.filterSectionDivider} />
                  <button className={styles.clearAllBtn} onClick={clearAll}>Clear all</button>
                </>
              )}
            </div>
          )}
        </div>

        <div className={styles.topCenter}>
          <svg width="44" height="33" viewBox="0 0 66 49" fill="none">
            <path d="M12.7285 47C12.7285 48.1046 13.6239 49 14.7285 49C15.8331 49 16.7285 48.1046 16.7285 47L14.7285 47L12.7285 47ZM16.1427 19.5858C15.3617 18.8047 14.0954 18.8047 13.3143 19.5858L0.586382 32.3137C-0.194667 33.0948 -0.194667 34.3611 0.586382 35.1421C1.36743 35.9232 2.63376 35.9232 3.41481 35.1421L14.7285 23.8284L26.0422 35.1421C26.8233 35.9232 28.0896 35.9232 28.8707 35.1421C29.6517 34.3611 29.6517 33.0948 28.8707 32.3137L16.1427 19.5858ZM14.7285 47L16.7285 47L16.7285 21L14.7285 21L12.7285 21L12.7285 47L14.7285 47Z" fill="#252525"/>
            <circle cx="14.2285" cy="7.5" r="7" fill="#252525" stroke="#252525"/>
            <path d="M30.7285 47C30.7285 48.1046 31.6239 49 32.7285 49C33.8331 49 34.7285 48.1046 34.7285 47L32.7285 47L30.7285 47ZM34.1427 19.5858C33.3617 18.8047 32.0954 18.8047 31.3143 19.5858L18.5864 32.3137C17.8053 33.0948 17.8053 34.3611 18.5864 35.1421C19.3674 35.9232 20.6338 35.9232 21.4148 35.1421L32.7285 23.8284L44.0422 35.1421C44.8233 35.9232 46.0896 35.9232 46.8707 35.1421C47.6517 34.3611 47.6517 33.0948 46.8707 32.3137L34.1427 19.5858ZM32.7285 47L34.7285 47L34.7285 21L32.7285 21L30.7285 21L30.7285 47L32.7285 47Z" fill="#252525"/>
            <circle cx="32.2285" cy="7.5" r="7" fill="#252525" stroke="#252525"/>
            <path d="M48.7285 47C48.7285 48.1046 49.6239 49 50.7285 49C51.8331 49 52.7285 48.1046 52.7285 47L50.7285 47L48.7285 47ZM52.1427 19.5858C51.3617 18.8047 50.0954 18.8047 49.3143 19.5858L36.5864 32.3137C35.8053 33.0948 35.8053 34.3611 36.5864 35.1421C37.3674 35.9232 38.6338 35.9232 39.4148 35.1421L50.7285 23.8284L62.0422 35.1421C62.8233 35.9232 64.0896 35.9232 64.8707 35.1421C65.6517 34.3611 65.6517 33.0948 64.8707 32.3137L52.1427 19.5858ZM50.7285 47L52.7285 47L52.7285 21L50.7285 21L48.7285 21L48.7285 47L50.7285 47Z" fill="#252525"/>
            <circle cx="50.2285" cy="7.5" r="7" fill="#252525" stroke="#252525"/>
          </svg>
        </div>

        <div className={styles.topRight}>
          {annotating ? (
            <>
              <span className={styles.annotateHint}>
                {connectionStart ? 'Click another node to connect…' : 'Click a node, segment or arrow to annotate.'}
              </span>
              <button className={styles.doneBtn} onMouseDown={e => e.stopPropagation()} onClick={e => { e.stopPropagation(); setAnnotating(false); setConnectionStart(null); setShowConnectionPicker(null); setActivePopup(null) }}>
                Done
              </button>
            </>
          ) : (
            <>
              <button className={styles.annotateBtn} onMouseDown={e => e.stopPropagation()} onClick={e => { e.stopPropagation(); setAnnotating(true) }}>
                Annotate
              </button>
              <button className={styles.newSessionBtn} onMouseDown={e => e.stopPropagation()} onClick={e => { e.stopPropagation(); navigate('/session/new') }}>
                Start a new session
                <div className={styles.arrowCircle}>
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8h10M9 4l4 4-4 4" stroke="#2C6DFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </button>
            </>
          )}
          <div className={styles.profileCircle}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="8" r="4" stroke="#252525" strokeWidth="1.5"/>
              <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="#252525" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
      </div>

      {menuOpen && (
        <div className={styles.menuPanel} onMouseDown={e => e.stopPropagation()} onClick={e => e.stopPropagation()}>
          <div className={styles.menuSection}>
            <div className={styles.menuHeading}>Map history</div>
          </div>
          <div className={styles.menuSection}>
            <div className={styles.menuHeading}>Insights</div>
            <div className={styles.menuItem} onClick={() => { navigate('/insights'); setMenuOpen(false) }}>Class patterns</div>
            <div className={styles.menuItem} onClick={() => { navigate('/insights'); setMenuOpen(false) }}>Map digest</div>
          </div>
          <div className={styles.menuSection}>
            <div className={styles.menuHeading}>Resources</div>
            <div className={styles.menuItem} onClick={() => { navigate('/resources'); setMenuOpen(false) }}>Session tips</div>
            <div className={styles.menuItem} onClick={() => { navigate('/resources'); setMenuOpen(false) }}>Games</div>
            <div className={styles.menuItem} onClick={() => { navigate('/resources'); setMenuOpen(false) }}>Templates</div>
          </div>
          <div className={styles.menuDivider} />
          <div className={styles.menuNavItem} onClick={() => navigate('/dashboard')}>Class settings</div>
          <div className={styles.menuNavItem} onClick={() => navigate('/dashboard')}>
            Back to Teacher Dashboard
            <div className={styles.menuArrow}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M13 8H3M7 12l-4-4 4-4" stroke="#ECECEC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
          <div className={styles.menuNavItem} onClick={() => navigate('/classes')}>
            Back to My Classes
            <div className={styles.menuArrow}>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M13 8H3M7 12l-4-4 4-4" stroke="#ECECEC" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      )}

      <div className={styles.mapLayout}>
        <div className={styles.yAxis}>
          {IMPACT_CATEGORIES.map((cat, i) => (
            <div key={cat.id} className={styles.yLabel} style={{ top: TOP_OFFSET + i * rowH + rowH / 2 }}>
              <div className={styles.yDot} style={{ background: cat.color }} />
              <span>{cat.label}</span>
            </div>
          ))}
        </div>

        <div className={styles.rightSide}>
          <div
            ref={canvasRef}
            className={styles.canvasWrap}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onClick={() => { setActivePopup(null); if (annotating) setConnectionStart(null) }}
            style={{ cursor: annotating ? (connectionStart ? 'crosshair' : 'cell') : isPanning ? 'grabbing' : 'grab' }}
          >
            {annotating && (
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(44,109,255,0.03)', pointerEvents: 'none', zIndex: 1 }} />
            )}

            {IMPACT_CATEGORIES.map((cat, i) => {
              if (i === 0) return null
              return <div key={cat.id} className={styles.rowLine} style={{ top: TOP_OFFSET + i * rowH }} />
            })}

            <svg width={canvasW} height={canvasH} style={{ position: 'absolute', top: 0, left: 0, overflow: 'visible', zIndex: 2 }}>

              {allConnections.map((conn) => {
                if (!visibleNodeIds.has(conn.fromId) || !visibleNodeIds.has(conn.toId)) return null
                const from = nodeScreenPos[conn.fromId]
                const to = nodeScreenPos[conn.toId]
                if (!from || !to) return null
                const dx = to.x - from.x; const dy = to.y - from.y
                const dist = Math.sqrt(dx * dx + dy * dy) || 1
                const ux = dx / dist; const uy = dy / dist
                const sx = from.x + ux * nodeR; const sy = from.y + uy * nodeR
                const ex = to.x - ux * (nodeR + (showArrows ? 4 : 0))
                const ey = to.y - uy * (nodeR + (showArrows ? 4 : 0))
                const mx = (sx + ex) / 2; const my = (sy + ey) / 2
                const hasNote = !!savedNotes[`conn-${conn.id}`]
                const isExtra = conn.id?.startsWith('extra')
                return (
                  <g key={conn.id}>
                    {showArrows && (
                      <defs>
                        <marker id={`ah-${conn.id}`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                          <path d="M0,0 L0,6 L8,3 z" fill={isExtra ? '#2C6DFF' : '#252525'} />
                        </marker>
                      </defs>
                    )}
                    <line x1={sx} y1={sy} x2={ex} y2={ey} stroke="transparent" strokeWidth="12"
                      style={{ cursor: (annotating || hasNote) ? 'pointer' : 'default' }}
                      onClick={e => handleConnectionClick(conn.id, mx, my, conn.type, e)}
                    />
                    <line x1={sx} y1={sy} x2={ex} y2={ey}
                      stroke={isExtra ? '#2C6DFF' : '#252525'}
                      strokeWidth={isExtra ? 1.5 : 1 + detailProgress * 0.5}
                      opacity={isExtra ? 0.8 : Math.min(1, detailProgress * 1.5) * 0.6}
                      strokeDasharray={isExtra ? '4 3' : undefined}
                      markerEnd={showArrows ? `url(#ah-${conn.id})` : undefined}
                      pointerEvents="none"
                    />
                    {hasNote && <circle cx={mx} cy={my} r={4} fill="#2C6DFF" pointerEvents="none" />}
                  </g>
                )
              })}

              {allNodes.map(node => {
                if (!visibleNodeIds.has(node.id)) return null
                const pos = nodeScreenPos[node.id]
                if (!pos) return null
                const { x, y } = pos
                const cat = CAT_MAP[node.categoryId]
                const isNew = sessions.find(s => s.id === newSessionId)?.nodes.some(n => n.id === node.id)
                const isSearchHighlight = searchHighlight === node.id
                const slots = getSegmentSlots(node.categoryId)
                const fontSize = Math.max(7, Math.min(12, innerR * 0.38))
                const lineH = fontSize * 1.25
                const hasNodeNote = !!savedNotes[`node-${node.id}`]
                const isConnectionStart = connectionStart?.id === node.id

                return (
                  <g key={node.id} style={{ cursor: (annotating || hasNodeNote) ? 'pointer' : 'default' }}>
                    {isNew && glowOpacity > 0 && (
                      <circle cx={x} cy={y} r={nodeR + 10} fill="none" stroke="#2C6DFF" strokeWidth="2.5" opacity={glowOpacity} pointerEvents="none" />
                    )}
                    {isSearchHighlight && (
                      <circle cx={x} cy={y} r={nodeR + 12} fill="none" stroke="#2C6DFF" strokeWidth="2" pointerEvents="none">
                        <animate attributeName="r" values={`${nodeR + 8};${nodeR + 18};${nodeR + 8}`} dur="1.2s" repeatCount="3" />
                        <animate attributeName="opacity" values="0.9;0.2;0.9" dur="1.2s" repeatCount="3" />
                      </circle>
                    )}
                    {isConnectionStart && (
                      <circle cx={x} cy={y} r={nodeR + 6} fill="none" stroke="#2C6DFF" strokeWidth="2" strokeDasharray="4 2" pointerEvents="none" />
                    )}
                    {detailProgress > 0.05 && slots.map((segId, slotIndex) => {
                      if (!node.segments.includes(segId)) return null
                      const segCat = CAT_MAP[segId]
                      const hasSegNote = !!savedNotes[`seg-${node.id}-${slotIndex}`]
                      const midAngle = segmentMidAngle(slotIndex, slots.length)
                      const midX = x + (nodeR + innerR) / 2 * Math.cos(midAngle)
                      const midY = y + (nodeR + innerR) / 2 * Math.sin(midAngle)
                      return (
                        <g key={slotIndex}>
                          <path
                            d={segmentPath(x, y, slotIndex, nodeR, innerR, slots.length)}
                            fill={segCat.color}
                            opacity={detailProgress}
                            style={{ cursor: (annotating || hasSegNote) ? 'pointer' : 'default' }}
                            onClick={e => handleSegmentClick(node, slotIndex, segId, midX, midY, e)}
                          />
                          {hasSegNote && detailProgress > 0.3 && (
                            <circle cx={midX} cy={midY} r={4} fill="#2C6DFF" pointerEvents="none" />
                          )}
                        </g>
                      )
                    })}
                    <circle
                      cx={x} cy={y} r={innerR}
                      fill={cat?.color}
                      stroke={annotating ? '#2C6DFF' : '#D9D9D9'}
                      strokeWidth={annotating ? 1.5 : 1}
                      onClick={e => handleNodeClick(node, x, y, e)}
                    />
                    {hasNodeNote && detailProgress > 0.3 && (
                      <circle cx={x + innerR - 3} cy={y - innerR + 3} r={4} fill="#2C6DFF" pointerEvents="none" />
                    )}
                    {detailProgress > 0.4 && node.title.split(' ').map((word, wi, arr) => (
                      <text key={wi} x={x}
                        y={y - ((arr.length - 1) * lineH) / 2 + wi * lineH + fontSize * 0.35}
                        textAnchor="middle" fontSize={fontSize} fontWeight="700" fill="white"
                        fontFamily="Satoshi, sans-serif"
                        opacity={Math.min(1, (detailProgress - 0.4) / 0.4)}
                        pointerEvents="none"
                      >{word}</text>
                    ))}
                  </g>
                )
              })}
            </svg>

            {activePopup && (
              <NotePopup
                activeNote={activePopup}
                onClose={() => setActivePopup(null)}
                savedNotes={savedNotes}
                onSave={(key, text) => setSavedNotes(prev => ({ ...prev, [key]: text }))}
                annotating={annotating}
              />
            )}

            {showConnectionPicker && (
              <div className={styles.connectionPicker} onMouseDown={e => e.stopPropagation()} onClick={e => e.stopPropagation()}>
                <div className={styles.connectionPickerTitle}>What type of connection?</div>
                {CONNECTION_TYPES.map(type => (
                  <button key={type} className={styles.connectionTypeBtn} onClick={() => handleAddConnectionType(type)}>{type}</button>
                ))}
                <button className={styles.connectionCancel} onClick={() => setShowConnectionPicker(null)}>Cancel</button>
              </div>
            )}
          </div>

          <div className={styles.timeline}>
            <div className={styles.timelineLine} />
            {timelineTicks.map(tick => (
              <div key={tick.year} className={styles.tick} style={{ left: tick.x }}>
                <div className={styles.tickMark} style={{ height: tick.isLabel ? 12 : 5, width: tick.isLabel ? 1.5 : 1 }} />
                {tick.isLabel && <div className={styles.tickLabel}>{tick.year}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}