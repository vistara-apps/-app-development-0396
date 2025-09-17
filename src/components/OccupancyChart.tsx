import React from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { month: 'Jan', occupancy: 88, target: 90 },
  { month: 'Feb', occupancy: 92, target: 90 },
  { month: 'Mar', occupancy: 89, target: 90 },
  { month: 'Apr', occupancy: 95, target: 90 },
  { month: 'May', occupancy: 94, target: 90 },
  { month: 'Jun', occupancy: 96, target: 90 },
]

export default function OccupancyChart() {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis 
            dataKey="month" 
            stroke="#64748b"
            fontSize={12}
          />
          <YAxis 
            stroke="#64748b"
            fontSize={12}
            tickFormatter={(value) => `${value}%`}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              fontSize: '12px'
            }}
            formatter={(value: number) => [`${value}%`, '']}
          />
          <Bar 
            dataKey="occupancy" 
            fill="hsl(160, 70%, 45%)" 
            radius={[4, 4, 0, 0]}
            name="Occupancy Rate"
          />
          <Bar 
            dataKey="target" 
            fill="hsl(210, 70%, 50%)" 
            radius={[4, 4, 0, 0]}
            opacity={0.3}
            name="Target"
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}