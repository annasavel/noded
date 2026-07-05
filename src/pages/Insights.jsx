import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Nav from '../components/Nav'
import styles from './Insights.module.css'

const IMPACT_CATEGORIES = [
  { id: 'social',        label: 'Social',        color: '#F55892' },
  { id: 'technological', label: 'Technological',  color: '#0D76FF' },
  { id: 'economical',    label: 'Economical',     color: '#F9B429' },
  { id: 'environmental', label: 'Environmental',  color: '#3FC672' },
  { id: 'political',     label: 'Political',      color: '#F24822' },
  { id: 'philosophical', label: 'Philosophical',  color: '#AD6FF3' },
]

const SESSIONS = [
  { id: 'all', label: 'All sessions' },
  { id: 's1',  label: 'Session 1' },
  { id: 's2',  label: 'Session 2' },
  { id: 's3',  label: 'Session 3' },
  { id: 's4',  label: 'Session 4' },
]

const DATA = {
  all: {
    impactCoverage: [
      { id: 'social',        pct: 92 },
      { id: 'technological', pct: 85 },
      { id: 'economical',    pct: 78 },
      { id: 'environmental', pct: 34 },
      { id: 'political',     pct: 41 },
      { id: 'philosophical', pct: 12 },
    ],
    totalConnections: 38,
    avgConnections: 3.8,
    isolatedNodes: [
      { title: 'The Corn Laws',   category: 'political' },
      { title: 'Robert Owen',     category: 'social' },
      { title: 'River Pollution', category: 'environmental' },
    ],
    linearPct: 97,
    connectionTypes: [
      { type: 'Caused',            count: 14 },
      { type: 'Influenced',        count: 10 },
      { type: 'Contributed to',    count: 7  },
      { type: 'Triggered',         count: 4  },
      { type: 'Was a response to', count: 2  },
      { type: 'Enabled',           count: 1  },
    ],
  },
  s1: {
    impactCoverage: [
      { id: 'social',        pct: 80 },
      { id: 'technological', pct: 100 },
      { id: 'economical',    pct: 60 },
      { id: 'environmental', pct: 20 },
      { id: 'political',     pct: 40 },
      { id: 'philosophical', pct: 0  },
    ],
    totalConnections: 4,
    avgConnections: 0.8,
    isolatedNodes: [{ title: 'The Luddite Riots', category: 'political' }],
    linearPct: 100,
    connectionTypes: [
      { type: 'Caused',         count: 2 },
      { type: 'Influenced',     count: 1 },
      { type: 'Triggered',      count: 1 },
    ],
  },
  s2: {
    impactCoverage: [
      { id: 'social',        pct: 60 },
      { id: 'technological', pct: 80 },
      { id: 'economical',    pct: 100 },
      { id: 'environmental', pct: 40 },
      { id: 'political',     pct: 20 },
      { id: 'philosophical', pct: 0  },
    ],
    totalConnections: 4,
    avgConnections: 0.8,
    isolatedNodes: [{ title: 'Factory Act', category: 'political' }],
    linearPct: 75,
    connectionTypes: [
      { type: 'Caused',            count: 2 },
      { type: 'Contributed to',    count: 2 },
    ],
  },
  s3: {
    impactCoverage: [
      { id: 'social',        pct: 100 },
      { id: 'technological', pct: 60 },
      { id: 'economical',    pct: 80 },
      { id: 'environmental', pct: 60 },
      { id: 'political',     pct: 80 },
      { id: 'philosophical', pct: 20 },
    ],
    totalConnections: 4,
    avgConnections: 0.8,
    isolatedNodes: [],
    linearPct: 100,
    connectionTypes: [
      { type: 'Influenced',     count: 2 },
      { type: 'Enabled',        count: 1 },
      { type: 'Triggered',      count: 1 },
    ],
  },
  s4: {
    impactCoverage: [
      { id: 'social',        pct: 80 },
      { id: 'technological', pct: 60 },
      { id: 'economical',    pct: 40 },
      { id: 'environmental', pct: 0  },
      { id: 'political',     pct: 60 },
      { id: 'philosophical', pct: 40 },
    ],
    totalConnections: 4,
    avgConnections: 0.8,
    isolatedNodes: [{ title: 'Newspaper Press', category: 'cultural' }],
    linearPct: 100,
    connectionTypes: [
      { type: 'Influenced',        count: 3 },
      { type: 'Was a response to', count: 1 },
    ],
  },
}

