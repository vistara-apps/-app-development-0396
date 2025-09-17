import React, { useState } from 'react'
import { Search, MapPin, DollarSign, Calendar, ExternalLink, Filter } from 'lucide-react'
import FeatureCard from '../components/FeatureCard'
import CompetitorTable from '../components/CompetitorTable'

// Mock competitor data
const competitors = [
  {
    competitorListingId: '1',
    address: '125 Main Street, New York, NY 10001',
    price: 2750,
    listingUrl: 'https://example.com/listing1',
    lastScraped: '2024-01-20',
    distance: 0.1,
    bedrooms: 2,
    bathrooms: 1,
    sqft: 850,
    amenities: ['Gym', 'Parking', 'Laundry'],
    platform: 'RentSpree'
  },
  {
    competitorListingId: '2',
    address: '130 Main Street, New York, NY 10001',
    price: 2900,
    listingUrl: 'https://example.com/listing2',
    lastScraped: '2024-01-19',
    distance: 0.2,
    bedrooms: 2,
    bathrooms: 1.5,
    sqft: 900,
    amenities: ['Gym', 'Doorman', 'Roof Deck'],
    platform: 'StreetEasy'
  },
  {
    competitorListingId: '3',
    address: '456 Park Avenue, New York, NY 10016',
    price: 3400,
    listingUrl: 'https://example.com/listing3',
    lastScraped: '2024-01-20',
    distance: 0.8,
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1000,
    amenities: ['Concierge', 'Parking', 'Pool'],
    platform: 'Zillow'
  },
  {
    competitorListingId: '4',
    address: '789 Broadway, New York, NY 10003',
    price: 3150,
    listingUrl: 'https://example.com/listing4',
    lastScraped: '2024-01-18',
    distance: 1.2,
    bedrooms: 2,
    bathrooms: 1,
    sqft: 950,
    amenities: ['Gym', 'Laundry', 'Bike Storage'],
    platform: 'Apartments.com'
  },
  {
    competitorListingId: '5',
    address: '321 Oak Street, Brooklyn, NY 11201',
    price: 2600,
    listingUrl: 'https://example.com/listing5',
    lastScraped: '2024-01-19',
    distance: 2.1,
    bedrooms: 2,
    bathrooms: 1,
    sqft: 800,
    amenities: ['Parking', 'Garden', 'Pet Friendly'],
    platform: 'RentBerry'
  }
]

export default function CompetitorsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [priceRange, setPriceRange] = useState({ min: '', max: '' })
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([])
  const [showFilters, setShowFilters] = useState(false)

  // Get unique amenities for filter
  const allAmenities = Array.from(new Set(competitors.flatMap(c => c.amenities)))

  // Filter competitors based on search criteria
  const filteredCompetitors = competitors.filter(competitor => {
    const matchesSearch = competitor.address.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPrice = (!priceRange.min || competitor.price >= Number(priceRange.min)) &&
                        (!priceRange.max || competitor.price <= Number(priceRange.max))
    const matchesAmenities = selectedAmenities.length === 0 ||
                           selectedAmenities.some(amenity => competitor.amenities.includes(amenity))
    
    return matchesSearch && matchesPrice && matchesAmenities
  })

  // Calculate market insights
  const avgPrice = Math.round(filteredCompetitors.reduce((sum, c) => sum + c.price, 0) / filteredCompetitors.length)
  const minPrice = Math.min(...filteredCompetitors.map(c => c.price))
  const maxPrice = Math.max(...filteredCompetitors.map(c => c.price))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Competitor Analysis</h1>
        <p className="mt-2 text-muted-foreground">
          Monitor competitor pricing and amenities in your market area
        </p>
      </div>

      {/* Market Insights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <FeatureCard variant="default">
          <div className="flex items-center">
            <DollarSign className="w-8 h-8 text-primary" />
            <div className="ml-4">
              <p className="text-sm text-muted-foreground">Average Market Rent</p>
              <p className="text-2xl font-semibold">${avgPrice.toLocaleString()}</p>
            </div>
          </div>
        </FeatureCard>

        <FeatureCard variant="default">
          <div className="flex items-center">
            <MapPin className="w-8 h-8 text-accent" />
            <div className="ml-4">
              <p className="text-sm text-muted-foreground">Price Range</p>
              <p className="text-lg font-semibold">${minPrice.toLocaleString()} - ${maxPrice.toLocaleString()}</p>
            </div>
          </div>
        </FeatureCard>

        <FeatureCard variant="default">
          <div className="flex items-center">
            <Calendar className="w-8 h-8 text-primary" />
            <div className="ml-4">
              <p className="text-sm text-muted-foreground">Listings Found</p>
              <p className="text-2xl font-semibold">{filteredCompetitors.length}</p>
            </div>
          </div>
        </FeatureCard>
      </div>

      {/* Search and Filters */}
      <FeatureCard variant="default">
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by address..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10 w-full"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn btn-secondary btn-md"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <div className="border-t pt-4 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Price Range
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                      className="input flex-1"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                      className="input flex-1"
                    />
                  </div>
                </div>

                {/* Amenities */}
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Amenities
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {allAmenities.map(amenity => (
                      <button
                        key={amenity}
                        onClick={() => {
                          setSelectedAmenities(prev =>
                            prev.includes(amenity)
                              ? prev.filter(a => a !== amenity)
                              : [...prev, amenity]
                          )
                        }}
                        className={`px-3 py-1 rounded-full text-sm transition-colors ${
                          selectedAmenities.includes(amenity)
                            ? 'bg-primary text-white'
                            : 'bg-muted text-muted-foreground hover:bg-muted/80'
                        }`}
                      >
                        {amenity}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => {
                    setSearchTerm('')
                    setPriceRange({ min: '', max: '' })
                    setSelectedAmenities([])
                  }}
                  className="btn btn-secondary btn-sm"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          )}
        </div>
      </FeatureCard>

      {/* Competitor Table */}
      <FeatureCard variant="default">
        <CompetitorTable competitors={filteredCompetitors} />
      </FeatureCard>
    </div>
  )
}