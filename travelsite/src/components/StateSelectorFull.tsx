'use client'

import { useStateContext } from '@/contexts/StateContext'
import StateSelector from './StateSelector'

export default function StateSelectorFull() {
  const { selectedState, setSelectedState } = useStateContext()
  
  return (
    <StateSelector 
      selectedState={selectedState}
      onStateChange={setSelectedState}
    />
  )
}