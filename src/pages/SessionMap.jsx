import { useState, useRef, useCallback } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import Nav from '../components/Nav'
import styles from './SessionMap.module.css'

const IMPACT_CATEGORIES = [
  { id: 'social',        label: 'Social',        color: '#F55892' },
  { id: 'technological', label: 'Technological',  color: '#0D76FF' },
  { id: 'economical',    label: 'Economical',     color: '#F9B429' },
  { id: 'environmental', label: 'Environmental',  color: '#3FC672' },
  { id: 'political',     label: 'Political',      color: '#F24822' },
  { id: 'cultural',      label: 'Cultural',       color: '#AD6FF3' },
]

const CONNECTION_TYPES = [
  'Caused', 'Triggered', 'Contributed to', 'Was a response to', 'Enabled', 'Influenced'
]

function getSegmentSlots(categoryId) {
  return IMPACT_CATEGORIES.filter(c => c.id !== categoryId).map(c => c.id)
}

const CAT_MAP = Object.fromEntries(IMPACT_CATEGORIES.map(c => [c.id, c]))

const MOCK_PUCKS = [
  { id: 1, title: 'James Watt',        year: '1736', categoryId: 'technological', segments: ['economical', 'social', 'environmental'] },
  { id: 2, title: 'Steam Engine',      year: '1765', categoryId: 'technological', segments: ['economical', 'social', 'environmental'] },
  { id: 3, title: 'Trade Unions',      year: '1799', categoryId: 'social',        segments: ['political', 'economical', 'cultural'] },
  { id: 4, title: 'Urbanisation',      year: '1780', categoryId: 'social',        segments: ['environmental', 'economical', 'political'] },
  { id: 5, title: 'The Luddite Riots', year: '1811', categoryId: 'political',     segments: ['social', 'economical', 'cultural'] },
]

const ROW_HEIGHT = 138
const TOP_OFFSET = 80
const LEFT_OFFSET = 200
const INNER_RADIUS = 33
const OUTER_RADIUS = 55
const CANVAS_WIDTH = 1400
const PANEL_W = 260

function getNodeY(categoryId) {
  const idx = IMPACT_CATEGORIES.findIndex(c => c.id === categoryId)
  return TOP_OFFSET + idx * ROW_HEIGHT + ROW_HEIGHT / 2
}

