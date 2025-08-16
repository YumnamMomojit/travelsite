'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Checkbox } from '@/components/ui/checkbox'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { 
  MapPin, 
  Users, 
  Calendar, 
  DollarSign, 
  Plane, 
  Car, 
  Utensils, 
  Camera,
  Mountain,
  Waves,
  Building,
  Heart,
  Star,
  Send,
  Clock,
  CheckCircle,
  Info
} from 'lucide-react'

export default function CustomTripPage() {
  const [formData, setFormData] = useState({
    destination: '',
    travelDates: {
      startDate: '',
      endDate: '',
      flexibleDates: false
    },
    travelers: {
      adults: 2,
      children: 0,
      infants: 0
    },
    budget: {
      min: 1000,
      max: 5000,
      currency: 'USD'
    },
    accommodation: '',
    transportation: '',
    activities: [] as string[],
    preferences: {
      pace: '',
      style: '',
      mealPreference: '',
      accessibility: ''
    },
    specialRequests: '',
    contactInfo: {
      name: '',
      email: '',
      phone: '',
      country: ''
    }
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const destinations = [
    'Europe', 'Asia', 'North America', 'South America', 'Africa', 'Australia/Oceania', 'Middle East', 'Specific City'
  ]

  const accommodationTypes = [
    'Luxury Resort', 'Boutique Hotel', 'Budget Hotel', 'Hostel', 'Vacation Rental', 'Camping', 'No Preference'
  ]

  const transportationTypes = [
    'Flight', 'Train', 'Bus', 'Car Rental', 'Cruise', 'Combination', 'No Preference'
  ]

  const activityOptions = [
    { id: 'sightseeing', label: 'Sightseeing & Tours', icon: Camera },
    { id: 'adventure', label: 'Adventure Sports', icon: Mountain },
    { id: 'beach', label: 'Beach & Water Activities', icon: Waves },
    { id: 'cultural', label: 'Cultural Experiences', icon: Building },
    { id: 'food', label: 'Food & Dining', icon: Utensils },
    { id: 'nightlife', label: 'Nightlife & Entertainment', icon: Star },
    { id: 'shopping', label: 'Shopping', icon: Building },
    { id: 'relaxation', label: 'Relaxation & Spa', icon: Heart },
    { id: 'wildlife', label: 'Wildlife & Nature', icon: Mountain }
  ]

  const paceOptions = [
    { value: 'relaxed', label: 'Relaxed - 1-2 activities per day' },
    { value: 'moderate', label: 'Moderate - 3-4 activities per day' },
    { value: 'packed', label: 'Packed - 5+ activities per day' }
  ]

  const styleOptions = [
    { value: 'luxury', label: 'Luxury - Premium experiences' },
    { value: 'comfort', label: 'Comfort - Good value experiences' },
    { value: 'budget', label: 'Budget - Cost-conscious experiences' },
    { value: 'backpacker', label: 'Backpacker - Basic experiences' }
  ]

  const mealOptions = [
    { value: 'any', label: 'No specific preference' },
    { value: 'local', label: 'Local cuisine only' },
    { value: 'international', label: 'International cuisine' },
    { value: 'vegetarian', label: 'Vegetarian options' },
    { value: 'vegan', label: 'Vegan options' },
    { value: 'halal', label: 'Halal options' },
    { value: 'kosher', label: 'Kosher options' }
  ]

  const handleActivityChange = (activityId: string, checked: boolean) => {
    if (checked) {
      setFormData(prev => ({
        ...prev,
        activities: [...prev.activities, activityId]
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        activities: prev.activities.filter(id => id !== activityId)
      }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false)
      setIsSubmitted(true)
    }, 3000)
  }

  const updateFormData = (path: string[], value: any) => {
    setFormData(prev => {
      const newData = { ...prev }
      let current: any = newData
      
      for (let i = 0; i < path.length - 1; i++) {
        current = current[path[i]]
      }
      
      current[path[path.length - 1]] = value
      return newData
    })
  }

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-2xl font-semibold mb-2">Custom Trip Request Submitted!</h3>
            <p className="text-muted-foreground mb-6">
              Thank you for your custom trip request! Our travel experts will review your requirements and get back to you within 24-48 hours with a personalized itinerary and quote.
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <Info className="h-5 w-5 text-blue-600 mt-0.5 flex-shrink-0" />
                <div className="text-left">
                  <p className="text-sm font-medium text-blue-900">What happens next?</p>
                  <ul className="text-sm text-blue-700 mt-1 space-y-1">
                    <li>• Our experts will analyze your requirements</li>
                    <li>• We'll search for the best options within your budget</li>
                    <li>• You'll receive a detailed itinerary with pricing</li>
                    <li>• We'll work with you to refine the perfect trip</li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <Button onClick={() => setIsSubmitted(false)}>
                Submit Another Request
              </Button>
              <Button variant="outline" className="w-full">
                Return to Homepage
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">Custom Trip Request</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Can't find what you're looking for? Let our travel experts create a personalized itinerary just for you!
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Destination & Dates */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MapPin className="h-5 w-5" />
              Destination & Travel Dates
            </CardTitle>
            <CardDescription>
              Tell us where you want to go and when you'd like to travel
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="destination">Destination *</Label>
              <Select 
                value={formData.destination} 
                onValueChange={(value) => updateFormData(['destination'], value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select your destination" />
                </SelectTrigger>
                <SelectContent>
                  {destinations.map(dest => (
                    <SelectItem key={dest} value={dest}>{dest}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {formData.destination === 'Specific City' && (
                <Input
                  placeholder="Please specify the city"
                  className="mt-2"
                  onChange={(e) => updateFormData(['specificCity'], e.target.value)}
                />
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="startDate">Start Date *</Label>
                <Input
                  id="startDate"
                  type="date"
                  value={formData.travelDates.startDate}
                  onChange={(e) => updateFormData(['travelDates', 'startDate'], e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="endDate">End Date *</Label>
                <Input
                  id="endDate"
                  type="date"
                  value={formData.travelDates.endDate}
                  onChange={(e) => updateFormData(['travelDates', 'endDate'], e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="flexibleDates"
                checked={formData.travelDates.flexibleDates}
                onCheckedChange={(checked) => updateFormData(['travelDates', 'flexibleDates'], checked)}
              />
              <Label htmlFor="flexibleDates">My travel dates are flexible (± 3 days)</Label>
            </div>
          </CardContent>
        </Card>

        {/* Travelers & Budget */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Travelers & Budget
            </CardTitle>
            <CardDescription>
              Let us know how many people are traveling and your budget range
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="adults">Adults (12+ years) *</Label>
                <Select 
                  value={formData.travelers.adults.toString()} 
                  onValueChange={(value) => updateFormData(['travelers', 'adults'], parseInt(value))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <SelectItem key={num} value={num.toString()}>{num} {num === 1 ? 'Adult' : 'Adults'}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="children">Children (2-11 years)</Label>
                <Select 
                  value={formData.travelers.children.toString()} 
                  onValueChange={(value) => updateFormData(['travelers', 'children'], parseInt(value))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[0, 1, 2, 3, 4, 5, 6].map(num => (
                      <SelectItem key={num} value={num.toString()}>{num} {num === 1 ? 'Child' : 'Children'}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="infants">Infants (0-23 months)</Label>
                <Select 
                  value={formData.travelers.infants.toString()} 
                  onValueChange={(value) => updateFormData(['travelers', 'infants'], parseInt(value))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[0, 1, 2, 3, 4].map(num => (
                      <SelectItem key={num} value={num.toString()}>{num} {num === 1 ? 'Infant' : 'Infants'}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label>Budget Range (per person) *</Label>
              <div className="space-y-3">
                <Slider
                  value={[formData.budget.min, formData.budget.max]}
                  onValueChange={(value) => {
                    updateFormData(['budget', 'min'], value[0])
                    updateFormData(['budget', 'max'], value[1])
                  }}
                  max={10000}
                  min={500}
                  step={100}
                  className="w-full"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>₹{formData.budget.min.toLocaleString()}</span>
                  <span>₹{formData.budget.max.toLocaleString()}</span>
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="currency">Preferred Currency</Label>
              <Select 
                value={formData.budget.currency} 
                onValueChange={(value) => updateFormData(['budget', 'currency'], value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD - US Dollar</SelectItem>
                  <SelectItem value="EUR">EUR - Euro</SelectItem>
                  <SelectItem value="GBP">GBP - British Pound</SelectItem>
                  <SelectItem value="CAD">CAD - Canadian Dollar</SelectItem>
                  <SelectItem value="AUD">AUD - Australian Dollar</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Accommodation & Transportation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plane className="h-5 w-5" />
              Accommodation & Transportation
            </CardTitle>
            <CardDescription>
              Your preferences for where to stay and how to get around
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="accommodation">Accommodation Preference</Label>
              <Select 
                value={formData.accommodation} 
                onValueChange={(value) => updateFormData(['accommodation'], value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select accommodation type" />
                </SelectTrigger>
                <SelectContent>
                  {accommodationTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="transportation">Transportation Preference</Label>
              <Select 
                value={formData.transportation} 
                onValueChange={(value) => updateFormData(['transportation'], value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select transportation type" />
                </SelectTrigger>
                <SelectContent>
                  {transportationTypes.map(type => (
                    <SelectItem key={type} value={type}>{type}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        {/* Activities & Preferences */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera className="h-5 w-5" />
              Activities & Preferences
            </CardTitle>
            <CardDescription>
              What would you like to do and how do you prefer to travel?
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label>Activities of Interest</Label>
              <p className="text-sm text-muted-foreground mb-3">Select all that apply</p>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {activityOptions.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-2">
                    <Checkbox
                      id={activity.id}
                      checked={formData.activities.includes(activity.id)}
                      onCheckedChange={(checked) => handleActivityChange(activity.id, checked as boolean)}
                    />
                    <label htmlFor={activity.id} className="flex items-center gap-2 text-sm cursor-pointer">
                      <activity.icon className="h-4 w-4" />
                      {activity.label}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="pace">Travel Pace</Label>
                <Select 
                  value={formData.preferences.pace} 
                  onValueChange={(value) => updateFormData(['preferences', 'pace'], value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select travel pace" />
                  </SelectTrigger>
                  <SelectContent>
                    {paceOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="style">Travel Style</Label>
                <Select 
                  value={formData.preferences.style} 
                  onValueChange={(value) => updateFormData(['preferences', 'style'], value)}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select travel style" />
                  </SelectTrigger>
                  <SelectContent>
                    {styleOptions.map(option => (
                      <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <Label htmlFor="mealPreference">Meal Preference</Label>
              <Select 
                value={formData.preferences.mealPreference} 
                onValueChange={(value) => updateFormData(['preferences', 'mealPreference'], value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select meal preference" />
                </SelectTrigger>
                <SelectContent>
                  {mealOptions.map(option => (
                    <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label htmlFor="accessibility">Accessibility Requirements</Label>
              <Textarea
                id="accessibility"
                placeholder="Please describe any accessibility requirements or special needs..."
                value={formData.preferences.accessibility}
                onChange={(e) => updateFormData(['preferences', 'accessibility'], e.target.value)}
                rows={2}
              />
            </div>
          </CardContent>
        </Card>

        {/* Special Requests */}
        <Card>
          <CardHeader>
            <CardTitle>Special Requests & Additional Information</CardTitle>
            <CardDescription>
              Any other details that will help us create your perfect trip
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div>
              <Label htmlFor="specialRequests">Special Requests</Label>
              <Textarea
                id="specialRequests"
                placeholder="Tell us about any special occasions, specific interests, dietary restrictions, or anything else that will help us customize your trip..."
                value={formData.specialRequests}
                onChange={(e) => updateFormData(['specialRequests'], e.target.value)}
                rows={4}
              />
            </div>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
            <CardDescription>
              How can we reach you with your custom itinerary?
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.contactInfo.name}
                  onChange={(e) => updateFormData(['contactInfo', 'name'], e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.contactInfo.email}
                  onChange={(e) => updateFormData(['contactInfo', 'email'], e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.contactInfo.phone}
                  onChange={(e) => updateFormData(['contactInfo', 'phone'], e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="country">Country</Label>
                <Input
                  id="country"
                  value={formData.contactInfo.country}
                  onChange={(e) => updateFormData(['contactInfo', 'country'], e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Submit Button */}
        <div className="text-center">
          <Button type="submit" size="lg" disabled={isSubmitting} className="px-8">
            {isSubmitting ? (
              <>
                <Clock className="mr-2 h-4 w-4 animate-spin" />
                Submitting...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                Submit Custom Trip Request
              </>
            )}
          </Button>
          <p className="text-sm text-muted-foreground mt-2">
            We'll get back to you within 24-48 hours with a personalized itinerary
          </p>
        </div>
      </form>
    </div>
  )
}