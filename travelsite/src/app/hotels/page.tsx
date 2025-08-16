'use client'

import { useState, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  MapPin, 
  Star, 
  Users, 
  Wifi, 
  Car, 
  Utensils, 
  Waves, 
  Dumbbell,
  Heart,
  Search,
  Filter,
  DollarSign,
  Calendar,
  Phone,
  Mail,
  ExternalLink
} from 'lucide-react'
import Link from 'next/link'

export default function HotelsPage() {
  // Northeast India hotels data
  const hotelsData = [
    {
      id: 1,
      name: 'Mayfair Spa Resort & Casino',
      location: 'Gangtok, Sikkim',
      description: 'Luxury resort with stunning Himalayan views, world-class spa, and casino facilities.',
      rating: 4.7,
      reviews: 892,
      price: 180,
      originalPrice: 220,
      category: 'Luxury Resort',
      amenities: ['Free WiFi', 'Spa', 'Casino', 'Restaurant', 'Fitness Center', 'Mountain View'],
      images: ['/mayfair-gangtok-1.jpg', '/mayfair-gangtok-2.jpg', '/mayfair-gangtok-3.jpg'],
      coordinates: { lat: 27.3389, lng: 88.6065 },
      checkIn: '2024-03-15',
      checkOut: '2024-03-18',
      rooms: [
        { type: 'Deluxe Room', price: 180, capacity: 2, available: 8 },
        { type: 'Suite', price: 280, capacity: 2, available: 4 },
        { type: 'Presidential Suite', price: 450, capacity: 3, available: 2 }
      ],
      highlights: [
        'Panoramic Kanchenjunga views',
        'Award-winning spa',
        'On-site casino',
        'Multi-cuisine restaurants'
      ],
      policies: {
        checkIn: '14:00',
        checkOut: '12:00',
        cancellation: 'Free cancellation up to 48 hours before check-in',
        payment: 'Credit card, Cash'
      }
    },
    {
      id: 2,
      name: 'Wild Grass Resort',
      location: 'Kaziranga, Assam',
      description: 'Eco-friendly resort offering authentic Assamese experience near Kaziranga National Park.',
      rating: 4.5,
      reviews: 634,
      price: 120,
      originalPrice: 150,
      category: 'Eco Resort',
      amenities: ['Free WiFi', 'Restaurant', 'Nature Tours', 'Library', 'Garden', 'Local Cuisine'],
      images: ['/wildgrass-kaziranga-1.jpg', '/wildgrass-kaziranga-2.jpg', '/wildgrass-kaziranga-3.jpg'],
      coordinates: { lat: 26.6615, lng: 93.3464 },
      checkIn: '2024-03-15',
      checkOut: '2024-03-18',
      rooms: [
        { type: 'Standard Cottage', price: 120, capacity: 2, available: 12 },
        { type: 'Deluxe Cottage', price: 160, capacity: 2, available: 6 },
        { type: 'Family Cottage', price: 200, capacity: 4, available: 4 }
      ],
      highlights: [
        'Gateway to Kaziranga National Park',
        'Traditional Assamese architecture',
        'Wildlife viewing opportunities',
        'Cultural performances'
      ],
      policies: {
        checkIn: '14:00',
        checkOut: '12:00',
        cancellation: 'Free cancellation up to 72 hours before check-in',
        payment: 'Credit card, Cash'
      }
    },
    {
      id: 3,
      name: 'The Orchid Hotel',
      location: 'Shillong, Meghalaya',
      description: 'Boutique hotel in the heart of Shillong offering modern amenities with local charm.',
      rating: 4.3,
      reviews: 445,
      price: 90,
      originalPrice: 110,
      category: 'Boutique Hotel',
      amenities: ['Free WiFi', 'Restaurant', 'Bar', 'Conference Room', 'Travel Desk', 'Parking'],
      images: ['/orchid-shillong-1.jpg', '/orchid-shillong-2.jpg', '/orchid-shillong-3.jpg'],
      coordinates: { lat: 25.5788, lng: 91.8933 },
      checkIn: '2024-03-15',
      checkOut: '2024-03-18',
      rooms: [
        { type: 'Standard Room', price: 90, capacity: 2, available: 15 },
        { type: 'Deluxe Room', price: 120, capacity: 2, available: 8 },
        { type: 'Suite', price: 180, capacity: 3, available: 3 }
      ],
      highlights: [
        'Central location in Shillong',
        'Modern amenities with local decor',
        'Easy access to tourist attractions',
        'Multi-cuisine restaurant'
      ],
      policies: {
        checkIn: '14:00',
        checkOut: '12:00',
        cancellation: 'Free cancellation up to 24 hours before check-in',
        payment: 'Credit card, Cash'
      }
    },
    {
      id: 4,
      name: 'Hotel Classic',
      location: 'Aizawl, Mizoram',
      description: 'Premium hotel offering comfortable stay with panoramic views of Aizawl city.',
      rating: 4.2,
      reviews: 312,
      price: 80,
      originalPrice: 100,
      category: 'Business Hotel',
      amenities: ['Free WiFi', 'Restaurant', 'Conference Hall', 'Parking', 'Room Service', 'City View'],
      images: ['/classic-aizawl-1.jpg', '/classic-aizawl-2.jpg', '/classic-aizawl-3.jpg'],
      coordinates: { lat: 23.7271, lng: 92.7176 },
      checkIn: '2024-03-15',
      checkOut: '2024-03-18',
      rooms: [
        { type: 'Standard Room', price: 80, capacity: 2, available: 20 },
        { type: 'Deluxe Room', price: 110, capacity: 2, available: 10 },
        { type: 'Executive Room', price: 140, capacity: 2, available: 5 }
      ],
      highlights: [
        'Panoramic city views',
        'Business-friendly amenities',
        'Local Mizo cuisine',
        'Proximity to government offices'
      ],
      policies: {
        checkIn: '14:00',
        checkOut: '12:00',
        cancellation: 'Free cancellation up to 24 hours before check-in',
        payment: 'Credit card, Cash'
      }
    },
    {
      id: 5,
      name: 'Tawang Inn',
      location: 'Tawang, Arunachal Pradesh',
      description: 'Comfortable hotel in the spiritual heartland of Arunachal Pradesh with mountain views.',
      rating: 4.4,
      reviews: 267,
      price: 100,
      originalPrice: 130,
      category: 'Mountain Lodge',
      amenities: ['Free WiFi', 'Restaurant', 'Heating', 'Parking', 'Mountain View', 'Local Guide'],
      images: ['/tawang-inn-1.jpg', '/tawang-inn-2.jpg', '/tawang-inn-3.jpg'],
      coordinates: { lat: 27.5858, lng: 91.8689 },
      checkIn: '2024-03-15',
      checkOut: '2024-03-18',
      rooms: [
        { type: 'Standard Room', price: 100, capacity: 2, available: 12 },
        { type: 'Deluxe Room', price: 130, capacity: 2, available: 6 },
        { type: 'Family Room', price: 180, capacity: 4, available: 3 }
      ],
      highlights: [
        'Close to Tawang Monastery',
        'Stunning mountain views',
        'Authentic local experience',
        'Guided tour arrangements'
      ],
      policies: {
        checkIn: '14:00',
        checkOut: '12:00',
        cancellation: 'Free cancellation up to 48 hours before check-in',
        payment: 'Credit card, Cash'
      }
    },
    {
      id: 6,
      name: 'Hotel Imphal',
      location: 'Imphal, Manipur',
      description: 'Well-appointed hotel in Imphal offering modern amenities and traditional Manipuri hospitality.',
      rating: 4.1,
      reviews: 389,
      price: 85,
      originalPrice: 105,
      category: 'City Hotel',
      amenities: ['Free WiFi', 'Restaurant', 'Bar', 'Conference Room', 'Travel Desk', 'Parking'],
      images: ['/imphal-hotel-1.jpg', '/imphal-hotel-2.jpg', '/imphal-hotel-3.jpg'],
      coordinates: { lat: 24.8170, lng: 93.9368 },
      checkIn: '2024-03-15',
      checkOut: '2024-03-18',
      rooms: [
        { type: 'Standard Room', price: 85, capacity: 2, available: 18 },
        { type: 'Deluxe Room', price: 115, capacity: 2, available: 9 },
        { type: 'Suite', price: 160, capacity: 3, available: 4 }
      ],
      highlights: [
        'Central Imphal location',
        'Traditional Manipuri hospitality',
        'Easy access to Loktak Lake',
        'Local cuisine specialties'
      ],
      policies: {
        checkIn: '14:00',
        checkOut: '12:00',
        cancellation: 'Free cancellation up to 24 hours before check-in',
        payment: 'Credit card, Cash'
      }
    },
    {
      id: 7,
      name: 'Hotel Japfu',
      location: 'Kohima, Nagaland',
      description: 'Comfortable accommodation in Kohima with easy access to Naga heritage sites.',
      rating: 4.0,
      reviews: 298,
      price: 95,
      originalPrice: 120,
      category: 'Heritage Hotel',
      amenities: ['Free WiFi', 'Restaurant', 'Parking', 'Travel Desk', 'Local Art Shop', 'Garden'],
      images: ['/japfu-kohima-1.jpg', '/japfu-kohima-2.jpg', '/japfu-kohima-3.jpg'],
      coordinates: { lat: 25.6701, lng: 94.1067 },
      checkIn: '2024-03-15',
      checkOut: '2024-03-18',
      rooms: [
        { type: 'Standard Room', price: 95, capacity: 2, available: 14 },
        { type: 'Deluxe Room', price: 125, capacity: 2, available: 7 },
        { type: 'Suite', price: 175, capacity: 3, available: 3 }
      ],
      highlights: [
        'Near Kohima War Cemetery',
        'Naga cultural displays',
        'Local handicraft shop',
        'Traditional Naga cuisine'
      ],
      policies: {
        checkIn: '14:00',
        checkOut: '12:00',
        cancellation: 'Free cancellation up to 48 hours before check-in',
        payment: 'Credit card, Cash'
      }
    },
    {
      id: 8,
      name: 'Ujjayanta Palace Hotel',
      location: 'Agartala, Tripura',
      description: 'Heritage hotel near Ujjayanta Palace offering royal Tripuran hospitality.',
      rating: 4.2,
      reviews: 234,
      price: 75,
      originalPrice: 95,
      category: 'Heritage Hotel',
      amenities: ['Free WiFi', 'Restaurant', 'Garden', 'Parking', 'Heritage Tours', 'Local Cuisine'],
      images: ['/ujjayanta-agartala-1.jpg', '/ujjayanta-agartala-2.jpg', '/ujjayanta-agartala-3.jpg'],
      coordinates: { lat: 23.8315, lng: 91.2868 },
      checkIn: '2024-03-15',
      checkOut: '2024-03-18',
      rooms: [
        { type: 'Standard Room', price: 75, capacity: 2, available: 16 },
        { type: 'Deluxe Room', price: 100, capacity: 2, available: 8 },
        { type: 'Royal Suite', price: 150, capacity: 3, available: 2 }
      ],
      highlights: [
        'Walking distance to Ujjayanta Palace',
        'Traditional Tripuran architecture',
        'Royal hospitality experience',
        'Cultural performances'
      ],
      policies: {
        checkIn: '14:00',
        checkOut: '12:00',
        cancellation: 'Free cancellation up to 24 hours before check-in',
        payment: 'Credit card, Cash'
      }
    }
  ]

  // Filter states
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('all')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [priceRange, setPriceRange] = useState([0, 500])
  const [sortBy, setSortBy] = useState('popular')
  const [showFilters, setShowFilters] = useState(false)

  // Get unique locations and categories
  const locations = ['all', ...new Set(hotelsData.map(hotel => hotel.location.split(',')[0]))]
  const categories = ['all', ...new Set(hotelsData.map(hotel => hotel.category))]

  // Filter and sort hotels
  const filteredHotels = useMemo(() => {
    let filtered = hotelsData.filter(hotel => {
      const matchesSearch = hotel.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           hotel.description.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesLocation = selectedLocation === 'all' || 
                             hotel.location.includes(selectedLocation)
      
      const matchesCategory = selectedCategory === 'all' || hotel.category === selectedCategory
      
      const matchesPrice = hotel.price >= priceRange[0] && hotel.price <= priceRange[1]

      return matchesSearch && matchesLocation && matchesCategory && matchesPrice
    })

    // Sort hotels
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price-low':
          return a.price - b.price
        case 'price-high':
          return b.price - a.price
        case 'rating':
          return b.rating - a.rating
        case 'name':
          return a.name.localeCompare(b.name)
        default:
          return 0
      }
    })

    return filtered
  }, [searchTerm, selectedLocation, selectedCategory, priceRange, sortBy])

  const getAmenityIcon = (amenity: string) => {
    const iconMap: { [key: string]: React.ComponentType<any> } = {
      'Free WiFi': Wifi,
      'Spa': Waves,
      'Restaurant': Utensils,
      'Fitness Center': Dumbbell,
      'Pool': Waves,
      'Car': Car,
      'Private Beach': Waves,
      'Concierge': Users,
      'Butler Service': Users,
      'Club Lounge': Users,
      'Helicopter Pad': Car,
      'Villas': Users,
      'River View': Waves,
      'Casino': Star,
      'Mountain View': Star,
      'Nature Tours': Car,
      'Library': Star,
      'Garden': Star,
      'Local Cuisine': Utensils,
      'Conference Room': Users,
      'Travel Desk': Car,
      'Parking': Car,
      'Room Service': Utensils,
      'City View': Star,
      'Conference Hall': Users,
      'Heating': Star,
      'Local Guide': Users,
      'Bar': Utensils,
      'Local Art Shop': Star,
      'Heritage Tours': Car
    }
    return iconMap[amenity] || Star
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Northeast India Hotels & Resorts</h1>
        <p className="text-muted-foreground text-lg">
          Discover our carefully selected accommodations across all 8 Northeast Indian states. From luxury resorts in Sikkim to eco-friendly lodges in Assam, find the perfect stay for your Northeast India journey.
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
                placeholder="Search Northeast India hotels by name, city, or amenities..."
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
              <SelectItem value="name">Name A-Z</SelectItem>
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Location Filter */}
              <div>
                <h3 className="font-semibold mb-3">Location</h3>
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {locations.map(location => (
                      <SelectItem key={location} value={location}>
                        {location === 'all' ? 'All Locations' : location}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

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

              {/* Price Range */}
              <div>
                <h3 className="font-semibold mb-3">Price Range (per night)</h3>
                <div className="space-y-3">
                  <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    max={500}
                    min={0}
                    step={25}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-muted-foreground">
                    <span>₹{priceRange[0]}</span>
                    <span>₹{priceRange[1]}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Clear Filters */}
            <div className="mt-4 flex justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm('')
                  setSelectedLocation('all')
                  setSelectedCategory('all')
                  setPriceRange([0, 500])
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
          Showing {filteredHotels.length} of {hotelsData.length} hotels
        </p>
      </div>

      {/* Hotels Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredHotels.map((hotel) => (
          <Card key={hotel.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
            <div className="grid md:grid-cols-2 gap-0">
              {/* Hotel Images */}
              <div className="relative h-64 md:h-full">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-500">
                  <div className="absolute inset-0 bg-black/20" />
                  <Badge className="absolute top-4 left-4 bg-white text-black">
                    {hotel.category}
                  </Badge>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="absolute top-4 right-4 text-white hover:bg-white/20"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Hotel Info */}
              <div className="p-6 flex flex-col h-full">
                <CardHeader className="p-0 mb-4">
                  <div className="flex items-start justify-between mb-2">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {hotel.name}
                    </CardTitle>
                    {hotel.price < hotel.originalPrice && (
                      <Badge variant="destructive">Save ₹{hotel.originalPrice - hotel.price}</Badge>
                    )}
                  </div>
                  <CardDescription className="flex items-center text-sm">
                    <MapPin className="h-4 w-4 mr-1" />
                    {hotel.location}
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-0 flex-1 space-y-4">
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {hotel.description}
                  </p>

                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span>{hotel.rating} ({hotel.reviews})</span>
                    </div>
                  </div>

                  {/* Amenities */}
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Key Amenities</h4>
                    <div className="flex flex-wrap gap-2">
                      {hotel.amenities.slice(0, 4).map((amenity, index) => {
                        const Icon = getAmenityIcon(amenity)
                        return (
                          <div key={index} className="flex items-center gap-1 text-xs bg-muted/30 px-2 py-1 rounded">
                            <Icon className="h-3 w-3" />
                            <span>{amenity}</span>
                          </div>
                        )
                      })}
                      {hotel.amenities.length > 4 && (
                        <Badge variant="outline" className="text-xs">
                          +{hotel.amenities.length - 4}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Highlights */}
                  <div>
                    <h4 className="font-semibold text-sm mb-2">Highlights</h4>
                    <ul className="text-xs text-muted-foreground space-y-1">
                      {hotel.highlights.slice(0, 2).map((highlight, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <div className="w-1 h-1 bg-primary rounded-full mt-2 flex-shrink-0" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>

                <CardFooter className="p-0 pt-4 flex flex-col gap-3">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <div className="flex items-baseline gap-2">
                        <p className="text-2xl font-bold text-primary">₹{hotel.price}</p>
                        {hotel.price < hotel.originalPrice && (
                          <p className="text-sm text-muted-foreground line-through">₹{hotel.originalPrice}</p>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">per night</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Check-in: {hotel.policies.checkIn}</p>
                      <p className="text-xs text-muted-foreground">Check-out: {hotel.policies.checkOut}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1">
                      Book Now
                    </Button>
                    <Button variant="outline" size="icon">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="icon">
                      <Mail className="h-4 w-4" />
                    </Button>
                  </div>
                </CardFooter>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* No Results */}
      {filteredHotels.length === 0 && (
        <div className="text-center py-12">
          <h3 className="text-xl font-semibold mb-4">No hotels found</h3>
          <p className="text-muted-foreground mb-6">
            Try adjusting your filters or search terms to find the perfect accommodation.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchTerm('')
              setSelectedLocation('all')
              setSelectedCategory('all')
              setPriceRange([0, 1500])
            }}
          >
            Clear All Filters
          </Button>
        </div>
      )}

      {/* Popular Destinations Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold mb-6">Hotels by Destination</h2>
        <Tabs defaultValue="sikkim" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="sikkim">Sikkim</TabsTrigger>
            <TabsTrigger value="assam">Assam</TabsTrigger>
            <TabsTrigger value="meghalaya">Meghalaya</TabsTrigger>
            <TabsTrigger value="arunachal">Arunachal</TabsTrigger>
          </TabsList>
          
          <TabsContent value="sikkim" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {hotelsData.filter(hotel => hotel.location.includes('Sikkim')).map(hotel => (
                <Card key={hotel.id} className="p-4">
                  <h3 className="font-semibold mb-2">{hotel.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{hotel.location}</p>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center text-sm">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span>{hotel.rating}</span>
                    </div>
                    <p className="font-semibold text-primary">₹{hotel.price}/night</p>
                  </div>
                  <Button size="sm" className="w-full">View Details</Button>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="assam" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {hotelsData.filter(hotel => hotel.location.includes('Assam')).map(hotel => (
                <Card key={hotel.id} className="p-4">
                  <h3 className="font-semibold mb-2">{hotel.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{hotel.location}</p>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center text-sm">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span>{hotel.rating}</span>
                    </div>
                    <p className="font-semibold text-primary">₹{hotel.price}/night</p>
                  </div>
                  <Button size="sm" className="w-full">View Details</Button>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="meghalaya" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {hotelsData.filter(hotel => hotel.location.includes('Meghalaya')).map(hotel => (
                <Card key={hotel.id} className="p-4">
                  <h3 className="font-semibold mb-2">{hotel.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{hotel.location}</p>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center text-sm">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span>{hotel.rating}</span>
                    </div>
                    <p className="font-semibold text-primary">₹{hotel.price}/night</p>
                  </div>
                  <Button size="sm" className="w-full">View Details</Button>
                </Card>
              ))}
            </div>
          </TabsContent>
          
          <TabsContent value="arunachal" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {hotelsData.filter(hotel => hotel.location.includes('Arunachal')).map(hotel => (
                <Card key={hotel.id} className="p-4">
                  <h3 className="font-semibold mb-2">{hotel.name}</h3>
                  <p className="text-sm text-muted-foreground mb-2">{hotel.location}</p>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center text-sm">
                      <Star className="h-4 w-4 text-yellow-500 mr-1" />
                      <span>{hotel.rating}</span>
                    </div>
                    <p className="font-semibold text-primary">₹{hotel.price}/night</p>
                  </div>
                  <Button size="sm" className="w-full">View Details</Button>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}