// Northeast India States and Destinations Data

export interface NortheastDestination {
  id: string
  name: string
  state: string
  description: string
  category: string
  highlights: string[]
  bestTimeToVisit: string
  duration: string
  difficulty: 'Easy' | 'Moderate' | 'Challenging'
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  images: string[]
  coordinates: { lat: number; lng: number }
  activities: string[]
  accommodation: string[]
  transportation: string[]
  specialFeatures: string[]
}

export interface StateInfo {
  name: string
  capital: string
  description: string
  bannerImage: string
  bannerCaption: string
  highlights: string[]
  bestTimeToVisit: string
  averageTemperature: string
  knownFor: string[]
  coordinates: { lat: number; lng: number }
  zoom: number
}

export const northeastStates: StateInfo[] = [
  {
    name: 'Arunachal Pradesh',
    capital: 'Itanagar',
    description: 'The "Land of the Dawn-Lit Mountains" is India\'s easternmost state, known for its pristine beauty, tribal culture, and majestic Himalayan landscapes.',
    bannerImage: '/arunachal-pradesh-banner.jpg',
    bannerCaption: 'Discover the mystical mountains and ancient monasteries of Arunachal Pradesh',
    highlights: ['Tawang Monastery', 'Sela Pass', 'Tribal cultures', 'Himalayan views', 'Biodiversity hotspots'],
    bestTimeToVisit: 'October to April',
    averageTemperature: '15°C to 25°C',
    knownFor: ['Monasteries', 'Tribal heritage', 'Orchids', 'Adventure tourism', 'Wildlife'],
    coordinates: { lat: 28.2180, lng: 94.7278 },
    zoom: 7
  },
  {
    name: 'Assam',
    capital: 'Dispur',
    description: 'Known for its tea plantations, wildlife sanctuaries, and the mighty Brahmaputra River, Assam is the gateway to Northeast India.',
    bannerImage: '/assam-banner.jpg',
    bannerCaption: 'Experience tea gardens, wildlife, and the mighty Brahmaputra in Assam',
    highlights: ['Kaziranga National Park', 'Majuli River Island', 'Tea gardens', 'Brahmaputra River', 'Ancient temples'],
    bestTimeToVisit: 'October to April',
    averageTemperature: '20°C to 30°C',
    knownFor: ['One-horned rhinos', 'Tea plantations', 'Silk production', 'Bihu festival', 'Ancient monuments'],
    coordinates: { lat: 26.2006, lng: 92.9376 },
    zoom: 7
  },
  {
    name: 'Manipur',
    capital: 'Imphal',
    description: 'The "Jewel of India" is known for its floating national park, classical dance, and rich cultural heritage.',
    bannerImage: '/manipur-banner.jpg',
    bannerCaption: 'Explore the floating paradise and cultural richness of Manipur',
    highlights: ['Loktak Lake', 'Classical Manipuri dance', 'Floating islands', 'War cemeteries', 'Handicrafts'],
    bestTimeToVisit: 'October to March',
    averageTemperature: '18°C to 28°C',
    knownFor: ['Loktak Lake', 'Manipuri dance', 'Polo origin', 'Handicrafts', 'Orchids'],
    coordinates: { lat: 24.6637, lng: 93.9063 },
    zoom: 8
  },
  {
    name: 'Meghalaya',
    capital: 'Shillong',
    description: 'The "Abode of Clouds" is famous for its living root bridges, cleanest village, and highest rainfall in the world.',
    bannerImage: '/meghalaya-banner.jpg',
    bannerCaption: 'Witness the living root bridges and cloud-kissed hills of Meghalaya',
    highlights: ['Living root bridges', 'Cleanest village', 'Highest rainfall', 'Caves', 'Waterfalls'],
    bestTimeToVisit: 'October to May',
    averageTemperature: '15°C to 25°C',
    knownFor: ['Living root bridges', 'Mawsynram', 'Cherrapunji', 'Matrilineal society', 'Caves'],
    coordinates: { lat: 25.4670, lng: 91.3662 },
    zoom: 8
  },
  {
    name: 'Mizoram',
    capital: 'Aizawl',
    description: 'Known as the "Land of the Highlanders", Mizoram offers breathtaking landscapes, rich culture, and warm hospitality.',
    bannerImage: '/mizoram-banner.jpg',
    bannerCaption: 'Discover the blue mountains and vibrant culture of Mizoram',
    highlights: ['Blue mountains', 'Chapchar Kut festival', 'Bamboo forests', 'Caves', 'Tribal culture'],
    bestTimeToVisit: 'October to March',
    averageTemperature: '18°C to 28°C',
    knownFor: ['Blue mountains', 'Bamboo dance', 'Chapchar Kut', 'Handlooms', 'Peaceful atmosphere'],
    coordinates: { lat: 23.1645, lng: 92.9376 },
    zoom: 8
  },
  {
    name: 'Nagaland',
    capital: 'Kohima',
    description: 'The "Land of Festivals" is known for its vibrant tribal culture, Hornbill Festival, and World War II history.',
    bannerImage: '/nagaland-banner.jpg',
    bannerCaption: 'Immerse yourself in the tribal festivals and warrior traditions of Nagaland',
    highlights: ['Hornbill Festival', 'Tribal cultures', 'Dzükou Valley', 'WWII history', 'Handicrafts'],
    bestTimeToVisit: 'October to May',
    averageTemperature: '16°C to 27°C',
    knownFor: ['Hornbill Festival', 'Tribal heritage', 'Warrior traditions', 'Handicrafts', 'Dzükou lilies'],
    coordinates: { lat: 25.6700, lng: 94.1166 },
    zoom: 8
  },
  {
    name: 'Sikkim',
    capital: 'Gangtok',
    description: 'The "Land of Orchids" offers stunning Himalayan views, ancient monasteries, and adventure opportunities.',
    bannerImage: '/sikkim-banner.jpg',
    bannerCaption: 'Experience Himalayan splendor and Buddhist heritage in Sikkim',
    highlights: ['Kanchenjunga views', 'Monasteries', 'Yumthang Valley', 'Nathula Pass', 'Rhododendrons'],
    bestTimeToVisit: 'March to June, September to December',
    averageTemperature: '10°C to 20°C',
    knownFor: ['Kanchenjunga', 'Buddhist monasteries', 'Rhododendrons', 'Adventure sports', 'Organic farming'],
    coordinates: { lat: 27.5330, lng: 88.6139 },
    zoom: 8
  },
  {
    name: 'Tripura',
    capital: 'Agartala',
    description: 'The third-smallest state in India, known for its ancient temples, palaces, and rich cultural heritage.',
    bannerImage: '/tripura-banner.jpg',
    bannerCaption: 'Explore ancient temples and royal heritage of Tripura',
    highlights: ['Ancient temples', 'Royal palaces', 'Rock carvings', 'Teak forests', 'Tribal culture'],
    bestTimeToVisit: 'October to March',
    averageTemperature: '20°C to 30°C',
    knownFor: ['Unakoti sculptures', 'Neermahal palace', 'Tripura Sundari temple', 'Teak wood', 'Handicrafts'],
    coordinates: { lat: 23.9408, lng: 91.9882 },
    zoom: 8
  }
]

