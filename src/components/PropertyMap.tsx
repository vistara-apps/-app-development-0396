import React, { useEffect, useRef } from 'react'

// Mock property data
const properties = [
  { id: 1, lat: 40.7589, lng: -73.9851, name: '123 Main St', rent: '$2,800', status: 'occupied' },
  { id: 2, lat: 40.7614, lng: -73.9776, name: '456 Park Ave', rent: '$3,200', status: 'occupied' },
  { id: 3, lat: 40.7505, lng: -73.9934, name: '789 Broadway', rent: '$2,950', status: 'vacant' },
  { id: 4, lat: 40.7749, lng: -73.9442, name: '321 Oak St', rent: '$2,650', status: 'occupied' },
  { id: 5, lat: 40.7282, lng: -73.7949, name: '654 Pine Ave', rent: '$2,400', status: 'occupied' },
]

export default function PropertyMap() {
  const mapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Since we can't use real Leaflet in this environment, we'll create a mock map
    if (mapRef.current) {
      // Clear any existing content
      mapRef.current.innerHTML = ''
      
      // Create a mock map visualization
      const mockMap = document.createElement('div')
      mockMap.className = 'relative w-full h-full bg-gradient-to-br from-blue-50 to-green-50 rounded-lg overflow-hidden'
      
      // Add mock map background
      const mapBg = document.createElement('div')
      mapBg.className = 'absolute inset-0 opacity-20'
      mapBg.style.backgroundImage = `
        radial-gradient(circle at 25% 25%, #3b82f6 2px, transparent 2px),
        radial-gradient(circle at 75% 75%, #10b981 1px, transparent 1px)
      `
      mapBg.style.backgroundSize = '50px 50px'
      mockMap.appendChild(mapBg)
      
      // Add property markers
      properties.forEach((property, index) => {
        const marker = document.createElement('div')
        marker.className = `absolute w-8 h-8 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-xs font-bold text-white cursor-pointer transform transition-transform hover:scale-110 ${
          property.status === 'occupied' ? 'bg-accent' : 'bg-orange-500'
        }`
        
        // Position markers in a grid-like pattern for visual appeal
        const row = Math.floor(index / 3)
        const col = index % 3
        marker.style.left = `${20 + col * 25}%`
        marker.style.top = `${20 + row * 30}%`
        
        marker.textContent = (index + 1).toString()
        marker.title = `${property.name} - ${property.rent} (${property.status})`
        
        mockMap.appendChild(marker)
      })
      
      // Add legend
      const legend = document.createElement('div')
      legend.className = 'absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-lg text-xs'
      legend.innerHTML = `
        <div class="flex items-center space-x-4">
          <div class="flex items-center">
            <div class="w-3 h-3 bg-accent rounded-full mr-2"></div>
            <span>Occupied</span>
          </div>
          <div class="flex items-center">
            <div class="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
            <span>Vacant</span>
          </div>
        </div>
      `
      
      mockMap.appendChild(legend)
      mapRef.current.appendChild(mockMap)
    }
  }, [])

  return (
    <div className="w-full h-80 lg:h-96 rounded-lg overflow-hidden">
      <div ref={mapRef} className="w-full h-full bg-muted" />
    </div>
  )
}