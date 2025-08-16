'use client'

import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { MapPin, Users, Star, Calendar, Heart, Search, Filter } from 'lucide-react'
import Link from 'next/link'
import { useStateContext } from '@/contexts/StateContext'

export default function PackagesPage() {
  const { selectedState } = useStateContext()
  
  // Northeast India packages data
  const allPackages = [
    // Arunachal Pradesh Packages
    {
      id: 1,
      title: 'Tawang Monastery Spiritual Journey',
      description: 'Explore the largest monastery in India and experience the spiritual beauty of Arunachal Pradesh.',
      price: 1599,
      duration: '6 Days / 5 Nights',
      rating: 4.8,
      category: 'Cultural',
      location: 'Tawang, Arunachal Pradesh',
      state: 'arunachal-pradesh',
      destinations: ['Tawang', 'Bomdila', 'Dirang'],
      inclusions: ['Hotel', 'Breakfast', 'Transport', 'Guide', 'Monastery Visits', 'Permits'],
      maxGroupSize: 8,
      difficulty: 'Moderate',
      highlights: ['Tawang Monastery', 'Sela Pass', 'War Memorial', 'Local Tribal Culture', 'Madhuri Lake']
    },
    {
      id: 9,
      title: 'Ziro Valley Tribal Experience',
      description: 'Discover the unique Apatani tribal culture and stunning landscapes of Ziro Valley.',
      price: 1399,
      duration: '5 Days / 4 Nights',
      rating: 4.7,
      category: 'Cultural',
      location: 'Ziro Valley, Arunachal Pradesh',
      state: 'arunachal-pradesh',
      destinations: ['Ziro Valley', 'Hapoli', 'Talley Valley'],
      inclusions: ['Homestay', 'All Meals', 'Transport', 'Cultural Guide', 'Tribal Village Visits'],
      maxGroupSize: 6,
      difficulty: 'Easy',
      highlights: ['Apatani Tribal Culture', 'Rice Fields', 'Traditional Villages', 'Pine Hills', 'Talley Valley Wildlife Sanctuary']
    },
    {
      id: 10,
      title: 'Mechuka Adventure Expedition',
      description: 'Adventure to the hidden paradise of Mechuka with pristine rivers and tribal villages.',
      price: 1899,
      duration: '7 Days / 6 Nights',
      rating: 4.9,
      category: 'Adventure',
      location: 'Mechuka, Arunachal Pradesh',
      state: 'arunachal-pradesh',
      destinations: ['Mechuka', 'Along', 'Pasighat'],
      inclusions: ['Camp Stay', 'All Meals', 'Transport', 'Adventure Guide', 'River Rafting'],
      maxGroupSize: 10,
      difficulty: 'Hard',
      highlights: ['Siang River', 'Tribal Villages', 'Adventure Sports', 'Scenic Beauty', '4000ft Samten Yongcha Monastery']
    },
    {
      id: 11,
      title: 'Bhalukpong & Bomdila Cultural Tour',
      description: 'Explore the gateway to Arunachal Pradesh and the beautiful monasteries of Bomdila.',
      price: 999,
      duration: '4 Days / 3 Nights',
      rating: 4.5,
      category: 'Cultural',
      location: 'Bhalukpong, Arunachal Pradesh',
      state: 'arunachal-pradesh',
      destinations: ['Bhalukpong', 'Bomdila', 'Tipi'],
      inclusions: ['Hotel', 'Breakfast', 'Transport', 'Guide', 'Orchidarium Visit'],
      maxGroupSize: 12,
      difficulty: 'Easy',
      highlights: ['Tipi Orchidarium', 'Bomdila Monastery', 'Kameng River', 'Lower Dibang Valley', 'Tribal Markets']
    },
    {
      id: 12,
      title: 'Namdapha National Park Wildlife Safari',
      description: 'Explore the biodiversity hotspot of Eastern Himalayas in Namdapha National Park.',
      price: 1699,
      duration: '6 Days / 5 Nights',
      rating: 4.6,
      category: 'Wildlife',
      location: 'Namdapha, Arunachal Pradesh',
      state: 'arunachal-pradesh',
      destinations: ['Namdapha', 'Miao', 'Deban'],
      inclusions: ['Forest Rest House', 'All Meals', 'Transport', 'Naturalist Guide', 'Safari'],
      maxGroupSize: 8,
      difficulty: 'Moderate',
      highlights: ['Snow Leopards', 'Hoolock Gibbons', 'Tropical Rainforests', 'Dibang River', 'Tribal Villages']
    },
    
    // Assam Packages
    {
      id: 2,
      title: 'Assam Wildlife & Culture Tour',
      description: 'Discover the rich wildlife and vibrant culture of Assam, from Kaziranga to Majuli.',
      price: 1299,
      duration: '6 Days / 5 Nights',
      rating: 4.7,
      category: 'Wildlife',
      location: 'Assam',
      state: 'assam',
      destinations: ['Guwahati', 'Kaziranga', 'Majuli', 'Sivasagar'],
      inclusions: ['Hotel', 'All Meals', 'Transport', 'Safari Permits', 'Guide'],
      maxGroupSize: 8,
      difficulty: 'Easy',
      highlights: ['One-horned Rhinos', 'Majuli Island', 'Ancient Temples', 'Brahmaputra River', 'Tea Gardens']
    },
    {
      id: 13,
      title: 'Kaziranga Wildlife Safari',
      description: 'Experience the one-horned rhinoceros and rich wildlife of Kaziranga National Park.',
      price: 1299,
      duration: '4 Days / 3 Nights',
      rating: 4.8,
      category: 'Wildlife',
      location: 'Kaziranga, Assam',
      state: 'assam',
      destinations: ['Kaziranga', 'Guwahati'],
      inclusions: ['Resort', 'All Meals', 'Safari', 'Transport', 'Guide'],
      maxGroupSize: 8,
      difficulty: 'Easy',
      highlights: ['One-horned Rhinos', 'Elephant Safari', 'Jeep Safari', 'Bird Watching']
    },
    {
      id: 14,
      title: 'Majuli River Island Exploration',
      description: 'Visit the world\'s largest river island and experience Assamese culture and traditions.',
      price: 999,
      duration: '5 Days / 4 Nights',
      rating: 4.6,
      category: 'Cultural',
      location: 'Majuli, Assam',
      state: 'assam',
      destinations: ['Majuli', 'Jorhat', 'Sivasagar'],
      inclusions: ['Homestay', 'All Meals', 'Transport', 'Cultural Guide'],
      maxGroupSize: 12,
      difficulty: 'Easy',
      highlights: ['River Island', 'Sattra Culture', 'Traditional Crafts', 'Brahmaputra River']
    },
    {
      id: 15,
      title: 'Assam Tea Gardens & Heritage',
      description: 'Explore the lush tea gardens and historical sites of Assam.',
      price: 1199,
      duration: '6 Days / 5 Nights',
      rating: 4.5,
      category: 'Heritage',
      location: 'Guwahati, Assam',
      state: 'assam',
      destinations: ['Guwahati', 'Sivasagar', 'Dibrugarh'],
      inclusions: ['Hotel', 'Breakfast', 'Transport', 'Guide', 'Tea Garden Tours'],
      maxGroupSize: 15,
      difficulty: 'Easy',
      highlights: ['Tea Gardens', 'Ancient Temples', 'Heritage Sites', 'Brahmaputra River']
    },
    
    // Manipur Packages
    {
      id: 6,
      title: 'Manipur Loktak Lake Tour',
      description: 'Experience the largest freshwater lake in Northeast India and rich Manipuri culture.',
      price: 1299,
      duration: '5 Days / 4 Nights',
      rating: 4.6,
      category: 'Nature',
      location: 'Manipur',
      state: 'manipur',
      destinations: ['Imphal', 'Loktak Lake', 'Moirang', 'Keibul Lamjao'],
      inclusions: ['Hotel', 'All Meals', 'Transport', 'Boat Rides', 'Guide'],
      maxGroupSize: 8,
      difficulty: 'Easy',
      highlights: ['Floating Islands', 'Keibul Lamjao Park', 'Sangai Deer', 'Manipuri Dance', 'Cultural Heritage']
    },
    {
      id: 16,
      title: 'Loktak Lake & Floating Islands',
      description: 'Experience the unique floating islands and rich biodiversity of Loktak Lake.',
      price: 1099,
      duration: '4 Days / 3 Nights',
      rating: 4.7,
      category: 'Nature',
      location: 'Loktak Lake, Manipur',
      state: 'manipur',
      destinations: ['Loktak Lake', 'Imphal', 'Moirang'],
      inclusions: ['Hotel', 'All Meals', 'Transport', 'Boat Rides', 'Guide'],
      maxGroupSize: 10,
      difficulty: 'Easy',
      highlights: ['Floating Islands', 'Keibul Lamjao Park', 'Fishing Communities', 'Sunset Views']
    },
    {
      id: 17,
      title: 'Imphal Valley Cultural Tour',
      description: 'Explore the cultural heritage and historical sites of Imphal Valley.',
      price: 899,
      duration: '5 Days / 4 Nights',
      rating: 4.4,
      category: 'Cultural',
      location: 'Imphal, Manipur',
      state: 'manipur',
      destinations: ['Imphal', 'Moirang', 'Andro'],
      inclusions: ['Hotel', 'Breakfast', 'Transport', 'Guide', 'Museum Entry'],
      maxGroupSize: 12,
      difficulty: 'Easy',
      highlights: ['War Cemetery', 'Women\'s Market', 'Manipuri Dance', 'Historical Sites']
    },
    
    // Meghalaya Packages
    {
      id: 3,
      title: 'Meghalaya Nature & Culture Experience',
      description: 'Explore the living root bridges, cleanest villages, and stunning waterfalls of Meghalaya.',
      price: 1199,
      duration: '5 Days / 4 Nights',
      rating: 4.8,
      category: 'Nature',
      location: 'Meghalaya',
      state: 'meghalaya',
      destinations: ['Shillong', 'Cherrapunji', 'Mawlynnong', 'Dawki'],
      inclusions: ['Hotel', 'All Meals', 'Transport', 'Guide', 'Entry Fees'],
      maxGroupSize: 10,
      difficulty: 'Easy to Moderate',
      highlights: ['Living Root Bridges', 'Cleanest Village', 'Crystal Clear River', 'Waterfalls', 'Cultural Experiences']
    },
    {
      id: 18,
      title: 'Shillong & Cherrapunji Rain Experience',
      description: 'Discover the wettest place on Earth and beautiful waterfalls of Meghalaya.',
      price: 1299,
      duration: '5 Days / 4 Nights',
      rating: 4.8,
      category: 'Nature',
      location: 'Shillong, Meghalaya',
      state: 'meghalaya',
      destinations: ['Shillong', 'Cherrapunji', 'Mawlynnong'],
      inclusions: ['Hotel', 'Breakfast', 'Transport', 'Guide', 'Waterfall Tours'],
      maxGroupSize: 12,
      difficulty: 'Easy',
      highlights: ['Living Root Bridges', 'Waterfalls', 'Cleanest Village', 'Highest Rainfall']
    },
    {
      id: 19,
      title: 'Dawki River & Mawlynnong Village',
      description: 'Visit the cleanest village in Asia and crystal clear waters of Dawki River.',
      price: 999,
      duration: '3 Days / 2 Nights',
      rating: 4.6,
      category: 'Nature',
      location: 'Dawki, Meghalaya',
      state: 'meghalaya',
      destinations: ['Dawki', 'Mawlynnong', 'Pynursla'],
      inclusions: ['Homestay', 'All Meals', 'Transport', 'Boat Rides'],
      maxGroupSize: 8,
      difficulty: 'Easy',
      highlights: ['Crystal Clear River', 'Cleanest Village', 'Living Root Bridges', 'Scenic Beauty']
    },
    
    // Mizoram Packages
    {
      id: 7,
      title: 'Mizoram Hills & Culture Tour',
      description: 'Explore the rolling hills, vibrant culture, and warm hospitality of the Land of the Highlanders.',
      price: 1399,
      duration: '6 Days / 5 Nights',
      rating: 4.5,
      category: 'Cultural',
      location: 'Mizoram',
      state: 'mizoram',
      destinations: ['Aizawl', 'Phawngpui', 'Tam Dil', 'Champhai'],
      inclusions: ['Hotel', 'All Meals', 'Transport', 'Guide', 'Cultural Performances'],
      maxGroupSize: 10,
      difficulty: 'Easy to Moderate',
      highlights: ['Phawngpui Peak', 'Tam Dil Lake', 'Mizo Culture', 'Rolling Hills', 'Tribal Villages']
    },
    {
      id: 20,
      title: 'Aizawl City & Phawngpui Peak',
      description: 'Explore the capital city and the highest peak in Mizoram.',
      price: 1199,
      duration: '5 Days / 4 Nights',
      rating: 4.5,
      category: 'Adventure',
      location: 'Aizawl, Mizoram',
      state: 'mizoram',
      destinations: ['Aizawl', 'Phawngpui', 'Champhai'],
      inclusions: ['Hotel', 'Breakfast', 'Transport', 'Guide', 'Trekking'],
      maxGroupSize: 10,
      difficulty: 'Moderate',
      highlights: ['Phawngpui Peak', 'Mizo Culture', 'City Views', 'Tribal Villages']
    },
    {
      id: 21,
      title: 'Champhai Valley & Reiek Hill',
      description: 'Experience the beautiful valleys and hills of Mizoram.',
      price: 1099,
      duration: '4 Days / 3 Nights',
      rating: 4.4,
      category: 'Nature',
      location: 'Champhai, Mizoram',
      state: 'mizoram',
      destinations: ['Champhai', 'Reiek', 'Tam Dil'],
      inclusions: ['Hotel', 'All Meals', 'Transport', 'Guide'],
      maxGroupSize: 8,
      difficulty: 'Easy',
      highlights: ['Champhai Valley', 'Reiek Hill', 'Tam Dil Lake', 'Mizo Villages']
    },
    
    // Nagaland Packages
    {
      id: 5,
      title: 'Nagaland Tribal Expedition',
      description: 'Explore the vibrant tribal cultures and festivals of the Land of Festivals.',
      price: 1699,
      duration: '6 Days / 5 Nights',
      rating: 4.7,
      category: 'Cultural',
      location: 'Nagaland',
      state: 'nagaland',
      destinations: ['Kohima', 'Dimapur', 'Mokokchung', 'Dzükou Valley'],
      inclusions: ['Hotel', 'All Meals', 'Transport', 'Tribal Guide', 'Cultural Performances'],
      maxGroupSize: 10,
      difficulty: 'Moderate',
      highlights: ['Tribal Cultures', 'Hornbill Festival', 'Dzükou Valley', 'War Cemetery', 'Traditional Performances']
    },
    {
      id: 22,
      title: 'Kohima War Cemetery & Heritage',
      description: 'Explore the historical sites and rich Naga heritage of Kohima.',
      price: 999,
      duration: '4 Days / 3 Nights',
      rating: 4.6,
      category: 'Heritage',
      location: 'Kohima, Nagaland',
      state: 'nagaland',
      destinations: ['Kohima', 'Khonoma'],
      inclusions: ['Hotel', 'Breakfast', 'Transport', 'Guide', 'Museum Entry'],
      maxGroupSize: 10,
      difficulty: 'Easy',
      highlights: ['War Cemetery', 'State Museum', 'Khonoma Village', 'Naga Culture']
    },
    {
      id: 23,
      title: 'Hornbill Festival Experience',
      description: 'Experience the vibrant Hornbill Festival and Naga tribal culture.',
      price: 1599,
      duration: '6 Days / 5 Nights',
      rating: 4.9,
      category: 'Cultural',
      location: 'Kisama, Nagaland',
      state: 'nagaland',
      destinations: ['Kisama', 'Kohima', 'Dimapur'],
      inclusions: ['Hotel', 'All Meals', 'Transport', 'Festival Entry', 'Guide'],
      maxGroupSize: 15,
      difficulty: 'Easy',
      highlights: ['Hornbill Festival', 'Tribal Performances', 'Traditional Crafts', 'Naga Food']
    },
    
    // Sikkim Packages
    {
      id: 4,
      title: 'Sikkim Himalayan Adventure',
      description: 'Discover the majestic Himalayas, ancient monasteries, and pristine lakes of Sikkim.',
      price: 1799,
      duration: '7 Days / 6 Nights',
      rating: 4.9,
      category: 'Adventure',
      location: 'Sikkim',
      state: 'sikkim',
      destinations: ['Gangtok', 'Tsomgo Lake', 'Nathula Pass', 'Lachung', 'Yumthang'],
      inclusions: ['Hotel', 'All Meals', 'Transport', 'Guide', 'Permits', 'Monastery Fees'],
      maxGroupSize: 8,
      difficulty: 'Moderate',
      highlights: ['Tsomgo Lake', 'Nathula Pass', 'Yumthang Valley', 'Rumtek Monastery', 'Kanchenjunga Views']
    },
    {
      id: 24,
      title: 'Gangtok & Tsomgo Lake Journey',
      description: 'Explore the capital city and the sacred Tsomgo Lake in Sikkim.',
      price: 1499,
      duration: '5 Days / 4 Nights',
      rating: 4.7,
      category: 'Nature',
      location: 'Gangtok, Sikkim',
      state: 'sikkim',
      destinations: ['Gangtok', 'Tsomgo Lake', 'Nathula Pass'],
      inclusions: ['Hotel', 'Breakfast', 'Transport', 'Guide', 'Permits'],
      maxGroupSize: 12,
      difficulty: 'Easy',
      highlights: ['Tsomgo Lake', 'Nathula Pass', 'MG Road', 'Monasteries']
    },
    {
      id: 25,
      title: 'Yumthang Valley & North Sikkim',
      description: 'Discover the beautiful Yumthang Valley and stunning landscapes of North Sikkim.',
      price: 1799,
      duration: '6 Days / 5 Nights',
      rating: 4.8,
      category: 'Adventure',
      location: 'Lachung, Sikkim',
      state: 'sikkim',
      destinations: ['Gangtok', 'Lachung', 'Yumthang', 'Gurudongmar Lake'],
      inclusions: ['Hotel', 'All Meals', 'Transport', 'Guide', 'Permits'],
      maxGroupSize: 8,
      difficulty: 'Moderate',
      highlights: ['Yumthang Valley', 'Zero Point', 'Hot Springs', 'Gurudongmar Lake']
    },
    
    // Tripura Packages
    {
      id: 8,
      title: 'Tripura Heritage & Temple Tour',
      description: 'Discover the ancient temples, royal palaces, and rich cultural heritage of Tripura.',
      price: 1099,
      duration: '5 Days / 4 Nights',
      rating: 4.4,
      category: 'Heritage',
      location: 'Tripura',
      state: 'tripura',
      destinations: ['Agartala', 'Unakoti', 'Neermahal', 'Jampui Hills'],
      inclusions: ['Hotel', 'All Meals', 'Transport', 'Guide', 'Entry Fees'],
      maxGroupSize: 12,
      difficulty: 'Easy',
      highlights: ['Ujjayanta Palace', 'Neermahal', 'Unakoti Rock Carvings', 'Tripura Sundari Temple', 'Royal Heritage']
    },
    {
      id: 26,
      title: 'Agartala Palaces & Temples',
      description: 'Explore the royal palaces and ancient temples of Tripura.',
      price: 899,
      duration: '4 Days / 3 Nights',
      rating: 4.4,
      category: 'Heritage',
      location: 'Agartala, Tripura',
      state: 'tripura',
      destinations: ['Agartala', 'Udaipur', 'Neermahal'],
      inclusions: ['Hotel', 'Breakfast', 'Transport', 'Guide', 'Monument Entry'],
      maxGroupSize: 12,
      difficulty: 'Easy',
      highlights: ['Ujjayanta Palace', 'Neermahal', 'Tripura Sundari Temple', 'Rock Carvings']
    },
    {
      id: 27,
      title: 'Jampui Hills & Sepahijala Sanctuary',
      description: 'Experience the hill stations and wildlife sanctuaries of Tripura.',
      price: 1099,
      duration: '5 Days / 4 Nights',
      rating: 4.5,
      category: 'Nature',
      location: 'Jampui Hills, Tripura',
      state: 'tripura',
      destinations: ['Jampui Hills', 'Sepahijala', 'Unakoti'],
      inclusions: ['Hotel', 'All Meals', 'Transport', 'Guide', 'Wildlife Safari'],
      maxGroupSize: 10,
      difficulty: 'Easy',
      highlights: ['Jampui Hills', 'Sepahijala Sanctuary', 'Unakoti Rock Carvings', 'Sunset Views']
    }
  ]

  // Filter states
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [priceRange, setPriceRange] = useState([0, 2000])
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>([])
  const [selectedDuration, setSelectedDuration] = useState('all')
  const [sortBy, setSortBy] = useState('popular')
  const [showFilters, setShowFilters] = useState(false)

  // Filter packages by selected state
  const stateFilteredPackages = selectedState 
    ? allPackages.filter(pkg => pkg.state === selectedState)
    : allPackages

  // Get unique categories and destinations
  const categories = ['all', ...new Set(stateFilteredPackages.map(pkg => pkg.category))]
  const destinations = [...new Set(stateFilteredPackages.flatMap(pkg => pkg.destinations))]

  // Filter and sort packages
  const filteredPackages = useMemo(() => {
    let filtered = stateFilteredPackages.filter(pkg => {
      const matchesSearch = pkg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           pkg.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           pkg.location.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesCategory = selectedCategory === 'all' || pkg.category === selectedCategory
      
      const matchesPrice = pkg.price >= priceRange[0] && pkg.price <= priceRange[1]
      
      const matchesDestination = selectedDestinations.length === 0 || 
                                selectedDestinations.some(dest => pkg.destinations.includes(dest))
      
      const matchesDuration = selectedDuration === 'all' || 
                             (selectedDuration === 'short' && pkg.duration.includes('3') || pkg.duration.includes('4')) ||
                             (selectedDuration === 'medium' && pkg.duration.includes('5') || pkg.duration.includes('6')) ||
                             (selectedDuration === 'long' && pkg.duration.includes('7'))

      return matchesSearch && matchesCategory && matchesPrice && matchesDestination && matchesDuration
    })

    // Sort packages
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'rating':
          return b.rating - a.rating
        case 'duration-short':
          return parseInt(a.duration) - parseInt(b.duration)
        default:
          return 0
      }
    })

    return filtered
  }, [stateFilteredPackages, searchTerm, selectedCategory, priceRange, selectedDestinations, selectedDuration, sortBy])

  const handleDestinationChange = (destination: string, checked: boolean) => {
    if (checked) {
      setSelectedDestinations([...selectedDestinations, destination])
    } else {
      setSelectedDestinations(selectedDestinations.filter(d => d !== destination))
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          {selectedState ? `${selectedState.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')} Travel Packages` : 'Northeast India Travel Packages'}
        </h1>
        <p className="text-muted-foreground text-lg">
          {selectedState 
            ? `Discover our carefully curated travel packages across ${selectedState.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}.`
            : 'Explore our comprehensive collection of travel packages across all eight Northeast Indian states.'
          }
        </p>
      </div>

      {/* Search and Filter Section */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Bar */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search packages, destinations, or activities..."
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
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="duration-short">Shortest Duration</SelectItem>
            </SelectContent>
          </Select>

          {/* Filter Toggle */}
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className="lg:w-auto"
          >
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </Button>
        </div>

        {/* Filter Panel */}
        {showFilters && (
          <div className="mt-6 p-6 bg-muted/30 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Category Filter */}
              <div>
                <h3 className="font-semibold mb-3">Category</h3>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(category => (
                      <SelectItem key={category} value={category}>
                        {category === 'all' ? 'All Categories' : category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Duration Filter */}
              <div>
                <h3 className="font-semibold mb-3">Duration</h3>
                <Select value={selectedDuration} onValueChange={setSelectedDuration}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Durations</SelectItem>
                    <SelectItem value="short">Short (3-4 days)</SelectItem>
                    <SelectItem value="medium">Medium (5-6 days)</SelectItem>
                    <SelectItem value="long">Long (7+ days)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Price Range */}
              <div>
                <h3 className="font-semibold mb-3">Price Range</h3>
                <div className="space-y-3">
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={2000}
                    min={0}
                    step={100}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>₹{priceRange[0]}</span>
                    <span>₹{priceRange[1]}</span>
                  </div>
                </div>
              </div>

              {/* Destinations */}
              <div>
                <h3 className="font-semibold mb-3">Destinations</h3>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {destinations.map(destination => (
                    <div key={destination} className="flex items-center space-x-2">
                      <Checkbox
                        id={destination}
                        checked={selectedDestinations.includes(destination)}
                        onCheckedChange={(checked) => handleDestinationChange(destination, checked as boolean)}
                      />
                      <label htmlFor={destination} className="text-sm">
                        {destination}
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Clear Filters */}
            <div className="mt-4 flex justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm('')
                  setSelectedCategory('all')
                  setPriceRange([0, 2000])
                  setSelectedDestinations([])
                  setSelectedDuration('all')
                }}
              >
                Clear All Filters
              </Button>
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-muted-foreground">
          Showing {filteredPackages.length} of {stateFilteredPackages.length} packages
          {selectedState && ` in ${selectedState.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}`}
        </p>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredPackages.map((pkg) => (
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
              <div className="space-y-2 text-sm">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 mr-1" />
                    <span>{pkg.rating}</span>
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{pkg.duration}</span>
                  </div>
                </div>
                <div className="flex items-center text-muted-foreground">
                  <Users className="h-4 w-4 mr-1" />
                  <span>Up to {pkg.maxGroupSize} people</span>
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

      {/* No Results */}
      {filteredPackages.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-xl font-semibold mb-4">No packages found</h3>
          <p className="text-muted-foreground mb-6">
            Try adjusting your filters or search terms to find the perfect travel package.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchTerm('')
              setSelectedCategory('all')
              setPriceRange([0, 2000])
              setSelectedDestinations([])
              setSelectedDuration('all')
            }}
          >
            Clear All Filters
          </Button>
        </div>
      )}
    </div>
  )
}