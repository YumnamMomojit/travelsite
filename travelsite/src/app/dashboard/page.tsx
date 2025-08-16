'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  CreditCard, 
  Settings, 
  Bell,
  Heart,
  Star,
  Clock,
  CheckCircle,
  XCircle,
  Plane,
  MapPin as MapPinIcon,
  DollarSign,
  Edit,
  Save,
  Camera,
  Users
} from 'lucide-react'

export default function DashboardPage() {
  // User profile data
  const [userProfile, setUserProfile] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    address: '123 Travel Street, Adventure City, AC 12345',
    dateOfBirth: '1990-01-15',
    nationality: 'United States',
    passportNumber: 'AB1234567',
    emergencyContact: 'Jane Doe - +1 (555) 987-6543',
    preferences: {
      seatPreference: 'Window',
      mealPreference: 'Vegetarian',
      roomPreference: 'Non-smoking',
      travelStyle: 'Adventure',
      budgetRange: 'Medium'
    },
    bio: 'Passionate traveler who loves exploring new cultures and destinations. Always looking for the next adventure!'
  })

  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState(userProfile)

  // Booking history data
  const bookingHistory = [
    {
      id: 'BK001',
      packageName: 'Paris Romantic Getaway',
      packageId: 1,
      bookingDate: '2024-01-15',
      travelDate: '2024-03-15',
      returnDate: '2024-03-20',
      status: 'upcoming',
      travelers: 2,
      totalAmount: 2598,
      paymentStatus: 'paid',
      location: 'Paris, France',
      image: '/paris-package.jpg',
      includes: ['Flight', 'Hotel', 'Breakfast', 'City Tour', 'Airport Transfer']
    },
    {
      id: 'BK002',
      packageName: 'Sikkim Himalayan Adventure',
      packageId: 2,
      bookingDate: '2023-11-20',
      travelDate: '2024-01-10',
      returnDate: '2024-01-17',
      status: 'completed',
      travelers: 4,
      totalAmount: 7596,
      paymentStatus: 'paid',
      location: 'Sikkim',
      image: '/sikkim-package.jpg',
      includes: ['Flight', 'Mountain Resort', 'All Meals', 'Transport', 'Guide', 'Monastery Tours']
    },
    {
      id: 'BK003',
      packageName: 'Meghalaya Nature Retreat',
      packageId: 4,
      bookingDate: '2023-09-05',
      travelDate: '2023-10-15',
      returnDate: '2023-10-20',
      status: 'completed',
      travelers: 2,
      totalAmount: 1998,
      paymentStatus: 'paid',
      location: 'Meghalaya',
      image: '/meghalaya-package.jpg',
      includes: ['Flight', 'Eco-Resort', 'All Meals', 'Root Bridge Tours', 'Nature Activities']
    },
    {
      id: 'BK004',
      packageName: 'Arunachal Pradesh Expedition',
      packageId: 5,
      bookingDate: '2024-02-10',
      travelDate: '2024-06-01',
      returnDate: '2024-06-09',
      status: 'upcoming',
      travelers: 2,
      totalAmount: 4398,
      paymentStatus: 'deposit-paid',
      location: 'Arunachal Pradesh',
      image: '/arunachal-package.jpg',
      includes: ['Flight', 'Mountain Lodge', 'All Meals', 'Transport', 'Guide', 'Monastery Tours']
    },
    {
      id: 'BK005',
      packageName: 'Assam Wildlife Safari',
      packageId: 3,
      bookingDate: '2023-08-15',
      travelDate: '2023-09-01',
      returnDate: '2023-09-07',
      status: 'cancelled',
      travelers: 2,
      totalAmount: 3198,
      paymentStatus: 'refunded',
      location: 'Assam',
      image: '/assam-package.jpg',
      includes: ['Flight', 'Wildlife Resort', 'All Meals', 'Safari Tours', 'River Cruise', 'Guide']
    }
  ]

  // Wishlist items
  const wishlistItems = [
    {
      id: 1,
      packageName: 'Nagaland Cultural Experience',
      price: 1199,
      location: 'Nagaland',
      image: '/nagaland-package.jpg',
      addedDate: '2024-01-20'
    },
    {
      id: 7,
      packageName: 'Manipur Loktak Lake Tour',
      price: 999,
      location: 'Manipur',
      image: '/manipur-package.jpg',
      addedDate: '2024-02-01'
    }
  ]

  const handleEditProfile = () => {
    if (isEditing) {
      setUserProfile(editForm)
      setIsEditing(false)
    } else {
      setEditForm(userProfile)
      setIsEditing(true)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'upcoming':
        return <Badge className="bg-blue-500">Upcoming</Badge>
      case 'completed':
        return <Badge className="bg-green-500">Completed</Badge>
      case 'cancelled':
        return <Badge className="bg-red-500">Cancelled</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const getPaymentStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge className="bg-green-500">Paid</Badge>
      case 'deposit-paid':
        return <Badge className="bg-yellow-500">Deposit Paid</Badge>
      case 'refunded':
        return <Badge className="bg-blue-500">Refunded</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  const upcomingBookings = bookingHistory.filter(booking => booking.status === 'upcoming')
  const completedBookings = bookingHistory.filter(booking => booking.status === 'completed')
  const cancelledBookings = bookingHistory.filter(booking => booking.status === 'cancelled')

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">My Dashboard</h1>
        <p className="text-muted-foreground text-lg">
          Manage your profile, bookings, and travel preferences all in one place.
        </p>
      </div>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="bookings">Bookings</TabsTrigger>
          <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Welcome Card */}
          <Card>
            <CardHeader>
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src="/avatar.jpg" alt="User avatar" />
                  <AvatarFallback>
                    {userProfile.firstName[0]}{userProfile.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <CardTitle>Welcome back, {userProfile.firstName}!</CardTitle>
                  <CardDescription>
                    Here's a summary of your travel activities
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-bold text-primary">{upcomingBookings.length}</div>
                  <div className="text-sm text-muted-foreground">Upcoming Trips</div>
                </div>
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-bold text-green-600">{completedBookings.length}</div>
                  <div className="text-sm text-muted-foreground">Completed Trips</div>
                </div>
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-bold text-primary">{wishlistItems.length}</div>
                  <div className="text-sm text-muted-foreground">Wishlist Items</div>
                </div>
                <div className="text-center p-4 bg-muted/30 rounded-lg">
                  <div className="text-2xl font-bold text-blue-600">
                    {bookingHistory.reduce((sum, booking) => sum + booking.totalAmount, 0)}
                  </div>
                  <div className="text-sm text-muted-foreground">Total Spent</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Trips */}
          {upcomingBookings.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Trips</CardTitle>
                <CardDescription>Your next adventures</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {upcomingBookings.map((booking) => (
                    <div key={booking.id} className="flex items-center gap-4 p-4 border rounded-lg">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex-shrink-0" />
                      <div className="flex-1">
                        <h3 className="font-semibold">{booking.packageName}</h3>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                          <div className="flex items-center gap-1">
                            <MapPinIcon className="h-4 w-4" />
                            <span>{booking.location}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span>{booking.travelDate}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            <span>{booking.travelers} travelers</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-semibold">₹{booking.totalAmount}</div>
                        <div className="text-sm">{getStatusBadge(booking.status)}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Recent Activity */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
              <CardDescription>Your latest travel-related activities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center gap-4 p-3 bg-muted/30 rounded-lg">
                  <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                    <Plane className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Booked Paris Romantic Getaway</p>
                    <p className="text-sm text-muted-foreground">2 days ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-3 bg-muted/30 rounded-lg">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Completed Sikkim Himalayan Adventure</p>
                    <p className="text-sm text-muted-foreground">1 month ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-3 bg-muted/30 rounded-lg">
                  <div className="w-10 h-10 bg-pink-500 rounded-full flex items-center justify-center">
                    <Heart className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium">Added Maldives Paradise to wishlist</p>
                    <p className="text-sm text-muted-foreground">2 weeks ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Manage your personal details and preferences</CardDescription>
                </div>
                <Button onClick={handleEditProfile}>
                  {isEditing ? <Save className="mr-2 h-4 w-4" /> : <Edit className="mr-2 h-4 w-4" />}
                  {isEditing ? 'Save Changes' : 'Edit Profile'}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Profile Picture */}
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20">
                  <AvatarImage src="/avatar.jpg" alt="User avatar" />
                  <AvatarFallback className="text-lg">
                    {userProfile.firstName[0]}{userProfile.lastName[0]}
                  </AvatarFallback>
                </Avatar>
                <Button variant="outline" size="sm">
                  <Camera className="mr-2 h-4 w-4" />
                  Change Photo
                </Button>
              </div>

              <Separator />

              {/* Personal Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  {isEditing ? (
                    <Input
                      id="firstName"
                      value={editForm.firstName}
                      onChange={(e) => setEditForm({...editForm, firstName: e.target.value})}
                    />
                  ) : (
                    <p className="p-2 bg-muted/30 rounded">{userProfile.firstName}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  {isEditing ? (
                    <Input
                      id="lastName"
                      value={editForm.lastName}
                      onChange={(e) => setEditForm({...editForm, lastName: e.target.value})}
                    />
                  ) : (
                    <p className="p-2 bg-muted/30 rounded">{userProfile.lastName}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  {isEditing ? (
                    <Input
                      id="email"
                      type="email"
                      value={editForm.email}
                      onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                    />
                  ) : (
                    <p className="p-2 bg-muted/30 rounded">{userProfile.email}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  {isEditing ? (
                    <Input
                      id="phone"
                      value={editForm.phone}
                      onChange={(e) => setEditForm({...editForm, phone: e.target.value})}
                    />
                  ) : (
                    <p className="p-2 bg-muted/30 rounded">{userProfile.phone}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="dateOfBirth">Date of Birth</Label>
                  {isEditing ? (
                    <Input
                      id="dateOfBirth"
                      type="date"
                      value={editForm.dateOfBirth}
                      onChange={(e) => setEditForm({...editForm, dateOfBirth: e.target.value})}
                    />
                  ) : (
                    <p className="p-2 bg-muted/30 rounded">{userProfile.dateOfBirth}</p>
                  )}
                </div>
                <div>
                  <Label htmlFor="nationality">Nationality</Label>
                  {isEditing ? (
                    <Input
                      id="nationality"
                      value={editForm.nationality}
                      onChange={(e) => setEditForm({...editForm, nationality: e.target.value})}
                    />
                  ) : (
                    <p className="p-2 bg-muted/30 rounded">{userProfile.nationality}</p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="address">Address</Label>
                {isEditing ? (
                  <Textarea
                    id="address"
                    value={editForm.address}
                    onChange={(e) => setEditForm({...editForm, address: e.target.value})}
                  />
                ) : (
                  <p className="p-2 bg-muted/30 rounded">{userProfile.address}</p>
                )}
              </div>

              <div>
                <Label htmlFor="bio">Bio</Label>
                {isEditing ? (
                  <Textarea
                    id="bio"
                    value={editForm.bio}
                    onChange={(e) => setEditForm({...editForm, bio: e.target.value})}
                    placeholder="Tell us about yourself..."
                  />
                ) : (
                  <p className="p-2 bg-muted/30 rounded">{userProfile.bio}</p>
                )}
              </div>

              <Separator />

              {/* Travel Preferences */}
              <div>
                <h3 className="font-semibold mb-4">Travel Preferences</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="seatPreference">Seat Preference</Label>
                    {isEditing ? (
                      <Input
                        id="seatPreference"
                        value={editForm.preferences.seatPreference}
                        onChange={(e) => setEditForm({
                          ...editForm,
                          preferences: {...editForm.preferences, seatPreference: e.target.value}
                        })}
                      />
                    ) : (
                      <p className="p-2 bg-muted/30 rounded">{userProfile.preferences.seatPreference}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="mealPreference">Meal Preference</Label>
                    {isEditing ? (
                      <Input
                        id="mealPreference"
                        value={editForm.preferences.mealPreference}
                        onChange={(e) => setEditForm({
                          ...editForm,
                          preferences: {...editForm.preferences, mealPreference: e.target.value}
                        })}
                      />
                    ) : (
                      <p className="p-2 bg-muted/30 rounded">{userProfile.preferences.mealPreference}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="roomPreference">Room Preference</Label>
                    {isEditing ? (
                      <Input
                        id="roomPreference"
                        value={editForm.preferences.roomPreference}
                        onChange={(e) => setEditForm({
                          ...editForm,
                          preferences: {...editForm.preferences, roomPreference: e.target.value}
                        })}
                      />
                    ) : (
                      <p className="p-2 bg-muted/30 rounded">{userProfile.preferences.roomPreference}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="travelStyle">Travel Style</Label>
                    {isEditing ? (
                      <Input
                        id="travelStyle"
                        value={editForm.preferences.travelStyle}
                        onChange={(e) => setEditForm({
                          ...editForm,
                          preferences: {...editForm.preferences, travelStyle: e.target.value}
                        })}
                      />
                    ) : (
                      <p className="p-2 bg-muted/30 rounded">{userProfile.preferences.travelStyle}</p>
                    )}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bookings" className="space-y-6">
          <Tabs defaultValue="all" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All Bookings</TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
              <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-4">
              {bookingHistory.map((booking) => (
                <Card key={booking.id}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="w-full md:w-48 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold">{booking.packageName}</h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                              <div className="flex items-center gap-1">
                                <MapPinIcon className="h-4 w-4" />
                                <span>{booking.location}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                <span>{booking.travelDate} - {booking.returnDate}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">₹{booking.totalAmount}</div>
                            <div className="flex gap-2 mt-2">
                              {getStatusBadge(booking.status)}
                              {getPaymentStatusBadge(booking.paymentStatus)}
                            </div>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                          <div>
                            <Label className="text-xs text-muted-foreground">Booking ID</Label>
                            <p className="font-medium">{booking.id}</p>
                          </div>
                          <div>
                            <Label className="text-xs text-muted-foreground">Travelers</Label>
                            <p className="font-medium">{booking.travelers}</p>
                          </div>
                          <div>
                            <Label className="text-xs text-muted-foreground">Booking Date</Label>
                            <p className="font-medium">{booking.bookingDate}</p>
                          </div>
                          <div>
                            <Label className="text-xs text-muted-foreground">Payment</Label>
                            <p className="font-medium">{booking.paymentStatus.replace('-', ' ')}</p>
                          </div>
                        </div>

                        <div className="mb-4">
                          <Label className="text-xs text-muted-foreground">Includes</Label>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {booking.includes.map((item, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {item}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <div className="flex gap-2">
                          <Button size="sm">View Details</Button>
                          {booking.status === 'upcoming' && (
                            <Button size="sm" variant="outline">Manage Booking</Button>
                          )}
                          {booking.status === 'completed' && (
                            <Button size="sm" variant="outline">Book Again</Button>
                          )}
                          {booking.status === 'cancelled' && (
                            <Button size="sm" variant="outline">Get Refund Status</Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="upcoming" className="space-y-4">
              {upcomingBookings.map((booking) => (
                <Card key={booking.id}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="w-full md:w-48 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-lg flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold">{booking.packageName}</h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                              <div className="flex items-center gap-1">
                                <MapPinIcon className="h-4 w-4" />
                                <span>{booking.location}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                <span>{booking.travelDate} - {booking.returnDate}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">₹{booking.totalAmount}</div>
                            <div className="flex gap-2 mt-2">
                              {getStatusBadge(booking.status)}
                              {getPaymentStatusBadge(booking.paymentStatus)}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button size="sm">View Details</Button>
                          <Button size="sm" variant="outline">Manage Booking</Button>
                          <Button size="sm" variant="outline">Download Itinerary</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="completed" className="space-y-4">
              {completedBookings.map((booking) => (
                <Card key={booking.id}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="w-full md:w-48 h-32 bg-gradient-to-br from-green-400 to-blue-500 rounded-lg flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold">{booking.packageName}</h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                              <div className="flex items-center gap-1">
                                <MapPinIcon className="h-4 w-4" />
                                <span>{booking.location}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                <span>{booking.travelDate} - {booking.returnDate}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">₹{booking.totalAmount}</div>
                            <div className="flex gap-2 mt-2">
                              {getStatusBadge(booking.status)}
                              {getPaymentStatusBadge(booking.paymentStatus)}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button size="sm">View Details</Button>
                          <Button size="sm" variant="outline">Book Again</Button>
                          <Button size="sm" variant="outline">Write Review</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="cancelled" className="space-y-4">
              {cancelledBookings.map((booking) => (
                <Card key={booking.id}>
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      <div className="w-full md:w-48 h-32 bg-gradient-to-br from-red-400 to-pink-500 rounded-lg flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <h3 className="text-xl font-semibold">{booking.packageName}</h3>
                            <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                              <div className="flex items-center gap-1">
                                <MapPinIcon className="h-4 w-4" />
                                <span>{booking.location}</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <Calendar className="h-4 w-4" />
                                <span>{booking.travelDate} - {booking.returnDate}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">₹{booking.totalAmount}</div>
                            <div className="flex gap-2 mt-2">
                              {getStatusBadge(booking.status)}
                              {getPaymentStatusBadge(booking.paymentStatus)}
                            </div>
                          </div>
                        </div>
                        
                        <div className="flex gap-2">
                          <Button size="sm">View Details</Button>
                          <Button size="sm" variant="outline">Get Refund Status</Button>
                          <Button size="sm" variant="outline">Book Similar Trip</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </TabsContent>

        <TabsContent value="wishlist" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>My Wishlist</CardTitle>
              <CardDescription>Packages you've saved for later</CardDescription>
            </CardHeader>
            <CardContent>
              {wishlistItems.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {wishlistItems.map((item) => (
                    <Card key={item.id} className="group hover:shadow-lg transition-all duration-300">
                      <div className="relative h-48 bg-gradient-to-br from-blue-400 to-purple-500">
                        <div className="absolute inset-0 bg-black/20" />
                        <Button
                          size="icon"
                          variant="ghost"
                          className="absolute top-4 right-4 text-white hover:bg-white/20"
                        >
                          <Heart className="h-4 w-4 fill-current" />
                        </Button>
                      </div>
                      <CardHeader>
                        <CardTitle className="text-lg group-hover:text-primary transition-colors">
                          {item.packageName}
                        </CardTitle>
                        <CardDescription className="flex items-center text-sm">
                          <MapPinIcon className="h-4 w-4 mr-1" />
                          {item.location}
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between mb-4">
                          <p className="text-2xl font-bold text-primary">₹{item.price}</p>
                          <p className="text-sm text-muted-foreground">
                            Added {item.addedDate}
                          </p>
                        </div>
                      </CardContent>
                      <CardFooter className="flex gap-2">
                        <Button className="flex-1">Book Now</Button>
                        <Button variant="outline">View Details</Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                  <h3 className="text-xl font-semibold mb-2">Your wishlist is empty</h3>
                  <p className="text-muted-foreground mb-6">
                    Save your favorite packages to your wishlist for easy access later.
                  </p>
                  <Button>Browse Packages</Button>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}