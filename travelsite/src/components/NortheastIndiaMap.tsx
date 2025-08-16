'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MapPin, Users, Star, Mountain, Waves, Landmark } from 'lucide-react'
import { useStateContext } from '@/contexts/StateContext'

interface StateInfo {
  id: string
  name: string
  capital: string
  position: { x: number; y: number }
  highlights: string[]
  icon: React.ComponentType<any>
  color: string
}

const stateInfo: StateInfo[] = [
  {
    id: 'arunachal-pradesh',
    name: 'Arunachal Pradesh',
    capital: 'Itanagar',
    position: { x: 75, y: 25 },
    highlights: ['Tawang Monastery', 'Sela Pass', 'Ziro Valley'],
    icon: Mountain,
    color: 'bg-blue-500'
  },
  {
    id: 'assam',
    name: 'Assam',
    capital: 'Dispur',
    position: { x: 60, y: 50 },
    highlights: ['Kaziranga National Park', 'Majuli Island', 'Brahmaputra River'],
    icon: Waves,
    color: 'bg-green-500'
  },
  {
    id: 'manipur',
    name: 'Manipur',
    capital: 'Imphal',
    position: { x: 45, y: 65 },
    highlights: ['Loktak Lake', 'Keibul Lamjao', 'Imphal Valley'],
    icon: Waves,
    color: 'bg-purple-500'
  },
  {
    id: 'meghalaya',
    name: 'Meghalaya',
    capital: 'Shillong',
    position: { x: 40, y: 75 },
    highlights: ['Living Root Bridges', 'Cherrapunji', 'Mawlynnong'],
    icon: Mountain,
    color: 'bg-emerald-500'
  },
  {
    id: 'mizoram',
    name: 'Mizoram',
    capital: 'Aizawl',
    position: { x: 50, y: 85 },
    highlights: ['Phawngpui Peak', 'Tam Dil Lake', 'Vantawng Falls'],
    icon: Mountain,
    color: 'bg-orange-500'
  },
  {
    id: 'nagaland',
    name: 'Nagaland',
    capital: 'Kohima',
    position: { x: 55, y: 45 },
    highlights: ['Hornbill Festival', 'Dzükou Valley', 'Kohima War Cemetery'],
    icon: Landmark,
    color: 'bg-red-500'
  },
  {
    id: 'sikkim',
    name: 'Sikkim',
    capital: 'Gangtok',
    position: { x: 35, y: 35 },
    highlights: ['Kanchenjunga Peak', 'Tsomgo Lake', 'Nathula Pass'],
    icon: Mountain,
    color: 'bg-cyan-500'
  },
  {
    id: 'tripura',
    name: 'Tripura',
    capital: 'Agartala',
    position: { x: 25, y: 80 },
    highlights: ['Ujjayanta Palace', 'Unakoti', 'Neermahal'],
    icon: Landmark,
    color: 'bg-pink-500'
  }
]

