import React, { useEffect, useRef } from 'react'
import Chart from 'chart.js/auto'

function AdminDashboard() {
  const chartRef = useRef(null)

  useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.getContext('2d')
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
          datasets: [{
            label: 'Bookings',
            data: [12, 19, 3, 5, 2],
            backgroundColor: 'rgba(255, 165, 0, 0.6)'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false
        }
      })
    }
  }, [])

  return (
    <main className="min-h-screen p-8 max-w-4xl mx-auto">
      <h1 className="text-4xl font-orbitron mb-6 text-orange-600">Admin Dashboard</h1>
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-gray-800 p-4 rounded">
          <h2 className="text-xl mb-2">Total Bookings</h2>
          <p className="text-3xl">150</p>
        </div>
        <div className="bg-gray-800 p-4 rounded">
          <h2 className="text-xl mb-2">Active Drivers</h2>
          <p className="text-3xl">25</p>
        </div>
        <div className="bg-gray-800 p-4 rounded">
          <h2 className="text-xl mb-2">Revenue</h2>
          <p className="text-3xl">₹1,50,000</p>
        </div>
        <div className="bg-gray-800 p-4 rounded">
          <h2 className="text-xl mb-2">Customer Satisfaction</h2>
          <p className="text-3xl">98%</p>
        </div>
      </div>
      <div className="mt-8 bg-gray-800 p-4 rounded">
        <h2 className="text-xl mb-4">Booking Trends</h2>
        <canvas ref={chartRef} width="400" height="200"></canvas>
      </div>
    </main>
  )
}

export default AdminDashboard
