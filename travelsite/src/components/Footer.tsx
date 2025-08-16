import Link from 'next/link'
import { Plane, Mail, Phone, MapPin, Facebook, Twitter, Instagram, Youtube } from 'lucide-react'

export default function Footer() {
  const footerLinks = {
    QuickLinks: [
      { name: 'Home', href: '/' },
      { name: 'All Packages', href: '/packages' },
      { name: 'Family Packages', href: '/packages/family' },
      { name: 'Honeymoon Packages', href: '/packages/honeymoon' },
      { name: 'Group Packages', href: '/packages/group' },
      { name: 'Weekend Packages', href: '/packages/weekend' },
    ],
    PopularDestinations: [
      { name: 'Tawang, Arunachal Pradesh', href: '/destination/tawang' },
      { name: 'Kaziranga, Assam', href: '/destination/kaziranga' },
      { name: 'Shillong, Meghalaya', href: '/destination/shillong' },
      { name: 'Gangtok, Sikkim', href: '/destination/gangtok' },
      { name: 'Kohima, Nagaland', href: '/destination/kohima' },
      { name: 'Imphal, Manipur', href: '/destination/imphal' },
    ],
    Services: [
      { name: 'Custom Trip Planning', href: '/custom-trip' },
      { name: 'Hotel Booking', href: '/hotels' },
      { name: 'Sightseeing Tours', href: '/sightseeing' },
      { name: 'Travel Insurance', href: '/insurance' },
      { name: 'Visa Assistance', href: '/visa' },
      { name: 'Airport Transfer', href: '/transfer' },
    ],
    Support: [
      { name: 'Contact Us', href: '/contact' },
      { name: 'About Us', href: '/about' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Terms & Conditions', href: '/terms' },
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Cancellation Policy', href: '/cancellation' },
    ],
  }

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Youtube, href: '#', label: 'YouTube' },
  ]

  return (
    <footer className="bg-muted/50 border-t">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Plane className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold text-primary">todotravel.in</span>
            </div>
            <p className="text-muted-foreground mb-6 max-w-md">
              Your trusted travel partner for discovering the enchanting Northeast India. Experience the diverse cultures, pristine landscapes, and unique traditions of the Eight Sister States with our carefully crafted travel packages.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span className="text-sm">+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span className="text-sm">info@todotravel.in</span>
              </div>
              <div className="flex items-center space-x-2 text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span className="text-sm">123 Travel Street, Adventure City, AC 12345</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4 mt-6">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm mb-4 md:mb-0">
            © 2024 todotravel.in. All rights reserved.
          </p>
          <div className="flex items-center space-x-4 text-sm text-muted-foreground">
            <span>Secure Payment</span>
            <span>•</span>
            <span>Best Price Guarantee</span>
            <span>•</span>
            <span>24/7 Support</span>
          </div>
        </div>
      </div>
    </footer>
  )
}