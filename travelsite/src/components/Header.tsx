'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Menu, Plane, Search, User, Heart } from 'lucide-react'
import { useStateContext } from '@/contexts/StateContext'
import StateSelector from './StateSelector'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { selectedState, setSelectedState } = useStateContext()

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'All Packages', href: '/packages' },
    { name: 'Family Packages', href: '/packages/category/family' },
    { name: 'Honeymoon Packages', href: '/packages/category/honeymoon' },
    { name: 'Group Packages', href: '/packages/category/group' },
    { name: 'Weekend Packages', href: '/packages/category/weekend' },
    { name: 'Sightseeing', href: '/sightseeing' },
    { name: 'Hotels', href: '/hotels' },
    { name: 'Contact', href: '/contact' },
  ]

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Plane className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">todotravel.in</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <nav className="flex items-center space-x-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-sm font-medium transition-colors hover:text-primary"
                >
                  {item.name}
                </Link>
              ))}
            </nav>
            
            {/* Desktop State Selector - Compact */}
            <div className="flex items-center space-x-2">
              <span className="text-sm text-muted-foreground">State:</span>
              <StateSelector 
                selectedState={selectedState}
                onStateChange={setSelectedState}
                compact={true}
              />
            </div>
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="icon">
              <Search className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <Heart className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="h-4 w-4" />
            </Button>
            <Button asChild>
              <Link href="/custom-trip">Custom Trip</Link>
            </Button>
          </div>

          {/* Mobile Menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-4 w-4" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-8">
                <Link
                  href="/"
                  className="flex items-center space-x-2"
                  onClick={() => setIsOpen(false)}
                >
                  <Plane className="h-6 w-6 text-primary" />
                  <span className="text-xl font-bold text-primary">todotravel.in</span>
                </Link>
                
                {/* Mobile State Selector */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">Select State:</label>
                  <StateSelector 
                    selectedState={selectedState}
                    onStateChange={setSelectedState}
                  />
                </div>
                
                <nav className="flex flex-col space-y-4">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      className="text-sm font-medium transition-colors hover:text-primary py-2"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>

                <div className="flex flex-col space-y-2 pt-4 border-t">
                  <Button variant="outline" className="justify-start">
                    <Search className="h-4 w-4 mr-2" />
                    Search
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <Heart className="h-4 w-4 mr-2" />
                    Wishlist
                  </Button>
                  <Button variant="outline" className="justify-start">
                    <User className="h-4 w-4 mr-2" />
                    Account
                  </Button>
                  <Button asChild>
                    <Link href="/custom-trip" onClick={() => setIsOpen(false)}>
                      Custom Trip
                    </Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}