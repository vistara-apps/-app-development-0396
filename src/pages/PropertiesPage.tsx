import React, { useState } from 'react'
import { Building2, Plus, MapPin, DollarSign, TrendingUp, Edit, Eye } from 'lucide-react'
import FeatureCard from '../components/FeatureCard'
import PricingInput from '../components/PricingInput'

// Mock property data
const properties = [
  {
    propertyId: '1',
    address: '123 Main Street, New York, NY 10001',
    currentRent: 2800,
    recommendedRent: 2950,
    listingStatus: 'occupied',
    occupancyRate: 100,
    lastUpdated: '2024-01-15',
    tenantName: 'John Smith',
    leaseEnd: '2024-06-30',
    type: 'Apartment'
  },
  {
    propertyId: '2',
    address: '456 Park Avenue, New York, NY 10016',
    currentRent: 3200,
    recommendedRent: 3150,
    listingStatus: 'occupied',
    occupancyRate: 100,
    lastUpdated: '2024-01-10',
    tenantName: 'Sarah Johnson',
    leaseEnd: '2024-08-15',
    type: 'Condo'
  },
  {
    propertyId: '3',
    address: '789 Broadway, New York, NY 10003',
    currentRent: 2950,
    recommendedRent: 3100,
    listingStatus: 'vacant',
    occupancyRate: 0,
    lastUpdated: '2024-01-20',
    tenantName: null,
    leaseEnd: null,
    type: 'Apartment'
  },
  {
    propertyId: '4',
    address: '321 Oak Street, Brooklyn, NY 11201',
    currentRent: 2650,
    recommendedRent: 2750,
    listingStatus: 'occupied',
    occupancyRate: 100,
    lastUpdated: '2024-01-12',
    tenantName: 'Mike Wilson',
    leaseEnd: '2024-09-30',
    type: 'House'
  },
  {
    propertyId: '5',
    address: '654 Pine Avenue, Queens, NY 11375',
    currentRent: 2400,
    recommendedRent: 2450,
    listingStatus: 'occupied',
    occupancyRate: 100,
    lastUpdated: '2024-01-08',
    tenantName: 'Lisa Brown',
    leaseEnd: '2024-07-15',
    type: 'Apartment'
  }
]

export default function PropertiesPage() {
  const [selectedProperty, setSelectedProperty] = useState<string | null>(null)
  const [showPricingModal, setShowPricingModal] = useState(false)

  const totalProperties = properties.length
  const occupiedProperties = properties.filter(p => p.listingStatus === 'occupied').length
  const avgOccupancy = Math.round((occupiedProperties / totalProperties) * 100)
  const totalRevenue = properties.reduce((sum, p) => sum + (p.listingStatus === 'occupied' ? p.currentRent : 0), 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Properties</h1>
          <p className="mt-2 text-muted-foreground">
            Manage your rental properties and optimize pricing
          </p>
        </div>
        <button className="btn btn-primary btn-md mt-4 sm:mt-0">
          <Plus className="w-4 h-4 mr-2" />
          Add Property
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <FeatureCard variant="default">
          <div className="flex items-center">
            <Building2 className="w-8 h-8 text-primary" />
            <div className="ml-4">
              <p className="text-sm text-muted-foreground">Total Properties</p>
              <p className="text-2xl font-semibold">{totalProperties}</p>
            </div>
          </div>
        </FeatureCard>

        <FeatureCard variant="default">
          <div className="flex items-center">
            <TrendingUp className="w-8 h-8 text-accent" />
            <div className="ml-4">
              <p className="text-sm text-muted-foreground">Occupancy Rate</p>
              <p className="text-2xl font-semibold">{avgOccupancy}%</p>
            </div>
          </div>
        </FeatureCard>

        <FeatureCard variant="default">
          <div className="flex items-center">
            <DollarSign className="w-8 h-8 text-primary" />
            <div className="ml-4">
              <p className="text-sm text-muted-foreground">Monthly Revenue</p>
              <p className="text-2xl font-semibold">${totalRevenue.toLocaleString()}</p>
            </div>
          </div>
        </FeatureCard>

        <FeatureCard variant="default">
          <div className="flex items-center">
            <Building2 className="w-8 h-8 text-orange-500" />
            <div className="ml-4">
              <p className="text-sm text-muted-foreground">Vacant Units</p>
              <p className="text-2xl font-semibold">{totalProperties - occupiedProperties}</p>
            </div>
          </div>
        </FeatureCard>
      </div>

      {/* Properties Table */}
      <FeatureCard variant="default">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border">
            <thead>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Property
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Current Rent
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  AI Recommended
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Tenant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {properties.map((property) => {
                const priceDiff = property.recommendedRent - property.currentRent
                const priceChange = ((priceDiff / property.currentRent) * 100).toFixed(1)
                
                return (
                  <tr key={property.propertyId} className="hover:bg-muted/50">
                    <td className="px-6 py-4">
                      <div className="flex items-start">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                            <Building2 className="w-5 h-5 text-primary" />
                          </div>
                        </div>
                        <div className="ml-4">
                          <div className="text-sm font-medium text-foreground">
                            {property.address}
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {property.type}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">
                      ${property.currentRent.toLocaleString()}/mo
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center">
                        <span className="text-sm text-foreground">
                          ${property.recommendedRent.toLocaleString()}/mo
                        </span>
                        {priceDiff !== 0 && (
                          <span className={`ml-2 text-xs font-medium ${
                            priceDiff > 0 ? 'text-accent' : 'text-orange-500'
                          }`}>
                            ({priceDiff > 0 ? '+' : ''}{priceChange}%)
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                        property.listingStatus === 'occupied'
                          ? 'bg-accent/20 text-accent'
                          : 'bg-orange-100 text-orange-800'
                      }`}>
                        {property.listingStatus === 'occupied' ? 'Occupied' : 'Vacant'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-foreground">
                      {property.tenantName ? (
                        <div>
                          <div>{property.tenantName}</div>
                          <div className="text-xs text-muted-foreground">
                            Lease ends: {property.leaseEnd}
                          </div>
                        </div>
                      ) : (
                        <span className="text-muted-foreground">No tenant</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        <button 
                          className="btn btn-ghost btn-sm"
                          onClick={() => setSelectedProperty(property.propertyId)}
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          className="btn btn-ghost btn-sm"
                          onClick={() => {
                            setSelectedProperty(property.propertyId)
                            setShowPricingModal(true)
                          }}
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </FeatureCard>

      {/* Pricing Modal */}
      {showPricingModal && selectedProperty && (
        <PricingInput
          property={properties.find(p => p.propertyId === selectedProperty)!}
          onClose={() => {
            setShowPricingModal(false)
            setSelectedProperty(null)
          }}
        />
      )}
    </div>
  )
}