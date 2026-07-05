import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Landing from './pages/Landing'
import SignUp from './pages/SignUp'
import Dashboard from './pages/Dashboard'
import Classes from './pages/Classes'
import NewSession from './pages/NewSession'
import Resources from './pages/Resources'
import SessionMap from './pages/SessionMap'
import NewClass from './pages/NewClass'
import ClassMap from './pages/ClassMap'
import Insights from './pages/Insights'
import Exhibition from './pages/Exhibition'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/session/map" element={<SessionMap />} />
        <Route path="/" element={<Landing />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/classes" element={<Classes />} />
        <Route path="/classes/new" element={<NewClass />} />
        <Route path="/session/new" element={<NewSession />} />
        <Route path="/resources" element={<Resources />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/map" element={<ClassMap />} />
        <Route path="*" element={<Navigate to="/" />} />
        <Route path="/exhibition" element={<Exhibition />} />
      </Routes>
    </BrowserRouter>
  )
}