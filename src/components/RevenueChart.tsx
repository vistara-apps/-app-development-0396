import React from 'react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { month: 'Jan', revenue: 7200, predicted: 7400 },
  { month: 'Feb', revenue: 7850, predicted: 7900 },
  { month: 'Mar', revenue: 7650, predicted: 7800 },
  { month: 'Apr', revenue: 8200, predicted: 8300 },
  { month: 'May', revenue: 8450, predicted: 8500 },
  { month: 'Jun', revenue: 8750, predicted: 8800 },
]

export default function RevenueChart() {
  return (
    <div className="w-full h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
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
            formatter={(value: number) => [`$${value}`, '']}
          />
          <Line 
            type="monotone" 
            dataKey="revenue" 
            stroke="hsl(210, 70%, 50%)" 
            strokeWidth={3}
            dot={{ fill: 'hsl(210, 70%, 50%)', strokeWidth: 2, r: 4 }}
            name="Actual Revenue"
          />
          <Line 
            type="monotone" 
            dataKey="predicted" 
            stroke="hsl(160, 70%, 45%)" 
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ fill: 'hsl(160, 70%, 45%)', strokeWidth: 2, r: 3 }}
            name="AI Prediction"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}