export default function NortheastIndiaMap() {
  const [hoveredState, setHoveredState] = useState<string | null>(null)
  const { selectedState, setSelectedState } = useStateContext()

  const handleStateClick = (stateId: string) => {
    setSelectedState(stateId)
    // Scroll to packages section after selecting state
    setTimeout(() => {
      const packagesSection = document.getElementById('packages-section')
      if (packagesSection) {
        packagesSection.scrollIntoView({ behavior: 'smooth' })
      }
    }, 100)
  }

  const getStateInfo = (stateId: string) => {
    return stateInfo.find(state => state.id === stateId)
  }

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore Northeast India</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Click on any state to discover its unique attractions, culture, and travel experiences. Each state offers something special for every type of traveler.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Interactive Map */}
          <div className="lg:col-span-2">
            <Card className="relative overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Interactive State Map
                </CardTitle>
                <CardDescription>
                  Click on any state to explore its destinations and packages
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative w-full h-96 bg-gradient-to-br from-green-100 to-blue-100 rounded-lg overflow-hidden">
                  {/* Simplified Northeast India Map */}
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {/* Background */}
                    <rect width="100" height="100" fill="#f0f9ff" />
                    
                    {/* State boundaries (simplified) */}
                    {stateInfo.map((state) => {
                      const isSelected = selectedState === state.id
                      const isHovered = hoveredState === state.id
                      
                      return (
                        <g key={state.id}>
                          {/* State area (simplified shapes) */}
                          <circle
                            cx={state.position.x}
                            cy={state.position.y}
                            r={isSelected ? 12 : isHovered ? 10 : 8}
                            fill={isSelected ? state.color.replace('bg-', '#') : isHovered ? state.color.replace('bg-', '#') + '80' : state.color.replace('bg-', '#') + '40'}
                            stroke={isSelected ? '#ffffff' : state.color.replace('bg-', '#')}
                            strokeWidth={isSelected ? 3 : 2}
                            className="cursor-pointer transition-all duration-200 hover:scale-110"
                            onMouseEnter={() => setHoveredState(state.id)}
                            onMouseLeave={() => setHoveredState(null)}
                            onClick={() => handleStateClick(state.id)}
                          />
                          
                          {/* State label */}
                          <text
                            x={state.position.x}
                            y={state.position.y + 15}
                            textAnchor="middle"
                            fontSize="3"
                            fill="#374151"
                            fontWeight="bold"
                            className="pointer-events-none select-none"
                          >
                            {state.name.split(' ')[0]}
                          </text>
                        </g>
                      )
                    })}
                    
                    {/* Connection lines between neighboring states */}
                    <line x1="35" y1="35" x2="55" y2="25" stroke="#d1d5db" strokeWidth="0.5" />
                    <line x1="55" y1="25" x2="75" y2="25" stroke="#d1d5db" strokeWidth="0.5" />
                    <line x1="60" y1="50" x2="55" y2="45" stroke="#d1d5db" strokeWidth="0.5" />
                    <line x1="60" y1="50" x2="45" y2="65" stroke="#d1d5db" strokeWidth="0.5" />
                    <line x1="45" y1="65" x2="40" y2="75" stroke="#d1d5db" strokeWidth="0.5" />
                    <line x1="40" y1="75" x2="50" y2="85" stroke="#d1d5db" strokeWidth="0.5" />
                    <line x1="40" y1="75" x2="25" y2="80" stroke="#d1d5db" strokeWidth="0.5" />
                  </svg>
                  
                  {/* Map Legend */}
                  <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
                    <h4 className="font-semibold text-sm mb-2">Legend</h4>
                    <div className="space-y-1 text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span>Himalayan Region</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span>Brahmaputra Valley</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span>Hill States</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* State Information Panel */}
          <div className="space-y-6">
            {hoveredState && (
              <Card className="animate-in slide-in-from-right-5">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    {(() => {
                      const state = getStateInfo(hoveredState)
                      return state ? <state.icon className="h-5 w-5" /> : null
                    })()}
                    {getStateInfo(hoveredState)?.name}
                  </CardTitle>
                  <CardDescription>
                    Capital: {getStateInfo(hoveredState)?.capital}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-sm mb-2">Top Attractions</h4>
                      <div className="space-y-1">
                        {getStateInfo(hoveredState)?.highlights.map((highlight, index) => (
                          <div key={index} className="flex items-center gap-2 text-sm">
                            <Star className="h-3 w-3 text-yellow-500" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <Button 
                      className="w-full" 
                      onClick={() => handleStateClick(hoveredState)}
                    >
                      Explore {getStateInfo(hoveredState)?.name}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Northeast India Quick Facts</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Total States</span>
                  </div>
                  <Badge variant="secondary">8</Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Mountain className="h-4 w-4 text-green-500" />
                    <span className="text-sm">Mountain Peaks</span>
                  </div>
                  <Badge variant="secondary">100+</Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Waves className="h-4 w-4 text-blue-500" />
                    <span className="text-sm">Major Rivers</span>
                  </div>
                  <Badge variant="secondary">6</Badge>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Landmark className="h-4 w-4 text-purple-500" />
                    <span className="text-sm">Tribal Communities</span>
                  </div>
                  <Badge variant="secondary">200+</Badge>
                </div>
              </CardContent>
            </Card>

            {/* Selected State Info */}
            {selectedState && (
              <Card className="border-primary">
                <CardHeader>
                  <CardTitle className="text-primary">Currently Exploring</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full ${getStateInfo(selectedState)?.color} flex items-center justify-center`}>
                      {(() => {
                        const state = getStateInfo(selectedState)
                        return state ? <state.icon className="h-5 w-5 text-white" /> : null
                      })()}
                    </div>
                    <div>
                      <p className="font-semibold">{getStateInfo(selectedState)?.name}</p>
                      <p className="text-sm text-muted-foreground">
                        Viewing packages and attractions
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* State Highlights Grid */}
        <div className="mt-12">
          <h3 className="text-2xl font-bold mb-6 text-center">Discover Each State</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {stateInfo.map((state) => {
              const IconComponent = state.icon
              const isSelected = selectedState === state.id
              
              return (
                <Card 
                  key={state.id}
                  className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                    isSelected ? 'ring-2 ring-primary border-primary' : ''
                  }`}
                  onClick={() => handleStateClick(state.id)}
                  onMouseEnter={() => setHoveredState(state.id)}
                  onMouseLeave={() => setHoveredState(null)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-8 h-8 rounded-full ${state.color} flex items-center justify-center`}>
                        <IconComponent className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-sm">{state.name}</h4>
                        <p className="text-xs text-muted-foreground">{state.capital}</p>
                      </div>
                    </div>
                    <div className="space-y-1">
                      {state.highlights.slice(0, 2).map((highlight, index) => (
                        <div key={index} className="flex items-center gap-1 text-xs text-muted-foreground">
                          <MapPin className="h-2 w-2" />
                          <span className="truncate">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}