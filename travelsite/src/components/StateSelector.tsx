'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { MapPin, Locate, X } from 'lucide-react'

interface StateSelectorProps {
  selectedState: string
  onStateChange: (state: string) => void
  compact?: boolean
}

const northeastStates = [
  { id: 'arunachal-pradesh', name: 'Arunachal Pradesh', capital: 'Itanagar' },
  { id: 'assam', name: 'Assam', capital: 'Dispur' },
  { id: 'manipur', name: 'Manipur', capital: 'Imphal' },
  { id: 'meghalaya', name: 'Meghalaya', capital: 'Shillong' },
  { id: 'mizoram', name: 'Mizoram', capital: 'Aizawl' },
  { id: 'nagaland', name: 'Nagaland', capital: 'Kohima' },
  { id: 'sikkim', name: 'Sikkim', capital: 'Gangtok' },
  { id: 'tripura', name: 'Tripura', capital: 'Agartala' }
]

export default function StateSelector({ selectedState, onStateChange, compact = false }: StateSelectorProps) {
  const [userLocation, setUserLocation] = useState<string | null>(null)
  const [detectingLocation, setDetectingLocation] = useState(false)
  const [locationError, setLocationError] = useState<string | null>(null)
  const [locationPermission, setLocationPermission] = useState<'granted' | 'denied' | 'prompt' | null>(null)

  // Check location permission on component mount
  useEffect(() => {
    checkLocationPermission()
  }, [])

  const checkLocationPermission = async () => {
    try {
      if ('permissions' in navigator) {
        const permission = await navigator.permissions.query({ name: 'geolocation' })
        setLocationPermission(permission.state as 'granted' | 'denied' | 'prompt')
        
        permission.addEventListener('change', () => {
          setLocationPermission(permission.state as 'granted' | 'denied' | 'prompt')
        })
      }
    } catch (error) {
      console.error('Error checking location permission:', error)
    }
  }

  const detectUserLocation = async () => {
    setDetectingLocation(true)
    setLocationError(null)
    
    try {
      if (!('geolocation' in navigator)) {
        throw new Error('Geolocation is not supported by your browser')
      }

      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(
          resolve,
          reject,
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 300000 // 5 minutes
          }
        )
      })
      
      const { latitude, longitude } = position.coords
      
      // Enhanced geocoding to determine which state the user is in
      const detectedState = await getStateFromCoordinates(latitude, longitude)
      if (detectedState) {
        setUserLocation(detectedState)
        onStateChange(detectedState)
        setLocationPermission('granted')
      } else {
        setLocationError('You appear to be outside Northeast India. Please select a state manually.')
      }
    } catch (error: any) {
      console.error('Error detecting location:', error)
      if (error.code === 1) {
        setLocationError('Location access denied. Please enable location services or select a state manually.')
        setLocationPermission('denied')
      } else if (error.code === 2) {
        setLocationError('Location unavailable. Please check your device settings or select a state manually.')
      } else if (error.code === 3) {
        setLocationError('Location request timed out. Please try again or select a state manually.')
      } else {
        setLocationError(error.message || 'Failed to detect location. Please select a state manually.')
      }
    } finally {
      setDetectingLocation(false)
    }
  }

  const getStateFromCoordinates = async (lat: number, lng: number): Promise<string | null> => {
    // Enhanced coordinate bounds for Northeast India states with more precision
    const stateBounds: { [key: string]: { north: number; south: number; east: number; west: number } } = {
      'arunachal-pradesh': { north: 29.5, south: 26.5, east: 97.5, west: 91.5 },
      'assam': { north: 27.5, south: 24.5, east: 96.5, west: 89.5 },
      'manipur': { north: 25.5, south: 23.5, east: 94.5, west: 93.5 },
      'meghalaya': { north: 26.5, south: 24.5, east: 92.5, west: 90.5 },
      'mizoram': { north: 24.5, south: 21.5, east: 93.5, west: 92.5 },
      'nagaland': { north: 27.5, south: 25.5, east: 95.5, west: 93.5 },
      'sikkim': { north: 28.5, south: 27.5, east: 89.5, west: 88.5 },
      'tripura': { north: 24.5, south: 22.5, east: 92.5, west: 91.5 }
    }

    // Check if coordinates are within Northeast India region first
    const neIndiaBounds = { north: 29.5, south: 21.5, east: 97.5, west: 88.5 }
    if (lat > neIndiaBounds.north || lat < neIndiaBounds.south || 
        lng > neIndiaBounds.east || lng < neIndiaBounds.west) {
      return null
    }

    // Find which specific state
    for (const [stateId, bounds] of Object.entries(stateBounds)) {
      if (lat <= bounds.north && lat >= bounds.south && lng <= bounds.east && lng >= bounds.west) {
        return stateId
      }
    }
    
    return null
  }

  const clearSelection = () => {
    onStateChange('')
    setUserLocation(null)
  }

  const selectedStateName = northeastStates.find(state => state.id === selectedState)?.name || ''

  // Get location button text and status
  const getLocationButtonText = () => {
    if (detectingLocation) return 'Detecting...'
    if (locationPermission === 'denied') return 'Denied'
    if (compact) return '📍'
    if (locationPermission === 'granted') return 'Use My Location'
    return 'Use My Location'
  }

  const getLocationButtonVariant = () => {
    if (locationPermission === 'denied') return 'destructive' as const
    return compact ? 'ghost' as const : 'outline' as const
  }

  // Compact mode for header integration
  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <Select value={selectedState} onValueChange={onStateChange}>
          <SelectTrigger className="w-40">
            <SelectValue placeholder="Select state" />
          </SelectTrigger>
          <SelectContent>
            {northeastStates.map((state) => (
              <SelectItem key={state.id} value={state.id}>
                {state.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        
        <Button
          variant={getLocationButtonVariant()}
          size="icon"
          onClick={detectUserLocation}
          disabled={detectingLocation || locationPermission === 'denied'}
          title={locationPermission === 'denied' ? 'Location access denied' : 'Detect your location'}
        >
          <Locate className="h-4 w-4" />
        </Button>
        
        {selectedState && (
          <Button
            variant="ghost"
            size="icon"
            onClick={clearSelection}
            className="h-8 w-8"
            title="Clear selection"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>
    )
  }

  // Full mode for standalone usage

  return (
    <div className="bg-white border-b shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>Explore Northeast India:</span>
          </div>
          
          <div className="flex items-center gap-2 flex-1">
            <Select value={selectedState} onValueChange={onStateChange}>
              <SelectTrigger className="w-full sm:w-64">
                <SelectValue placeholder="Select a state" />
              </SelectTrigger>
              <SelectContent>
                {northeastStates.map((state) => (
                  <SelectItem key={state.id} value={state.id}>
                    <div className="flex items-center gap-2">
                      <span>{state.name}</span>
                      <Badge variant="outline" className="text-xs">
                        {state.capital}
                      </Badge>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            
            {selectedState && (
              <Button
                variant="ghost"
                size="icon"
                onClick={clearSelection}
                className="h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            )}
          </div>
          
          <Button
            variant={getLocationButtonVariant()}
            size="sm"
            onClick={detectUserLocation}
            disabled={detectingLocation || locationPermission === 'denied'}
            className="whitespace-nowrap"
            title={locationPermission === 'denied' ? 'Location access denied. Please check browser settings.' : 'Detect your current location'}
          >
            <Locate className="h-4 w-4 mr-2" />
            {getLocationButtonText()}
          </Button>
        </div>
        
        {/* Status messages */}
        <div className="mt-2 space-y-1">
          {userLocation && (
            <div className="text-sm text-green-600 flex items-center gap-1">
              <Locate className="h-3 w-3" />
              Detected: {northeastStates.find(s => s.id === userLocation)?.name}
            </div>
          )}
          
          {locationError && (
            <div className="text-sm text-red-600 flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              {locationError}
            </div>
          )}
          
          {locationPermission === 'prompt' && !userLocation && !locationError && (
            <div className="text-xs text-muted-foreground">
              Click "Use My Location" to automatically detect your state
            </div>
          )}
        </div>
      </div>
    </div>
  )
}