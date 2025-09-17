import React from 'react'
import { ExternalLink, MapPin, Calendar } from 'lucide-react'

interface Competitor {
  competitorListingId: string
  address: string
  price: number
  listingUrl: string
  lastScraped: string
  distance: number
  bedrooms: number
  bathrooms: number
  sqft: number
  amenities: string[]
  platform: string
}

interface CompetitorTableProps {
  competitors: Competitor[]
}

export default function CompetitorTable({ competitors }: CompetitorTableProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  if (competitors.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No competitors found matching your criteria.</p>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-border">
        <thead>
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Property
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Price
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Details
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Amenities
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Platform
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {competitors.map((competitor) => (
            <tr key={competitor.competitorListingId} className="hover:bg-muted/50">
              <td className="px-6 py-4">
                <div>
                  <div className="text-sm font-medium text-foreground">
                    {competitor.address}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground mt-1">
                    <MapPin className="w-3 h-3 mr-1" />
                    {competitor.distance} miles away
                  </div>
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="text-lg font-semibold text-foreground">
                  ${competitor.price.toLocaleString()}
                </div>
                <div className="text-sm text-muted-foreground">
                  per month
                </div>
              </td>
              <td className="px-6 py-4 text-sm text-foreground">
                <div>{competitor.bedrooms} bed, {competitor.bathrooms} bath</div>
                <div className="text-muted-foreground">{competitor.sqft} sq ft</div>
              </td>
              <td className="px-6 py-4">
                <div className="flex flex-wrap gap-1">
                  {competitor.amenities.slice(0, 3).map((amenity, index) => (
                    <span
                      key={index}
                      className="inline-flex px-2 py-1 text-xs font-medium bg-accent/20 text-accent rounded-full"
                    >
                      {amenity}
                    </span>
                  ))}
                  {competitor.amenities.length > 3 && (
                    <span className="inline-flex px-2 py-1 text-xs font-medium bg-muted text-muted-foreground rounded-full">
                      +{competitor.amenities.length - 3} more
                    </span>
                  )}
                </div>
              </td>
              <td className="px-6 py-4">
                <div className="text-sm text-foreground font-medium">
                  {competitor.platform}
                </div>
                <div className="flex items-center text-xs text-muted-foreground mt-1">
                  <Calendar className="w-3 h-3 mr-1" />
                  Updated {formatDate(competitor.lastScraped)}
                </div>
              </td>
              <td className="px-6 py-4">
                <a
                  href={competitor.listingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}