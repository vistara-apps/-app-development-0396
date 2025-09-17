import React from 'react'
import { DollarSign, TrendingUp, Users, Building2, MapPin, AlertCircle } from 'lucide-react'
import PropertyMap from '../components/PropertyMap'
import RevenueChart from '../components/RevenueChart'
import OccupancyChart from '../components/OccupancyChart'
import FeatureCard from '../components/FeatureCard'

// Mock data
const stats = [
  {
    name: 'Total Revenue',
    value: '$8,450',
    change: '+12.5%',
    changeType: 'increase' as const,
    icon: DollarSign,
  },
  {
    name: 'Occupancy Rate',
    value: '94.2%',
    change: '+2.1%',
    changeType: 'increase' as const,
    icon: TrendingUp,
  },
  {
    name: 'Active Tenants',
    value: '23',
    change: '+3',
    changeType: 'increase' as const,
    icon: Users,
  },
  {
    name: 'Properties',
    value: '5',
    change: '0',
    changeType: 'neutral' as const,
    icon: Building2,
  },
]

const recentActivities = [
  {
    id: 1,
    type: 'price_update',
    message: 'AI recommended price increase for 123 Main St',
    time: '2 hours ago',
    action: 'Increase to $2,850/month',
  },
  {
    id: 2,
    type: 'competitor',
    message: 'New competitor listing detected nearby',
    time: '4 hours ago',
    action: 'Review pricing strategy',
  },
  {
    id: 3,
    type: 'tenant',
    message: 'High renewal probability for Tenant #12',
    time: '1 day ago',
    action: '98% likely to renew',
  },
]

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          Welcome back! Here's what's happening with your properties.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <FeatureCard key={stat.name} variant="default">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <stat.icon className="w-8 h-8 text-primary" />
              </div>
              <div className="ml-4 flex-1">
                <p className="text-sm font-medium text-muted-foreground">
                  {stat.name}
                </p>
                <div className="flex items-baseline">
                  <p className="text-2xl font-semibold text-foreground">
                    {stat.value}
                  </p>
                  <p className={`ml-2 text-sm font-medium ${
                    stat.changeType === 'increase' ? 'text-accent' :
                    stat.changeType === 'decrease' ? 'text-destructive' :
                    'text-muted-foreground'
                  }`}>
                    {stat.change}
                  </p>
                </div>
              </div>
            </div>
          </FeatureCard>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Property Map */}
        <div className="lg:col-span-2">
          <FeatureCard variant="default">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Property Overview</h3>
              <div className="flex items-center text-sm text-muted-foreground">
                <MapPin className="w-4 h-4 mr-1" />
                5 Properties
              </div>
            </div>
            <PropertyMap />
          </FeatureCard>
        </div>

        {/* Recent Activities */}
        <div>
          <FeatureCard variant="default">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Recent Activities</h3>
              <AlertCircle className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="space-y-4">
              {recentActivities.map((activity) => (
                <div key={activity.id} className="border-b border-border pb-4 last:border-b-0">
                  <p className="text-sm text-foreground font-medium">
                    {activity.message}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {activity.time}
                  </p>
                  <div className="mt-2">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-accent/20 text-accent">
                      {activity.action}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </FeatureCard>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FeatureCard variant="default">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-foreground">Revenue Trends</h3>
            <p className="text-sm text-muted-foreground">Monthly revenue over the last 6 months</p>
          </div>
          <RevenueChart />
        </FeatureCard>

        <FeatureCard variant="default">
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-foreground">Occupancy Rates</h3>
            <p className="text-sm text-muted-foreground">Property occupancy by month</p>
          </div>
          <OccupancyChart />
        </FeatureCard>
      </div>
    </div>
  )
}