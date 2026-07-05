import { createContext, useContext, useState } from 'react'

const ClassesContext = createContext()

export function ClassesProvider({ children }) {
  const [classes, setClasses] = useState([])

  const addClass = (newClass) => {
    setClasses(prev => [...prev, {
      id: Date.now(),
      name: newClass.name,
      sessions: 0,
      lastSession: 'No sessions yet'
    }])
  }

  return (
    <ClassesContext.Provider value={{ classes, addClass }}>
      {children}
    </ClassesContext.Provider>
  )
}

export function useClasses() {
  return useContext(ClassesContext)
}