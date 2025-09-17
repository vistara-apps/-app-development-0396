import React, { useState } from 'react'
import { BarChart3, TrendingUp, Users, Calendar, Download } from 'lucide-react'
import FeatureCard from '../components/FeatureCard'
import DataChart from '../components/DataChart'

export default function AnalyticsPage() {
  const [selectedPeriod, setSelectedPeriod] = useState('6months')

  const periods = [
    { value: '3months', label: '3 Months' },
    { value: '6months', label: '6 Months' },
    { value: '1year', label: '1 Year' },
    { value: '2years', label: '2 Years' },
  ]

  const insights = [
    {
      title: 'Peak Demand Season',
      description: 'Summer months (Jun-Aug) show 23% higher inquiry rates',
      icon: TrendingUp,
      color: 'text-accent'
    },
    {
      title: 'Top Requested Feature',
      description: 'In-unit laundry mentioned in 68% of tenant inquiries',
      icon: Users,
      color: 'text-primary'
    },
    {
      title: 'Optimal Pricing Window',
      description: 'Properties priced within 5% of AI recommendation rent 40% faster',
      icon: BarChart3,
      color: 'text-accent'
    },
    {
      title: 'Retention Rate',
      description: 'Properties with responsive maintenance have 15% higher renewal rates',
      icon: Calendar,
      color: 'text-primary'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Analytics</h1>
          <p className="mt-2 text-muted-foreground">
            Deep insights into your rental performance and market trends
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="input"
          >
            {periods.map(period => (
              <option key={period.value} value={period.value}>
                {period.label}
              </option>
            ))}
          </select>
          <button className="btn btn-secondary btn-md">
            <Download className="w-4 h-4 mr-2" />
            Export
          </button>
        </div>
      </div>

      {/* Key Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, index) => (
          <FeatureCard key={index} variant="default">
            <div className="flex items-start">
              <div className={`flex-shrink-0 p-2 rounded-lg bg-muted ${insight.color}`}>
                <insight.icon className="w-5 h-5" />
              </div>
              <div className="ml-4">
                <h4 className="font-medium text-foreground">{insight.title}</h4>
                <p className="text-sm text-muted-foreground mt-1">{insight.description}</p>
              </div>
            </div>
          </FeatureCard>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Analysis */}
        <FeatureCard variant="default">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-foreground">Revenue Analysis</h3>
            <p className="text-sm text-muted-foreground">Monthly revenue trends and projections</p>
          </div>
          <DataChart type="line" />
        </FeatureCard>

        {/* Occupancy Trends */}
        <FeatureCard variant="default">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-foreground">Occupancy Trends</h3>
            <p className="text-sm text-muted-foreground">Monthly occupancy rates by property</p>
          </div>
          <DataChart type="bar" />
        </FeatureCard>
      </div>

      {/* Feature Demand Analysis */}
      <FeatureCard variant="default">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-foreground">Feature Demand Analysis</h3>
          <p className="text-sm text-muted-foreground">Most requested amenities and features from tenant inquiries</p>
        </div>
        
        <div className="space-y-4">
          {[
            { feature: 'In-unit laundry', demand: 68, trend: '+5%' },
            { feature: 'Parking', demand: 62, trend: '+2%' },
            { feature: 'Pet-friendly', demand: 45, trend: '+8%' },
            { feature: 'Gym access', demand: 38, trend: '-1%' },
            { feature: 'Dishwasher', demand: 34, trend: '+3%' },
            { feature: 'Balcony/Patio', demand: 29, trend: '+7%' },
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium text-foreground">{item.feature}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">{item.demand}% of inquiries</span>
                    <span className={`text-sm font-medium ${
                      item.trend.startsWith('+') ? 'text-accent' : 'text-orange-500'
                    }`}>
                      {item.trend}
                    </span>
                  </div>
                </div>
                <div className="w-full bg-border rounded-full h-2">
                  <div
                    className="bg-accent h-2 rounded-full transition-all duration-500"
                    style={{ width: `${item.demand}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </FeatureCard>

      {/* Pricing Optimization Results */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <FeatureCard variant="highlighted">
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">23%</div>
            <div className="text-sm text-muted-foreground">Average revenue increase with AI pricing</div>
          </div>
        </FeatureCard>
        
        <FeatureCard variant="highlighted">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">15 days</div>
            <div className="text-sm text-muted-foreground">Faster occupancy with optimized pricing</div>
          </div>
        </FeatureCard>
        
        <FeatureCard variant="highlighted">
          <div className="text-center">
            <div className="text-3xl font-bold text-accent mb-2">94%</div>
            <div className="text-sm text-muted-foreground">Tenant satisfaction with fair pricing</div>
          </div>
        </FeatureCard>
      </div>
    </div>
  )
}