function getNodeX(year, allYears) {
  const years = allYears.map(y => parseInt(y))
  const minYear = Math.min(...years)
  const maxYear = Math.max(...years)
  const range = maxYear - minYear || 1
  const ratio = (parseInt(year) - minYear) / range
  return LEFT_OFFSET + 80 + ratio * (CANVAS_WIDTH - LEFT_OFFSET - 160)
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

function segmentMidPoint(cx, cy, slotIndex, r, totalSlots) {
  const slotAngle = (2 * Math.PI) / totalSlots
  const midAngle = slotIndex * slotAngle - Math.PI / 2 + slotAngle / 2
  return { x: cx + r * Math.cos(midAngle), y: cy + r * Math.sin(midAngle) }
}

function svgToScreen(svgEl, svgX, svgY) {
  if (!svgEl) return { x: svgX, y: svgY }
  const pt = svgEl.createSVGPoint()
  pt.x = svgX; pt.y = svgY
  const screen = pt.matrixTransform(svgEl.getScreenCTM())
  const wrap = svgEl.parentElement.getBoundingClientRect()
  return { x: screen.x - wrap.left, y: screen.y - wrap.top }
}

function screenToSvg(svgEl, screenX, screenY) {
  if (!svgEl) return { x: screenX, y: screenY }
  const pt = svgEl.createSVGPoint()
  pt.x = screenX; pt.y = screenY
  const svgPt = pt.matrixTransform(svgEl.getScreenCTM().inverse())
  return { x: svgPt.x, y: svgPt.y }
}

function getCorner(anchorX, anchorY, nodeCx, nodeCy) {
  const right = anchorX >= nodeCx
  const below = anchorY >= nodeCy
  if  (right && below)  return 'top-left'
  if (!right && below)  return 'top-right'
  if  (right && !below) return 'bottom-left'
  return 'bottom-right'
}

function getCategoryFromY(svgY) {
  const idx = Math.round((svgY - TOP_OFFSET - ROW_HEIGHT / 2) / ROW_HEIGHT)
  const clamped = Math.max(0, Math.min(IMPACT_CATEGORIES.length - 1, idx))
  return IMPACT_CATEGORIES[clamped].id
}

export default function SessionMap() {
  const navigate = useNavigate()
  const svgRef = useRef(null)
  const location = useLocation()
  const [pucks, setPucks] = useState(() => {
    if (location.state?.nodes?.length > 0) {
      const segmentColorMap = {
        'segment_red':    'political',
        'segment_pink':   'social',
        'segment_blue':   'technological',
        'segment_yellow': 'economical',
        'segment_green':  'environmental',
        'segment_purple': 'cultural',
      }
      const rowLabelMap = {
        'Social':        'social',
        'Technological': 'technological',
        'Economical':    'economical',
        'Environmental': 'environmental',
        'Political':     'political',
        'Cultural':      'cultural',
      }
      return location.state.nodes.map(n => ({
        id: n.puck_id,
        title: n.title || `Puck ${n.puck_id}`,
        year: n.year || String(1700 + (n.timeline_order || 1) * 20),
        categoryId: rowLabelMap[n.row_label] || 'social',
        segments: (n.impact_categories || []).map(s => segmentColorMap[s]).filter(Boolean),
      }))
    }
    return MOCK_PUCKS
  })
  const [connections, setConnections] = useState([])
  const [addingConnection, setAddingConnection] = useState(false)
  const [connectionStart, setConnectionStart] = useState(null)
  const [showConnectionType, setShowConnectionType] = useState(null)
  const [editingConnection, setEditingConnection] = useState(null)
  const [editMode, setEditMode] = useState(false)
  const [activeNote, setActiveNote] = useState(null)
  const [notes, setNotes] = useState({})
  const [noteInput, setNoteInput] = useState('')
  const [locked, setLocked] = useState(false)
  const [segmentPicker, setSegmentPicker] = useState(null)
  const [hoveredImpact, setHoveredImpact] = useState(null)
  const [draggingPuck, setDraggingPuck] = useState(null)
  const [dragY, setDragY] = useState(null)
  const [draggingEndpoint, setDraggingEndpoint] = useState(null)
  const [endpointDragPos, setEndpointDragPos] = useState(null)

  const allYears = pucks.map(p => p.year)
  const nodePositions = pucks.reduce((acc, puck) => {
    acc[puck.id] = { x: getNodeX(puck.year, allYears), y: getNodeY(puck.categoryId) }
    return acc
  }, {})

  const nk = (type, id, extra) => `${type}-${id}-${extra ?? ''}`

  const openNote = (key, svgX, svgY, corner, meta, lock = false) => {
    const screen = svgToScreen(svgRef.current, svgX, svgY)
    setActiveNote({ key, screenX: screen.x, screenY: screen.y, corner, ...meta })
    setNoteInput(notes[key] || '')
    setLocked(lock)
  }

  const closeNote = () => { if (!locked) setActiveNote(null) }
  const forceClose = () => { setActiveNote(null); setLocked(false); setSegmentPicker(null) }
  const saveNote = () => {
    if (!activeNote) return
    setNotes(prev => ({ ...prev, [activeNote.key]: noteInput }))
  }

  const handleNodeMouseDown = (puck, e) => {
    if (!editMode || draggingEndpoint) return
    e.stopPropagation()
    e.preventDefault()
    setDraggingPuck({ puckId: puck.id })
    setDragY(nodePositions[puck.id].y)
  }

  const handleEndpointMouseDown = (connId, end, e) => {
    e.stopPropagation()
    e.preventDefault()
    setDraggingEndpoint({ connId, end })
    const svgPt = screenToSvg(svgRef.current, e.clientX, e.clientY)
    setEndpointDragPos(svgPt)
  }

  const handleSvgMouseMove = useCallback((e) => {
    if (draggingPuck) {
      const svgPt = screenToSvg(svgRef.current, e.clientX, e.clientY)
      setDragY(svgPt.y)
    }
    if (draggingEndpoint) {
      const svgPt = screenToSvg(svgRef.current, e.clientX, e.clientY)
      setEndpointDragPos(svgPt)
    }
  }, [draggingPuck, draggingEndpoint])

  const handleSvgMouseUp = useCallback((e) => {
    if (draggingPuck) {
      const svgPt = screenToSvg(svgRef.current, e.clientX, e.clientY)
      const newCategoryId = getCategoryFromY(svgPt.y)
      setPucks(prev => prev.map(p =>
        p.id === draggingPuck.puckId ? { ...p, categoryId: newCategoryId } : p
      ))
      setDraggingPuck(null)
      setDragY(null)
    }
    if (draggingEndpoint) {
      const svgPt = screenToSvg(svgRef.current, e.clientX, e.clientY)
      let closestId = null
      let closestDist = Infinity
      pucks.forEach(p => {
        const pos = nodePositions[p.id]
        const dist = Math.sqrt((pos.x - svgPt.x) ** 2 + (pos.y - svgPt.y) ** 2)
        if (dist < closestDist) { closestDist = dist; closestId = p.id }
      })
      if (closestId && closestDist < OUTER_RADIUS * 2) {
        setConnections(prev => prev.map(c => {
          if (c.id !== draggingEndpoint.connId) return c
          if (draggingEndpoint.end === 'from') return { ...c, fromId: closestId }
          return { ...c, toId: closestId }
        }))
      }
      setDraggingEndpoint(null)
      setEndpointDragPos(null)
    }
  }, [draggingPuck, draggingEndpoint, pucks, nodePositions])

  const handleSegmentClickEdit = (puck, slotIndex, e) => {
    e.stopPropagation()
    const { x, y } = nodePositions[puck.id]
    const slots = getSegmentSlots(puck.categoryId)
    const mid = segmentMidPoint(x, y, slotIndex, OUTER_RADIUS, slots.length)
    const screen = svgToScreen(svgRef.current, mid.x, mid.y)
    setSegmentPicker({ puckId: puck.id, slotIndex, screenX: screen.x, screenY: screen.y })
  }

  const handleSegmentColourPick = (puckId, slotIndex, newCatId) => {
    setPucks(prev => prev.map(p => {
      if (p.id !== puckId) return p
      const slots = getSegmentSlots(p.categoryId)
      const segIdAtSlot = slots[slotIndex]
      if (!segIdAtSlot) return p
      const newSegments = p.segments.map(s => s === segIdAtSlot ? newCatId : s)
      if (!p.segments.includes(segIdAtSlot)) newSegments.push(newCatId)
      return { ...p, segments: newSegments }
    }))
    setSegmentPicker(null)
    setHoveredImpact(null)
  }

  const handleCentreHover = (puck) => {
    if (addingConnection || locked || editMode) return
    const { x, y } = nodePositions[puck.id]
    openNote(nk('node', puck.id, 'centre'), x + INNER_RADIUS, y + INNER_RADIUS, 'top-left',
      { nodeTitle: puck.title, impactLabel: null, dotColor: CAT_MAP[puck.categoryId]?.color }, false)
  }

  const handleCentreClick = (puck, e) => {
    if (editMode) return
    if (addingConnection) { handleNodeClick(puck.id); return }
    e.stopPropagation()
    const { x, y } = nodePositions[puck.id]
    openNote(nk('node', puck.id, 'centre'), x + INNER_RADIUS, y + INNER_RADIUS, 'top-left',
      { nodeTitle: puck.title, impactLabel: null, dotColor: CAT_MAP[puck.categoryId]?.color }, true)
  }

  const handleSegmentHover = (puck, slotIndex, segId) => {
    if (addingConnection || locked || editMode) return
    const { x, y } = nodePositions[puck.id]
    const slots = getSegmentSlots(puck.categoryId)
    const mid = segmentMidPoint(x, y, slotIndex, OUTER_RADIUS, slots.length)
    const corner = getCorner(mid.x, mid.y, x, y)
    const cat = CAT_MAP[segId]
    openNote(nk('segment', puck.id, slotIndex), mid.x, mid.y, corner,
      { nodeTitle: puck.title, impactLabel: `${cat?.label} Impact`, dotColor: cat?.color }, false)
  }

  const handleSegmentClick = (puck, slotIndex, segId, e) => {
    if (editMode) { handleSegmentClickEdit(puck, slotIndex, e); return }
    if (addingConnection) return
    e.stopPropagation()
    const { x, y } = nodePositions[puck.id]
    const slots = getSegmentSlots(puck.categoryId)
    const mid = segmentMidPoint(x, y, slotIndex, OUTER_RADIUS, slots.length)
    const corner = getCorner(mid.x, mid.y, x, y)
    const cat = CAT_MAP[segId]
    openNote(nk('segment', puck.id, slotIndex), mid.x, mid.y, corner,
      { nodeTitle: puck.title, impactLabel: `${cat?.label} Impact`, dotColor: cat?.color }, true)
  }

  const handleArrowBodyClick = (conn, e) => {
    e.stopPropagation()
    if (addingConnection || editMode) return
    const from = nodePositions[conn.fromId]
    const to = nodePositions[conn.toId]
    const mx = (from.x + to.x) / 2
    const my = (from.y + to.y) / 2
    openNote(nk('connection', conn.id, ''), mx, my, 'top-left',
      { nodeTitle: conn.type, impactLabel: null, dotColor: '#252525' }, true)
  }

  const handleArrowHeadClick = (connId, e) => {
    e.stopPropagation()
    if (addingConnection) return
    if (editMode) { setEditingConnection(connId); return }
    setConnections(prev => prev.map(c => c.id === connId ? { ...c, reversed: !c.reversed } : c))
  }

  const handleNodeClick = (puckId) => {
    if (!connectionStart) {
      setConnectionStart(puckId)
    } else if (connectionStart !== puckId) {
      setShowConnectionType({ fromId: connectionStart, toId: puckId })
      setConnectionStart(null)
    }
  }

  const handleAddConnectionType = (type) => {
    setConnections(prev => [...prev, {
      id: Date.now(), fromId: showConnectionType.fromId,
      toId: showConnectionType.toId, type, reversed: false
    }])
    setShowConnectionType(null)
  }

  const CANVAS_HEIGHT = TOP_OFFSET + IMPACT_CATEGORIES.length * ROW_HEIGHT + 120

  return (
    <div className={styles.page} onClick={forceClose}>
      <Nav variant="app" />
      <div className={styles.topBar}>
        {addingConnection ? (
          <>
            <span className={styles.connectHint}>
              {connectionStart ? 'Now click the second node…' : 'Click a node to start a connection.'}
            </span>
            <button className={styles.connectBtnActive} onClick={e => { e.stopPropagation(); setAddingConnection(false); setConnectionStart(null) }}>
              Done
            </button>
          </>
        ) : (
          <>
            {!editMode && (
              <>
              <button className={styles.rescanBtn} onClick={() => navigate('/session/new', { state: { startAtStep: 2 } })}>
  ← Re-scan
</button>
                <button className={styles.connectBtn} onClick={e => { e.stopPropagation(); setAddingConnection(true); setConnectionStart(null) }}>
                  Add connections
                </button>
              </>
            )}
            {editMode ? (
              <button className={styles.editDoneBtn} onClick={e => { e.stopPropagation(); setEditMode(false); setSegmentPicker(null) }}>
                Done editing
              </button>
            ) : (
              <button className={styles.editBtn} onClick={e => { e.stopPropagation(); setEditMode(true) }}>
                Edit
              </button>
            )}
            <button className={styles.addToMapBtn} onClick={() => navigate('/map')}>Add to map</button>
          </>
        )}
      </div>

      <div className={styles.canvasWrap}>
        <svg
          ref={svgRef}
          width="100%"
          height={CANVAS_HEIGHT}
          viewBox={`0 0 ${CANVAS_WIDTH} ${CANVAS_HEIGHT}`}
          className={styles.svg}
          onMouseLeave={closeNote}
          onMouseMove={handleSvgMouseMove}
          onMouseUp={handleSvgMouseUp}
          style={{ cursor: draggingPuck ? 'grabbing' : draggingEndpoint ? 'crosshair' : 'default' }}
        >
          {editMode && IMPACT_CATEGORIES.map((cat, i) => (
            <rect
              key={cat.id}
              x={LEFT_OFFSET - 20}
              y={TOP_OFFSET + i * ROW_HEIGHT}
              width={CANVAS_WIDTH - LEFT_OFFSET}
              height={ROW_HEIGHT}
              fill={cat.color}
              opacity={0.04}
              rx={8}
            />
          ))}

          {IMPACT_CATEGORIES.map((cat, i) => {
            const y = TOP_OFFSET + i * ROW_HEIGHT + ROW_HEIGHT / 2
            return (
              <g key={cat.id}>
                {i > 0 && <line x1={LEFT_OFFSET - 20} y1={TOP_OFFSET + i * ROW_HEIGHT} x2={CANVAS_WIDTH - 20} y2={TOP_OFFSET + i * ROW_HEIGHT} stroke="#808080" strokeWidth="0.3" />}
                <circle cx={45} cy={y} r={7} fill={cat.color} />
                <text x={62} y={y + 6} fontSize="16" fill="#808080" fontFamily="Satoshi, sans-serif">{cat.label}</text>
              </g>
            )
          })}

          <line x1={LEFT_OFFSET} y1={CANVAS_HEIGHT - 100} x2={CANVAS_WIDTH - 20} y2={CANVAS_HEIGHT - 100} stroke="#252525" strokeWidth="1" />
          {pucks.map(puck => {
            const x = nodePositions[puck.id].x
            return (
              <g key={`tl-${puck.id}`}>
                <line x1={x} y1={CANVAS_HEIGHT - 115} x2={x} y2={CANVAS_HEIGHT - 85} stroke="#252525" strokeWidth="1" />
                <text x={x} y={CANVAS_HEIGHT - 60} textAnchor="middle" fontSize="22" fill="#252525" fontFamily="Satoshi, sans-serif">{puck.year}</text>
              </g>
            )
          })}

          {connections.map(conn => {
            const from = nodePositions[conn.fromId]
            const to = nodePositions[conn.toId]
            if (!from || !to) return null
            const startX = conn.reversed ? to.x : from.x
            const startY = conn.reversed ? to.y : from.y
            const endX = conn.reversed ? from.x : to.x
            const endY = conn.reversed ? from.y : to.y
            const dx = endX - startX
            const dy = endY - startY
            const dist = Math.sqrt(dx * dx + dy * dy)
            const ux = dx / dist
            const uy = dy / dist
            const sx = startX + ux * OUTER_RADIUS
            const sy = startY + uy * OUTER_RADIUS
            const ex = endX - ux * (OUTER_RADIUS + 8)
            const ey = endY - uy * (OUTER_RADIUS + 8)
            const hasNote = notes[nk('connection', conn.id, '')]
            const isEditing = editingConnection === conn.id
            const isDraggingFrom = draggingEndpoint?.connId === conn.id && draggingEndpoint?.end === 'from'
            const isDraggingTo = draggingEndpoint?.connId === conn.id && draggingEndpoint?.end === 'to'

            return (
              <g key={conn.id}>
                <defs>
                  <marker id={`ah-${conn.id}`} markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                    <path d="M0,0 L0,6 L8,3 z" fill={isEditing ? '#2C6DFF' : '#252525'} />
                  </marker>
                </defs>
                <line x1={sx} y1={sy} x2={ex} y2={ey} stroke="transparent" strokeWidth="12" style={{ cursor: editMode ? 'default' : 'pointer' }} onClick={e => handleArrowBodyClick(conn, e)} />
                <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={isEditing ? '#2C6DFF' : '#252525'} strokeWidth={isEditing ? 2 : 1.5} markerEnd={`url(#ah-${conn.id})`} pointerEvents="none" />
                <circle cx={ex} cy={ey} r={10} fill="transparent" style={{ cursor: 'pointer' }} onClick={e => handleArrowHeadClick(conn.id, e)} />
                {hasNote && <circle cx={(sx + ex) / 2} cy={(sy + ey) / 2 - 8} r={4} fill="#2C6DFF" />}
                {editMode && (
                  <>
                    {isDraggingFrom && endpointDragPos && (
                      <line x1={endpointDragPos.x} y1={endpointDragPos.y} x2={ex} y2={ey} stroke="#2C6DFF" strokeWidth="1.5" strokeDasharray="4 2" pointerEvents="none" />
                    )}
                    {isDraggingTo && endpointDragPos && (
                      <line x1={sx} y1={sy} x2={endpointDragPos.x} y2={endpointDragPos.y} stroke="#2C6DFF" strokeWidth="1.5" strokeDasharray="4 2" pointerEvents="none" />
                    )}
                    <circle cx={sx} cy={sy} r={10} fill="#2C6DFF" stroke="white" strokeWidth="2" style={{ cursor: 'grab' }} onMouseDown={e => handleEndpointMouseDown(conn.id, conn.reversed ? 'to' : 'from', e)} />
                    <circle cx={ex} cy={ey} r={10} fill="white" stroke="#2C6DFF" strokeWidth="2" style={{ cursor: 'grab' }} onMouseDown={e => handleEndpointMouseDown(conn.id, conn.reversed ? 'from' : 'to', e)} />
                  </>
                )}
              </g>
            )
          })}

          {pucks.map(puck => {
            const isDragging = draggingPuck?.puckId === puck.id
            const x = nodePositions[puck.id].x
            const y = isDragging && dragY !== null ? dragY : nodePositions[puck.id].y
            const snapCategoryId = isDragging ? getCategoryFromY(y) : puck.categoryId
            const cat = isDragging ? CAT_MAP[snapCategoryId] : CAT_MAP[puck.categoryId]
            const slots = getSegmentSlots(puck.categoryId)

            return (
              <g
                key={puck.id}
                style={{ cursor: editMode ? (isDragging ? 'grabbing' : 'grab') : (addingConnection ? 'crosshair' : 'pointer') }}
                onMouseDown={e => { if (!draggingEndpoint) handleNodeMouseDown(puck, e) }}
              >
                {isDragging && (
                  <line x1={x} y1={getNodeY(puck.categoryId)} x2={x} y2={y} stroke="#2C6DFF" strokeWidth="1" strokeDasharray="4 2" opacity={0.5} pointerEvents="none" />
                )}
                {slots.map((segId, slotIndex) => {
                  const filled = puck.segments.includes(segId)
                  if (!filled) return null
                  const segCat = CAT_MAP[segId]
                  return (
                    <path
                      key={slotIndex}
                      d={segmentPath(x, y, slotIndex, OUTER_RADIUS, INNER_RADIUS, slots.length)}
                      fill={segCat.color}
                      stroke={editMode ? 'rgba(255,255,255,0.3)' : 'none'}
                      strokeWidth={editMode ? 1 : 0}
                      onMouseEnter={() => handleSegmentHover(puck, slotIndex, segId)}
                      onMouseLeave={closeNote}
                      onClick={e => handleSegmentClick(puck, slotIndex, segId, e)}
                      style={{ cursor: 'pointer' }}
                    />
                  )
                })}
                <circle
                  cx={x} cy={y} r={INNER_RADIUS}
                  fill={cat?.color || '#808080'}
                  stroke="#D9D9D9" strokeWidth="1.5"
                  onMouseEnter={() => handleCentreHover(puck)}
                  onMouseLeave={closeNote}
                  onClick={e => handleCentreClick(puck, e)}
                />
                {puck.title.split(' ').map((word, wi, arr) => (
                  <text key={wi} x={x} y={y - (arr.length - 1) * 8 + wi * 16} textAnchor="middle" fontSize="12" fontWeight="700" fill="white" fontFamily="Satoshi, sans-serif" pointerEvents="none">
                    {word}
                  </text>
                ))}
                {connectionStart === puck.id && (
                  <circle cx={x} cy={y} r={OUTER_RADIUS + 6} fill="none" stroke="#2C6DFF" strokeWidth="2" strokeDasharray="4 2" />
                )}
                {editMode && !isDragging && (
                  <circle cx={x} cy={y} r={OUTER_RADIUS + 4} fill="none" stroke="#2C6DFF" strokeWidth="1.5" strokeDasharray="3 3" opacity={0.5} pointerEvents="none" />
                )}
                {draggingEndpoint && (
                  <circle cx={x} cy={y} r={OUTER_RADIUS + 8} fill="none" stroke="#2C6DFF" strokeWidth="2" opacity={0.4} pointerEvents="none" />
                )}
              </g>
            )
          })}
        </svg>

        {segmentPicker && editMode && (
          <div
            className={styles.segmentPicker}
            style={{ left: segmentPicker.screenX - 80, top: segmentPicker.screenY - 90 }}
            onClick={e => e.stopPropagation()}
          >
            <div className={styles.segmentPickerDots}>
              {IMPACT_CATEGORIES.filter(c => {
                const puck = pucks.find(p => p.id === segmentPicker.puckId)
                return c.id !== puck?.categoryId
              }).map(cat => (
                <div
                  key={cat.id}
                  className={styles.segmentPickerDot}
                  style={{ background: cat.color }}
                  onMouseEnter={() => setHoveredImpact(cat.label)}
                  onMouseLeave={() => setHoveredImpact(null)}
                  onClick={() => handleSegmentColourPick(segmentPicker.puckId, segmentPicker.slotIndex, cat.id)}
                />
              ))}
            </div>
            <div className={styles.segmentPickerLabel}>{hoveredImpact || ''}</div>
          </div>
        )}

        {activeNote && !editMode && (
          <NotePanel
            activeNote={activeNote}
            notes={notes}
            noteInput={noteInput}
            setNoteInput={setNoteInput}
            onSave={saveNote}
            onClose={forceClose}
            locked={locked}
          />
        )}

        {showConnectionType && (
          <div className={styles.connectionPicker} onClick={e => e.stopPropagation()}>
            <div className={styles.connectionPickerTitle}>What type of connection?</div>
            {CONNECTION_TYPES.map(type => (
              <button key={type} className={styles.connectionTypeBtn} onClick={() => handleAddConnectionType(type)}>{type}</button>
            ))}
            <button className={styles.connectionCancel} onClick={() => setShowConnectionType(null)}>Cancel</button>
          </div>
        )}

        {editingConnection && editMode && (
          <div className={styles.connectionPicker} onClick={e => e.stopPropagation()}>
            <div className={styles.connectionPickerTitle}>Edit connection</div>
            {CONNECTION_TYPES.map(type => (
              <button
                key={type}
                className={`${styles.connectionTypeBtn} ${connections.find(c => c.id === editingConnection)?.type === type ? styles.connectionTypeBtnActive : ''}`}
                onClick={() => {
                  setConnections(prev => prev.map(c => c.id === editingConnection ? { ...c, type } : c))
                  setEditingConnection(null)
                }}
              >
                {type}
              </button>
            ))}
            <button
              className={styles.connectionCancel}
              style={{ color: '#F24822', borderColor: 'rgba(242,72,34,0.3)' }}
              onClick={() => {
                setConnections(prev => prev.filter(c => c.id !== editingConnection))
                setEditingConnection(null)
              }}
            >
              Delete connection
            </button>
            <button className={styles.connectionCancel} onClick={() => setEditingConnection(null)}>Cancel</button>
          </div>
        )}
      </div>
    </div>
  )
}

function NotePanel({ activeNote, notes, noteInput, setNoteInput, onSave, onClose, locked }) {
  const { screenX, screenY, corner, nodeTitle, impactLabel, dotColor, key } = activeNote
  const savedNote = notes[key]

  const borderRadius = {
    'top-left':     '0 36px 36px 36px',
    'top-right':    '36px 0 36px 36px',
    'bottom-left':  '36px 36px 0 36px',
    'bottom-right': '36px 36px 36px 0',
  }[corner]

  const PANEL_ESTIMATE_H = locked ? (savedNote ? 260 : 160) : (savedNote ? 200 : 100)
  const left = (corner === 'top-left' || corner === 'bottom-left') ? screenX : screenX - PANEL_W
  const top  = (corner === 'top-left' || corner === 'top-right')   ? screenY : screenY - PANEL_ESTIMATE_H

  return (
    <div
      style={{ position: 'absolute', top, left, width: PANEL_W, background: '#8D8D8D', borderRadius, padding: '20px 20px 16px', zIndex: 20, boxSizing: 'border-box' }}
      onClick={e => e.stopPropagation()}
      onMouseEnter={e => e.stopPropagation()}
    >
      {impactLabel && (
        <div style={{ fontSize: 12, fontWeight: 700, color: 'white', fontFamily: 'Satoshi, sans-serif', textAlign: 'center', marginBottom: 6, opacity: 0.85 }}>
          {nodeTitle}'s
        </div>
      )}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, justifyContent: 'center', marginBottom: 2 }}>
        {dotColor && <div style={{ width: 22, height: 22, borderRadius: '50%', background: dotColor, border: '1.5px solid white', flexShrink: 0 }} />}
        <div style={{ fontSize: impactLabel ? 22 : 16, fontWeight: 700, color: 'white', fontFamily: 'Satoshi, sans-serif', lineHeight: 1.2 }}>
          {impactLabel || nodeTitle}
        </div>
      </div>
      <div style={{ height: 1, background: 'rgba(255,255,255,0.35)', margin: '12px 0' }} />
      {savedNote && (
        <div style={{ fontSize: 12, color: 'white', fontFamily: 'Satoshi, sans-serif', lineHeight: 1.65, marginBottom: 12 }}>
          {savedNote}
        </div>
      )}
      {locked && (
        <div style={{ display: 'flex', alignItems: 'center', background: '#D9D9D9', borderRadius: 14, padding: '10px 12px', gap: 8 }}>
          <input
            style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: 13, fontFamily: 'Satoshi, sans-serif', color: '#252525' }}
            placeholder="Add note"
            value={noteInput}
            onChange={e => setNoteInput(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') { onSave(); onClose() } }}
            autoFocus
          />
          <button style={{ background: 'transparent', border: 'none', cursor: 'pointer', padding: 0, display: 'flex' }} onClick={() => { onSave(); onClose() }}>
            <div style={{ width: 30, height: 30, borderRadius: '50%', background: '#ECECEC', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 12V2M2 7l5-5 5 5" stroke="#2C6DFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </button>
        </div>
      )}
    </div>
  )
}