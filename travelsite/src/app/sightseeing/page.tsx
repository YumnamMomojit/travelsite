'use client'

import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  MapPin, 
  Star, 
  Clock, 
  Camera, 
  Search, 
  Filter,
  Heart,
  ExternalLink,
  Users,
  DollarSign
} from 'lucide-react'
import Link from 'next/link'
import { useStateContext } from '@/contexts/StateContext'

export default function SightseeingPage() {
  const { selectedState } = useStateContext()
  
  // Northeast India sightseeing spots data
  const sightseeingSpots = [
    // Arunachal Pradesh
    {
      id: 1,
      name: 'Tawang Monastery',
      location: 'Tawang, Arunachal Pradesh',
      description: 'The largest monastery in India and second largest in the world, situated at 10,000 feet elevation.',
      category: 'Monastery',
      rating: 4.9,
      reviews: 15000,
      bestTimeToVisit: 'March - October',
      duration: '2-3 hours',
      price: 0,
      state: 'arunachal-pradesh',
      image: '/tawang-monastery.jpg',
      tags: ['Spiritual', 'Historic', 'Photography', 'Must-Visit'],
      coordinates: { lat: 27.5859, lng: 91.8689 },
      relatedPackages: [1, 2],
      highlights: [
        'Largest monastery in India',
        'Stunning Himalayan views',
        'Ancient Buddhist artifacts',
        'Golden Buddha statue'
      ]
    },
    {
      id: 2,
      name: 'Sela Pass',
      location: 'Sela, Arunachal Pradesh',
      description: 'High mountain pass at 13,700 feet offering breathtaking views of the Eastern Himalayas.',
      category: 'Mountain Pass',
      rating: 4.8,
      reviews: 12000,
      bestTimeToVisit: 'April - November',
      duration: '1-2 hours',
      price: 0,
      state: 'arunachal-pradesh',
      image: '/sela-pass.jpg',
      tags: ['Scenic', 'Mountain', 'Photography', 'Adventure'],
      coordinates: { lat: 27.5100, lng: 92.1300 },
      relatedPackages: [1, 3],
      highlights: [
        'Sacred Sela Lake',
        'Snow-capped peaks',
        'Prayer flags landscape',
        'Gateway to Tawang'
      ]
    },
    {
      id: 3,
      name: 'Ziro Valley',
      location: 'Ziro, Arunachal Pradesh',
      description: 'Beautiful valley known for its Apatani tribal culture and stunning rice fields.',
      category: 'Valley',
      rating: 4.7,
      reviews: 8500,
      bestTimeToVisit: 'September - November',
      duration: '1 day',
      price: 0,
      state: 'arunachal-pradesh',
      image: '/ziro-valley.jpg',
      tags: ['Cultural', 'Scenic', 'Tribal', 'Photography'],
      coordinates: { lat: 27.6338, lng: 93.8265 },
      relatedPackages: [2],
      highlights: [
        'Apatani tribal villages',
        'Rice field landscapes',
        'Traditional bamboo houses',
        'Ziro Music Festival venue'
      ]
    },
    
    // Assam
    {
      id: 4,
      name: 'Kaziranga National Park',
      location: 'Kaziranga, Assam',
      description: 'UNESCO World Heritage Site famous for its one-horned rhinoceros population.',
      category: 'Wildlife',
      rating: 4.9,
      reviews: 25000,
      bestTimeToVisit: 'November - April',
      duration: '4-6 hours',
      price: 50,
      state: 'assam',
      image: '/kaziranga.jpg',
      tags: ['Wildlife', 'UNESCO', 'Safari', 'Nature'],
      coordinates: { lat: 26.6579, lng: 93.3437 },
      relatedPackages: [4, 5],
      highlights: [
        'One-horned rhinoceros',
        'Elephant safaris',
        'Bird watching paradise',
        'Tall elephant grass'
      ]
    },
    {
      id: 5,
      name: 'Majuli Island',
      location: 'Majuli, Assam',
      description: 'World\'s largest river island in the Brahmaputra River, known for Vaishnavite culture.',
      category: 'Island',
      rating: 4.6,
      reviews: 18000,
      bestTimeToVisit: 'October - March',
      duration: '1 day',
      price: 20,
      state: 'assam',
      image: '/majuli.jpg',
      tags: ['Cultural', 'Island', 'River', 'UNESCO'],
      coordinates: { lat: 26.9498, lng: 94.2190 },
      relatedPackages: [5],
      highlights: [
        'Satras (Vaishnavite monasteries)',
        'Traditional mask making',
        'River sunsets',
        'Mishing tribal culture'
      ]
    },
    {
      id: 6,
      name: 'Kamakhya Temple',
      location: 'Guwahati, Assam',
      description: 'Ancient Hindu temple dedicated to Goddess Kamakhya, one of the 51 Shakti Peethas.',
      category: 'Temple',
      rating: 4.7,
      reviews: 22000,
      bestTimeToVisit: 'October - March',
      duration: '2-3 hours',
      price: 0,
      state: 'assam',
      image: '/kamakhya.jpg',
      tags: ['Temple', 'Spiritual', 'Historic', 'Architecture'],
      coordinates: { lat: 26.1722, lng: 91.7016 },
      relatedPackages: [6],
      highlights: [
        'Ambubachi Mela festival',
        'Ancient architecture',
        'Nilachal Hill location',
        'Sacred tantric site'
      ]
    },
    
    // Manipur
    {
      id: 7,
      name: 'Loktak Lake',
      location: 'Bishnupur, Manipur',
      description: 'Largest freshwater lake in Northeast India with unique floating islands (phumdis).',
      category: 'Lake',
      rating: 4.8,
      reviews: 16000,
      bestTimeToVisit: 'October - March',
      duration: '3-4 hours',
      price: 30,
      state: 'manipur',
      image: '/loktak.jpg',
      tags: ['Lake', 'Nature', 'UNESCO', 'Photography'],
      coordinates: { lat: 24.6197, lng: 93.8558 },
      relatedPackages: [7],
      highlights: [
        'Floating islands (phumdis)',
        'Keibul Lamjao National Park',
        'Sangai deer habitat',
        'Traditional fishing communities'
      ]
    },
    {
      id: 8,
      name: 'Keibul Lamjao National Park',
      location: 'Bishnupur, Manipur',
      description: 'World\'s only floating national park and last natural habitat of the Sangai deer.',
      category: 'Wildlife',
      rating: 4.5,
      reviews: 12000,
      bestTimeToVisit: 'December - March',
      duration: '3-4 hours',
      price: 40,
      state: 'manipur',
      image: '/keibul-lamjao.jpg',
      tags: ['Wildlife', 'National Park', 'Endangered', 'Nature'],
      coordinates: { lat: 24.5627, lng: 93.8813 },
      relatedPackages: [7],
      highlights: [
        'Sangai (brow-antlered deer)',
        'Floating vegetation',
        'Bird watching',
        'Wetland ecosystem'
      ]
    },
    
    // Meghalaya
    {
      id: 9,
      name: 'Living Root Bridges',
      location: 'Cherrapunji, Meghalaya',
      description: 'Ancient living bridges made from rubber tree roots, a UNESCO World Heritage Site.',
      category: 'Natural Wonder',
      rating: 4.9,
      reviews: 28000,
      bestTimeToVisit: 'October - May',
      duration: '1 day',
      price: 0,
      state: 'meghalaya',
      image: '/root-bridges.jpg',
      tags: ['UNESCO', 'Natural Wonder', 'Trekking', 'Photography'],
      coordinates: { lat: 25.3022, lng: 91.7232 },
      relatedPackages: [9, 10],
      highlights: [
        'Double-decker root bridge',
        'Ancient bioengineering',
        'Trekking adventures',
        'Khasi tribal knowledge'
      ]
    },
    {
      id: 10,
      name: 'Mawlynnong Village',
      location: 'East Khasi Hills, Meghalaya',
      description: 'Cleanest village in Asia with living root bridges and bamboo gardens.',
      category: 'Village',
      rating: 4.7,
      reviews: 20000,
      bestTimeToVisit: 'September - May',
      duration: 'Half day',
      price: 10,
      state: 'meghalaya',
      image: '/mawlynnong.jpg',
      tags: ['Clean Village', 'Cultural', 'Nature', 'Photography'],
      coordinates: { lat: 25.4178, lng: 91.7278 },
      relatedPackages: [10],
      highlights: [
        'Cleanest village in Asia',
        'Bamboo dustbins',
        'Sky walk viewpoints',
        'Community tourism'
      ]
    },
    {
      id: 11,
      name: 'Dawki River',
      location: 'Dawki, Meghalaya',
      description: 'Crystal clear river with visibility up to 10-15 feet depth.',
      category: 'River',
      rating: 4.8,
      reviews: 25000,
      bestTimeToVisit: 'October - May',
      duration: '2-3 hours',
      price: 25,
      state: 'meghalaya',
      image: '/dawki.jpg',
      tags: ['River', 'Crystal Clear', 'Boating', 'Photography'],
      coordinates: { lat: 25.5187, lng: 92.0416 },
      relatedPackages: [10],
      highlights: [
        'Crystal clear waters',
        'Boating experiences',
        'India-Bangladesh border',
        'Suspension bridge'
      ]
    },
    
    // Mizoram
    {
      id: 12,
      name: 'Phawngpui Peak',
      location: 'Champhai, Mizoram',
      description: 'Highest peak in Mizoram, also known as the Blue Mountain.',
      category: 'Mountain',
      rating: 4.6,
      reviews: 8000,
      bestTimeToVisit: 'November - March',
      duration: '1 day',
      price: 0,
      state: 'mizoram',
      image: '/phawngpui.jpg',
      tags: ['Mountain', 'Trekking', 'Nature', 'Photography'],
      coordinates: { lat: 22.6449, lng: 92.9686 },
      relatedPackages: [11],
      highlights: [
        'Highest peak in Mizoram',
        'Rich biodiversity',
        'Orchid sanctuary',
        'Tribal villages nearby'
      ]
    },
    {
      id: 13,
      name: 'Tam Dil Lake',
      location: 'Saitual, Mizoram',
      description: 'Natural lake surrounded by lush forests and hills.',
      category: 'Lake',
      rating: 4.4,
      reviews: 6000,
      bestTimeToVisit: 'October - March',
      duration: '2-3 hours',
      price: 15,
      state: 'mizoram',
      image: '/tam-dil.jpg',
      tags: ['Lake', 'Nature', 'Picnic', 'Photography'],
      coordinates: { lat: 23.7333, lng: 92.8167 },
      relatedPackages: [12],
      highlights: [
        'Natural lake formation',
        'Fish varieties',
        'Picnic spots',
        'Forest trails'
      ]
    },
    
    // Nagaland
    {
      id: 14,
      name: 'Kohima War Cemetery',
      location: 'Kohima, Nagaland',
      description: 'Memorial dedicated to soldiers of the 2nd British Division who died in World War II.',
      category: 'Memorial',
      rating: 4.5,
      reviews: 10000,
      bestTimeToVisit: 'October - March',
      duration: '1-2 hours',
      price: 0,
      state: 'nagaland',
      image: '/kohima-cemetery.jpg',
      tags: ['Historic', 'Memorial', 'WWII', 'Architecture'],
      coordinates: { lat: 25.6700, lng: 94.1080 },
      relatedPackages: [13],
      highlights: [
        'Historic significance',
        'Beautiful landscaping',
        'Epitaphs and inscriptions',
        'Peaceful atmosphere'
      ]
    },
    {
      id: 15,
      name: 'Dzükou Valley',
      location: 'Kohima/Manipur border, Nagaland',
      description: 'Stunning valley known for its seasonal lilies and trekking trails.',
      category: 'Valley',
      rating: 4.8,
      reviews: 15000,
      bestTimeToVisit: 'June - September',
      duration: '2 days',
      price: 100,
      state: 'nagaland',
      image: '/dzukou.jpg',
      tags: ['Valley', 'Trekking', 'Nature', 'Photography'],
      coordinates: { lat: 25.6667, lng: 94.2500 },
      relatedPackages: [13, 14],
      highlights: [
        'Dzükou lily flowers',
        'Trekking adventures',
        'Panoramic views',
        'Camping experiences'
      ]
    },
    
    // Sikkim
    {
      id: 16,
      name: 'Tsomgo Lake',
      location: 'Gangtok, Sikkim',
      description: 'Sacred glacial lake at 12,400 feet elevation, surrounded by snow-capped mountains.',
      category: 'Lake',
      rating: 4.8,
      reviews: 30000,
      bestTimeToVisit: 'March - June',
      duration: '2-3 hours',
      price: 50,
      state: 'sikkim',
      image: '/tsomgo.jpg',
      tags: ['Lake', 'Sacred', 'Mountain', 'Photography'],
      coordinates: { lat: 27.3720, lng: 88.7520 },
      relatedPackages: [15, 16],
      highlights: [
        'Sacred Buddhist significance',
        'Snow-covered surroundings',
        'Yak rides',
        'Mountain reflections'
      ]
    },
    {
      id: 17,
      name: 'Nathula Pass',
      location: 'Gangtok, Sikkim',
      description: 'High mountain pass on the India-China border at 14,140 feet elevation.',
      category: 'Mountain Pass',
      rating: 4.7,
      reviews: 25000,
      bestTimeToVisit: 'May - October',
      duration: 'Half day',
      price: 100,
      state: 'sikkim',
      image: '/nathula.jpg',
      tags: ['Border', 'Mountain', 'Historic', 'Photography'],
      coordinates: { lat: 27.3760, lng: 88.8320 },
      relatedPackages: [15, 16],
      highlights: [
        'India-China border',
        'Historic Silk Route',
        'Stunning mountain views',
        'Military significance'
      ]
    },
    {
      id: 18,
      name: 'Yumthang Valley',
      location: 'North Sikkim',
      description: 'Beautiful valley known as the "Valley of Flowers" with hot springs.',
      category: 'Valley',
      rating: 4.9,
      reviews: 20000,
      bestTimeToVisit: 'March - June',
      duration: 'Full day',
      price: 150,
      state: 'sikkim',
      image: '/yumthang.jpg',
      tags: ['Valley', 'Flowers', 'Hot Springs', 'Photography'],
      coordinates: { lat: 27.7500, lng: 88.7500 },
      relatedPackages: [16],
      highlights: [
        'Valley of Flowers',
        'Hot water springs',
        'Shiva Temple',
        'River confluence'
      ]
    },
    
    // Tripura
    {
      id: 19,
      name: 'Ujjayanta Palace',
      location: 'Agartala, Tripura',
      description: 'Former royal palace of Tripura, now serving as the state legislative assembly.',
      category: 'Palace',
      rating: 4.5,
      reviews: 8000,
      bestTimeToVisit: 'October - March',
      duration: '1-2 hours',
      price: 20,
      state: 'tripura',
      image: 'ujjayanta.jpg',
      tags: ['Palace', 'Historic', 'Architecture', 'Museum'],
      coordinates: { lat: 23.8315, lng: 91.2868 },
      relatedPackages: [17],
      highlights: [
        'Mughal architecture',
        'Royal artifacts',
        'Beautiful gardens',
        'Light and sound show'
      ]
    },
    {
      id: 20,
      name: 'Unakoti',
      location: 'Kailashahar, Tripura',
      description: 'Ancient Shaivite pilgrimage site with colossal rock carvings and sculptures.',
      category: 'Archaeological',
      rating: 4.6,
      reviews: 10000,
      bestTimeToVisit: 'October - March',
      duration: 'Half day',
      price: 10,
      state: 'tripura',
      image: '/unakoti.jpg',
      tags: ['Archaeological', 'Pilgrimage', 'Rock Carvings', 'Ancient'],
      coordinates: { lat: 24.2167, lng: 91.9833 },
      relatedPackages: [17],
      highlights: [
        'Million rock carvings',
        'Ancient Shaivite site',
        'Mythological significance',
        'Hilltop location'
      ]
    }
  ]

  // Sample packages data for related packages
  const packagesData = {
    1: { title: 'Tawang Monastery Spiritual Journey', price: 1599, duration: '6 Days / 5 Nights' },
    2: { title: 'Ziro Valley Cultural Experience', price: 1399, duration: '5 Days / 4 Nights' },
    3: { title: 'Mechuka Adventure Expedition', price: 1899, duration: '7 Days / 6 Nights' },
    4: { title: 'Kaziranga Wildlife Safari', price: 1299, duration: '4 Days / 3 Nights' },
    5: { title: 'Majuli River Island Exploration', price: 999, duration: '5 Days / 4 Nights' },
    6: { title: 'Assam Tea Gardens & Heritage', price: 1199, duration: '6 Days / 5 Nights' },
    7: { title: 'Loktak Lake & Floating Islands', price: 1099, duration: '4 Days / 3 Nights' },
    8: { title: 'Imphal Valley Cultural Tour', price: 899, duration: '5 Days / 4 Nights' },
    9: { title: 'Shillong & Cherrapunji Rain Experience', price: 1299, duration: '5 Days / 4 Nights' },
    10: { title: 'Dawki River & Mawlynnong Village', price: 999, duration: '3 Days / 2 Nights' },
    11: { title: 'Aizawl City & Phawngpui Peak', price: 1199, duration: '5 Days / 4 Nights' },
    12: { title: 'Champhai Valley & Reiek Hill', price: 1099, duration: '4 Days / 3 Nights' },
    13: { title: 'Kohima War Cemetery & Heritage', price: 999, duration: '4 Days / 3 Nights' },
    14: { title: 'Hornbill Festival Experience', price: 1599, duration: '6 Days / 5 Nights' },
    15: { title: 'Gangtok & Tsomgo Lake Journey', price: 1499, duration: '5 Days / 4 Nights' },
    16: { title: 'Yumthang Valley & North Sikkim', price: 1799, duration: '6 Days / 5 Nights' },
    17: { title: 'Agartala Palaces & Temples', price: 899, duration: '4 Days / 3 Nights' },
    18: { title: 'Jampui Hills & Sepahijala Sanctuary', price: 1099, duration: '5 Days / 4 Nights' }
  }

  // Filter spots by selected state
  const stateFilteredSpots = selectedState 
    ? sightseeingSpots.filter(spot => spot.state === selectedState)
    : sightseeingSpots

  // Filter states
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLocation, setSelectedLocation] = useState('all')
  const [priceFilter, setPriceFilter] = useState('all')
  const [sortBy, setSortBy] = useState('popular')

  // Get unique categories and locations
  const categories = ['all', ...new Set(stateFilteredSpots.map(spot => spot.category))]
  const locations = ['all', ...new Set(stateFilteredSpots.map(spot => spot.location.split(',')[0]))]

  // Filter and sort spots
  const filteredSpots = useMemo(() => {
    let filtered = stateFilteredSpots.filter(spot => {
      const matchesSearch = spot.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           spot.description.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesCategory = selectedCategory === 'all' || spot.category === selectedCategory
      
      const matchesLocation = selectedLocation === 'all' || 
                             spot.location.includes(selectedLocation)
      
      const matchesPrice = priceFilter === 'all' || 
                         (priceFilter === 'free' && spot.price === 0) ||
                         (priceFilter === 'paid' && spot.price > 0)

      return matchesSearch && matchesCategory && matchesLocation && matchesPrice
    })

    // Sort spots
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'name':
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

    return filtered
  }, [stateFilteredSpots, searchTerm, selectedCategory, selectedLocation, priceFilter, sortBy])

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          {selectedState ? `${selectedState.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')} Attractions` : 'Northeast India Attractions'}
        </h1>
        <p className="text-muted-foreground text-lg">
          {selectedState 
            ? `Discover the amazing attractions and sightseeing spots in ${selectedState.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}.`
            : 'Explore the most amazing attractions and sightseeing spots across Northeast India. From iconic landmarks to hidden gems, find your next adventure.'
          }
        </p>
      </div>

      {/* Search and Filter Section */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          {/* Search Bar */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search attractions, destinations, or activities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* Sort Dropdown */}
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-full lg:w-48">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="popular">Most Popular</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="name">Name A-Z</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Filter Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map(category => (
                <SelectItem key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={selectedLocation} onValueChange={setSelectedLocation}>
            <SelectTrigger>
              <SelectValue placeholder="Location" />
            </SelectTrigger>
            <SelectContent>
              {locations.map(location => (
                <SelectItem key={location} value={location}>
                  {location === 'all' ? 'All Locations' : location}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={priceFilter} onValueChange={setPriceFilter}>
            <SelectTrigger>
              <SelectValue placeholder="Price" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Prices</SelectItem>
              <SelectItem value="free">Free</SelectItem>
              <SelectItem value="paid">Paid</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-muted-foreground">
          Showing {filteredSpots.length} of {stateFilteredSpots.length} attractions
          {selectedState && ` in ${selectedState.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}`}
        </p>
      </div>

      {/* Sightseeing Spots Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSpots.map((spot) => (
          <Card key={spot.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className="relative h-48 bg-gradient-to-br from-blue-400 to-purple-500">
              <div className="absolute inset-0 bg-black/20" />
              <Badge className="absolute top-4 left-4 bg-white text-black">
                {spot.category}
              </Badge>
              <Button
                size="icon"
                variant="ghost"
                className="absolute top-4 right-4 text-white hover:bg-white/20"
              >
                <Heart className="h-4 w-4" />
              </Button>
              {spot.price === 0 && (
                <Badge className="absolute bottom-4 left-4 bg-green-500">
                  Free Entry
                </Badge>
              )}
            </div>
            <CardHeader>
              <CardTitle className="text-lg group-hover:text-primary transition-colors">
                {spot.name}
              </CardTitle>
              <CardDescription className="flex items-center text-sm">
                <MapPin className="h-4 w-4 mr-1" />
                {spot.location}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {spot.description}
              </p>
              
              <div className="space-y-2 text-sm mb-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 mr-1" />
                    <span>{spot.rating} ({spot.reviews.toLocaleString()})</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    <span>{spot.duration}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <DollarSign className="h-4 w-4 mr-1" />
                    <span>{spot.price === 0 ? 'Free' : `₹${spot.price}`}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Best: {spot.bestTimeToVisit}
                  </div>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1 mb-4">
                {spot.tags.slice(0, 3).map((tag, index) => (
                  <Badge key={index} variant="outline" className="text-xs">
                    {tag}
                  </Badge>
                ))}
                {spot.tags.length > 3 && (
                  <Badge variant="outline" className="text-xs">
                    +{spot.tags.length - 3}
                  </Badge>
                )}
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-3">
              {/* Related Packages */}
              {spot.relatedPackages.length > 0 && (
                <div className="w-full">
                  <p className="text-xs text-muted-foreground mb-2">Related Packages:</p>
                  <div className="space-y-1">
                    {spot.relatedPackages.slice(0, 2).map((packageId) => {
                      const pkg = packagesData[packageId as keyof typeof packagesData]
                      return pkg ? (
                        <div key={packageId} className="flex items-center justify-between text-xs bg-muted/30 p-2 rounded">
                          <span className="font-medium truncate">{pkg.title}</span>
                          <Button size="sm" variant="ghost" asChild>
                            <Link href={`/packages/detail/${packageId}`}>
                              <ExternalLink className="h-3 w-3" />
                            </Link>
                          </Button>
                        </div>
                      ) : null
                    })}
                  </div>
                </div>
              )}
              
              <Button className="w-full">
                View Details
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredSpots.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-xl font-semibold mb-4">No attractions found</h3>
          <p className="text-muted-foreground mb-6">
            Try adjusting your filters or search terms to find the perfect attraction.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchTerm('')
              setSelectedCategory('all')
              setSelectedLocation('all')
              setPriceFilter('all')
            }}
          >
            Clear All Filters
          </Button>
        </div>
      )}

      {/* Popular Categories Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Explore by Category</h2>
        <Tabs defaultValue="wildlife" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="wildlife">Wildlife</TabsTrigger>
            <TabsTrigger value="cultural">Cultural</TabsTrigger>
            <TabsTrigger value="nature">Nature</TabsTrigger>
            <TabsTrigger value="religious">Religious</TabsTrigger>
          </TabsList>
          
          <TabsContent value="wildlife" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sightseeingSpots.filter(spot => spot.category === 'Wildlife').slice(0, 3).map(spot => (
                <Card key={spot.id} className="p-4">
                  <h3 className="font-semibold mb-2">{spot.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{spot.location}</p>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center text-sm">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span>{spot.rating}</span>
                    </div>
                    <p className="font-semibold text-primary">{spot.price === 0 ? 'Free' : `₹${spot.price}`}</p>
                  </div>
                  <Button size="sm" className="w-full">View</Button>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="cultural" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sightseeingSpots.filter(spot => spot.category === 'Cultural' || spot.category === 'Archaeological' || spot.category === 'Memorial').slice(0, 3).map(spot => (
                <Card key={spot.id} className="p-4">
                  <h3 className="font-semibold mb-2">{spot.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{spot.location}</p>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center text-sm">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span>{spot.rating}</span>
                    </div>
                    <p className="font-semibold text-primary">{spot.price === 0 ? 'Free' : `₹${spot.price}`}</p>
                  </div>
                  <Button size="sm" className="w-full">View</Button>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="nature" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sightseeingSpots.filter(spot => spot.category === 'Nature' || spot.category === 'Lake' || spot.category === 'Valley' || spot.category === 'Mountain').slice(0, 3).map(spot => (
                <Card key={spot.id} className="p-4">
                  <h3 className="font-semibold mb-2">{spot.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{spot.location}</p>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center text-sm">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span>{spot.rating}</span>
                    </div>
                    <p className="font-semibold text-primary">{spot.price === 0 ? 'Free' : `₹${spot.price}`}</p>
                  </div>
                  <Button size="sm" className="w-full">View</Button>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="religious" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sightseeingSpots.filter(spot => spot.category === 'Temple' || spot.category === 'Monastery' || spot.category === 'Spiritual').slice(0, 3).map(spot => (
                <Card key={spot.id} className="p-4">
                  <h3 className="font-semibold mb-2">{spot.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{spot.location}</p>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center text-sm">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span>{spot.rating}</span>
                    </div>
                    <p className="font-semibold text-primary">{spot.price === 0 ? 'Free' : `₹${spot.price}`}</p>
                  </div>
                  <Button size="sm" className="w-full">View</Button>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}