'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Calendar as CalendarComponent } from '@/components/ui/calendar'
import { Plane, MapPin, Users, Star, Calendar, ArrowRight, Heart, Search, ChevronsUpDown, Plus, Minus } from 'lucide-react'
import { format } from 'date-fns'
import Link from 'next/link'
import { useStateContext } from '@/contexts/StateContext'
import StateSelector from '@/components/StateSelector'
import NortheastIndiaMap from '@/components/NortheastIndiaMap'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [email, setEmail] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [selectedDestination, setSelectedDestination] = useState<string | null>(null)
  const { selectedState, setSelectedState } = useStateContext()

  // Date selection state
  const [dateOpen, setDateOpen] = useState(false)
  const [checkInDate, setCheckInDate] = useState<Date | undefined>(undefined)
  const [checkOutDate, setCheckOutDate] = useState<Date | undefined>(undefined)

  // Travelers selection state
  const [travelersOpen, setTravelersOpen] = useState(false)
  const [adults, setAdults] = useState(2)
  const [children, setChildren] = useState(0)
  const [infants, setInfants] = useState(0)

  // State-specific data
  const stateData = {
    'arunachal-pradesh': {
      name: 'Arunachal Pradesh',
      heroImages: ['/arunachal-hero1.jpg', '/arunachal-hero2.jpg', '/arunachal-hero3.jpg'],
      heroTitle: 'Discover the Land of Dawn-Lit Mountains',
      heroDescription: 'Explore pristine landscapes, ancient monasteries, and tribal cultures in India\'s easternmost state.',
      destinations: ['Tawang', 'Ziro Valley', 'Sela Pass', 'Bomdila', 'Dirang'],
      highlights: ['Tawang Monastery', 'Sela Pass', 'Ziro Valley', 'Tribal Cultures', 'Himalayan Views']
    },
    'assam': {
      name: 'Assam',
      heroImages: ['/assam-hero1.jpg', '/assam-hero2.jpg', '/assam-hero3.jpg'],
      heroTitle: 'Experience the Tea Gardens and Wildlife',
      heroDescription: 'Discover the land of Brahmaputra, one-horned rhinos, and rich Assamese culture.',
      destinations: ['Kaziranga', 'Majuli', 'Guwahati', 'Sivasagar', 'Manas'],
      highlights: ['Kaziranga National Park', 'Majuli Island', 'Brahmaputra River', 'Tea Gardens', 'Kamakhya Temple']
    },
    'manipur': {
      name: 'Manipur',
      heroImages: ['/manipur-hero1.jpg', '/manipur-hero2.jpg', '/manipur-hero3.jpg'],
      heroTitle: 'Jewel of India',
      heroDescription: 'Explore the floating Loktak Lake and rich Manipuri culture and traditions.',
      destinations: ['Loktak Lake', 'Imphal', 'Moirang', 'Keibul Lamjao', 'Moreh'],
      highlights: ['Loktak Lake', 'Keibul Lamjao Park', 'Imphal Valley', 'Manipuri Dance', 'Border Town Moreh']
    },
    'meghalaya': {
      name: 'Meghalaya',
      heroImages: ['/meghalaya-hero1.jpg', '/meghalaya-hero2.jpg', '/meghalaya-hero3.jpg'],
      heroTitle: 'Abode of the Clouds',
      heroDescription: 'Discover living root bridges, cleanest villages, and highest rainfall regions.',
      destinations: ['Shillong', 'Cherrapunji', 'Mawlynnong', 'Dawki', 'Jowai'],
      highlights: ['Living Root Bridges', 'Cherrapunji', 'Mawlynnong Village', 'Dawki River', 'Shillong Peak']
    },
    'mizoram': {
      name: 'Mizoram',
      heroImages: ['/mizoram-hero1.jpg', '/mizoram-hero2.jpg', '/mizoram-hero3.jpg'],
      heroTitle: 'Land of the Highlanders',
      heroDescription: 'Experience the rolling hills, vibrant culture, and warm hospitality of Mizoram.',
      destinations: ['Aizawl', 'Champhai', 'Reiek', 'Tam Dil', 'Phawngpui'],
      highlights: ['Phawngpui Peak', 'Aizawl City', 'Champhai Valley', 'Reiek Hill', 'Mizo Culture']
    },
    'nagaland': {
      name: 'Nagaland',
      heroImages: ['/nagaland-hero1.jpg', '/nagaland-hero2.jpg', '/nagaland-hero3.jpg'],
      heroTitle: 'Land of Festivals',
      heroDescription: 'Discover vibrant tribal cultures, Hornbill Festival, and pristine landscapes.',
      destinations: ['Kohima', 'Dimapur', 'Mokokchung', 'Mon', 'Dzükou Valley'],
      highlights: ['Hornbill Festival', 'Kohima War Cemetery', 'Dzükou Valley', 'Tribal Villages', 'Naga Heritage']
    },
    'sikkim': {
      name: 'Sikkim',
      heroImages: ['/sikkim-hero1.jpg', '/sikkim-hero2.jpg', '/sikkim-hero3.jpg'],
      heroTitle: 'Land of Mystic Beauty',
      heroDescription: 'Explore Himalayan peaks, monasteries, and breathtaking valleys.',
      destinations: ['Gangtok', 'Tsomgo Lake', 'Nathula Pass', 'Yumthang', 'Pelling'],
      highlights: ['Kanchenjunga Peak', 'Tsomgo Lake', 'Nathula Pass', 'Yumthang Valley', 'Rumtek Monastery']
    },
    'tripura': {
      name: 'Tripura',
      heroImages: ['/tripura-hero1.jpg', '/tripura-hero2.jpg', '/tripura-hero3.jpg'],
      heroTitle: 'Land of Beautiful Palaces',
      heroDescription: 'Discover ancient temples, royal palaces, and rich cultural heritage.',
      destinations: ['Agartala', 'Unakoti', 'Neermahal', 'Jampui Hills', 'Sepahijala'],
      highlights: ['Ujjayanta Palace', 'Unakoti Rock Carvings', 'Neermahal Palace', 'Jampui Hills', 'Tripura Sundari Temple']
    }
  }

  // Default data when no state is selected
  const defaultData = {
    name: 'Northeast India',
    heroImages: ['/northeast-hero1.jpg', '/northeast-hero2.jpg', '/northeast-hero3.jpg'],
    heroTitle: 'Discover the Enchanting Northeast India',
    heroDescription: 'Explore 8 amazing states with diverse cultures, pristine landscapes, and unforgettable experiences.',
    destinations: ['Arunachal Pradesh', 'Assam', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Sikkim', 'Tripura'],
    highlights: ['Himalayan Peaks', 'Tribal Cultures', 'Pristine Nature', 'Ancient Temples', 'Unique Traditions']
  }

  const currentState = selectedState ? stateData[selectedState as keyof typeof stateData] : defaultData
  const heroImages = currentState.heroImages

  // Comprehensive search data for Northeast India destinations
  const searchDestinations = [
    // Arunachal Pradesh
    { id: 'tawang', name: 'Tawang', state: 'arunachal-pradesh', type: 'destination', description: 'Home to the famous Tawang Monastery' },
    { id: 'bomdila', name: 'Bomdila', state: 'arunachal-pradesh', type: 'destination', description: 'Scenic hill station with monasteries' },
    { id: 'ziro', name: 'Ziro Valley', state: 'arunachal-pradesh', type: 'destination', description: 'Beautiful valley known for Apatani tribe' },
    { id: 'sela-pass', name: 'Sela Pass', state: 'arunachal-pradesh', type: 'destination', description: 'High mountain pass with sacred lake' },
    { id: 'namdapha', name: 'Namdapha National Park', state: 'arunachal-pradesh', type: 'destination', description: 'Biodiversity hotspot in Eastern Himalayas' },
    
    // Assam
    { id: 'kaziranga', name: 'Kaziranga National Park', state: 'assam', type: 'destination', description: 'Home to one-horned rhinoceros' },
    { id: 'majuli', name: 'Majuli Island', state: 'assam', type: 'destination', description: 'World\'s largest river island' },
    { id: 'guwahati', name: 'Guwahati', state: 'assam', type: 'city', description: 'Gateway to Northeast India' },
    { id: 'manas', name: 'Manas National Park', state: 'assam', type: 'destination', description: 'UNESCO World Heritage Site' },
    { id: 'sivasagar', name: 'Sivasagar', state: 'assam', type: 'city', description: 'Historic Ahom capital' },
    
    // Manipur
    { id: 'loktak', name: 'Loktak Lake', state: 'manipur', type: 'destination', description: 'Largest freshwater lake in Northeast India' },
    { id: 'imphal', name: 'Imphal', state: 'manipur', type: 'city', description: 'Capital of Manipur' },
    { id: 'keibul-lamjao', name: 'Keibul Lamjao Park', state: 'manipur', type: 'destination', description: 'Only floating national park in the world' },
    { id: 'moirang', name: 'Moirang', state: 'manipur', type: 'destination', description: 'Historic town with INA memorial' },
    
    // Meghalaya
    { id: 'cherrapunji', name: 'Cherrapunji', state: 'meghalaya', type: 'destination', description: 'One of the wettest places on Earth' },
    { id: 'shillong', name: 'Shillong', state: 'meghalaya', type: 'city', description: 'Scotland of the East' },
    { id: 'mawlynnong', name: 'Mawlynnong', state: 'meghalaya', type: 'destination', description: 'Cleanest village in Asia' },
    { id: 'dawki', name: 'Dawki', state: 'meghalaya', type: 'destination', description: 'Crystal clear Umngot River' },
    { id: 'living-roots', name: 'Living Root Bridges', state: 'meghalaya', type: 'destination', description: 'Unique bio-engineering wonders' },
    
    // Mizoram
    { id: 'aizawl', name: 'Aizawl', state: 'mizoram', type: 'city', description: 'Scenic capital of Mizoram' },
    { id: 'phawngpui', name: 'Phawngpui Peak', state: 'mizoram', type: 'destination', description: 'Highest peak in Mizoram' },
    { id: 'tam-dil', name: 'Tam Dil Lake', state: 'mizoram', type: 'destination', description: 'Beautiful natural lake' },
    { id: 'vantawng', name: 'Vantawng Falls', state: 'mizoram', type: 'destination', description: 'Highest waterfall in Mizoram' },
    
    // Nagaland
    { id: 'kohima', name: 'Kohima', state: 'nagaland', type: 'city', description: 'Capital of Nagaland' },
    { id: 'dzukou', name: 'Dzükou Valley', state: 'nagaland', type: 'destination', description: 'Valley of flowers of Nagaland' },
    { id: 'dimapur', name: 'Dimapur', state: 'nagaland', type: 'city', description: 'Commercial hub of Nagaland' },
    { id: 'mon', name: 'Mon District', state: 'nagaland', type: 'destination', description: 'Land of the Konyak Nagas' },
    
    // Sikkim
    { id: 'gangtok', name: 'Gangtok', state: 'sikkim', type: 'city', description: 'Capital of Sikkim' },
    { id: 'tsomgo', name: 'Tsomgo Lake', state: 'sikkim', type: 'destination', description: 'Sacred glacial lake' },
    { id: 'nathula', name: 'Nathula Pass', state: 'sikkim', type: 'destination', description: 'Indo-China border pass' },
    { id: 'pelling', name: 'Pelling', state: 'sikkim', type: 'destination', description: 'Scenic town with Kanchenjunga views' },
    { id: 'yumthang', name: 'Yumthang Valley', state: 'sikkim', type: 'destination', description: 'Valley of flowers' },
    
    // Tripura
    { id: 'agartala', name: 'Agartala', state: 'tripura', type: 'city', description: 'Capital of Tripura' },
    { id: 'ujjayanta', name: 'Ujjayanta Palace', state: 'tripura', type: 'destination', description: 'Royal palace turned museum' },
    { id: 'unakoti', name: 'Unakoti', state: 'tripura', type: 'destination', description: 'Ancient rock-cut carvings' },
    { id: 'jampui', name: 'Jampui Hills', state: 'tripura', type: 'destination', description: 'Hill station with orange orchards' }
  ]

  // Filter destinations based on selected state and search query
  const filteredDestinations = searchDestinations.filter(dest => {
    const matchesState = !selectedState || dest.state === selectedState
    const matchesQuery = !searchQuery || 
      dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dest.state.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesState && matchesQuery
  })

  // Group destinations by type for better organization
  const groupedDestinations = filteredDestinations.reduce((acc, dest) => {
    if (!acc[dest.type]) {
      acc[dest.type] = []
    }
    acc[dest.type].push(dest)
    return acc
  }, {} as Record<string, typeof searchDestinations>)

  // Featured packages data based on selected state
  const featuredPackages = selectedState ? [
    {
      id: 1,
      title: `${currentState.name} Cultural Experience`,
      description: `Immerse yourself in the rich culture and traditions of ${currentState.name}.`,
      price: selectedState === 'sikkim' ? 1599 : selectedState === 'meghalaya' ? 1299 : 999,
      duration: '5 Days / 4 Nights',
      image: `/${selectedState}-cultural.jpg`,
      rating: 4.8,
      category: 'Cultural',
      location: currentState.name
    },
    {
      id: 2,
      title: `${currentState.name} Adventure Tour`,
      description: `Experience the thrilling adventures and natural beauty of ${currentState.name}.`,
      price: selectedState === 'arunachal-pradesh' ? 1899 : selectedState === 'sikkim' ? 1799 : 1399,
      duration: '6 Days / 5 Nights',
      image: `/${selectedState}-adventure.jpg`,
      rating: 4.7,
      category: 'Adventure',
      location: currentState.name
    },
    {
      id: 3,
      title: `${currentState.name} Heritage Trail`,
      description: `Explore the historical sites and heritage of ${currentState.name}.`,
      price: 1199,
      duration: '4 Days / 3 Nights',
      image: `/${selectedState}-heritage.jpg`,
      rating: 4.6,
      category: 'Heritage',
      location: currentState.name
    },
    {
      id: 4,
      title: `${currentState.name} Nature Escape`,
      description: `Reconnect with nature in the pristine landscapes of ${currentState.name}.`,
      price: 1099,
      duration: '5 Days / 4 Nights',
      image: `/${selectedState}-nature.jpg`,
      rating: 4.9,
      category: 'Nature',
      location: currentState.name
    }
  ] : [
    {
      id: 1,
      title: 'Northeast India Grand Tour',
      description: 'Experience the best of all 8 Northeast Indian states in one comprehensive tour.',
      price: 2999,
      duration: '14 Days / 13 Nights',
      image: '/northeast-grand.jpg',
      rating: 4.9,
      category: 'Multi-State',
      location: 'Northeast India'
    },
    {
      id: 2,
      title: 'Himalayan Adventure',
      description: 'Explore the Himalayan regions of Arunachal Pradesh and Sikkim.',
      price: 1899,
      duration: '8 Days / 7 Nights',
      image: '/himalayan-adventure.jpg',
      rating: 4.8,
      category: 'Adventure',
      location: 'Arunachal Pradesh & Sikkim'
    },
    {
      id: 3,
      title: 'Cultural Northeast',
      description: 'Discover the rich cultural heritage of Assam, Manipur, and Nagaland.',
      price: 1599,
      duration: '10 Days / 9 Nights',
      image: '/cultural-northeast.jpg',
      rating: 4.7,
      category: 'Cultural',
      location: 'Assam, Manipur & Nagaland'
    },
    {
      id: 4,
      title: 'Natural Wonders',
      description: 'Explore the natural beauty of Meghalaya, Mizoram, and Tripura.',
      price: 1399,
      duration: '7 Days / 6 Nights',
      image: '/natural-wonders.jpg',
      rating: 4.6,
      category: 'Nature',
      location: 'Meghalaya, Mizoram & Tripura'
    }
  ]

  // Quick menu categories
  const categories = [
    { name: 'Family Packages', icon: Users, href: '/packages/category/family', color: 'bg-blue-500' },
    { name: 'Honeymoon', icon: Heart, href: '/packages/category/honeymoon', color: 'bg-pink-500' },
    { name: 'Group Tours', icon: Users, href: '/packages/category/group', color: 'bg-green-500' },
    { name: 'Weekend Trips', icon: Calendar, href: '/packages/category/weekend', color: 'bg-purple-500' },
    { name: 'Luxury Travel', icon: Star, href: '/packages/category/luxury', color: 'bg-yellow-500' },
    { name: 'Custom Trips', icon: MapPin, href: '/custom-trip', color: 'bg-red-500' },
  ]

  // Auto-rotate hero images
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [heroImages.length])

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    alert('Thank you for subscribing to our newsletter!')
    setEmail('')
  }

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70 z-10" />
        
        {/* Background Image Slider */}
        <div className="absolute inset-0">
          {heroImages.map((image, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                index === currentSlide ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <div className="w-full h-full bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600" />
            </div>
          ))}
        </div>

        {/* Hero Content */}
        <div className="relative z-20 h-full flex items-center justify-center text-center text-white">
          <div className="max-w-4xl mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {currentState.heroTitle}
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              {currentState.heroDescription}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" asChild className="text-lg">
                <Link href="/packages">
                  Explore Packages
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg">
                <Link href="/custom-trip">
                  Custom Trip
                  <MapPin className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>

        {/* Enhanced Search Bar */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 w-full max-w-4xl px-4">
          <div className="bg-white rounded-lg shadow-xl p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Popover open={searchOpen} onOpenChange={setSearchOpen}>
                  <PopoverTrigger asChild>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4 z-10" />
                      <div 
                        className="w-full pl-10 pr-10 py-2 border border-input bg-background rounded-md text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 cursor-pointer"
                        onClick={() => setSearchOpen(true)}
                      >
                        {selectedDestination ? (
                          <span className="text-foreground">{selectedDestination}</span>
                        ) : (
                          <span className="text-muted-foreground">
                            {selectedState ? `Search destinations in ${currentState.name}...` : 'Search Northeast India destinations...'}
                          </span>
                        )}
                      </div>
                      {selectedDestination && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedDestination(null)
                            setSearchQuery('')
                          }}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          <ChevronsUpDown className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </PopoverTrigger>
                  <PopoverContent className="w-full p-0" align="start">
                    <Command>
                      <CommandInput 
                        placeholder="Search destinations, cities, attractions..." 
                        value={searchQuery}
                        onValueChange={setSearchQuery}
                      />
                      <CommandList>
                        <CommandEmpty>
                          No destinations found. Try searching for "Kaziranga", "Tawang", "Shillong", etc.
                        </CommandEmpty>
                        {Object.entries(groupedDestinations).map(([type, destinations]) => (
                          <CommandGroup key={type} heading={type.charAt(0).toUpperCase() + type.slice(1)}>
                            {destinations.map((destination) => (
                              <CommandItem
                                key={destination.id}
                                value={destination.name}
                                onSelect={() => {
                                  setSelectedDestination(destination.name)
                                  setSearchQuery('')
                                  setSearchOpen(false)
                                  // Here you could navigate to the destination page
                                  console.log(`Selected: ${destination.name} in ${destination.state}`)
                                }}
                              >
                                <div className="flex flex-col">
                                  <div className="font-medium">{destination.name}</div>
                                  <div className="text-sm text-muted-foreground">
                                    {destination.description}
                                  </div>
                                  <Badge variant="outline" className="w-fit mt-1 text-xs">
                                    {destination.state.split('-').map(word => 
                                      word.charAt(0).toUpperCase() + word.slice(1)
                                    ).join(' ')}
                                  </Badge>
                                </div>
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        ))}
                      </CommandList>
                    </Command>
                  </PopoverContent>
                </Popover>
              </div>
              <div className="flex gap-2">
                {/* Date Selection */}
                <Popover open={dateOpen} onOpenChange={setDateOpen}>
                  <PopoverTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="flex-1 justify-start"
                      onClick={() => setDateOpen(!dateOpen)}
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      {checkInDate && checkOutDate ? (
                        <span className="text-sm">
                          {format(checkInDate, 'MMM dd')} - {format(checkOutDate, 'MMM dd')}
                        </span>
                      ) : (
                        <span className="text-muted-foreground">Dates</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <div className="p-3 space-y-3">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Check-in Date</label>
                        <CalendarComponent
                          mode="single"
                          selected={checkInDate}
                          onSelect={(date) => {
                            setCheckInDate(date)
                            if (date && checkOutDate && date >= checkOutDate) {
                              setCheckOutDate(undefined)
                            }
                          }}
                          disabled={(date) => date < new Date()}
                          initialFocus
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Check-out Date</label>
                        <CalendarComponent
                          mode="single"
                          selected={checkOutDate}
                          onSelect={setCheckOutDate}
                          disabled={(date) => !checkInDate || date <= checkInDate}
                          initialFocus
                        />
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>

                {/* Travelers Selection */}
                <Popover open={travelersOpen} onOpenChange={setTravelersOpen}>
                  <PopoverTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="flex-1 justify-start"
                      onClick={() => setTravelersOpen(!travelersOpen)}
                    >
                      <Users className="mr-2 h-4 w-4" />
                      <span className="text-sm">
                        {adults + children + infants} {adults + children + infants === 1 ? 'Traveler' : 'Travelers'}
                      </span>
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-80" align="start">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">Adults</div>
                          <div className="text-sm text-muted-foreground">Age 13+</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setAdults(Math.max(1, adults - 1))}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center">{adults}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setAdults(adults + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">Children</div>
                          <div className="text-sm text-muted-foreground">Age 2-12</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setChildren(Math.max(0, children - 1))}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center">{children}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setChildren(children + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div>
                          <div className="font-medium">Infants</div>
                          <div className="text-sm text-muted-foreground">Under 2</div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setInfants(Math.max(0, infants - 1))}
                          >
                            <Minus className="h-4 w-4" />
                          </Button>
                          <span className="w-8 text-center">{infants}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setInfants(infants + 1)}
                          >
                            <Plus className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </PopoverContent>
                </Popover>

                <Button 
                  className="flex-1"
                  onClick={() => {
                    if (selectedDestination && checkInDate && checkOutDate) {
                      // Handle search with all parameters
                      console.log(`Searching for: ${selectedDestination}`)
                      console.log(`Dates: ${format(checkInDate, 'MMM dd')} - ${format(checkOutDate, 'MMM dd')}`)
                      console.log(`Travelers: ${adults} adults, ${children} children, ${infants} infants`)
                      alert(`Search initiated for ${selectedDestination} with your selected dates and travelers!`)
                    } else {
                      alert('Please select destination, dates, and travelers to search.')
                    }
                  }}
                >
                  Search
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* State Highlights */}
      {selectedState && (
        <section className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore {currentState.name}</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Discover the most amazing destinations and experiences in {currentState.name}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
            {currentState.destinations.map((destination, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-2">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-sm">{destination}</h3>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="bg-muted/30 rounded-lg p-6">
            <h3 className="text-xl font-semibold mb-4">State Highlights</h3>
            <div className="flex flex-wrap gap-2">
              {currentState.highlights.map((highlight, index) => (
                <Badge key={index} variant="secondary">
                  {highlight}
                </Badge>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quick Menu Categories */}
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Explore by Category</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Find the perfect travel package that matches your preferences and travel style.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category) => (
            <Link key={category.name} href={category.href}>
              <Card className="group hover:shadow-lg transition-all duration-300 cursor-pointer h-full">
                <CardContent className="p-6 text-center">
                  <div className={`${category.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                    {category.name}
                  </h3>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* State Selector Section */}
      <section className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold mb-2">Choose Your Northeast India Destination</h2>
            <p className="text-muted-foreground">
              Select a state to discover tailored experiences, packages, and destinations
            </p>
          </div>
          <div className="flex flex-col items-center gap-4">
            <StateSelector 
              selectedState={selectedState}
              onStateChange={setSelectedState}
            />
            {!selectedState && (
              <p className="text-sm text-muted-foreground">
                💡 Tip: Use the location detection button to automatically find your nearest state
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Map Section */}
      <NortheastIndiaMap />

      {/* Featured Packages */}
      <section id="packages-section" className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {selectedState ? `Featured ${currentState.name} Packages` : 'Featured Northeast India Packages'}
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              {selectedState 
                ? `Handpicked destinations in ${currentState.name} with exceptional experiences and unbeatable value.`
                : 'Handpicked destinations across Northeast India with exceptional experiences and unbeatable value.'
              }
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredPackages.map((pkg) => (
              <Card key={pkg.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative h-48 bg-gradient-to-br from-blue-400 to-purple-500">
                  <div className="absolute inset-0 bg-black/20" />
                  <Badge className="absolute top-4 left-4 bg-white text-black">
                    {pkg.category}
                  </Badge>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-4 right-4 text-white hover:bg-white/20"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors">
                    {pkg.title}
                  </CardTitle>
                  <CardDescription className="flex items-center text-sm">
                    <MapPin className="h-4 w-4 mr-1" />
                    {pkg.location}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {pkg.description}
                  </p>
                  <div className="flex items-center justify-between text-sm mb-4">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span>{pkg.rating}</span>
                    </div>
                    <div className="flex items-center text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>{pkg.duration}</span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-primary">₹{pkg.price}</p>
                    <p className="text-xs text-muted-foreground">per person</p>
                  </div>
                  <Button asChild>
                    <Link href={`/packages/detail/${pkg.id}`}>
                      View Details
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" size="lg" asChild>
              <Link href="/packages">
                View All Packages
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Custom Trip Request Highlight */}
      <section className="container mx-auto px-4">
        <div className="bg-gradient-to-r from-primary to-primary/80 rounded-2xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Can't Find What You're Looking For?
              </h2>
              <p className="text-lg mb-6 text-white/90">
                Let us create a custom travel experience just for you. Our expert travel planners will design the perfect itinerary based on your preferences, budget, and dreams.
              </p>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/custom-trip">
                  Request Custom Trip
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
            <div className="hidden md:block">
              <div className="bg-white/10 rounded-lg p-6 backdrop-blur-sm">
                <h3 className="text-xl font-semibold mb-4">Why Choose Custom Travel?</h3>
                <ul className="space-y-2 text-white/90">
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3" />
                    Personalized itinerary
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3" />
                    Flexible scheduling
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3" />
                    Budget-friendly options
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 bg-white rounded-full mr-3" />
                    Expert travel guidance
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Subscription */}
      <section className="bg-muted/30 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Stay Updated</h2>
            <p className="text-muted-foreground text-lg mb-8">
              Subscribe to our newsletter and get exclusive travel deals, destination guides, and travel tips delivered to your inbox.
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1"
              />
              <Button type="submit" className="whitespace-nowrap">
                Subscribe
              </Button>
            </form>
            
            <p className="text-sm text-muted-foreground mt-4">
              Join 50,000+ travelers who get our best deals first!
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}