function getCatColor(id) {
  return IMPACT_CATEGORIES.find(c => c.id === id)?.color || '#808080'
}

function getCatLabel(id) {
  return IMPACT_CATEGORIES.find(c => c.id === id)?.label || id
}

function InsightBox({ color = '#F9B429', children }) {
  return (
    <div className={styles.insightBox} style={{ borderColor: color, background: `${color}12` }}>
      <div className={styles.insightIcon} style={{ color }}>⚠</div>
      <div>{children}</div>
    </div>
  )
}

function DonutChart({ pct, color, size = 120 }) {
  const r = 44
  const circ = 2 * Math.PI * r
  const dash = (pct / 100) * circ
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <circle cx="50" cy="50" r={r} fill="none" stroke="#E0E0E0" strokeWidth="12" />
      <circle
        cx="50" cy="50" r={r}
        fill="none"
        stroke={color}
        strokeWidth="12"
        strokeDasharray={`${dash} ${circ}`}
        strokeLinecap="round"
        transform="rotate(-90 50 50)"
        style={{ transition: 'stroke-dasharray 0.6s ease' }}
      />
      <text x="50" y="50" textAnchor="middle" dominantBaseline="central" fontSize="18" fontWeight="700" fill={color} fontFamily="Satoshi, sans-serif">
        {pct}%
      </text>
    </svg>
  )
}