export const northeastDestinations: NortheastDestination[] = [
  // Arunachal Pradesh Destinations
  {
    id: 'tawang',
    name: 'Tawang',
    state: 'Arunachal Pradesh',
    description: 'Home to the famous Tawang Monastery, the second largest monastery in the world, offering breathtaking Himalayan views and rich Buddhist culture.',
    category: 'Cultural & Spiritual',
    highlights: ['Tawang Monastery', 'Sela Pass', 'Madhuri Lake', 'Jaswant Garh War Memorial', 'Gorichen Peak'],
    bestTimeToVisit: 'March to October',
    duration: '4-5 Days',
    difficulty: 'Moderate',
    price: 15999,
    originalPrice: 18999,
    rating: 4.8,
    reviews: 324,
    images: ['/tawang-1.jpg', '/tawang-2.jpg', '/tawang-3.jpg'],
    coordinates: { lat: 27.5859, lng: 91.8689 },
    activities: ['Monastery visits', 'Trekking', 'Photography', 'Cultural tours', 'Mountain viewing'],
    accommodation: ['Hotels', 'Guest houses', 'Homestays'],
    transportation: ['Road', 'Helicopter'],
    specialFeatures: ['World\'s second largest monastery', 'Birthplace of 6th Dalai Lama', 'Stunning Himalayan views']
  },
  {
    id: 'ziro-valley',
    name: 'Ziro Valley',
    state: 'Arunachal Pradesh',
    description: 'A picturesque valley known for its pine hills, rice fields, and the famous Ziro Music Festival, home to the Apatani tribe.',
    category: 'Cultural & Nature',
    highlights: ['Ziro Music Festival', 'Apatani tribal culture', 'Pine hills', 'Rice fields', 'Talley Valley Wildlife Sanctuary'],
    bestTimeToVisit: 'March to October',
    duration: '3-4 Days',
    difficulty: 'Easy',
    price: 12999,
    rating: 4.6,
    reviews: 256,
    images: ['/ziro-1.jpg', '/ziro-2.jpg', '/ziro-3.jpg'],
    coordinates: { lat: 27.6339, lng: 93.8265 },
    activities: ['Cultural tours', 'Music festivals', 'Trekking', 'Photography', 'Tribal village visits'],
    accommodation: ['Homestays', 'Guest houses', 'Camps'],
    transportation: ['Road'],
    specialFeatures: ['UNESCO World Heritage tentative list', 'Unique Apatani facial tattoos', 'Organic farming']
  },
  {
    id: 'sela-pass',
    name: 'Sela Pass',
    state: 'Arunachal Pradesh',
    description: 'High-altitude mountain pass at 13,700 feet, featuring the sacred Sela Lake and offering spectacular views of the Eastern Himalayas.',
    category: 'Adventure & Nature',
    highlights: ['Sela Lake', 'High-altitude pass', 'Snow-capped peaks', 'Prayer flags', 'Mountain views'],
    bestTimeToVisit: 'May to October',
    duration: '1-2 Days',
    difficulty: 'Challenging',
    price: 8999,
    rating: 4.7,
    reviews: 189,
    images: ['/sela-pass-1.jpg', '/sela-pass-2.jpg', '/sela-pass-3.jpg'],
    coordinates: { lat: 27.5133, lng: 92.1365 },
    activities: ['Mountain photography', 'Nature walks', 'Adventure driving', 'Prayer flag viewing'],
    accommodation: ['None (day trip)'],
    transportation: ['Road'],
    specialFeatures: ['World\'s highest motorable roads', 'Sacred Buddhist site', 'Extreme weather conditions']
  },
  // Assam Destinations
  {
    id: 'kaziranga',
    name: 'Kaziranga National Park',
    state: 'Assam',
    description: 'UNESCO World Heritage Site famous for its population of one-horned rhinoceros and diverse wildlife.',
    category: 'Wildlife & Nature',
    highlights: ['One-horned rhinos', 'Elephant safaris', 'Jeep safaris', 'Bird watching', 'Brahmaputra River views'],
    bestTimeToVisit: 'November to April',
    duration: '2-3 Days',
    difficulty: 'Easy',
    price: 9999,
    originalPrice: 11999,
    rating: 4.9,
    reviews: 567,
    images: ['/kaziranga-1.jpg', '/kaziranga-2.jpg', '/kaziranga-3.jpg'],
    coordinates: { lat: 26.6617, lng: 93.3437 },
    activities: ['Wildlife safaris', 'Bird watching', 'Nature photography', 'Elephant rides', 'River cruises'],
    accommodation: ['Resorts', 'Wildlife lodges', 'Forest rest houses'],
    transportation: ['Road', 'Rail'],
    specialFeatures: ['UNESCO World Heritage Site', 'Two-thirds of world\'s one-horned rhinos', 'Tiger reserve']
  },
  {
    id: 'majuli',
    name: 'Majuli',
    state: 'Assam',
    description: 'World\'s largest river island, a cultural hub of Assamese Vaishnavite culture and traditional mask-making.',
    category: 'Cultural & Heritage',
    highlights: ['River island', 'Satras (Vaishnavite monasteries)', 'Mask making', 'Mishing tribal culture', 'Sunset views'],
    bestTimeToVisit: 'October to March',
    duration: '2-3 Days',
    difficulty: 'Easy',
    price: 7999,
    rating: 4.5,
    reviews: 234,
    images: ['/majuli-1.jpg', '/majuli-2.jpg', '/majuli-3.jpg'],
    coordinates: { lat: 26.9511, lng: 94.1666 },
    activities: ['Cultural tours', 'Satra visits', 'Mask making workshops', 'Boat rides', 'Folk performances'],
    accommodation: ['Homestays', 'Guest houses', 'Satra accommodations'],
    transportation: ['Ferry', 'Road'],
    specialFeatures: ['World\'s largest river island', 'UNESCO World Heritage tentative list', 'Neo-Vaishnavite culture']
  },
  {
    id: 'guwahati',
    name: 'Guwahati',
    state: 'Assam',
    description: 'Gateway to Northeast India, featuring ancient temples, riverfront views, and vibrant urban culture.',
    category: 'Urban & Cultural',
    highlights: ['Kamakhya Temple', 'Brahmaputra River', 'Umananda Island', 'Assam State Museum', 'Local markets'],
    bestTimeToVisit: 'October to March',
    duration: '2-3 Days',
    difficulty: 'Easy',
    price: 6999,
    rating: 4.4,
    reviews: 445,
    images: ['/guwahati-1.jpg', '/guwahati-2.jpg', '/guwahati-3.jpg'],
    coordinates: { lat: 26.1445, lng: 91.7362 },
    activities: ['Temple visits', 'River cruises', 'Shopping', 'Museum tours', 'Street food exploration'],
    accommodation: ['Hotels', 'Resorts', 'Guest houses'],
    transportation: ['Air', 'Road', 'Rail'],
    specialFeatures: ['Largest Shakti Peeth', 'Gateway to Northeast', 'River island with smallest inhabited area']
  },
  // Manipur Destinations
  {
    id: 'loktak-lake',
    name: 'Loktak Lake',
    state: 'Manipur',
    description: 'Largest freshwater lake in Northeast India, famous for its floating islands (phumdis) and Keibul Lamjao National Park.',
    category: 'Nature & Wildlife',
    highlights: ['Floating islands', 'Keibul Lamjao National Park', 'Sangai deer', 'Fishing villages', 'Sunset views'],
    bestTimeToVisit: 'October to March',
    duration: '2-3 Days',
    difficulty: 'Easy',
    price: 8999,
    rating: 4.6,
    reviews: 198,
    images: ['/loktak-1.jpg', '/loktak-2.jpg', '/loktak-3.jpg'],
    coordinates: { lat: 24.5554, lng: 93.8161 },
    activities: ['Boating', 'Bird watching', 'Photography', 'Fishing', 'Village visits'],
    accommodation: ['Resorts', 'Homestays', 'Guest houses'],
    transportation: ['Road', 'Boat'],
    specialFeatures: ['World\'s only floating national park', 'Largest freshwater lake in Northeast', 'Home to Sangai deer']
  },
  {
    id: 'imphal',
    name: 'Imphal',
    state: 'Manipur',
    description: 'Capital city known for its war cemeteries, classical Manipuri dance, and rich cultural heritage.',
    category: 'Cultural & Historical',
    highlights: ['War cemeteries', 'Kangla Fort', 'Manipuri dance', 'IMA Market', 'Lokpat Lake'],
    bestTimeToVisit: 'October to March',
    duration: '2-3 Days',
    difficulty: 'Easy',
    price: 7999,
    rating: 4.3,
    reviews: 167,
    images: ['/imphal-1.jpg', '/imphal-2.jpg', '/imphal-3.jpg'],
    coordinates: { lat: 24.8170, lng: 93.9368 },
    activities: ['Historical tours', 'Cultural performances', 'Shopping', 'Museum visits', 'Garden tours'],
    accommodation: ['Hotels', 'Guest houses'],
    transportation: ['Air', 'Road'],
    specialFeatures: ['WWII historical significance', 'Birthplace of modern polo', 'Classical dance traditions']
  },
  // Meghalaya Destinations
  {
    id: 'shillong',
    name: 'Shillong',
    state: 'Meghalaya',
    description: 'Scotland of the East, known for its colonial architecture, living root bridges, and vibrant music scene.',
    category: 'Hill Station & Cultural',
    highlights: ['Living root bridges', 'Ward\'s Lake', 'Colonial architecture', 'Music scene', 'Waterfalls'],
    bestTimeToVisit: 'September to May',
    duration: '3-4 Days',
    difficulty: 'Easy',
    price: 9999,
    originalPrice: 11999,
    rating: 4.7,
    reviews: 523,
    images: ['/shillong-1.jpg', '/shillong-2.jpg', '/shillong-3.jpg'],
    coordinates: { lat: 25.5788, lng: 91.8933 },
    activities: ['Sightseeing', 'Music events', 'Nature walks', 'Photography', 'Shopping'],
    accommodation: ['Hotels', 'Resorts', 'Guest houses'],
    transportation: ['Air', 'Road'],
    specialFeatures: ['Rock capital of India', 'Colonial heritage', 'Living root bridges nearby', 'Pleasant climate']
  },
  {
    id: 'cherrapunji',
    name: 'Cherrapunji',
    state: 'Meghalaya',
    description: 'Second wettest place on Earth, famous for its living root bridges, waterfalls, and breathtaking landscapes.',
    category: 'Nature & Adventure',
    highlights: ['Living root bridges', 'Nohkalikai Falls', 'Seven Sisters Falls', 'Mawsmai Cave', 'Rainfall records'],
    bestTimeToVisit: 'September to May',
    duration: '2-3 Days',
    difficulty: 'Moderate',
    price: 8999,
    rating: 4.8,
    reviews: 389,
    images: ['/cherrapunji-1.jpg', '/cherrapunji-2.jpg', '/cherrapunji-3.jpg'],
    coordinates: { lat: 25.2700, lng: 91.7330 },
    activities: ['Trekking', 'Cave exploration', 'Waterfall visits', 'Photography', 'Nature walks'],
    accommodation: ['Resorts', 'Guest houses', 'Homestays'],
    transportation: ['Road'],
    specialFeatures: ['Second wettest place on Earth', 'Living root bridges', 'Highest rainfall in India']
  },
  {
    id: 'mawlynnong',
    name: 'Mawlynnong',
    state: 'Meghalaya',
    description: 'Cleanest village in Asia, known for its matrilineal society, living root bridges, and community-based tourism.',
    category: 'Cultural & Eco-Tourism',
    highlights: ['Cleanest village', 'Living root bridge', 'Sky walk', 'Matrilineal society', 'Community tourism'],
    bestTimeToVisit: 'September to May',
    duration: '1-2 Days',
    difficulty: 'Easy',
    price: 4999,
    rating: 4.6,
    reviews: 278,
    images: ['/mawlynnong-1.jpg', '/mawlynnong-2.jpg', '/mawlynnong-3.jpg'],
    coordinates: { lat: 25.3167, lng: 91.8667 },
    activities: ['Village tours', 'Sky walk', 'Nature walks', 'Cultural interaction', 'Photography'],
    accommodation: ['Homestays', 'Guest houses'],
    transportation: ['Road'],
    specialFeatures: ['Cleanest village in Asia', 'Matrilineal society', '100% literacy rate', 'Eco-tourism model']
  },
  // Adding more destinations for other states
  // Mizoram Destinations
  {
    id: 'aizawl',
    name: 'Aizawl',
    state: 'Mizoram',
    description: 'Capital city perched on hilltops, offering panoramic views, rich Mizo culture, and vibrant local markets.',
    category: 'Urban & Cultural',
    highlights: ['Panoramic city views', 'Mizo culture', 'Local markets', 'Bamboo forests', 'Tribal heritage'],
    bestTimeToVisit: 'October to March',
    duration: '2-3 Days',
    difficulty: 'Easy',
    price: 7999,
    rating: 4.4,
    reviews: 156,
    images: ['/aizawl-1.jpg', '/aizawl-2.jpg', '/aizawl-3.jpg'],
    coordinates: { lat: 23.7271, lng: 92.7176 },
    activities: ['City tours', 'Cultural visits', 'Shopping', 'Photography', 'Nature walks'],
    accommodation: ['Hotels', 'Guest houses'],
    transportation: ['Air', 'Road'],
    specialFeatures: ['Hilltop city', 'Highest literacy rate in India', 'Bamboo architecture', 'Peaceful environment']
  },
  // Nagaland Destinations
  {
    id: 'kohima',
    name: 'Kohima',
    state: 'Nagaland',
    description: 'Capital city known for the Hornbill Festival, WWII history, and vibrant Naga tribal culture.',
    category: 'Cultural & Historical',
    highlights: ['Hornbill Festival', 'WWII Cemetery', 'Naga tribal culture', 'Dzükou Valley', 'Local handicrafts'],
    bestTimeToVisit: 'October to May',
    duration: '2-3 Days',
    difficulty: 'Easy',
    price: 8999,
    rating: 4.5,
    reviews: 234,
    images: ['/kohima-1.jpg', '/kohima-2.jpg', '/kohima-3.jpg'],
    coordinates: { lat: 25.6747, lng: 94.1096 },
    activities: ['Cultural tours', 'Historical visits', 'Festival experiences', 'Trekking', 'Shopping'],
    accommodation: ['Hotels', 'Guest houses', 'Homestays'],
    transportation: ['Air', 'Road'],
    specialFeatures: ['Hornbill Festival', 'WWII historical significance', 'Naga warrior traditions', 'Rich handicrafts']
  },
  // Sikkim Destinations
  {
    id: 'gangtok',
    name: 'Gangtok',
    state: 'Sikkim',
    description: 'Capital city offering stunning Kanchenjunga views, ancient monasteries, and blend of urban and natural beauty.',
    category: 'Hill Station & Cultural',
    highlights: ['Kanchenjunga views', 'Monasteries', 'MG Marg', 'Flower exhibitions', 'Local cuisine'],
    bestTimeToVisit: 'March to June, September to December',
    duration: '3-4 Days',
    difficulty: 'Easy',
    price: 10999,
    originalPrice: 12999,
    rating: 4.7,
    reviews: 445,
    images: ['/gangtok-1.jpg', '/gangtok-2.jpg', '/gangtok-3.jpg'],
    coordinates: { lat: 27.3389, lng: 88.6065 },
    activities: ['Sightseeing', 'Monastery visits', 'Shopping', 'Nature walks', 'Photography'],
    accommodation: ['Hotels', 'Resorts', 'Guest houses'],
    transportation: ['Air', 'Road'],
    specialFeatures: ['Kanchenjunga views', 'Buddhist heritage', 'Organic farming', 'Clean city']
  },
  // Tripura Destinations
  {
    id: 'agartala',
    name: 'Agartala',
    state: 'Tripura',
    description: 'Capital city featuring royal palaces, ancient temples, and rich cultural heritage of the Manikya dynasty.',
    category: 'Historical & Cultural',
    highlights: ['Ujjayanta Palace', 'Neermahal', 'Tripura Sundari Temple', 'Local markets', 'Royal heritage'],
    bestTimeToVisit: 'October to March',
    duration: '2-3 Days',
    difficulty: 'Easy',
    price: 6999,
    rating: 4.3,
    reviews: 134,
    images: ['/agartala-1.jpg', '/agartala-2.jpg', '/agartala-3.jpg'],
    coordinates: { lat: 23.8315, lng: 91.2868 },
    activities: ['Palace tours', 'Temple visits', 'Museum visits', 'Shopping', 'Cultural performances'],
    accommodation: ['Hotels', 'Guest houses'],
    transportation: ['Air', 'Road'],
    specialFeatures: ['Royal Manikya dynasty heritage', 'Ancient temples', 'Rich cultural traditions', 'Teak wood handicrafts']
  }
]

// Helper functions
export const getDestinationsByState = (state: string): NortheastDestination[] => {
  return northeastDestinations.filter(destination => destination.state === state)
}

export const getDestinationById = (id: string): NortheastDestination | undefined => {
  return northeastDestinations.find(destination => destination.id === id)
}

export const getStateInfo = (state: string): StateInfo | undefined => {
  return northeastStates.find(stateInfo => stateInfo.name === state)
}

export const searchDestinations = (query: string): NortheastDestination[] => {
  const lowercaseQuery = query.toLowerCase()
  return northeastDestinations.filter(destination =>
    destination.name.toLowerCase().includes(lowercaseQuery) ||
    destination.state.toLowerCase().includes(lowercaseQuery) ||
    destination.description.toLowerCase().includes(lowercaseQuery) ||
    destination.highlights.some(highlight => highlight.toLowerCase().includes(lowercaseQuery))
  )
}

export const getAllStates = (): string[] => {
  return northeastStates.map(state => state.name)
}