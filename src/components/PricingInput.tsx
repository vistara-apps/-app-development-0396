import React, { useState } from 'react'
import { X, DollarSign, TrendingUp, Calendar, Users } from 'lucide-react'

interface Property {
  propertyId: string
  address: string
  currentRent: number
  recommendedRent: number
  listingStatus: string
  type: string
}

interface PricingInputProps {
  property: Property
  onClose: () => void
}

export default function PricingInput({ property, onClose }: PricingInputProps) {
  const [newPrice, setNewPrice] = useState(property.currentRent)
  const [effectiveDate, setEffectiveDate] = useState(new Date().toISOString().split('T')[0])

  const priceDiff = property.recommendedRent - property.currentRent
  const potentialIncrease = (newPrice - property.currentRent) * 12

  const handleApplyRecommendation = () => {
    setNewPrice(property.recommendedRent)
  }

  const handleSave = () => {
    // Here you would typically call an API to update the price
    console.log('Updating price for property', property.propertyId, 'to', newPrice)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between p-6 border-b">
          <h3 className="text-lg font-semibold text-foreground">Update Pricing</h3>
          <button onClick={onClose} className="p-1 hover:bg-muted rounded">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Property Info */}
          <div>
            <h4 className="font-medium text-foreground mb-2">{property.address}</h4>
            <p className="text-sm text-muted-foreground">{property.type}</p>
          </div>

          {/* Current vs Recommended */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-muted/50 p-4 rounded-lg">
              <div className="flex items-center text-sm text-muted-foreground mb-1">
                <DollarSign className="w-4 h-4 mr-1" />
                Current Rent
              </div>
              <div className="text-xl font-semibold text-foreground">
                ${property.currentRent.toLocaleString()}
              </div>
            </div>
            <div className="bg-accent/10 p-4 rounded-lg">
              <div className="flex items-center text-sm text-muted-foreground mb-1">
                <TrendingUp className="w-4 h-4 mr-1" />
                AI Recommended
              </div>
              <div className="text-xl font-semibold text-accent">
                ${property.recommendedRent.toLocaleString()}
              </div>
              {priceDiff !== 0 && (
                <div className={`text-sm font-medium ${priceDiff > 0 ? 'text-accent' : 'text-orange-500'}`}>
                  {priceDiff > 0 ? '+' : ''}${Math.abs(priceDiff)}/mo
                </div>
              )}
            </div>
          </div>

          {/* AI Recommendation Button */}
          {priceDiff > 0 && (
            <button
              onClick={handleApplyRecommendation}
              className="w-full btn btn-secondary btn-md"
            >
              Apply AI Recommendation (+${priceDiff}/mo)
            </button>
          )}

          {/* Custom Price Input */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              New Monthly Rent
            </label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="number"
                value={newPrice}
                onChange={(e) => setNewPrice(Number(e.target.value))}
                className="input pl-10"
                placeholder="Enter new rent amount"
              />
            </div>
          </div>

          {/* Effective Date */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Effective Date
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="date"
                value={effectiveDate}
                onChange={(e) => setEffectiveDate(e.target.value)}
                className="input pl-10"
              />
            </div>
          </div>

          {/* Impact Analysis */}
          <div className="bg-primary/5 p-4 rounded-lg">
            <h5 className="font-medium text-foreground mb-2 flex items-center">
              <Users className="w-4 h-4 mr-2" />
              Impact Analysis
            </h5>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Monthly Change:</span>
                <span className={`font-medium ${newPrice > property.currentRent ? 'text-accent' : newPrice < property.currentRent ? 'text-orange-500' : 'text-foreground'}`}>
                  {newPrice > property.currentRent ? '+' : ''}${newPrice - property.currentRent}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Annual Impact:</span>
                <span className={`font-medium ${potentialIncrease > 0 ? 'text-accent' : potentialIncrease < 0 ? 'text-orange-500' : 'text-foreground'}`}>
                  {potentialIncrease > 0 ? '+' : ''}${Math.abs(potentialIncrease).toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Market Position:</span>
                <span className="text-foreground font-medium">
                  {newPrice > property.recommendedRent ? 'Above Market' : 
                   newPrice < property.recommendedRent ? 'Below Market' : 'Market Rate'}
                </span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex space-x-3">
            <button onClick={onClose} className="flex-1 btn btn-secondary btn-md">
              Cancel
            </button>
            <button onClick={handleSave} className="flex-1 btn btn-primary btn-md">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}