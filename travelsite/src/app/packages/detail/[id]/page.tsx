'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { 
  MapPin, 
  Users, 
  Star, 
  Calendar, 
  Clock, 
  Plane, 
  Car, 
  Utensils, 
  Camera, 
  Heart,
  Share2,
  Check,
  X,
  ArrowLeft,
  CreditCard,
  Phone,
  Mail,
  Edit,
  Save,
  Plus,
  Map,
  Navigation
} from 'lucide-react'
import Link from 'next/link'
import RouteMap from '@/components/RouteMap'

export default function PackageDetailPage() {
  const params = useParams()
  const router = useRouter()
  const packageId = params.id as string

  // Northeast India package data
  const packageData = {
    1: {
      id: 1,
      title: 'Tawang Monastery Spiritual Journey',
      description: 'Explore the largest monastery in India and experience the spiritual beauty of Arunachal Pradesh.',
      fullDescription: 'Embark on a spiritual journey to Tawang, home to the largest monastery in India and the second largest in the world. This sacred tour takes you through the mystical landscapes of Arunachal Pradesh, from the high-altitude Sela Pass to the ancient Tawang Monastery. Experience the rich Buddhist culture, interact with Monpa tribes, and witness breathtaking Himalayan views. This journey is perfect for those seeking spiritual enlightenment and cultural immersion in one of India\'s most remote and beautiful regions.',
      price: 1599,
      originalPrice: 1899,
      duration: '6 Days / 5 Nights',
      rating: 4.8,
      reviews: 156,
      category: 'Cultural',
      location: 'Tawang, Arunachal Pradesh',
      destinations: ['Tawang', 'Bomdila', 'Dirang'],
      maxGroupSize: 8,
      difficulty: 'Moderate',
      bestTimeToVisit: 'March - June, September - November',
      inclusions: [
        '5 nights accommodation in 3-star hotels',
        'Daily breakfast and dinner',
        'Airport transfers from Tezpur/Guwahati',
        'All transportation in dedicated vehicle',
        'Special permits for Arunachal Pradesh',
        'Professional tour guide',
        'Monastery entrance fees',
        'Cultural performances',
        'Travel insurance',
        'Welcome kit with Buddhist artifacts'
      ],
      exclusions: [
        'Flight tickets to Tezpur/Guwahati',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities not mentioned',
        'Photography fees',
        'Porter charges'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Tezpur',
          activities: [
            'Pickup from Tezpur Airport',
            'Check-in at hotel',
            'Visit Agnigarh',
            'Evening at Brahmaputra River',
            'Trip briefing and dinner'
          ]
        },
        {
          day: 2,
          title: 'Drive to Bomdila',
          activities: [
            'Early breakfast',
            'Scenic drive to Bomdila (6 hours)',
            'En route visit Tipi Orchidarium',
            'Check-in at Bomdila',
            'Visit Bomdila Monastery',
            'Sunset view and cultural show'
          ]
        },
        {
          day: 3,
          title: 'Sela Pass to Tawang',
          activities: [
            'Breakfast and check-out',
            'Cross Sela Pass (13,700 ft)',
            'Visit Sela Lake',
            'Jaswant Garh War Memorial',
            'Arrive in Tawang',
            'Check-in at hotel and rest'
          ]
        },
        {
          day: 4,
          title: 'Tawang Monastery Exploration',
          activities: [
            'Visit Tawang Monastery (second largest in world)',
            'Explore Urgelling Monastery (birthplace of 6th Dalai Lama)',
            'Tawang War Memorial',
            'Local market visit for souvenirs',
            'Evening prayer ceremony at monastery'
          ]
        },
        {
          day: 5,
          title: 'Madhuri Lake & Local Culture',
          activities: [
            'Drive to Madhuri Lake (PTSO)',
            'Visit local Monpa villages',
            'Interact with tribal communities',
            'Traditional lunch with locals',
            'Folk dance performance in evening'
          ]
        },
        {
          day: 6,
          title: 'Return to Tezpur',
          activities: [
            'Breakfast and check-out',
            'Drive back to Tezpur',
            'En route visits and photo stops',
            'Shopping for local handicrafts',
            'Transfer to airport for departure'
          ]
        }
      ],
      highlights: [
        'World\'s second largest monastery - Tawang',
        'High-altitude Sela Pass experience',
        'Sacred Sela Lake and Jaswant Garh Memorial',
        'Monpa tribal culture and traditions',
        'Breathtaking Himalayan landscapes',
        'Spiritual Buddhist experiences'
      ],
      images: [
        '/tawang-monastery.jpg',
        '/sela-pass.jpg',
        '/bomdila-monastery.jpg',
        '/madhuri-lake.jpg',
        '/monpa-tribe.jpg'
      ],
      availableDates: [
        '2024-03-15',
        '2024-04-12',
        '2024-05-10',
        '2024-09-20',
        '2024-10-18',
        '2024-11-15',
        '2025-03-15',
        '2025-04-12'
      ],
      coordinates: [
        { name: 'Tezpur', coordinates: [26.6533, 92.7925] },
        { name: 'Bomdila', coordinates: [27.2518, 92.4126] },
        { name: 'Tawang', coordinates: [27.5859, 91.8689] }
      ]
    },
    2: {
      id: 2,
      title: 'Assam Wildlife & Culture Tour',
      description: 'Discover the rich wildlife and vibrant culture of Assam, from Kaziranga to Majuli.',
      fullDescription: 'Immerse yourself in the natural and cultural wonders of Assam. This journey takes you to the world-famous Kaziranga National Park, home to the one-horned rhinoceros, the sacred Majuli Island, the historic city of Sivasagar, and the bustling gateway city of Guwahati. Experience unique wildlife encounters, ancient temples, traditional Assamese culture, and the mighty Brahmaputra River.',
      price: 1299,
      originalPrice: 1599,
      duration: '6 Days / 5 Nights',
      rating: 4.7,
      reviews: 189,
      category: 'Wildlife',
      location: 'Assam',
      destinations: ['Guwahati', 'Kaziranga', 'Majuli', 'Sivasagar'],
      maxGroupSize: 8,
      difficulty: 'Easy',
      bestTimeToVisit: 'November - April',
      inclusions: [
        '5 nights accommodation',
        'Daily breakfast and dinner',
        'All transportation',
        'Kaziranga safari permits',
        'Professional naturalist guide',
        'Ferry rides to Majuli',
        'Temple visits',
        'Traditional cultural performances',
        'Travel insurance'
      ],
      exclusions: [
        'Flight tickets to Guwahati',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Camera fees in parks',
        'Optional activities'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Guwahati',
          activities: [
            'Airport pickup and transfer to hotel',
            'Check-in at hotel',
            'Visit Kamakhya Temple',
            'Evening cruise on Brahmaputra River',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Transfer to Kaziranga',
          activities: [
            'Breakfast and check-out',
            'Drive to Kaziranga (5 hours)',
            'Check-in at jungle resort',
            'Evening nature walk',
            'Wildlife documentary show'
          ]
        },
        {
          day: 3,
          title: 'Kaziranga Safari',
          activities: [
            'Early morning elephant safari',
            'Breakfast at resort',
            'Jeep safari in central range',
            'Visit nearby tea garden',
            'Traditional Assamese cultural evening'
          ]
        },
        {
          day: 4,
          title: 'Majuli Island Exploration',
          activities: [
            'Breakfast and check-out',
            'Drive to Nimatighat and ferry to Majuli',
            'Visit Satras (Vaishnavite monasteries)',
            'Interact with local Mishing tribe',
            'Overnight at Majuli'
          ]
        },
        {
          day: 5,
          title: 'Sivasagar Heritage',
          activities: [
            'Breakfast at Majuli',
            'Ferry back and drive to Sivasagar',
            'Visit Rang Ghar and Talatal Ghar',
            'Explore Sivasagar Sivadol',
            'Drive to Guwahati',
            'Farewell dinner'
          ]
        },
        {
          day: 6,
          title: 'Departure',
          activities: [
            'Breakfast at hotel',
            'Local shopping in Guwahati',
            'Transfer to airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'One-horned rhinoceros sightings',
        'World\'s largest river island - Majuli',
        'Ancient Ahom architecture',
        'Brahmaputra River cruise',
        'Traditional Assamese culture',
        'Tea garden experiences'
      ],
      images: [
        '/kaziranga-rhino.jpg',
        '/majuli-island.jpg',
        '/brahmaputra-cruise.jpg',
        '/sivasagar-temple.jpg',
        '/tea-garden.jpg'
      ],
      availableDates: [
        '2024-11-15',
        '2024-12-01',
        '2024-12-15',
        '2025-01-05',
        '2025-01-20',
        '2025-02-10',
        '2025-03-01',
        '2025-03-15'
      ],
      coordinates: [
        { name: 'Guwahati', coordinates: [26.1445, 91.7362] },
        { name: 'Kaziranga', coordinates: [26.6615, 93.3467] },
        { name: 'Majuli', coordinates: [26.9500, 94.2167] },
        { name: 'Sivasagar', coordinates: [26.9894, 94.6306] }
      ]
    },
    3: {
      id: 3,
      title: 'Meghalaya Nature & Culture Experience',
      description: 'Explore the living root bridges, cleanest villages, and stunning waterfalls of Meghalaya.',
      fullDescription: 'Discover the abode of clouds with this comprehensive Meghalaya tour. From the cleanest village in Asia to the living root bridges, from the wettest place on Earth to crystal clear rivers, Meghalaya offers unique natural wonders and rich cultural experiences. This package covers the best of Shillong, Cherrapunji, Mawlynnong, and Dawki.',
      price: 1199,
      originalPrice: 1499,
      duration: '5 Days / 4 Nights',
      rating: 4.8,
      reviews: 267,
      category: 'Nature',
      location: 'Meghalaya',
      destinations: ['Shillong', 'Cherrapunji', 'Mawlynnong', 'Dawki'],
      maxGroupSize: 10,
      difficulty: 'Easy to Moderate',
      bestTimeToVisit: 'September - May',
      inclusions: [
        '4 nights accommodation',
        'Daily breakfast and dinner',
        'All transportation',
        'Professional tour guide',
        'Entry fees to attractions',
        'Local experiences',
        'Travel insurance',
        'Welcome kit'
      ],
      exclusions: [
        'Flight tickets to Shillong',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Adventure activities cost',
        'Photography fees'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Shillong',
          activities: [
            'Pickup from Guwahati Airport',
            'Scenic drive to Shillong (3 hours)',
            'Check-in at hotel',
            'Visit Ward\'s Lake',
            'Evening at Police Bazaar',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Shillong Local Sightseeing',
          activities: [
            'Breakfast at hotel',
            'Visit Shillong Peak',
            'Explore Don Bosco Museum',
            'Visit Lady Hydari Park',
            'Elephant Falls',
            'Evening cultural show'
          ]
        },
        {
          day: 3,
          title: 'Cherrapunji Excursion',
          activities: [
            'Early breakfast',
            'Drive to Cherrapunji (2 hours)',
            'Visit Nohkalikai Falls',
            'Explore Mawsmai Cave',
            'Seven Sisters Falls',
            'Eco Park',
            'Overnight at Cherrapunji'
          ]
        },
        {
          day: 4,
          title: 'Mawlynnong & Dawki',
          activities: [
            'Breakfast at Cherrapunji',
            'Drive to Mawlynnong (2 hours)',
            'Explore Asia\'s cleanest village',
            'Visit living root bridges',
            'Drive to Dawki',
            'Boating in Umngot River',
            'Return to Shillong'
          ]
        },
        {
          day: 5,
          title: 'Departure',
          activities: [
            'Breakfast at hotel',
            'Local shopping',
            'Transfer to Guwahati Airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Living root bridges',
        'Cleanest village in Asia - Mawlynnong',
        'Crystal clear Umngot River',
        'Nohkalikai Falls - tallest plunge waterfall',
        'Mawsmai Cave exploration',
        'Khasi cultural experiences'
      ],
      images: [
        '/living-root-bridge.jpg',
        '/mawlynnong-village.jpg',
        '/dawki-river.jpg',
        '/nohkalikai-falls.jpg',
        '/shillong-peak.jpg'
      ],
      availableDates: [
        '2024-09-15',
        '2024-10-01',
        '2024-10-20',
        '2024-11-10',
        '2024-12-01',
        '2025-01-15',
        '2025-02-20',
        '2025-03-10'
      ]
    },
    4: {
      id: 4,
      title: 'Sikkim Himalayan Adventure',
      description: 'Discover the majestic Himalayas, ancient monasteries, and pristine lakes of Sikkim.',
      fullDescription: 'Experience the mystical beauty of Sikkim, nestled in the Eastern Himalayas. This adventure takes you to the capital Gangtok, the sacred Tsomgo Lake, the historic Nathula Pass, and the beautiful Yumthang Valley. Explore ancient monasteries, witness breathtaking Kanchenjunga views, and experience the unique blend of Tibetan, Nepali, and Sikkimese cultures.',
      price: 1799,
      originalPrice: 2199,
      duration: '7 Days / 6 Nights',
      rating: 4.9,
      reviews: 198,
      category: 'Adventure',
      location: 'Sikkim',
      destinations: ['Gangtok', 'Tsomgo Lake', 'Nathula Pass', 'Lachung', 'Yumthang'],
      maxGroupSize: 8,
      difficulty: 'Moderate',
      bestTimeToVisit: 'March - June, September - November',
      inclusions: [
        '6 nights accommodation in 3-star hotels',
        'Daily breakfast and dinner',
        'All transportation including 4x4 vehicles',
        'Professional tour guide',
        'Monastery entrance fees',
        'Nathula Pass permits',
        'Travel insurance',
        'Welcome kit with Sikkimese artifacts'
      ],
      exclusions: [
        'Flight tickets to Bagdogra',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees',
        'Helicopter rides'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Gangtok',
          activities: [
            'Pickup from Bagdogra Airport',
            'Scenic drive to Gangtok (4 hours)',
            'Check-in at hotel',
            'Visit MG Marg',
            'Evening at leisure',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Gangtok Local Sightseeing',
          activities: [
            'Breakfast at hotel',
            'Visit Rumtek Monastery',
            'Explore Do Drul Chorten',
            'Visit Namgyal Institute of Tibetology',
            'Flower Exhibition Centre',
            'Evening cultural show'
          ]
        },
        {
          day: 3,
          title: 'Tsomgo Lake & Nathula Pass',
          activities: [
            'Early breakfast',
            'Drive to Tsomgo Lake (12,400 ft)',
            'Visit Baba Harbhajan Singh Temple',
            'Proceed to Nathula Pass (14,140 ft)',
            'Return to Gangtok',
            'Evening rest'
          ]
        },
        {
          day: 4,
          title: 'Drive to Lachung',
          activities: [
            'Breakfast and check-out',
            'Scenic drive to Lachung (6 hours)',
            'En route visits to Seven Sisters Waterfall',
            'Check-in at Lachung resort',
            'Evening cultural program'
          ]
        },
        {
          day: 5,
          title: 'Yumthang Valley Excursion',
          activities: [
            'Early breakfast',
            'Drive to Yumthang Valley (11,800 ft)',
            'Visit hot springs',
            'Explore Valley of Flowers',
            'Return to Lachung',
            'Evening bonfire'
          ]
        },
        {
          day: 6,
          title: 'Return to Gangtok',
          activities: [
            'Breakfast at Lachung',
            'Drive back to Gangtok',
            'En route photo stops',
            'Check-in at Gangtok hotel',
            'Shopping for local handicrafts',
            'Farewell dinner'
          ]
        },
        {
          day: 7,
          title: 'Departure',
          activities: [
            'Breakfast at hotel',
            'Last-minute shopping',
            'Transfer to Bagdogra Airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Tsomgo Lake - sacred glacial lake',
        'Nathula Pass - Indo-China border',
        'Yumthang Valley - Valley of Flowers',
        'Rumtek Monastery - largest in Sikkim',
        'Kanchenjunga mountain views',
        'Hot springs and cultural experiences'
      ],
      images: [
        '/tsomgo-lake.jpg',
        '/nathula-pass.jpg',
        '/yumthang-valley.jpg',
        '/rumtek-monastery.jpg',
        '/kanchenjunga-view.jpg'
      ],
      availableDates: [
        '2024-03-20',
        '2024-04-15',
        '2024-05-10',
        '2024-09-25',
        '2024-10-20',
        '2024-11-15',
        '2025-03-15',
        '2025-04-10'
      ],
      coordinates: [
        { name: 'Gangtok', coordinates: [27.3389, 88.6065] },
        { name: 'Tsomgo Lake', coordinates: [27.3833, 88.7500] },
        { name: 'Nathula Pass', coordinates: [27.3833, 88.8833] },
        { name: 'Lachung', coordinates: [27.6833, 88.7333] },
        { name: 'Yumthang', coordinates: [27.7500, 88.7500] }
      ]
    },
    5: {
      id: 5,
      title: 'Nagaland Tribal Expedition',
      description: 'Explore the vibrant tribal cultures and festivals of the Land of Festivals.',
      fullDescription: 'Discover the rich tribal heritage of Nagaland, home to 16 major tribes each with unique customs, traditions, and festivals. This expedition takes you to the capital Kohima, the historic Kachari ruins, the mystical Dzükou Valley, and authentic tribal villages. Experience the famous Hornbill Festival (seasonal), traditional warrior performances, and the warm hospitality of the Naga people.',
      price: 1699,
      originalPrice: 2099,
      duration: '6 Days / 5 Nights',
      rating: 4.7,
      reviews: 145,
      category: 'Cultural',
      location: 'Nagaland',
      destinations: ['Kohima', 'Dimapur', 'Mokokchung', 'Dzükou Valley'],
      maxGroupSize: 10,
      difficulty: 'Moderate',
      bestTimeToVisit: 'October - May',
      inclusions: [
        '5 nights accommodation',
        'Daily breakfast and dinner',
        'All transportation',
        'Professional tribal guide',
        'Village visits and cultural performances',
        'Entry fees to attractions',
        'Travel insurance',
        'Traditional Naga welcome kit'
      ],
      exclusions: [
        'Flight tickets to Dimapur',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Dimapur',
          activities: [
            'Pickup from Dimapur Airport',
            'Check-in at hotel',
            'Visit Kachari Ruins',
            'Evening at leisure',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Drive to Kohima',
          activities: [
            'Breakfast and check-out',
            'Drive to Kohima (3 hours)',
            'Check-in at hotel',
            'Visit Kohima War Cemetery',
            'Explore local markets',
            'Evening cultural show'
          ]
        },
        {
          day: 3,
          title: 'Kohima Exploration',
          activities: [
            'Breakfast at hotel',
            'Visit State Museum',
            'Explore Kisama Heritage Village',
            'Visit local Angami village',
            'Traditional craft demonstration',
            'Evening at leisure'
          ]
        },
        {
          day: 4,
          title: 'Dzükou Valley Trek',
          activities: [
            'Early breakfast',
            'Drive to trek starting point',
            'Trek to Dzükou Valley (moderate difficulty)',
            'Explore Valley of Flowers',
            'Overnight camping or return to Kohima'
          ]
        },
        {
          day: 5,
          title: 'Mokokchong Excursion',
          activities: [
            'Breakfast at hotel',
            'Drive to Mokokchong (4 hours)',
            'Visit Ao tribal villages',
            'Explore Longkhum village',
            'Traditional Ao cultural performance',
            'Overnight at Mokokchong'
          ]
        },
        {
          day: 6,
          title: 'Return to Dimapur',
          activities: [
            'Breakfast at hotel',
            'Drive back to Dimapur',
            'En route visits',
            'Shopping for local handicrafts',
            'Transfer to airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        '16 major tribal cultures',
        'Hornbill Festival experience (seasonal)',
        'Dzükou Valley - Valley of Flowers',
        'Kohima War Cemetery',
        'Traditional warrior performances',
        'Authentic tribal village visits'
      ],
      images: [
        '/hornbill-festival.jpg',
        '/dzukou-valley.jpg',
        '/kohima-war-cemetery.jpg',
        '/naga-tribe.jpg',
        '/traditional-performance.jpg'
      ],
      availableDates: [
        '2024-10-15',
        '2024-11-20',
        '2024-12-01', // Hornbill Festival period
        '2025-01-10',
        '2025-02-15',
        '2025-03-20',
        '2025-04-10',
        '2025-05-05'
      ]
    },
    6: {
      id: 6,
      title: 'Manipur Loktak Lake Tour',
      description: 'Experience the largest freshwater lake in Northeast India and rich Manipuri culture.',
      fullDescription: 'Discover the jewel of Manipur - Loktak Lake, the largest freshwater lake in Northeast India, famous for its floating islands (phumdis). This journey takes you to the capital Imphal, the historic Moirang, the Keibul Lamjao National Park (world\'s only floating national park), and the unique Manipuri cultural heritage. Experience traditional Manipuri dance, visit ancient temples, and witness the serene beauty of this pristine landscape.',
      price: 1299,
      originalPrice: 1599,
      duration: '5 Days / 4 Nights',
      rating: 4.6,
      reviews: 123,
      category: 'Nature',
      location: 'Manipur',
      destinations: ['Imphal', 'Loktak Lake', 'Moirang', 'Keibul Lamjao'],
      maxGroupSize: 8,
      difficulty: 'Easy',
      bestTimeToVisit: 'October - March',
      inclusions: [
        '4 nights accommodation',
        'Daily breakfast and dinner',
        'All transportation',
        'Professional guide',
        'Boat rides on Loktak Lake',
        'Entry fees to attractions',
        'Cultural performances',
        'Travel insurance'
      ],
      exclusions: [
        'Flight tickets to Imphal',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Imphal',
          activities: [
            'Pickup from Imphal Airport',
            'Check-in at hotel',
            'Visit Kangla Fort',
            'Explore Ima Market (women\'s market)',
            'Evening at leisure',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Imphal Sightseeing',
          activities: [
            'Breakfast at hotel',
            'Visit Shri Govindajee Temple',
            'Explore State Museum',
            'Visit War Cemeteries',
            'Manipuri dance performance',
            'Evening at leisure'
          ]
        },
        {
          day: 3,
          title: 'Loktak Lake Exploration',
          activities: [
            'Early breakfast',
            'Drive to Loktak Lake (1 hour)',
            'Boat ride on the lake',
            'Visit Sendra Island',
            'Explore floating phumdis',
            'Overnight at lakeside resort'
          ]
        },
        {
          day: 4,
          title: 'Moirang & Keibul Lamjao',
          activities: [
            'Breakfast at resort',
            'Visit Moirang (INA headquarters)',
            'Explore Keibul Lamjao National Park',
            'Sangai deer spotting',
            'Visit INA Memorial',
            'Return to Imphal'
          ]
        },
        {
          day: 5,
          title: 'Departure',
          activities: [
            'Breakfast at hotel',
            'Last-minute shopping',
            'Transfer to Imphal Airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Largest freshwater lake in Northeast India',
        'World\'s only floating national park',
        'Floating islands (phumdis)',
        'Sangai deer - brow-antlered deer',
        'Traditional Manipuri dance',
        'Rich cultural heritage'
      ],
      images: [
        '/loktak-lake.jpg',
        '/phumdis-floating.jpg',
        '/keibul-lamjao.jpg',
        '/sangai-deer.jpg',
        '/manipuri-dance.jpg'
      ],
      availableDates: [
        '2024-10-20',
        '2024-11-15',
        '2024-12-10',
        '2025-01-20',
        '2025-02-15',
        '2025-03-10',
        '2025-10-20',
        '2025-11-15'
      ]
    },
    7: {
      id: 7,
      title: 'Mizoram Hills & Culture Tour',
      description: 'Explore the rolling hills, vibrant culture, and warm hospitality of the Land of the Highlanders.',
      fullDescription: 'Discover Mizoram, the land of the highlanders, known for its rolling hills, dense bamboo forests, and vibrant tribal culture. This tour takes you to the capital Aizawl, the beautiful Phawngpui Peak (Blue Mountain), the serene Tam Dil Lake, and traditional Mizo villages. Experience the unique Mizo way of life, witness traditional dances, and explore the pristine natural beauty of this peaceful state.',
      price: 1399,
      originalPrice: 1699,
      duration: '6 Days / 5 Nights',
      rating: 4.5,
      reviews: 98,
      category: 'Cultural',
      location: 'Mizoram',
      destinations: ['Aizawl', 'Phawngpui', 'Tam Dil', 'Champhai'],
      maxGroupSize: 10,
      difficulty: 'Easy to Moderate',
      bestTimeToVisit: 'October - May',
      inclusions: [
        '5 nights accommodation',
        'Daily breakfast and dinner',
        'All transportation',
        'Professional guide',
        'Entry fees to attractions',
        'Cultural performances',
        'Travel insurance',
        'Traditional Mizo welcome'
      ],
      exclusions: [
        'Flight tickets to Aizawl',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Aizawl',
          activities: [
            'Pickup from Aizawl Airport',
            'Check-in at hotel',
            'Explore Aizawl city',
            'Visit Solomon\'s Temple',
            'Evening at leisure',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Aizawl Local Sightseeing',
          activities: [
            'Breakfast at hotel',
            'Visit State Museum',
            'Explore Bara Bazar',
            'Visit KV Paradise',
            'Hiking to Durtlang Hills',
            'Evening cultural show'
          ]
        },
        {
          day: 3,
          title: 'Tam Dil Lake Excursion',
          activities: [
            'Early breakfast',
            'Drive to Tam Dil Lake (2 hours)',
            'Boating and nature activities',
            'Visit nearby Mizo villages',
            'Picnic lunch',
            'Return to Aizawl'
          ]
        },
        {
          day: 4,
          title: 'Champhai Valley Tour',
          activities: [
            'Breakfast at hotel',
            'Drive to Champhai (4 hours)',
            'Explore Champhai town',
            'Visit Rih Dil Lake (Myanmar border)',
            'Traditional Mizo village visit',
            'Overnight at Champhai'
          ]
        },
        {
          day: 5,
          title: 'Phawngpui Peak Adventure',
          activities: [
            'Early breakfast',
            'Drive to Phawngpui base',
            'Trek to Blue Mountain peak',
            'Explore biodiversity reserve',
            'Return to Aizawl',
            'Farewell dinner'
          ]
        },
        {
          day: 6,
          title: 'Departure',
          activities: [
            'Breakfast at hotel',
            'Last-minute shopping',
            'Transfer to Aizawl Airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Phawngpui Peak - highest peak in Mizoram',
        'Tam Dil Lake - natural heart-shaped lake',
        'Traditional Mizo tribal culture',
        'Rih Dil Lake on Myanmar border',
        'Rolling hills and bamboo forests',
        'Warm Mizo hospitality'
      ],
      images: [
        '/phawngpui-peak.jpg',
        '/tam-dil-lake.jpg',
        '/aizawl-city.jpg',
        '/mizo-tribe.jpg',
        '/champhai-valley.jpg'
      ],
      availableDates: [
        '2024-10-25',
        '2024-11-20',
        '2024-12-15',
        '2025-01-25',
        '2025-02-20',
        '2025-03-15',
        '2025-10-25',
        '2025-11-20'
      ]
    },
    8: {
      id: 8,
      title: 'Tripura Heritage & Temple Tour',
      description: 'Discover the ancient temples, royal palaces, and rich cultural heritage of Tripura.',
      fullDescription: 'Explore the cultural treasure trove of Tripura, home to magnificent temples, royal palaces, and rich tribal heritage. This journey takes you to the capital Agartala, the ancient rock carvings of Unakoti, the magnificent Neermahal Palace (water palace), and the beautiful Jampui Hills. Experience the unique blend of Bengali and tribal cultures, visit ancient archaeological sites, and witness the royal heritage of the Manikya dynasty.',
      price: 1099,
      originalPrice: 1399,
      duration: '5 Days / 4 Nights',
      rating: 4.4,
      reviews: 87,
      category: 'Heritage',
      location: 'Tripura',
      destinations: ['Agartala', 'Unakoti', 'Neermahal', 'Jampui Hills'],
      maxGroupSize: 12,
      difficulty: 'Easy',
      bestTimeToVisit: 'October - March',
      inclusions: [
        '4 nights accommodation',
        'Daily breakfast and dinner',
        'All transportation',
        'Professional guide',
        'Entry fees to attractions',
        'Cultural performances',
        'Travel insurance',
        'Heritage tour kit'
      ],
      exclusions: [
        'Flight tickets to Agartala',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Agartala',
          activities: [
            'Pickup from Agartala Airport',
            'Check-in at hotel',
            'Visit Ujjayanta Palace',
            'Explore Jagannath Temple',
            'Evening at leisure',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Agartala Heritage Tour',
          activities: [
            'Breakfast at hotel',
            'Visit State Museum',
            'Explore Gedu Mia Mosque',
            'Visit Venuban Vihar',
            'Tripura Sundari Temple',
            'Evening cultural show'
          ]
        },
        {
          day: 3,
          title: 'Neermahal Palace Excursion',
          activities: [
            'Early breakfast',
            'Drive to Neermahal (2 hours)',
            'Explore the water palace',
            'Boat ride on Rudrasagar Lake',
            'Visit nearby villages',
            'Return to Agartala'
          ]
        },
        {
          day: 4,
          title: 'Unakoti & Jampui Hills',
          activities: [
            'Breakfast at hotel',
            'Drive to Unakoti (3 hours)',
            'Explore ancient rock carvings',
            'Proceed to Jampui Hills',
            'Sunset view from hills',
            'Overnight at Jampui'
          ]
        },
        {
          day: 5,
          title: 'Departure',
          activities: [
            'Breakfast at hotel',
            'Return to Agartala',
            'Shopping for local handicrafts',
            'Transfer to Agartala Airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Ujjayanta Palace - royal palace turned museum',
        'Neermahal - water palace in Rudrasagar Lake',
        'Unakoti - ancient rock carvings',
        'Jampui Hills - hill station with orange orchards',
        'Tripura Sundari Temple',
        'Rich Manikya dynasty heritage'
      ],
      images: [
        '/ujjayanta-palace.jpg',
        '/neermahal-palace.jpg',
        '/unakoti-rock.jpg',
        '/jampui-hills.jpg',
        '/tripura-sundari.jpg'
      ],
      availableDates: [
        '2024-11-01',
        '2024-11-25',
        '2024-12-20',
        '2025-01-15',
        '2025-02-10',
        '2025-03-05',
        '2025-11-01',
        '2025-11-25'
      ]
    },
    9: {
      id: 9,
      title: 'Ziro Valley Tribal Experience',
      description: 'Discover the unique Apatani tribal culture and stunning landscapes of Ziro Valley.',
      fullDescription: 'Immerse yourself in the fascinating world of the Apatani tribe in Ziro Valley, Arunachal Pradesh. This unique cultural experience takes you to one of the most beautiful valleys in the region, known for its rice fields, pine hills, and rich tribal heritage. Learn about the Apatani way of life, their distinctive facial tattoos, and sustainable agricultural practices.',
      price: 1399,
      originalPrice: 1699,
      duration: '5 Days / 4 Nights',
      rating: 4.7,
      reviews: 89,
      category: 'Cultural',
      location: 'Ziro Valley, Arunachal Pradesh',
      destinations: ['Ziro Valley', 'Hapoli', 'Talley Valley'],
      maxGroupSize: 6,
      difficulty: 'Easy',
      bestTimeToVisit: 'March - June, September - November',
      inclusions: [
        '4 nights homestay accommodation',
        'All meals (traditional Apatani cuisine)',
        'All transportation',
        'Cultural guide',
        'Tribal village visits',
        'Rice field tours',
        'Traditional craft demonstrations',
        'Travel insurance'
      ],
      exclusions: [
        'Flight tickets to Naharlagun/Itanagar',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees',
        'Alcoholic beverages'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Ziro',
          activities: [
            'Pickup from Naharlagun Airport',
            'Scenic drive to Ziro Valley (4 hours)',
            'Check-in at homestay',
            'Evening walk through rice fields',
            'Traditional Apatani dinner'
          ]
        },
        {
          day: 2,
          title: 'Apatani Village Exploration',
          activities: [
            'Breakfast at homestay',
            'Visit Hong village (largest Apatani village)',
            'Interact with local elders',
            'Learn about Apatani customs and traditions',
            'Traditional craft demonstration',
            'Evening cultural performance'
          ]
        },
        {
          day: 3,
          title: 'Talley Valley Wildlife Sanctuary',
          activities: [
            'Early breakfast',
            'Trek to Talley Valley',
            'Wildlife spotting and bird watching',
            'Picnic lunch in the valley',
            'Visit to pine hills',
            'Return to homestay'
          ]
        },
        {
          day: 4,
          title: 'Cultural Immersion Day',
          activities: [
            'Breakfast at homestay',
            'Participate in traditional farming activities',
            'Learn Apatani cooking techniques',
            'Visit local markets and handicraft centers',
            'Traditional storytelling session',
            'Farewell cultural evening'
          ]
        },
        {
          day: 5,
          title: 'Departure',
          activities: [
            'Breakfast at homestay',
            'Last-minute souvenir shopping',
            'Drive back to Naharlagun',
            'Transfer to airport for departure'
          ]
        }
      ],
      highlights: [
        'Authentic Apatani tribal culture',
        'Stunning rice field landscapes',
        'Talley Valley wildlife sanctuary',
        'Traditional homestay experience',
        'Pine hills and natural beauty',
        'Cultural immersion activities'
      ],
      images: [
        '/ziro-valley.jpg',
        '/apatani-village.jpg',
        '/rice-fields.jpg',
        'talley-valley.jpg',
        '/apanti-culture.jpg'
      ],
      availableDates: [
        '2024-03-20',
        '2024-04-15',
        '2024-05-10',
        '2024-09-25',
        '2024-10-20',
        '2024-11-15',
        '2025-03-15',
        '2025-04-10'
      ]
    },
    10: {
      id: 10,
      title: 'Mechuka Adventure Expedition',
      description: 'Adventure to the hidden paradise of Mechuka with pristine rivers and tribal villages.',
      fullDescription: 'Embark on an extraordinary adventure to Mechuka, a hidden paradise in Arunachal Pradesh. This remote destination offers pristine rivers, tribal villages, and breathtaking landscapes. Experience the adventure of a lifetime with river rafting, trekking, and cultural immersion with the local Memba tribe.',
      price: 1899,
      originalPrice: 2299,
      duration: '7 Days / 6 Nights',
      rating: 4.9,
      reviews: 67,
      category: 'Adventure',
      location: 'Mechuka, Arunachal Pradesh',
      destinations: ['Mechuka', 'Along', 'Pasighat'],
      maxGroupSize: 10,
      difficulty: 'Hard',
      bestTimeToVisit: 'March - June, September - November',
      inclusions: [
        '6 nights accommodation (camping and guesthouse)',
        'All meals',
        'All transportation including 4x4 vehicles',
        'Adventure guide',
        'River rafting equipment',
        'Camping equipment',
        'Tribal village visits',
        'Travel insurance',
        'Adventure kit'
      ],
      exclusions: [
        'Flight tickets to Along/Daporijo',
        'Personal expenses',
        'Tips and gratuities',
        'Additional adventure activities',
        'Photography fees',
        'Personal gear'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Along',
          activities: [
            'Pickup from Along Airport',
            'Check-in at guesthouse',
            'Briefing about the expedition',
            'Equipment check',
            'Evening at leisure'
          ]
        },
        {
          day: 2,
          title: 'Drive to Mechuka',
          activities: [
            'Early breakfast',
            'Scenic drive to Mechuka (8 hours)',
            'En route photo stops',
            'Arrive in Mechuka',
            'Check-in at camp/guesthouse',
            'Evening bonfire'
          ]
        },
        {
          day: 3,
          title: 'Mechuka Exploration',
          activities: [
            'Breakfast at camp',
            'Visit Samten Yongcha Monastery (4000 ft)',
            'Explore Mechuka Valley',
            'Visit Memba tribal villages',
            'River activities',
            'Cultural interaction'
          ]
        },
        {
          day: 4,
          title: 'Siang River Adventure',
          activities: [
            'Early breakfast',
            'River rafting in Siang River',
            'Adventure activities',
            'Picnic lunch by the river',
            'Trekking to nearby hills',
            'Return to camp'
          ]
        },
        {
          day: 5,
          title: 'Tribal Immersion',
          activities: [
            'Breakfast at camp',
            'Visit remote tribal villages',
            'Traditional activities with locals',
            'Learn about Memba culture',
            'Traditional lunch with villagers',
            'Evening cultural program'
          ]
        },
        {
          day: 6,
          title: 'Return to Along',
          activities: [
            'Breakfast at Mechuka',
            'Drive back to Along',
            'En route stops and exploration',
            'Check-in at Along guesthouse',
            'Farewell dinner'
          ]
        },
        {
          day: 7,
          title: 'Departure',
          activities: [
            'Breakfast at guesthouse',
            'Last-minute shopping',
            'Transfer to Along Airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Remote Mechuka Valley experience',
        'Siang River rafting adventure',
        '4000ft Samten Yongcha Monastery',
        'Memba tribal culture immersion',
        'Pristine natural landscapes',
        'Adventure activities and camping'
      ],
      images: [
        '/mechuka-valley.jpg',
        '/siang-river.jpg',
        '/samten-yongcha.jpg',
        '/memba-tribe.jpg',
        '/mechuka-camping.jpg'
      ],
      availableDates: [
        '2024-03-25',
        '2024-04-20',
        '2024-05-15',
        '2024-09-30',
        '2024-10-25',
        '2024-11-20',
        '2025-03-20',
        '2025-04-15'
      ]
    },
    11: {
      id: 11,
      title: 'Bhalukpong & Bomdila Cultural Tour',
      description: 'Explore the gateway to Arunachal Pradesh and the beautiful monasteries of Bomdila.',
      fullDescription: 'Discover the gateway to Arunachal Pradesh with this cultural tour of Bhalukpong and Bomdila. This journey takes you through the scenic Kameng Valley, ancient monasteries, and tribal villages. Experience the perfect blend of nature, culture, and spirituality in this introductory tour to Arunachal Pradesh.',
      price: 999,
      originalPrice: 1299,
      duration: '4 Days / 3 Nights',
      rating: 4.5,
      reviews: 124,
      category: 'Cultural',
      location: 'Bhalukpong, Arunachal Pradesh',
      destinations: ['Bhalukpong', 'Bomdila', 'Tipi'],
      maxGroupSize: 12,
      difficulty: 'Easy',
      bestTimeToVisit: 'March - June, September - November',
      inclusions: [
        '3 nights hotel accommodation',
        'Daily breakfast and dinner',
        'All transportation',
        'Professional guide',
        'Orchidarium visit',
        'Monastery entrance fees',
        'Travel insurance',
        'Welcome kit'
      ],
      exclusions: [
        'Flight tickets to Tezpur/Guwahati',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Bhalukpong',
          activities: [
            'Pickup from Tezpur Airport',
            'Drive to Bhalukpong (2 hours)',
            'Check-in at hotel',
            'Visit Kameng River',
            'Evening at leisure',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Tipi Orchidarium & Drive to Bomdila',
          activities: [
            'Breakfast at hotel',
            'Visit Tipi Orchidarium',
            'Drive to Bomdila (3 hours)',
            'En route scenic stops',
            'Check-in at Bomdila hotel',
            'Evening cultural show'
          ]
        },
        {
          day: 3,
          title: 'Bomdila Exploration',
          activities: [
            'Breakfast at hotel',
            'Visit Bomdila Monastery',
            'Explore Upper Gompa',
            'Visit local markets',
            'View Himalayan peaks',
            'Traditional cultural evening'
          ]
        },
        {
          day: 4,
          title: 'Return to Tezpur',
          activities: [
            'Breakfast at hotel',
            'Drive back to Tezpur',
            'En route visits',
            'Shopping for local handicrafts',
            'Transfer to airport for departure'
          ]
        }
      ],
      highlights: [
        'Tipi Orchidarium - largest orchid center',
        'Bomdila Monastery spiritual experience',
        'Kameng Valley scenic beauty',
        'Himalayan mountain views',
        'Tribal cultural experiences',
        'Gateway to Arunachal Pradesh'
      ],
      images: [
        '/bhalukpong.jpg',
        '/tipi-orchidarium.jpg',
        '/bomdila-monastery.jpg',
        '/kameng-valley.jpg',
        '/himalayan-views.jpg'
      ],
      availableDates: [
        '2024-03-10',
        '2024-04-05',
        '2024-05-01',
        '2024-09-15',
        '2024-10-10',
        '2024-11-05',
        '2025-03-10',
        '2025-04-05'
      ]
    },
    12: {
      id: 12,
      title: 'Namdapha National Park Wildlife Safari',
      description: 'Explore the biodiversity hotspot of Eastern Himalayas in Namdapha National Park.',
      fullDescription: 'Venture into Namdapha National Park, a biodiversity hotspot in the Eastern Himalayas. This wildlife safari takes you through tropical rainforests, home to snow leopards, hoolock gibbons, and over 400 bird species. Experience the ultimate wildlife adventure in one of India\'s most pristine national parks.',
      price: 1699,
      originalPrice: 2099,
      duration: '6 Days / 5 Nights',
      rating: 4.6,
      reviews: 78,
      category: 'Wildlife',
      location: 'Namdapha, Arunachal Pradesh',
      destinations: ['Namdapha', 'Miao', 'Deban'],
      maxGroupSize: 8,
      difficulty: 'Moderate',
      bestTimeToVisit: 'November - April',
      inclusions: [
        '5 nights forest rest house accommodation',
        'All meals',
        'All transportation including 4x4 vehicles',
        'Professional naturalist guide',
        'Safari permits',
        'Wildlife safaris',
        'Trekking equipment',
        'Travel insurance',
        'Wildlife kit'
      ],
      exclusions: [
        'Flight tickets to Dibrugarh/Mohanbari',
        'Personal expenses',
        'Tips and gratuities',
        'Additional safari activities',
        'Photography fees',
        'Personal trekking gear'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Miao',
          activities: [
            'Pickup from Dibrugarh Airport',
            'Drive to Miao (5 hours)',
            'Check-in at forest rest house',
            'Briefing about Namdapha',
            'Visit Namdapha Museum',
            'Evening at leisure'
          ]
        },
        {
          day: 2,
          title: 'Drive to Deban',
          activities: [
            'Early breakfast',
            'Drive to Deban (2 hours)',
            'Check-in at Deban rest house',
            'Nature walk around Deban',
            'Bird watching session',
            'Evening wildlife documentary'
          ]
        },
        {
          day: 3,
          title: 'Namdapha Safari Day 1',
          activities: [
            'Early morning safari',
            'Wildlife spotting in core area',
            'Visit to Noa Dihing River',
            'Picnic lunch in the forest',
            'Trek to Gandhigram village',
            'Return to Deban'
          ]
        },
        {
          day: 4,
          title: 'Namdapha Safari Day 2',
          activities: [
            'Early breakfast',
            'Trek to Firmbase camp',
            'Wildlife tracking',
            'Bird watching in different zones',
            'Visit to hot springs',
            'Return to Deban'
          ]
        },
        {
          day: 5,
          title: 'Tribal Village Visit',
          activities: [
            'Breakfast at rest house',
            'Visit local tribal villages',
            'Interact with local communities',
            'Learn about conservation efforts',
            'Traditional lunch with locals',
            'Cultural evening'
          ]
        },
        {
          day: 6,
          title: 'Return to Dibrugarh',
          activities: [
            'Breakfast at rest house',
            'Drive back to Miao',
            'Continue to Dibrugarh',
            'Shopping for local handicrafts',
            'Transfer to airport for departure'
          ]
        }
      ],
      highlights: [
        'Snow leopard and hoolock gibbon sightings',
        'Tropical rainforest exploration',
        '400+ bird species',
        'Noa Dihing River experience',
        'Tribal village interactions',
        'Biodiversity hotspot experience'
      ],
      images: [
        '/namdapha-park.jpg',
        '/snow-leopard.jpg',
        '/hoolock-gibbon.jpg',
        '/noa-dihing-river.jpg',
        '/tribal-village.jpg'
      ],
      availableDates: [
        '2024-11-15',
        '2024-12-01',
        '2024-12-15',
        '2025-01-05',
        '2025-01-20',
        '2025-02-10',
        '2025-03-01',
        '2025-11-15'
      ]
    },
    13: {
      id: 13,
      title: 'Kaziranga Wildlife Safari',
      description: 'Experience the one-horned rhinoceros and rich wildlife of Kaziranga National Park.',
      fullDescription: 'Embark on an unforgettable wildlife safari in Kaziranga National Park, home to the world\'s largest population of one-horned rhinoceros. This UNESCO World Heritage Site offers incredible wildlife encounters including elephants, tigers, swamp deer, and over 400 bird species. Experience the thrill of elephant safaris, jeep safaris, and nature walks in this pristine wilderness.',
      price: 1299,
      originalPrice: 1599,
      duration: '4 Days / 3 Nights',
      rating: 4.8,
      reviews: 234,
      category: 'Wildlife',
      location: 'Kaziranga, Assam',
      destinations: ['Kaziranga', 'Guwahati'],
      maxGroupSize: 8,
      difficulty: 'Easy',
      bestTimeToVisit: 'November - April',
      inclusions: [
        '3 nights resort accommodation',
        'Daily breakfast and dinner',
        'All transportation',
        'Elephant safari',
        'Jeep safaris',
        'Naturalist guide',
        'Park permits',
        'Travel insurance'
      ],
      exclusions: [
        'Flight tickets to Guwahati',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Camera fees',
        'Additional activities'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Kaziranga',
          activities: [
            'Pickup from Guwahati Airport',
            'Drive to Kaziranga (5 hours)',
            'Check-in at resort',
            'Evening nature walk',
            'Wildlife documentary show',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Kaziranga Safari Day',
          activities: [
            'Early morning elephant safari',
            'Breakfast at resort',
            'Jeep safari in central range',
            'Visit nearby tea garden',
            'Traditional Assamese cultural evening',
            'Overnight at resort'
          ]
        },
        {
          day: 3,
          title: 'Eastern Range Safari',
          activities: [
            'Early morning jeep safari in eastern range',
            'Breakfast at resort',
            'Visit local villages',
            'Bird watching session',
            'Traditional lunch',
            'Evening at leisure'
          ]
        },
        {
          day: 4,
          title: 'Departure',
          activities: [
            'Breakfast at resort',
            'Drive back to Guwahati',
            'Shopping for local handicrafts',
            'Transfer to airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'One-horned rhinoceros sightings',
        'Elephant safari experience',
        'UNESCO World Heritage Site',
        '400+ bird species',
        'Tea garden visits',
        'Traditional Assamese culture'
      ],
      images: [
        '/kaziranga-rhino.jpg',
        '/elephant-safari.jpg',
        '/kaziranga-landscape.jpg',
        '/tea-garden.jpg',
        '/assamese-culture.jpg'
      ],
      availableDates: [
        '2024-11-15',
        '2024-12-01',
        '2024-12-15',
        '2025-01-05',
        '2025-01-20',
        '2025-02-10',
        '2025-03-01',
        '2025-03-15'
      ]
    },
    14: {
      id: 14,
      title: 'Majuli River Island Exploration',
      description: 'Visit the world\'s largest river island and experience Assamese culture and traditions.',
      fullDescription: 'Discover Majuli, the world\'s largest river island, a cultural treasure trove in the middle of the Brahmaputra River. This unique destination offers authentic Assamese culture, ancient Vaishnavite monasteries (Satras), traditional Mishing tribal villages, and serene river landscapes. Experience the island\'s rich heritage, traditional crafts, and warm hospitality.',
      price: 999,
      originalPrice: 1299,
      duration: '5 Days / 4 Nights',
      rating: 4.6,
      reviews: 156,
      category: 'Cultural',
      location: 'Majuli, Assam',
      destinations: ['Majuli', 'Jorhat', 'Sivasagar'],
      maxGroupSize: 12,
      difficulty: 'Easy',
      bestTimeToVisit: 'October - March',
      inclusions: [
        '4 nights homestay accommodation',
        'All meals (traditional Assamese cuisine)',
        'All transportation including ferry rides',
        'Cultural guide',
        'Satra visits',
        'Traditional craft demonstrations',
        'Cultural performances',
        'Travel insurance'
      ],
      exclusions: [
        'Flight tickets to Jorhat',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees',
        'Alcoholic beverages'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Jorhat',
          activities: [
            'Pickup from Jorhat Airport',
            'Drive to Nimatighat',
            'Ferry ride to Majuli',
            'Check-in at homestay',
            'Evening walk through the island',
            'Traditional Assamese dinner'
          ]
        },
        {
          day: 2,
          title: 'Satra Exploration',
          activities: [
            'Breakfast at homestay',
            'Visit Auniati Satra',
            'Explore Kamalabari Satra',
            'Learn about Vaishnavite culture',
            'Traditional mask making demonstration',
            'Evening cultural performance'
          ]
        },
        {
          day: 3,
          title: 'Mishing Tribal Village',
          activities: [
            'Breakfast at homestay',
            'Visit Mishing tribal villages',
            'Interact with local communities',
            'Learn traditional weaving',
            'Traditional lunch with locals',
            'Folk dance performance'
          ]
        },
        {
          day: 4,
          title: 'Island Exploration',
          activities: [
            'Breakfast at homestay',
            'Explore rural landscapes',
            'Visit pottery villages',
            'Boat ride in Brahmaputra',
            'Sunset viewing',
            'Traditional storytelling session'
          ]
        },
        {
          day: 5,
          title: 'Departure',
          activities: [
            'Breakfast at homestay',
            'Ferry back to Nimatighat',
            'Drive to Jorhat',
            'Shopping for local handicrafts',
            'Transfer to airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'World\'s largest river island',
        'Ancient Vaishnavite Satras',
        'Traditional Mishing tribal culture',
        'Brahmaputra River experience',
        'Traditional mask making',
        'Authentic Assamese homestay'
      ],
      images: [
        '/majuli-island.jpg',
        '/satra-monastery.jpg',
        '/mishing-tribe.jpg',
        '/brahmaputra-river.jpg',
        '/traditional-weaving.jpg'
      ],
      availableDates: [
        '2024-10-20',
        '2024-11-15',
        '2024-12-10',
        '2025-01-20',
        '2025-02-15',
        '2025-03-10',
        '2025-10-20',
        '2025-11-15'
      ]
    },
    15: {
      id: 15,
      title: 'Assam Tea Gardens & Heritage',
      description: 'Explore the lush tea gardens and historical sites of Assam.',
      fullDescription: 'Immerse yourself in the rich tea heritage and historical legacy of Assam. This journey takes you through lush tea gardens, ancient Ahom dynasty monuments, and sacred temples. Experience the tea-making process, visit archaeological sites, and discover the blend of colonial and indigenous cultures that make Assam unique.',
      price: 1199,
      originalPrice: 1499,
      duration: '6 Days / 5 Nights',
      rating: 4.5,
      reviews: 178,
      category: 'Heritage',
      location: 'Guwahati, Assam',
      destinations: ['Guwahati', 'Sivasagar', 'Dibrugarh'],
      maxGroupSize: 15,
      difficulty: 'Easy',
      bestTimeToVisit: 'October - March',
      inclusions: [
        '5 nights hotel accommodation',
        'Daily breakfast and dinner',
        'All transportation',
        'Professional guide',
        'Tea garden tours and tastings',
        'Heritage site visits',
        'Cultural performances',
        'Travel insurance'
      ],
      exclusions: [
        'Flight tickets to Guwahati',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Guwahati',
          activities: [
            'Pickup from Guwahati Airport',
            'Check-in at hotel',
            'Visit Kamakhya Temple',
            'Evening cruise on Brahmaputra River',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Guwahati Heritage',
          activities: [
            'Breakfast at hotel',
            'Visit State Museum',
            'Explore Navagraha Temple',
            'Visit Umananda Temple',
            'Local market tour',
            'Evening at leisure'
          ]
        },
        {
          day: 3,
          title: 'Tea Gardens Experience',
          activities: [
            'Breakfast at hotel',
            'Drive to Dibrugarh',
            'Visit tea estates',
            'Tea factory tour and tasting',
            'Learn about tea cultivation',
            'Overnight at tea bungalow'
          ]
        },
        {
          day: 4,
          title: 'Sivasagar Heritage',
          activities: [
            'Breakfast at tea bungalow',
            'Drive to Sivasagar',
            'Visit Rang Ghar (ancient amphitheater)',
            'Explore Talatal Ghar (underground palace)',
            'Visit Sivasagar Sivadol',
            'Overnight at Sivasagar'
          ]
        },
        {
          day: 5,
          title: 'Ahom Dynasty Exploration',
          activities: [
            'Breakfast at hotel',
            'Visit Charaideo Maidam',
            'Explore Gaurisagar Tank',
            'Visit Joy Dol',
            'Traditional Ahom cultural show',
            'Return to Guwahati'
          ]
        },
        {
          day: 6,
          title: 'Departure',
          activities: [
            'Breakfast at hotel',
            'Last-minute shopping',
            'Transfer to airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Lush tea garden experiences',
        'Ancient Ahom dynasty monuments',
        'Traditional tea tasting sessions',
        'Brahmaputra River cruise',
        'Colonial heritage bungalows',
        'Sacred temple visits'
      ],
      images: [
        '/tea-garden.jpg',
        '/rang-ghar.jpg',
        '/tea-factory.jpg',
        '/brahmaputra-cruise.jpg',
        '/ahom-heritage.jpg'
      ],
      availableDates: [
        '2024-11-01',
        '2024-11-25',
        '2024-12-20',
        '2025-01-15',
        '2025-02-10',
        '2025-03-05',
        '2025-11-01',
        '2025-11-25'
      ]
    },
    16: {
      id: 16,
      title: 'Loktak Lake & Floating Islands',
      description: 'Experience the unique floating islands and rich biodiversity of Loktak Lake.',
      fullDescription: 'Discover the magical Loktak Lake, the largest freshwater lake in Northeast India, famous for its floating islands called phumdis. This unique ecosystem is home to the endangered Sangai deer and diverse bird species. Experience boat rides, visit fishing villages, and witness the traditional way of life dependent on this extraordinary lake.',
      price: 1099,
      originalPrice: 1399,
      duration: '4 Days / 3 Nights',
      rating: 4.7,
      reviews: 145,
      category: 'Nature',
      location: 'Loktak Lake, Manipur',
      destinations: ['Loktak Lake', 'Imphal', 'Moirang'],
      maxGroupSize: 10,
      difficulty: 'Easy',
      bestTimeToVisit: 'October - March',
      inclusions: [
        '3 nights lakeside resort accommodation',
        'All meals',
        'All transportation',
        'Boat rides on Loktak Lake',
        'Professional guide',
        'Entry fees to attractions',
        'Cultural performances',
        'Travel insurance'
      ],
      exclusions: [
        'Flight tickets to Imphal',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees',
        'Alcoholic beverages'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Imphal',
          activities: [
            'Pickup from Imphal Airport',
            'Check-in at hotel',
            'Visit Kangla Fort',
            'Explore Ima Market (women\'s market)',
            'Evening at leisure',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Loktak Lake Exploration',
          activities: [
            'Breakfast at hotel',
            'Drive to Loktak Lake',
            'Boat ride to Sendra Island',
            'Explore floating phumdis',
            'Visit Keibul Lamjao National Park',
            'Overnight at lakeside resort'
          ]
        },
        {
          day: 3,
          title: 'Moirang & Cultural Sites',
          activities: [
            'Breakfast at resort',
            'Visit Moirang (INA headquarters)',
            'Explore INA Memorial',
            'Visit local fishing villages',
            'Traditional Manipuri lunch',
            'Folk dance performance',
            'Return to Imphal'
          ]
        },
        {
          day: 4,
          title: 'Departure',
          activities: [
            'Breakfast at hotel',
            'Local shopping in Imphal',
            'Transfer to Imphal Airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Floating islands (phumdis)',
        'Largest freshwater lake in Northeast India',
        'Keibul Lamjao National Park',
        'Sangai deer sightings',
        'Traditional fishing communities',
        'Boating experiences'
      ],
      images: [
        '/loktak-lake.jpg',
        '/phumdis-floating.jpg',
        '/keibul-lamjao.jpg',
        '/sangai-deer.jpg',
        '/fishing-village.jpg'
      ],
      availableDates: [
        '2024-10-20',
        '2024-11-15',
        '2024-12-10',
        '2025-01-20',
        '2025-02-15',
        '2025-03-10',
        '2025-10-20',
        '2025-11-15'
      ]
    },
    17: {
      id: 17,
      title: 'Imphal Valley Cultural Tour',
      description: 'Explore the cultural heritage and historical sites of Imphal Valley.',
      fullDescription: 'Discover the rich cultural heritage of Manipur through the historical sites and vibrant traditions of Imphal Valley. This tour takes you to ancient temples, war memorials, traditional markets, and cultural centers. Experience the unique Manipuri way of life, classical dance forms, and the region\'s significant role in India\'s independence struggle.',
      price: 899,
      originalPrice: 1199,
      duration: '5 Days / 4 Nights',
      rating: 4.4,
      reviews: 132,
      category: 'Cultural',
      location: 'Imphal, Manipur',
      destinations: ['Imphal', 'Moirang', 'Andro'],
      maxGroupSize: 12,
      difficulty: 'Easy',
      bestTimeToVisit: 'October - March',
      inclusions: [
        '4 nights hotel accommodation',
        'Daily breakfast and dinner',
        'All transportation',
        'Professional guide',
        'Museum and monument entries',
        'Cultural performances',
        'Travel insurance'
      ],
      exclusions: [
        'Flight tickets to Imphal',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Imphal',
          activities: [
            'Pickup from Imphal Airport',
            'Check-in at hotel',
            'Visit Kangla Fort',
            'Evening at leisure',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Imphal Heritage Tour',
          activities: [
            'Breakfast at hotel',
            'Visit Shri Govindajee Temple',
            'Explore State Museum',
            'Visit War Cemeteries',
            'Ima Market (women\'s market) tour',
            'Manipuri dance performance'
          ]
        },
        {
          day: 3,
          title: 'Moirang Excursion',
          activities: [
            'Breakfast at hotel',
            'Drive to Moirang',
            'Visit INA Memorial',
            'Explore Moirang town',
            'Traditional Manipuri lunch',
            'Return to Imphal'
          ]
        },
        {
          day: 4,
          title: 'Andro Village & Local Culture',
          activities: [
            'Breakfast at hotel',
            'Visit Andro village',
            'Explore cultural heritage sites',
            'Traditional craft demonstrations',
            'Local market visit',
            'Farewell cultural evening'
          ]
        },
        {
          day: 5,
          title: 'Departure',
          activities: [
            'Breakfast at hotel',
            'Last-minute shopping',
            'Transfer to Imphal Airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Kangla Fort - ancient Manipur capital',
        'INA Memorial - Indian National Army history',
        'Ima Market - women\'s only market',
        'Traditional Manipuri dance',
        'War cemeteries of WWII',
        'Ancient temples and monuments'
      ],
      images: [
        '/kangla-fort.jpg',
        '/ina-memorial.jpg',
        '/ima-market.jpg',
        '/manipuri-dance.jpg',
        '/war-cemetery.jpg'
      ],
      availableDates: [
        '2024-10-25',
        '2024-11-20',
        '2024-12-15',
        '2025-01-25',
        '2025-02-20',
        '2025-03-15',
        '2025-10-25',
        '2025-11-20'
      ]
    },
    18: {
      id: 18,
      title: 'Shillong & Cherrapunji Rain Experience',
      description: 'Discover the wettest place on Earth and beautiful waterfalls of Meghalaya.',
      fullDescription: 'Experience the mystical beauty of Meghalaya, the abode of clouds. This journey takes you to the wettest places on Earth - Cherrapunji and Mawsynram, known for their record-breaking rainfall and stunning waterfalls. Explore living root bridges, cave systems, and the unique culture of the Khasi people who thrive in this extraordinary environment.',
      price: 1299,
      originalPrice: 1599,
      duration: '5 Days / 4 Nights',
      rating: 4.8,
      reviews: 267,
      category: 'Nature',
      location: 'Shillong, Meghalaya',
      destinations: ['Shillong', 'Cherrapunji', 'Mawlynnong'],
      maxGroupSize: 12,
      difficulty: 'Easy',
      bestTimeToVisit: 'September - May',
      inclusions: [
        '4 nights hotel accommodation',
        'Daily breakfast and dinner',
        'All transportation',
        'Professional guide',
        'Entry fees to attractions',
        'Waterfall tours',
        'Cultural experiences',
        'Travel insurance'
      ],
      exclusions: [
        'Flight tickets to Shillong/Guwahati',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Adventure activities cost',
        'Photography fees'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Shillong',
          activities: [
            'Pickup from Guwahati Airport',
            'Scenic drive to Shillong (3 hours)',
            'Check-in at hotel',
            'Visit Ward\'s Lake',
            'Evening at Police Bazaar',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Shillong Local Sightseeing',
          activities: [
            'Breakfast at hotel',
            'Visit Shillong Peak',
            'Explore Don Bosco Museum',
            'Visit Lady Hydari Park',
            'Elephant Falls',
            'Evening cultural show'
          ]
        },
        {
          day: 3,
          title: 'Cherrapunji Excursion',
          activities: [
            'Early breakfast',
            'Drive to Cherrapunji (2 hours)',
            'Visit Nohkalikai Falls',
            'Explore Mawsmai Cave',
            'Seven Sisters Falls',
            'Eco Park',
            'Overnight at Cherrapunji'
          ]
        },
        {
          day: 4,
          title: 'Mawlynnong & Return',
          activities: [
            'Breakfast at Cherrapunji',
            'Drive to Mawlynnong (2 hours)',
            'Explore Asia\'s cleanest village',
            'Visit living root bridges',
            'Return to Shillong',
            'Farewell dinner'
          ]
        },
        {
          day: 5,
          title: 'Departure',
          activities: [
            'Breakfast at hotel',
            'Local shopping',
            'Transfer to Guwahati Airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Nohkalikai Falls - tallest plunge waterfall',
        'Mawsmai Cave exploration',
        'Living root bridges',
        'Cleanest village in Asia - Mawlynnong',
        'Highest rainfall regions',
        'Khasi cultural experiences'
      ],
      images: [
        '/nohkalikai-falls.jpg',
        '/mawsmai-cave.jpg',
        '/living-root-bridge.jpg',
        '/mawlynnong-village.jpg',
        '/shillong-peak.jpg'
      ],
      availableDates: [
        '2024-09-15',
        '2024-10-01',
        '2024-10-20',
        '2024-11-10',
        '2024-12-01',
        '2025-01-15',
        '2025-02-20',
        '2025-03-10'
      ]
    },
    19: {
      id: 19,
      title: 'Dawki River & Mawlynnong Village',
      description: 'Visit the cleanest village in Asia and crystal clear waters of Dawki River.',
      fullDescription: 'Experience the pristine beauty of Meghalaya with visits to the cleanest village in Asia and the crystal-clear waters of the Umngot River in Dawki. This short but immersive tour takes you through living root bridges, traditional Khasi villages, and offers boating experiences in waters so clear you can see the riverbed beneath.',
      price: 999,
      originalPrice: 1299,
      duration: '3 Days / 2 Nights',
      rating: 4.6,
      reviews: 189,
      category: 'Nature',
      location: 'Dawki, Meghalaya',
      destinations: ['Dawki', 'Mawlynnong', 'Pynursla'],
      maxGroupSize: 8,
      difficulty: 'Easy',
      bestTimeToVisit: 'September - May',
      inclusions: [
        '2 nights homestay accommodation',
        'All meals',
        'All transportation',
        'Boat rides in Umngot River',
        'Professional guide',
        'Entry fees to attractions',
        'Travel insurance'
      ],
      exclusions: [
        'Flight tickets to Shillong/Guwahati',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Shillong',
          activities: [
            'Pickup from Guwahati Airport',
            'Drive to Shillong',
            'Check-in at hotel',
            'Brief orientation',
            'Evening at leisure'
          ]
        },
        {
          day: 2,
          title: 'Mawlynnong & Dawki',
          activities: [
            'Early breakfast',
            'Drive to Mawlynnong',
            'Explore cleanest village in Asia',
            'Visit living root bridges',
            'Drive to Dawki',
            'Boating in Umngot River',
            'Overnight at Dawki'
          ]
        },
        {
          day: 3,
          title: 'Return & Departure',
          activities: [
            'Breakfast at Dawki',
            'Return to Shillong',
            'Local shopping',
            'Transfer to Guwahati Airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Crystal clear Umngot River',
        'Cleanest village in Asia - Mawlynnong',
        'Living root bridges',
        'Boating experiences',
        'Traditional Khasi culture',
        'Scenic natural beauty'
      ],
      images: [
        '/dawki-river.jpg',
        '/mawlynnong-village.jpg',
        '/living-root-bridge.jpg',
        '/umngot-boating.jpg',
        '/khasi-culture.jpg'
      ],
      availableDates: [
        '2024-09-20',
        '2024-10-15',
        '2024-11-10',
        '2024-12-05',
        '2025-01-20',
        '2025-02-15',
        '2025-03-10',
        '2025-09-20'
      ]
    },
    20: {
      id: 20,
      title: 'Aizawl City & Phawngpui Peak',
      description: 'Explore the capital city and the highest peak in Mizoram.',
      fullDescription: 'Discover the perfect blend of urban culture and natural beauty in Mizoram. This tour takes you through the scenic capital city of Aizawl with its unique Mizo culture, and then to the majestic Phawngpui Peak, the highest point in Mizoram. Experience the warm hospitality of the Mizo people, explore traditional markets, and witness breathtaking mountain views.',
      price: 1199,
      originalPrice: 1499,
      duration: '5 Days / 4 Nights',
      rating: 4.5,
      reviews: 145,
      category: 'Adventure',
      location: 'Aizawl, Mizoram',
      destinations: ['Aizawl', 'Phawngpui', 'Champhai'],
      maxGroupSize: 10,
      difficulty: 'Moderate',
      bestTimeToVisit: 'October - May',
      inclusions: [
        '4 nights hotel accommodation',
        'Daily breakfast and dinner',
        'All transportation including 4x4 vehicles',
        'Professional guide',
        'Trekking permits',
        'Entry fees to attractions',
        'Cultural performances',
        'Travel insurance'
      ],
      exclusions: [
        'Flight tickets to Aizawl',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Aizawl',
          activities: [
            'Pickup from Aizawl Airport',
            'Check-in at hotel',
            'Explore Aizawl city',
            'Visit Solomon\'s Temple',
            'Evening at leisure',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Aizawl Exploration',
          activities: [
            'Breakfast at hotel',
            'Visit State Museum',
            'Explore Bara Bazar',
            'Visit KV Paradise',
            'Hiking to Durtlang Hills',
            'Evening cultural show'
          ]
        },
        {
          day: 3,
          title: 'Phawngpui Peak Adventure',
          activities: [
            'Early breakfast',
            'Drive to Phawngpui base',
            'Trek to Blue Mountain peak',
            'Explore biodiversity reserve',
            'Wildlife spotting',
            'Return to Aizawl'
          ]
        },
        {
          day: 4,
          title: 'Champhai Valley',
          activities: [
            'Breakfast at hotel',
            'Drive to Champhai',
            'Explore Champhai town',
            'Visit Rih Dil Lake (Myanmar border)',
            'Traditional Mizo village visit',
            'Return to Aizawl'
          ]
        },
        {
          day: 5,
          title: 'Departure',
          activities: [
            'Breakfast at hotel',
            'Last-minute shopping',
            'Transfer to Aizawl Airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Phawngpui Peak - highest peak in Mizoram',
        'Blue Mountain biodiversity reserve',
        'Traditional Mizo culture',
        'Rih Dil Lake on Myanmar border',
        'Scenic city views',
        'Warm Mizo hospitality'
      ],
      images: [
        '/phawngpui-peak.jpg',
        '/aizawl-city.jpg',
        '/blue-mountain.jpg',
        '/champhai-valley.jpg',
        '/mizo-culture.jpg'
      ],
      availableDates: [
        '2024-10-25',
        '2024-11-20',
        '2024-12-15',
        '2025-01-25',
        '2025-02-20',
        '2025-03-15',
        '2025-10-25',
        '2025-11-20'
      ]
    },
    21: {
      id: 21,
      title: 'Champhai Valley & Reiek Hill',
      description: 'Experience the beautiful valleys and hills of Mizoram.',
      fullDescription: 'Explore the scenic beauty of Mizoram with this tour of Champhai Valley and Reiek Hill. Discover the picturesque landscapes, traditional Mizo villages, and the rich cultural heritage of the region. This tour offers a perfect blend of natural beauty, cultural experiences, and light adventure activities in the peaceful hills of Mizoram.',
      price: 1099,
      originalPrice: 1399,
      duration: '4 Days / 3 Nights',
      rating: 4.4,
      reviews: 123,
      category: 'Nature',
      location: 'Champhai, Mizoram',
      destinations: ['Champhai', 'Reiek', 'Tam Dil'],
      maxGroupSize: 8,
      difficulty: 'Easy',
      bestTimeToVisit: 'October - May',
      inclusions: [
        '3 nights hotel accommodation',
        'Daily breakfast and dinner',
        'All transportation',
        'Professional guide',
        'Entry fees to attractions',
        'Cultural experiences',
        'Travel insurance'
      ],
      exclusions: [
        'Flight tickets to Aizawl',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Aizawl',
          activities: [
            'Pickup from Aizawl Airport',
            'Check-in at hotel',
            'Brief orientation',
            'Evening at leisure',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Champhai Valley Tour',
          activities: [
            'Early breakfast',
            'Drive to Champhai',
            'Explore Champhai town',
            'Visit Rih Dil Lake',
            'Traditional village visits',
            'Overnight at Champhai'
          ]
        },
        {
          day: 3,
          title: 'Reiek Hill & Tam Dil',
          activities: [
            'Breakfast at Champhai',
            'Drive to Reiek Hill',
            'Trek to Reiek peak',
            'Visit Tam Dil Lake',
            'Return to Aizawl',
            'Farewell dinner'
          ]
        },
        {
          day: 4,
          title: 'Departure',
          activities: [
            'Breakfast at hotel',
            'Last-minute shopping',
            'Transfer to Aizawl Airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Champhai Valley scenic beauty',
        'Reiek Hill trekking',
        'Tam Dil Lake experience',
        'Traditional Mizo villages',
        'Rih Dil Lake border experience',
        'Peaceful hill station atmosphere'
      ],
      images: [
        '/champhai-valley.jpg',
        '/reiek-hill.jpg',
        '/tam-dil-lake.jpg',
        '/mizo-village.jpg',
        '/scenic-hills.jpg'
      ],
      availableDates: [
        '2024-10-30',
        '2024-11-25',
        '2024-12-20',
        '2025-01-30',
        '2025-02-25',
        '2025-03-20',
        '2025-10-30',
        '2025-11-25'
      ]
    },
    22: {
      id: 22,
      title: 'Kohima War Cemetery & Heritage',
      description: 'Explore the historical sites and rich Naga heritage of Kohima.',
      fullDescription: 'Discover the historical significance and rich cultural heritage of Kohima, the capital of Nagaland. This tour takes you through the famous Kohima War Cemetery, ancient Naga villages, and cultural centers. Learn about the WWII Battle of Kohima, experience traditional Naga culture, and witness the unique heritage of the Naga people.',
      price: 999,
      originalPrice: 1299,
      duration: '4 Days / 3 Nights',
      rating: 4.6,
      reviews: 167,
      category: 'Heritage',
      location: 'Kohima, Nagaland',
      destinations: ['Kohima', 'Khonoma'],
      maxGroupSize: 10,
      difficulty: 'Easy',
      bestTimeToVisit: 'October - May',
      inclusions: [
        '3 nights hotel accommodation',
        'Daily breakfast and dinner',
        'All transportation',
        'Professional guide',
        'Museum and monument entries',
        'Cultural performances',
        'Travel insurance'
      ],
      exclusions: [
        'Flight tickets to Dimapur',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Kohima',
          activities: [
            'Pickup from Dimapur Airport',
            'Drive to Kohima (3 hours)',
            'Check-in at hotel',
            'Visit local markets',
            'Evening at leisure',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Kohima Heritage Tour',
          activities: [
            'Breakfast at hotel',
            'Visit Kohima War Cemetery',
            'Explore State Museum',
            'Visit Kisama Heritage Village',
            'Traditional craft demonstration',
            'Evening cultural show'
          ]
        },
        {
          day: 3,
          title: 'Khonoma Village',
          activities: [
            'Breakfast at hotel',
            'Drive to Khonoma village',
            'Explore Asia\'s first green village',
            'Learn about traditional agriculture',
            'Trek to Dzükou Valley base',
            'Traditional Naga lunch',
            'Return to Kohima'
          ]
        },
        {
          day: 4,
          title: 'Departure',
          activities: [
            'Breakfast at hotel',
            'Last-minute shopping',
            'Drive to Dimapur',
            'Transfer to airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Kohima War Cemetery - WWII history',
        'State Museum - Naga heritage',
        'Khonoma - Asia\'s first green village',
        'Traditional Naga culture',
        'Kisama Heritage Village',
        'Dzükou Valley trekking base'
      ],
      images: [
        '/kohima-war-cemetery.jpg',
        '/state-museum.jpg',
        '/khonoma-village.jpg',
        'naga-culture.jpg',
        '/kisama-heritage.jpg'
      ],
      availableDates: [
        '2024-11-05',
        '2024-12-01',
        '2024-12-25',
        '2025-01-15',
        '2025-02-10',
        '2025-03-05',
        '2025-11-05',
        '2025-12-01'
      ]
    },
    23: {
      id: 23,
      title: 'Hornbill Festival Experience',
      description: 'Experience the vibrant Hornbill Festival and Naga tribal culture.',
      fullDescription: 'Immerse yourself in the spectacular Hornbill Festival, the grandest festival of Nagaland celebrating the cultural heritage of the 16 Naga tribes. This once-in-a-lifetime experience showcases traditional music, dance, crafts, food, and customs of various Naga tribes. Witness the colorful performances, visit heritage villages, and experience the warm hospitality of the Naga people.',
      price: 1599,
      originalPrice: 1999,
      duration: '6 Days / 5 Nights',
      rating: 4.9,
      reviews: 289,
      category: 'Cultural',
      location: 'Kisama, Nagaland',
      destinations: ['Kisama', 'Kohima', 'Dimapur'],
      maxGroupSize: 15,
      difficulty: 'Easy',
      bestTimeToVisit: 'December (Hornbill Festival)',
      inclusions: [
        '5 nights hotel accommodation',
        'All meals',
        'All transportation',
        'Festival entry passes',
        'Professional cultural guide',
        'Traditional performances',
        'Craft workshops',
        'Travel insurance'
      ],
      exclusions: [
        'Flight tickets to Dimapur',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees',
        'Alcoholic beverages'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Dimapur',
          activities: [
            'Pickup from Dimapur Airport',
            'Drive to Kohima',
            'Check-in at hotel',
            'Brief orientation about festival',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Hornbill Festival Day 1',
          activities: [
            'Early breakfast',
            'Drive to Kisama Heritage Village',
            'Festival inauguration ceremony',
            'Traditional performances',
            'Cultural exhibitions',
            'Traditional Naga lunch',
            'Evening cultural programs'
          ]
        },
        {
          day: 3,
          title: 'Hornbill Festival Day 2',
          activities: [
            'Breakfast at hotel',
            'Full day at festival',
            'Tribal performances',
            'Craft demonstrations',
            'Traditional games',
            'Food festival experience',
            'Evening rock concert'
          ]
        },
        {
          day: 4,
          title: 'Hornbill Festival Day 3',
          activities: [
            'Breakfast at hotel',
            'Festival activities',
            'Visit to local villages',
            'Traditional sports',
            'Craft shopping',
            'Farewell festival evening'
          ]
        },
        {
          day: 5,
          title: 'Kohima Exploration',
          activities: [
            'Breakfast at hotel',
            'Visit Kohima War Cemetery',
            'Explore State Museum',
            'Local market shopping',
            'Traditional dinner',
            'Cultural evening'
          ]
        },
        {
          day: 6,
          title: 'Departure',
          activities: [
            'Breakfast at hotel',
            'Drive to Dimapur',
            'Shopping for souvenirs',
            'Transfer to airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Hornbill Festival - Festival of Festivals',
        '16 major Naga tribal cultures',
        'Traditional performances and music',
        'Craft demonstrations and workshops',
        'Traditional Naga cuisine',
        'Cultural heritage experiences'
      ],
      images: [
        '/hornbill-festival.jpg',
        '/naga-performance.jpg',
        '/traditional-crafts.jpg',
        '/festival-dance.jpg',
        '/kisama-heritage.jpg'
      ],
      availableDates: [
        '2024-12-01', // Hornbill Festival period
        '2024-12-02',
        '2024-12-03',
        '2024-12-04',
        '2024-12-05',
        '2024-12-06',
        '2025-12-01',
        '2025-12-02'
      ]
    },
    24: {
      id: 24,
      title: 'Gangtok & Tsomgo Lake Journey',
      description: 'Explore the capital city and the sacred Tsomgo Lake in Sikkim.',
      fullDescription: 'Discover the perfect blend of urban charm and natural beauty in Sikkim with this tour of Gangtok and the sacred Tsomgo Lake. Experience the vibrant culture of Gangtok, visit ancient monasteries, and witness the breathtaking beauty of the glacial Tsomgo Lake. This journey offers a perfect introduction to the mystical beauty of the Eastern Himalayas.',
      price: 1499,
      originalPrice: 1899,
      duration: '5 Days / 4 Nights',
      rating: 4.7,
      reviews: 198,
      category: 'Nature',
      location: 'Gangtok, Sikkim',
      destinations: ['Gangtok', 'Tsomgo Lake', 'Nathula Pass'],
      maxGroupSize: 12,
      difficulty: 'Easy',
      bestTimeToVisit: 'March - June, September - November',
      inclusions: [
        '4 nights hotel accommodation',
        'Daily breakfast and dinner',
        'All transportation',
        'Professional guide',
        'Permits for restricted areas',
        'Monastery entrance fees',
        'Travel insurance',
        'Welcome kit'
      ],
      exclusions: [
        'Flight tickets to Bagdogra',
        'Lunch (except specified)',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees',
        'Helicopter rides'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Gangtok',
          activities: [
            'Pickup from Bagdogra Airport',
            'Scenic drive to Gangtok (4 hours)',
            'Check-in at hotel',
            'Visit MG Marg',
            'Evening at leisure',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Gangtok Local Sightseeing',
          activities: [
            'Breakfast at hotel',
            'Visit Rumtek Monastery',
            'Explore Do Drul Chorten',
            'Visit Namgyal Institute of Tibetology',
            'Flower Exhibition Centre',
            'Evening cultural show'
          ]
        },
        {
          day: 3,
          title: 'Tsomgo Lake & Nathula Pass',
          activities: [
            'Early breakfast',
            'Drive to Tsomgo Lake (12,400 ft)',
            'Visit Baba Harbhajan Singh Temple',
            'Proceed to Nathula Pass (14,140 ft)',
            'Return to Gangtok',
            'Evening rest'
          ]
        },
        {
          day: 4,
          title: 'Gangtok Exploration',
          activities: [
            'Breakfast at hotel',
            'Visit Enchey Monastery',
            'Explore Tashi View Point',
            'Visit Ganesh Tok',
            'Local market shopping',
            'Farewell dinner'
          ]
        },
        {
          day: 5,
          title: 'Departure',
          activities: [
            'Breakfast at hotel',
            'Last-minute shopping',
            'Transfer to Bagdogra Airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Tsomgo Lake - sacred glacial lake',
        'Nathula Pass - Indo-China border',
        'Rumtek Monastery - largest in Sikkim',
        'MG Marg - vibrant shopping street',
        'Himalayan mountain views',
        'Tibetan Buddhist culture'
      ],
      images: [
        '/tsomgo-lake.jpg',
        '/nathula-pass.jpg',
        '/rumtek-monastery.jpg',
        '/mg-marg.jpg',
        '/gangtok-city.jpg'
      ],
      availableDates: [
        '2024-03-25',
        '2024-04-20',
        '2024-05-15',
        '2024-09-30',
        '2024-10-25',
        '2024-11-20',
        '2025-03-15',
        '2025-04-10'
      ]
    },
    25: {
      id: 25,
      title: 'Yumthang Valley & North Sikkim',
      description: 'Discover the beautiful Yumthang Valley and stunning landscapes of North Sikkim.',
      fullDescription: 'Embark on an extraordinary journey to North Sikkim, home to the breathtaking Yumthang Valley and stunning Himalayan landscapes. This adventure takes you through high mountain passes, pristine valleys, ancient monasteries, and hot springs. Experience the raw beauty of the Eastern Himalayas and the unique culture of the Lepcha and Bhutia communities.',
      price: 1799,
      originalPrice: 2299,
      duration: '6 Days / 5 Nights',
      rating: 4.8,
      reviews: 176,
      category: 'Adventure',
      location: 'Lachung, Sikkim',
      destinations: ['Gangtok', 'Lachung', 'Yumthang', 'Zero Point'],
      maxGroupSize: 8,
      difficulty: 'Moderate to Hard',
      bestTimeToVisit: 'March - June, September - November',
      inclusions: [
        '5 nights accommodation (hotel and guesthouse)',
        'All meals',
        'All transportation including 4x4 vehicles',
        'Professional guide',
        'Permits for restricted areas',
        'Monastery entrance fees',
        'Travel insurance',
        'Adventure kit'
      ],
      exclusions: [
        'Flight tickets to Bagdogra',
        'Personal expenses',
        'Tips and gratuities',
        'Additional activities',
        'Photography fees',
        'Personal gear for extreme cold'
      ],
      itinerary: [
        {
          day: 1,
          title: 'Arrival in Gangtok',
          activities: [
            'Pickup from Bagdogra Airport',
            'Drive to Gangtok (4 hours)',
            'Check-in at hotel',
            'Brief orientation about North Sikkim',
            'Welcome dinner'
          ]
        },
        {
          day: 2,
          title: 'Gangtok to Lachung',
          activities: [
            'Early breakfast',
            'Scenic drive to Lachung (6 hours)',
            'En route visits to Seven Sisters Waterfall',
            'Stop at Singhik View Point',
            'Arrive in Lachung',
            'Check-in at guesthouse',
            'Evening cultural program'
          ]
        },
        {
          day: 3,
          title: 'Yumthang Valley Excursion',
          activities: [
            'Early breakfast',
            'Drive to Yumthang Valley (11,800 ft)',
            'Visit hot springs',
            'Explore Valley of Flowers',
            'Snow activities (seasonal)',
            'Return to Lachung',
            'Evening bonfire'
          ]
        },
        {
          day: 4,
          title: 'Zero Point Adventure',
          activities: [
            'Early breakfast',
            'Drive to Zero Point (15,300 ft)',
            'Snow activities and photography',
            'Explore high-altitude landscapes',
            'Return to Lachung',
            'Traditional Sikkimese dinner'
          ]
        },
        {
          day: 5,
          title: 'Return to Gangtok',
          activities: [
            'Breakfast at Lachung',
            'Drive back to Gangtok',
            'En route photo stops',
            'Check-in at Gangtok hotel',
            'Shopping for local handicrafts',
            'Farewell dinner'
          ]
        },
        {
          day: 6,
          title: 'Departure',
          activities: [
            'Breakfast at hotel',
            'Last-minute shopping',
            'Transfer to Bagdogra Airport',
            'Departure'
          ]
        }
      ],
      highlights: [
        'Yumthang Valley - Valley of Flowers',
        'Zero Point - 15,300 ft altitude',
        'Hot springs experience',
        'Seven Sisters Waterfall',
        'High-altitude Himalayan landscapes',
        'Traditional Lepcha culture'
      ],
      images: [
        '/yumthang-valley.jpg',
        '/zero-point.jpg',
        '/lachung-village.jpg',
        '/seven-sisters-waterfall.jpg',
        '/hot-springs.jpg'
      ],
      availableDates: [
        '2024-03-30',
        '2024-04-25',
        '2024-05-20',
        '2024-09-25',
        '2024-10-20',
        '2024-11-15',
        '2025-03-20',
        '2025-04-15'
      ]
    }
  }

  const pkg = packageData[parseInt(packageId) as keyof typeof packageData]

  // Booking form state
  const [bookingData, setBookingData] = useState({
    travelers: 2,
    selectedDate: '',
    name: '',
    email: '',
    phone: '',
    specialRequests: ''
  })

  // Editable itinerary state
  const [isEditingItinerary, setIsEditingItinerary] = useState(false)
  const [editableItinerary, setEditableItinerary] = useState(pkg?.itinerary || [])
  const [newActivity, setNewActivity] = useState({ day: 1, activity: '' })

  // Map state
  const [showMap, setShowMap] = useState(false)
  const [selectedRoute, setSelectedRoute] = useState<string[]>([])
  const [mapCenter, setMapCenter] = useState([27.5, 93.5]) // Default center for Northeast India

  // User suggestions state
  const [suggestions, setSuggestions] = useState([
    { id: 1, text: "Consider adding a visit to local markets for authentic shopping experience", votes: 3 },
    { id: 2, text: "Include a traditional cooking class for cultural immersion", votes: 2 },
    { id: 3, text: "Add wildlife spotting opportunities in the itinerary", votes: 1 }
  ])
  const [newSuggestion, setNewSuggestion] = useState('')

  // Handle case where package doesn't exist
  if (!pkg) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Package Not Found</h1>
          <p className="text-muted-foreground mb-6">The package you're looking for doesn't exist.</p>
          <Button asChild>
            <Link href="/packages">Back to Packages</Link>
          </Button>
        </div>
      </div>
    )
  }

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle booking submission
    alert('Booking request submitted successfully! We will contact you soon.')
  }

  // Itinerary editing handlers
  const handleEditItinerary = () => {
    setEditableItinerary(pkg.itinerary.map(day => ({ ...day })))
    setIsEditingItinerary(true)
  }

  const handleSaveItinerary = () => {
    // In a real app, this would save to a backend
    alert('Itinerary updated successfully!')
    setIsEditingItinerary(false)
  }

  const handleActivityChange = (dayIndex: number, activityIndex: number, newActivity: string) => {
    const updatedItinerary = [...editableItinerary]
    updatedItinerary[dayIndex].activities[activityIndex] = newActivity
    setEditableItinerary(updatedItinerary)
  }

  const handleAddActivity = () => {
    if (newActivity.activity.trim()) {
      const dayIndex = newActivity.day - 1
      if (dayIndex >= 0 && dayIndex < editableItinerary.length) {
        const updatedItinerary = [...editableItinerary]
        updatedItinerary[dayIndex].activities.push(newActivity.activity.trim())
        setEditableItinerary(updatedItinerary)
        setNewActivity({ day: 1, activity: '' })
      }
    }
  }

  const handleRemoveActivity = (dayIndex: number, activityIndex: number) => {
    const updatedItinerary = [...editableItinerary]
    updatedItinerary[dayIndex].activities.splice(activityIndex, 1)
    setEditableItinerary(updatedItinerary)
  }

  // Map and route handlers
  const handleToggleRoute = (destination: string) => {
    if (selectedRoute.includes(destination)) {
      setSelectedRoute(selectedRoute.filter(d => d !== destination))
    } else {
      setSelectedRoute([...selectedRoute, destination])
    }
  }

  const handleShowRoute = () => {
    setShowMap(true)
    // Update map center based on selected destinations
    if (selectedRoute.length > 0) {
      // This would typically calculate the center of selected destinations
      setMapCenter([27.5, 93.5])
    }
  }

  // Suggestions handlers
  const handleAddSuggestion = () => {
    if (newSuggestion.trim()) {
      const suggestion = {
        id: suggestions.length + 1,
        text: newSuggestion.trim(),
        votes: 0
      }
      setSuggestions([...suggestions, suggestion])
      setNewSuggestion('')
    }
  }

  const handleVoteSuggestion = (id: number) => {
    setSuggestions(suggestions.map(s => 
      s.id === id ? { ...s, votes: s.votes + 1 } : s
    ))
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <Button variant="ghost" asChild className="mb-6">
        <Link href="/packages">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Packages
        </Link>
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Header */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <Badge className="mb-2">{pkg.category}</Badge>
                <h1 className="text-3xl md:text-4xl font-bold mb-2">{pkg.title}</h1>
                <div className="flex items-center gap-4 text-muted-foreground">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1" />
                    <span>{pkg.location}</span>
                  </div>
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-500 mr-1" />
                    <span>{pkg.rating} ({pkg.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    <span>{pkg.duration}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="icon" variant="outline">
                  <Heart className="h-4 w-4" />
                </Button>
                <Button size="icon" variant="outline">
                  <Share2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
            
            <p className="text-lg text-muted-foreground mb-6">
              {pkg.fullDescription}
            </p>
          </div>

          {/* Image Gallery */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2 h-96 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg"></div>
            <div className="h-48 bg-gradient-to-br from-pink-400 to-red-500 rounded-lg"></div>
            <div className="h-48 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg"></div>
          </div>

          {/* Package Details */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <Users className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="font-semibold">Group Size</p>
                <p className="text-sm text-muted-foreground">Up to {pkg.maxGroupSize}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Clock className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="font-semibold">Duration</p>
                <p className="text-sm text-muted-foreground">{pkg.duration}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Star className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="font-semibold">Difficulty</p>
                <p className="text-sm text-muted-foreground">{pkg.difficulty}</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4 text-center">
                <Calendar className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="font-semibold">Best Time</p>
                <p className="text-sm text-muted-foreground">{pkg.bestTimeToVisit}</p>
              </CardContent>
            </Card>
          </div>

          {/* Tabs */}
          <Tabs defaultValue="itinerary" className="w-full">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="itinerary">Itinerary</TabsTrigger>
              <TabsTrigger value="inclusions">Inclusions</TabsTrigger>
              <TabsTrigger value="highlights">Highlights</TabsTrigger>
              <TabsTrigger value="suggestions">Suggestions</TabsTrigger>
              <TabsTrigger value="location">Location</TabsTrigger>
            </TabsList>
            
            <TabsContent value="itinerary" className="space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle>Detailed Itinerary</CardTitle>
                      <CardDescription>Day-by-day breakdown of your journey</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      {isEditingItinerary ? (
                        <Button onClick={handleSaveItinerary} size="sm">
                          <Save className="h-4 w-4 mr-2" />
                          Save
                        </Button>
                      ) : (
                        <Button onClick={handleEditItinerary} variant="outline" size="sm">
                          <Edit className="h-4 w-4 mr-2" />
                          Edit
                        </Button>
                      )}
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Route Selection for Map */}
                  <div className="bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-semibold mb-3 flex items-center">
                      <Map className="h-4 w-4 mr-2" />
                      Select Destinations for Route Map
                    </h4>
                    <div className="flex flex-wrap gap-2 mb-3">
                      {pkg.destinations.map((destination) => (
                        <Button
                          key={destination}
                          variant={selectedRoute.includes(destination) ? "default" : "outline"}
                          size="sm"
                          onClick={() => handleToggleRoute(destination)}
                        >
                          {destination}
                        </Button>
                      ))}
                    </div>
                    <Dialog open={showMap} onOpenChange={setShowMap}>
                      <DialogTrigger asChild>
                        <Button onClick={handleShowRoute} disabled={selectedRoute.length === 0}>
                          <Navigation className="h-4 w-4 mr-2" />
                          Show Route on Map
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl">
                        <DialogHeader>
                          <DialogTitle>Your Travel Route</DialogTitle>
                          <DialogDescription>
                            Interactive map showing your selected destinations: {selectedRoute.join(' → ')}
                          </DialogDescription>
                        </DialogHeader>
                        {/* Route Map Component */}
                        <RouteMap 
                          routePoints={selectedRoute.map(dest => {
                            const coordData = pkg.coordinates?.find(c => c.name === dest)
                            return {
                              name: dest,
                              coordinates: coordData ? coordData.coordinates : [27.5, 93.5],
                              description: `${dest} - ${pkg.title}`,
                              day: pkg.destinations.indexOf(dest) + 1
                            }
                          })}
                          center={mapCenter}
                          zoom={8}
                        />
                        <div className="mt-4 p-4 bg-white rounded-lg shadow-sm">
                          <p className="text-sm font-medium mb-2">Selected Route:</p>
                          <div className="flex items-center justify-center gap-2 text-sm">
                            {selectedRoute.map((dest, index) => (
                              <div key={dest} className="flex items-center">
                                <span className="bg-primary text-primary-foreground px-2 py-1 rounded text-xs">
                                  {dest}
                                </span>
                                {index < selectedRoute.length - 1 && (
                                  <span className="text-muted-foreground">→</span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>

                  {/* Editable Itinerary */}
                  {(isEditingItinerary ? editableItinerary : pkg.itinerary).map((day, index) => (
                    <div key={day.day} className="relative">
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold">
                          {day.day}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-2">{day.title}</h3>
                          <ul className="space-y-1">
                            {(isEditingItinerary ? editableItinerary[index].activities : day.activities).map((activity, activityIndex) => (
                              <li key={activityIndex} className="flex items-start gap-2">
                                <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                                {isEditingItinerary ? (
                                  <div className="flex-1 flex items-center gap-2">
                                    <Input
                                      value={activity}
                                      onChange={(e) => handleActivityChange(index, activityIndex, e.target.value)}
                                      className="flex-1"
                                    />
                                    <Button
                                      variant="outline"
                                      size="icon"
                                      onClick={() => handleRemoveActivity(index, activityIndex)}
                                    >
                                      <X className="h-4 w-4" />
                                    </Button>
                                  </div>
                                ) : (
                                  <span className="text-muted-foreground">{activity}</span>
                                )}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      {index < (isEditingItinerary ? editableItinerary.length : pkg.itinerary.length) - 1 && (
                        <div className="absolute left-5 top-10 w-0.5 h-6 bg-border"></div>
                      )}
                    </div>
                  ))}

                  {/* Add Activity Form (only when editing) */}
                  {isEditingItinerary && (
                    <div className="border-t pt-4">
                      <h4 className="font-semibold mb-3">Add New Activity</h4>
                      <div className="flex gap-2">
                        <Select value={newActivity.day.toString()} onValueChange={(value) => setNewActivity({ ...newActivity, day: parseInt(value) })}>
                          <SelectTrigger className="w-32">
                            <SelectValue placeholder="Day" />
                          </SelectTrigger>
                          <SelectContent>
                            {editableItinerary.map((day) => (
                              <SelectItem key={day.day} value={day.day.toString()}>
                                Day {day.day}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        <Input
                          placeholder="Enter activity description"
                          value={newActivity.activity}
                          onChange={(e) => setNewActivity({ ...newActivity, activity: e.target.value })}
                          className="flex-1"
                        />
                        <Button onClick={handleAddActivity} size="sm">
                          <Plus className="h-4 w-4 mr-2" />
                          Add
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="inclusions" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-green-600">What's Included</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {pkg.inclusions.map((inclusion, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span>{inclusion}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader>
                    <CardTitle className="text-red-600">What's Excluded</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {pkg.exclusions.map((exclusion, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <X className="h-4 w-4 text-red-500 mt-0.5 flex-shrink-0" />
                          <span>{exclusion}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
            
            <TabsContent value="highlights" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Trip Highlights</CardTitle>
                  <CardDescription>Key experiences and attractions</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    {pkg.highlights.map((highlight, index) => (
                      <div key={index} className="flex items-start gap-3 p-3 bg-muted/30 rounded-lg">
                        <Camera className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
                        <span>{highlight}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="suggestions" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Community Suggestions</CardTitle>
                  <CardDescription>
                    Help improve this itinerary by sharing your suggestions and voting on others' ideas
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Add Suggestion Form */}
                  <div className="bg-muted/30 p-4 rounded-lg">
                    <h4 className="font-semibold mb-3">Share Your Suggestion</h4>
                    <div className="flex gap-2">
                      <Input
                        placeholder="What would you like to add or improve in this itinerary?"
                        value={newSuggestion}
                        onChange={(e) => setNewSuggestion(e.target.value)}
                        className="flex-1"
                      />
                      <Button onClick={handleAddSuggestion} disabled={!newSuggestion.trim()}>
                        <Plus className="h-4 w-4 mr-2" />
                        Add
                      </Button>
                    </div>
                  </div>

                  {/* Suggestions List */}
                  <div className="space-y-4">
                    <h4 className="font-semibold">Community Ideas ({suggestions.length})</h4>
                    {suggestions.length === 0 ? (
                      <p className="text-muted-foreground text-center py-8">
                        No suggestions yet. Be the first to share your ideas!
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {suggestions
                          .sort((a, b) => b.votes - a.votes)
                          .map((suggestion) => (
                            <div key={suggestion.id} className="border rounded-lg p-4">
                              <div className="flex items-start justify-between gap-4">
                                <div className="flex-1">
                                  <p className="text-sm">{suggestion.text}</p>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => handleVoteSuggestion(suggestion.id)}
                                    className="flex items-center gap-1"
                                  >
                                    <Heart className="h-3 w-3" />
                                    {suggestion.votes}
                                  </Button>
                                </div>
                              </div>
                            </div>
                          ))}
                      </div>
                    )}
                  </div>

                  {/* AI-Powered Suggestions */}
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-semibold mb-2 flex items-center">
                      <Star className="h-4 w-4 mr-2 text-blue-600" />
                      AI Travel Assistant Recommendations
                    </h4>
                    <div className="space-y-2 text-sm">
                      <p>🌟 Consider visiting during the {pkg.bestTimeToVisit} for the best experience</p>
                      <p>📸 Don't forget to bring a camera for {pkg.highlights.slice(0, 2).join(' and ')}</p>
                      <p>🏨 Book accommodations in advance, especially during peak season</p>
                      <p>🚗 Consider hiring a local guide for authentic cultural experiences</p>
                      <p>📱 Download offline maps as connectivity may be limited in remote areas</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="location" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Destination Information</CardTitle>
                  <CardDescription>Learn more about your travel destination</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">Destinations Covered</h3>
                      <div className="flex flex-wrap gap-2">
                        {pkg.destinations.map((destination, index) => (
                          <Badge key={index} variant="outline">
                            {destination}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold mb-2">Best Time to Visit</h3>
                      <p className="text-muted-foreground">{pkg.bestTimeToVisit}</p>
                    </div>
                    
                    <div>
                      <h3 className="font-semibold mb-2">Getting Around</h3>
                      <p className="text-muted-foreground">
                        Transportation between destinations is included in the package. 
                        Local transportation options include metro, buses, and walking.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Booking Sidebar */}
        <div className="space-y-6">
          {/* Pricing Card */}
          <Card className="sticky top-6">
            <CardHeader>
              <div className="flex items-baseline gap-2">
                <p className="text-3xl font-bold text-primary">₹{pkg.price}</p>
                <p className="text-lg text-muted-foreground line-through">₹{pkg.originalPrice}</p>
                <Badge variant="destructive">Save ₹{pkg.originalPrice - pkg.price}</Badge>
              </div>
              <p className="text-sm text-muted-foreground">per person</p>
            </CardHeader>
            <CardContent className="space-y-4">
              <form onSubmit={handleBookingSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="travelers">Number of Travelers</Label>
                  <Select 
                    value={bookingData.travelers.toString()} 
                    onValueChange={(value) => setBookingData(prev => ({ ...prev, travelers: parseInt(value) }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1">1 Traveler</SelectItem>
                      <SelectItem value="2">2 Travelers</SelectItem>
                      <SelectItem value="3">3 Travelers</SelectItem>
                      <SelectItem value="4">4 Travelers</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="date">Travel Date</Label>
                  <Select 
                    value={bookingData.selectedDate} 
                    onValueChange={(value) => setBookingData(prev => ({ ...prev, selectedDate: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select date" />
                    </SelectTrigger>
                    <SelectContent>
                      {pkg.availableDates.map(date => (
                        <SelectItem key={date} value={date}>
                          {new Date(date).toLocaleDateString('en-US', { 
                            weekday: 'long', 
                            year: 'numeric', 
                            month: 'long', 
                            day: 'numeric' 
                          })}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Subtotal</span>
                    <span>₹{pkg.price * bookingData.travelers}</span>
                  </div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Taxes & Fees</span>
                    <span>₹{Math.round(pkg.price * bookingData.travelers * 0.1)}</span>
                  </div>
                  <div className="flex justify-between font-semibold text-lg border-t pt-2">
                    <span>Total</span>
                    <span>₹{Math.round(pkg.price * bookingData.travelers * 1.1)}</span>
                  </div>
                </div>

                <Button type="submit" className="w-full" size="lg">
                  <CreditCard className="mr-2 h-4 w-4" />
                  Book Now
                </Button>
              </form>

              <div className="text-center">
                <p className="text-xs text-muted-foreground">
                  Free cancellation up to 24 hours before departure
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <Card>
            <CardHeader>
              <CardTitle>Need Help?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Mail className="h-4 w-4" />
                <span>info@travelz.com</span>
              </div>
              <Button variant="outline" className="w-full">
                Chat with Us
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}