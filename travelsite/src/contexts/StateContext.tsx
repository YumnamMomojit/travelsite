'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

interface StateContextType {
  selectedState: string
  setSelectedState: (state: string) => void
  userLocation: string | null
  setUserLocation: (location: string | null) => void
}

const StateContext = createContext<StateContextType | undefined>(undefined)

export function StateProvider({ children }: { children: ReactNode }) {
  const [selectedState, setSelectedState] = useState<string>('')
  const [userLocation, setUserLocation] = useState<string | null>(null)

  return (
    <StateContext.Provider value={{
      selectedState,
      setSelectedState,
      userLocation,
      setUserLocation
    }}>
      {children}
    </StateContext.Provider>
  )
}

export function useStateContext() {
  const context = useContext(StateContext)
  if (context === undefined) {
    throw new Error('useStateContext must be used within a StateProvider')
  }
  return context
}