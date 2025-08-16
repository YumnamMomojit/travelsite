'use client'

import { useState, useMemo } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Slider } from '@/components/ui/slider'
import { MapPin, Users, Star, Calendar, Heart, Search, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

export default function CategoryPage() {
  const params = useParams()
  const router = useRouter()
  const category = params.category as string

  // Northeast India focused packages data
  const allPackages = [
    {
      id: 1,
      title: 'Arunachal Pradesh Family Adventure',
      description: 'Explore the mystical mountains of Arunachal Pradesh with your family. Visit Tawang Monastery, Sela Pass, and experience tribal culture.',
      price: 1599,
      duration: '7 Days / 6 Nights',
      rating: 4.8,
      category: 'family',
      location: 'Arunachal Pradesh',
      destinations: ['Tawang', 'Bomdila', 'Ziro Valley'],
      inclusions: ['Hotel', 'All Meals', 'Transport', 'Guide', 'Monastery Tours'],
      maxGroupSize: 6,
      difficulty: 'Moderate'
    },
    {
      id: 2,
      title: 'Assam Wildlife Family Safari',
      description: 'Discover the rich wildlife of Assam with your family. Rhino sightings at Kaziranga and river cruises on Brahmaputra.',
      price: 1399,
      duration: '6 Days / 5 Nights',
      rating: 4.9,
      category: 'family',
      location: 'Assam',
      destinations: ['Kaziranga', 'Majuli', 'Guwahati'],
      inclusions: ['Resort', 'All Meals', 'Safari Tours', 'River Cruise', 'Guide'],
      maxGroupSize: 8,
      difficulty: 'Easy'
    },
    {
      id: 3,
      title: 'Meghalaya Romantic Honeymoon',
      description: 'Celebrate your love in the abode of clouds. Stay in luxury resorts, visit living root bridges, and enjoy waterfall views.',
      price: 1299,
      duration: '5 Days / 4 Nights',
      rating: 4.7,
      category: 'honeymoon',
      location: 'Meghalaya',
      destinations: ['Shillong', 'Cherrapunji', 'Dawki'],
      inclusions: ['Luxury Resort', 'All Meals', 'Candlelight Dinner', 'Sightseeing', 'Airport Transfer'],
      maxGroupSize: 2,
      difficulty: 'Easy'
    },
    {
      id: 4,
      title: 'Sikkim Himalayan Honeymoon',
      description: 'Romantic getaway in the Himalayas. Enjoy mountain views, monasteries, and intimate moments in pristine Sikkim.',
      price: 1499,
      duration: '6 Days / 5 Nights',
      rating: 4.8,
      category: 'honeymoon',
      location: 'Sikkim',
      destinations: ['Gangtok', 'Tsomgo Lake', 'Pelling'],
      inclusions: ['Mountain Resort', 'All Meals', 'Romantic Dinners', 'Sightseeing', 'Spa Treatment'],
      maxGroupSize: 2,
      difficulty: 'Moderate'
    },
    {
      id: 5,
      title: 'Nagaland Tribal Cultural Group Tour',
      description: 'Experience the vibrant tribal culture of Nagaland with fellow travelers. Hornbill Festival and traditional village visits.',
      price: 1199,
      duration: '6 Days / 5 Nights',
      rating: 4.6,
      category: 'group',
      location: 'Nagaland',
      destinations: ['Kohima', 'Dimapur', 'Mokokchung'],
      inclusions: ['Hotels', 'All Meals', 'Transport', 'Cultural Guide', 'Festival Entry'],
      maxGroupSize: 15,
      difficulty: 'Easy'
    },
    {
      id: 6,
      title: 'Northeast India Grand Group Expedition',
      description: 'Comprehensive group tour covering all 8 Northeast states. Perfect for making friends while exploring diverse cultures.',
      price: 2999,
      duration: '14 Days / 13 Nights',
      rating: 4.9,
      category: 'group',
      location: 'Northeast India',
      destinations: ['All 8 States', 'Multiple Destinations'],
      inclusions: ['All Hotels', 'All Meals', 'All Transport', 'Expert Guide', 'Group Activities'],
      maxGroupSize: 20,
      difficulty: 'Moderate'
    },
    {
      id: 7,
      title: 'Manipur Weekend Escape',
      description: 'Quick weekend getaway to Manipur. Explore Loktak Lake, Imphal Valley, and rich Manipuri culture.',
      price: 799,
      duration: '3 Days / 2 Nights',
      rating: 4.4,
      category: 'weekend',
      location: 'Manipur',
      destinations: ['Imphal', 'Loktak Lake', 'Moirang'],
      inclusions: ['Hotel', 'Breakfast', 'City Tour', 'Boat Ride', 'Airport Transfer'],
      maxGroupSize: 6,
      difficulty: 'Easy'
    },
    {
      id: 8,
      title: 'Tripura Heritage Weekend',
      description: 'Discover the royal heritage of Tripura in a weekend. Visit palaces, temples, and historical sites.',
      price: 699,
      duration: '3 Days / 2 Nights',
      rating: 4.3,
      category: 'weekend',
      location: 'Tripura',
      destinations: ['Agartala', 'Ujjayanta Palace', 'Neermahal'],
      inclusions: ['Hotel', 'Breakfast', 'Heritage Tours', 'Guide', 'Transport'],
      maxGroupSize: 8,
      difficulty: 'Easy'
    },
    {
      id: 9,
      title: 'Arunachal Luxury Mountain Escape',
      description: 'Luxury experience in the Eastern Himalayas. Premium stays, private guides, and exclusive mountain experiences.',
      price: 2499,
      duration: '7 Days / 6 Nights',
      rating: 4.8,
      category: 'luxury',
      location: 'Arunachal Pradesh',
      destinations: ['Tawang', 'Bomdila', 'Dirang'],
      inclusions: ['5-Star Resort', 'All Meals', 'Private Vehicle', 'Expert Guide', 'Helicopter Tour'],
      maxGroupSize: 4,
      difficulty: 'Moderate'
    },
    {
      id: 10,
      title: 'Assam Brahmaputra Luxury Cruise',
      description: 'Luxury river cruise on the mighty Brahmaputra. Experience tea gardens, wildlife, and Assamese culture in style.',
      price: 2199,
      duration: '6 Days / 5 Nights',
      rating: 4.7,
      category: 'luxury',
      location: 'Assam',
      destinations: ['Guwahati', 'Majuli', 'Tea Gardens'],
      inclusions: ['Luxury Cruise', 'All Meals', 'Premium Excursions', 'Cultural Shows', 'Spa Services'],
      maxGroupSize: 12,
      difficulty: 'Easy'
    },
    {
      id: 11,
      title: 'Sikkim Kanchenjunga Trek',
      description: 'Adventure trek to the base of the world\'s third highest peak. Challenging routes and breathtaking Himalayan views.',
      price: 1899,
      duration: '8 Days / 7 Nights',
      rating: 4.9,
      category: 'adventure',
      location: 'Sikkim',
      destinations: ['Gangtok', 'Yuksom', 'Dzongri'],
      inclusions: ['Mountain Camps', 'All Meals', 'Trekking Equipment', 'Expert Guide', 'Porter Support'],
      maxGroupSize: 10,
      difficulty: 'Hard'
    },
    {
      id: 12,
      title: 'Meghalaya Caving Expedition',
      description: 'Explore the longest caves in Asia. Adventure through mysterious limestone caves and pristine forests.',
      price: 1599,
      duration: '5 Days / 4 Nights',
      rating: 4.7,
      category: 'adventure',
      location: 'Meghalaya',
      destinations: ['Shillong', 'Cherrapunji', 'Mawsynram'],
      inclusions: ['Resort', 'All Meals', 'Caving Equipment', 'Expert Guide', 'Safety Gear'],
      maxGroupSize: 8,
      difficulty: 'Hard'
    },
    {
      id: 13,
      title: 'Mizoram Hills Nature Retreat',
      description: 'Relax in the pristine hills of Mizoram. Experience untouched nature, tribal villages, and mountain landscapes.',
      price: 1099,
      duration: '5 Days / 4 Nights',
      rating: 4.5,
      category: 'beach',
      location: 'Mizoram',
      destinations: ['Aizawl', 'Phawngpui', 'Tam Dil'],
      inclusions: ['Eco-Resort', 'All Meals', 'Nature Walks', 'Cultural Tours', 'Mountain Views'],
      maxGroupSize: 6,
      difficulty: 'Easy'
    },
    {
      id: 14,
      title: 'Tripura Lakeside Retreat',
      description: 'Peaceful retreat by the beautiful lakes of Tripura. Enjoy water activities, temple visits, and serene landscapes.',
      price: 999,
      duration: '4 Days / 3 Nights',
      rating: 4.4,
      category: 'beach',
      location: 'Tripura',
      destinations: ['Agartala', 'Neermahal', 'Sepahijala'],
      inclusions: ['Lakeside Resort', 'All Meals', 'Boat Rides', 'Temple Tours', 'Nature Walks'],
      maxGroupSize: 8,
      difficulty: 'Easy'
    },
    {
      id: 15,
      title: 'Assam Cultural Heritage Tour',
      description: 'Immerse yourself in the rich cultural heritage of Assam. Ancient temples, traditional crafts, and vibrant festivals.',
      price: 1199,
      duration: '6 Days / 5 Nights',
      rating: 4.6,
      category: 'cultural',
      location: 'Assam',
      destinations: ['Guwahati', 'Sivasagar', 'Majuli'],
      inclusions: ['Heritage Hotel', 'All Meals', 'Cultural Guide', 'Temple Tours', 'Craft Workshops'],
      maxGroupSize: 12,
      difficulty: 'Easy'
    },
    {
      id: 16,
      title: 'Manipur Classical Cultural Experience',
      description: 'Discover the classical dance forms and rich traditions of Manipur. Experience Raas Leela and Manipuri martial arts.',
      price: 1099,
      duration: '5 Days / 4 Nights',
      rating: 4.5,
      category: 'cultural',
      location: 'Manipur',
      destinations: ['Imphal', 'Moirang', 'Bishnupur'],
      inclusions: ['Cultural Center', 'All Meals', 'Dance Performances', 'Cultural Workshops', 'Guide'],
      maxGroupSize: 10,
      difficulty: 'Easy'
    },
    {
      id: 17,
      title: 'Guwahati City Experience',
      description: 'Explore the gateway to Northeast India. Urban culture, ancient temples, and modern amenities in vibrant Guwahati.',
      price: 899,
      duration: '4 Days / 3 Nights',
      rating: 4.3,
      category: 'city',
      location: 'Assam',
      destinations: ['Guwahati', 'Kamakhya', 'Sualkuchi'],
      inclusions: ['City Hotel', 'Breakfast', 'City Tours', 'Temple Visits', 'Shopping Guide'],
      maxGroupSize: 8,
      difficulty: 'Easy'
    },
    {
      id: 18,
      title: 'Shillong Scotland of the East',
      description: 'Experience the charming colonial city of Shillong. Music, culture, and natural beauty in the hills.',
      price: 999,
      duration: '4 Days / 3 Nights',
      rating: 4.4,
      category: 'city',
      location: 'Meghalaya',
      destinations: ['Shillong', 'Cherrapunji', 'Mawlynnong'],
      inclusions: ['Hill Station Hotel', 'All Meals', 'City Tours', 'Nature Excursions', 'Cultural Shows'],
      maxGroupSize: 10,
      difficulty: 'Easy'
    }
  ]

  // Category information
  const categoryInfo = {
    family: {
      title: 'Family Packages',
      description: 'Create unforgettable memories with your loved ones. Our family-friendly packages include activities for all ages.',
      icon: '👨‍👩‍👧‍👦',
      color: 'bg-blue-500'
    },
    honeymoon: {
      title: 'Honeymoon Packages',
      description: 'Celebrate your love with our romantic honeymoon packages. Perfect for couples seeking intimate and memorable experiences.',
      icon: '💕',
      color: 'bg-pink-500'
    },
    group: {
      title: 'Group Packages',
      description: 'Travel with friends and make new ones. Our group packages offer great value and shared experiences.',
      icon: '👥',
      color: 'bg-green-500'
    },
    weekend: {
      title: 'Weekend Packages',
      description: 'Short but sweet getaways for when you need a quick break from the routine.',
      icon: '📅',
      color: 'bg-purple-500'
    },
    luxury: {
      title: 'Luxury Packages',
      description: 'Indulge in the finest experiences with our luxury travel packages. Premium accommodations and exclusive experiences.',
      icon: '⭐',
      color: 'bg-yellow-500'
    },
    adventure: {
      title: 'Adventure Packages',
      description: 'For thrill-seekers and adventure enthusiasts. Push your limits with our exciting adventure packages.',
      icon: '🏔️',
      color: 'bg-orange-500'
    },
    beach: {
      title: 'Beach Packages',
      description: 'Relax and unwind at beautiful beach destinations. Sun, sand, and sea await you.',
      icon: '🏖️',
      color: 'bg-cyan-500'
    },
    cultural: {
      title: 'Cultural Packages',
      description: 'Immerse yourself in rich cultures and traditions. Discover history, art, and local customs.',
      icon: '🏛️',
      color: 'bg-indigo-500'
    },
    city: {
      title: 'City Packages',
      description: 'Explore vibrant urban destinations. Experience the energy and excitement of world-class cities.',
      icon: '🏙️',
      color: 'bg-gray-500'
    }
  }

  // Filter states
  const [searchTerm, setSearchTerm] = useState('')
  const [priceRange, setPriceRange] = useState([0, 3000])
  const [sortBy, setSortBy] = useState('popular')

  // Get category-specific packages
  const categoryPackages = useMemo(() => {
    return allPackages.filter(pkg => pkg.category === category.toLowerCase())
  }, [category, allPackages])

  // Filter and sort packages
  const filteredPackages = useMemo(() => {
    let filtered = categoryPackages.filter(pkg => {
      const matchesSearch = pkg.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           pkg.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           pkg.location.toLowerCase().includes(searchTerm.toLowerCase())
      
      const matchesPrice = pkg.price >= priceRange[0] && pkg.price <= priceRange[1]

      return matchesSearch && matchesPrice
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
  }, [categoryPackages, searchTerm, priceRange, sortBy])

  // Get current category info
  const currentCategoryInfo = categoryInfo[category.toLowerCase() as keyof typeof categoryInfo]

  // If category doesn't exist, redirect to packages page
  if (!currentCategoryInfo) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Category Not Found</h1>
          <p className="text-muted-foreground mb-6">
            The category "{category}" does not exist.
          </p>
          <Button asChild>
            <Link href="/packages">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to All Packages
            </Link>
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <Button variant="ghost" asChild className="mb-4">
          <Link href="/packages">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to All Packages
          </Link>
        </Button>
        
        <div className="flex items-center gap-4 mb-4">
          <div className={`${currentCategoryInfo.color} w-16 h-16 rounded-full flex items-center justify-center text-2xl`}>
            {currentCategoryInfo.icon}
          </div>
          <div>
            <h1 className="text-3xl md:text-4xl font-bold">{currentCategoryInfo.title}</h1>
            <p className="text-muted-foreground text-lg">
              {currentCategoryInfo.description}
            </p>
          </div>
        </div>
      </div>

      {/* Search and Filter Section */}
      <div className="mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Bar */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              <Input
                placeholder="Search packages..."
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
        </div>

        {/* Price Range Filter */}
        <div className="mt-4 p-4 bg-muted/30 rounded-lg">
          <h3 className="font-semibold mb-3">Price Range</h3>
          <div className="space-y-3">
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              max={3000}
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
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-muted-foreground">
          Showing {filteredPackages.length} of {categoryPackages.length} {currentCategoryInfo.title.toLowerCase()}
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
            Try adjusting your search or price range to find the perfect package.
          </p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchTerm('')
              setPriceRange([0, 3000])
            }}
          >
            Clear Filters
          </Button>
        </div>
      )}
    </div>
  )
}