export default function Insights() {
  const navigate = useNavigate()
  const [activeSession, setActiveSession] = useState('all')
  const data = DATA[activeSession]

  const lowestImpact = [...data.impactCoverage].sort((a, b) => a.pct - b.pct)[0]
  const maxConnType = data.connectionTypes[0]
  const maxConnCount = Math.max(...data.connectionTypes.map(c => c.count))

  return (
    <div className={styles.page}>
      <Nav variant="app" />
      <div className={styles.container}>

        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Class Patterns.</h1>
          <p className={styles.subtitle}>Year 7A · British Industrial Revolution · 4 sessions · 5 nodes per session</p>
        </div>

        {/* Session tabs */}
        <div className={styles.tabs}>
          {SESSIONS.map(s => (
            <button
              key={s.id}
              className={`${styles.tab} ${activeSession === s.id ? styles.tabActive : ''}`}
              onClick={() => setActiveSession(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Top row: Impact coverage + Connectivity */}
        <div className={styles.topGrid}>

          {/* Impact coverage */}
          <div className={styles.card}>
            <div className={styles.cardTitle}>Impact coverage</div>
            <div className={styles.cardDesc}>How often each impact category has appeared across all sessions and clusters.</div>

            <div className={styles.barList}>
              {data.impactCoverage.map(item => {
                const cat = IMPACT_CATEGORIES.find(c => c.id === item.id)
                return (
                  <div key={item.id} className={styles.barRow}>
                    <div className={styles.barLabel}>
                      <div className={styles.barDot} style={{ background: cat.color }} />
                      <span>{cat.label}</span>
                    </div>
                    <div className={styles.barTrack}>
                      <div
                        className={styles.barFill}
                        style={{ width: `${item.pct}%`, background: cat.color }}
                      />
                    </div>
                    <div className={styles.barPct}>{item.pct}%</div>
                  </div>
                )
              })}
            </div>

            {lowestImpact.pct < 20 && (
              <InsightBox color="#F9B429">
                <strong style={{ color: '#F9B429' }}>{getCatLabel(lowestImpact.id)} impact is rarely considered.</strong>
                <br />
                Only {lowestImpact.pct}% of nodes across all sessions included a {getCatLabel(lowestImpact.id).toLowerCase()} dimension — worth prompting students to think beyond the material.
              </InsightBox>
            )}
          </div>

          {/* Connectivity patterns */}
          <div className={styles.card}>
            <div className={styles.cardTitle}>Connectivity patterns</div>
            <div className={styles.cardDesc}>How well-connected nodes are across all sessions.</div>

            <div className={styles.statsRow}>
              <div className={styles.statBox}>
                <div className={styles.statNum}>{data.totalConnections}</div>
                <div className={styles.statLabel}>Total connections made</div>
              </div>
              <div className={styles.statBox}>
                <div className={styles.statNum}>{data.avgConnections}</div>
                <div className={styles.statLabel}>Avg. connections per node</div>
              </div>
              <div className={styles.statBox}>
                <div className={styles.statNum} style={{ color: '#F24822' }}>{data.isolatedNodes.length}</div>
                <div className={styles.statLabel}>Isolated nodes this topic</div>
              </div>
            </div>

            {data.isolatedNodes.length > 0 && (
              <>
                <div className={styles.isolatedLabel}>ISOLATED NODES — NO CONNECTIONS MADE</div>
                <div className={styles.isolatedList}>
                  {data.isolatedNodes.map((node, i) => (
                    <div key={i} className={styles.isolatedRow}>
                      <span className={styles.isolatedTitle}>{node.title}</span>
                      <span className={styles.catPill} style={{ background: getCatColor(node.category) }}>
                        {getCatLabel(node.category)}
                      </span>
                    </div>
                  ))}
                </div>
                <InsightBox color="#F9B429">
                  <strong style={{ color: '#F9B429' }}>{data.isolatedNodes.length} node{data.isolatedNodes.length > 1 ? 's have' : ' has'} no connections.</strong> These might be worth revisiting — do students understand how they relate to the wider system?
                </InsightBox>
              </>
            )}
          </div>
        </div>

        {/* Linear thinking */}
        <div className={styles.card}>
          <div className={styles.cardTitle}>Linear thinking detected</div>
          <div className={styles.cardDesc}>
            Flagged when more than 95% of connections run strictly left to right — suggesting students may be thinking in chains rather than systems.
          </div>
          <div className={styles.linearRow}>
            <DonutChart pct={data.linearPct} color="#F24822" size={120} />
            <div className={styles.linearText}>
              <strong>{data.linearPct}% of connections</strong> made across all sessions run strictly left to right — from earlier to later events.
              {data.linearPct >= 95
                ? ' Students may not yet be seeing feedback loops, mutual influences, or causes that span time periods.'
                : ' Some non-linear connections were made — students are beginning to think about feedback loops and mutual influences.'
              }
            </div>
          </div>
        </div>

        {/* Connection types */}
        <div className={styles.card}>
          <div className={styles.cardTitle}>Connection language</div>
          <div className={styles.cardDesc}>Which relationship types students are using to describe connections between nodes.</div>
          <div className={styles.connTypeList}>
            {data.connectionTypes.map((ct, i) => (
              <div key={i} className={styles.connTypeRow}>
                <span className={styles.connTypeLabel}>{ct.type}</span>
                <div className={styles.connTypeTrack}>
                  <div
                    className={styles.connTypeFill}
                    style={{ width: `${(ct.count / maxConnCount) * 100}%` }}
                  />
                </div>
                <span className={styles.connTypeCount}>{ct.count}</span>
              </div>
            ))}
          </div>
          {data.connectionTypes.length === 1 && (
            <InsightBox color="#F9B429">
              <strong style={{ color: '#F9B429' }}>Only one connection type used.</strong> Students may benefit from prompting to use a wider range of relationship language.
            </InsightBox>
          )}
        </div>

      </div>
    </div>
  )
}