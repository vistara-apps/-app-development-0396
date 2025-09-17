import React from 'react'
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

interface DataChartProps {
  type: 'line' | 'bar'
}

const lineData = [
  { month: 'Jul', actual: 7200, predicted: 7400, market: 7100 },
  { month: 'Aug', actual: 7850, predicted: 7900, market: 7600 },
  { month: 'Sep', actual: 7650, predicted: 7800, market: 7500 },
  { month: 'Oct', actual: 8200, predicted: 8300, market: 7900 },
  { month: 'Nov', actual: 8450, predicted: 8500, market: 8100 },
  { month: 'Dec', actual: 8750, predicted: 8800, market: 8300 },
]

const barData = [
  { property: 'Main St', occupancy: 100, target: 95 },
  { property: 'Park Ave', occupancy: 100, target: 95 },
  { property: 'Broadway', occupancy: 0, target: 95 },
  { property: 'Oak St', occupancy: 100, target: 95 },
  { property: 'Pine Ave', occupancy: 100, target: 95 },
]

export default function DataChart({ type }: DataChartProps) {
  if (type === 'line') {
    return (
      <div className="w-full h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={lineData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis 
              dataKey="month" 
              stroke="#64748b"
              fontSize={12}
            />
            <YAxis 
              stroke="#64748b"
              fontSize={12}
              tickFormatter={(value) => `$${value}`}
            />
            <Tooltip 
              contentStyle={{
                backgroundColor: 'white',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
                fontSize: '12px'
              }}
              formatter={(value: number, name: string) => [
                `$${value}`, 
                name === 'actual' ? 'Actual Revenue' : 
                name === 'predicted' ? 'AI Prediction' : 'Market Average'
              ]}
            />
            <Line 
              type="monotone" 
              dataKey="actual" 
              stroke="hsl(210, 70%, 50%)" 
              strokeWidth={3}
              dot={{ fill: 'hsl(210, 70%, 50%)', strokeWidth: 2, r: 4 }}
            />
            <Line 
              type="monotone" 
              dataKey="predicted" 
              stroke="hsl(160, 70%, 45%)" 
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={{ fill: 'hsl(160, 70%, 45%)', strokeWidth: 2, r: 3 }}
            />
            <Line 
              type="monotone" 
              dataKey="market" 
              stroke="hsl(220, 15%, 60%)" 
              strokeWidth={2}
              dot={{ fill: 'hsl(220, 15%, 60%)', strokeWidth: 2, r: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    )
  }

  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={barData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis 
            dataKey="property" 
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
            formatter={(value: number, name: string) => [
              `${value}%`, 
              name === 'occupancy' ? 'Current Occupancy' : 'Target'
            ]}
          />
          <Bar 
            dataKey="occupancy" 
            fill="hsl(160, 70%, 45%)" 
            radius={[4, 4, 0, 0]}
          />
          <Bar 
            dataKey="target" 
            fill="hsl(210, 70%, 50%)" 
            radius={[4, 4, 0, 0]}
            opacity={0.3}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}