import { useState, useEffect } from 'react'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import './Dashboard.css'

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

const Dashboard = ({ user, setIsAuthenticated }) => {
  const [selectedCrop, setSelectedCrop] = useState('')
  const [cropData, setCropData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [anomalies, setAnomalies] = useState([])

  const crops = [
    { value: 'cotton', label: 'Cotton' },
    { value: 'wheat', label: 'Wheat' },
    { value: 'rice', label: 'Rice' },
    { value: 'corn', label: 'Corn' },
    { value: 'sugarcane', label: 'Sugarcane' },
    { value: 'soybean', label: 'Soybean' }
  ]

  // Sample data with some anomalies for demonstration
  const sampleData = {
    cotton: {
      moisture: [45, 47, 43, 49, 46, 48, 44, 47, 45, 58],
      humidity: [65, 68, 62, 70, 66, 69, 63, 67, 65, 78],
      temperature: [28, 30, 26, 32, 29, 31, 27, 30, 28, 37]
    },
    wheat: {
      moisture: [35, 37, 28, 39, 36, 48, 34, 37, 35, 40],
      humidity: [55, 58, 52, 60, 56, 67, 53, 57, 55, 61],
      temperature: [22, 24, 20, 26, 23, 25, 21, 32, 22, 27]
    },
    rice: {
      moisture: [60, 62, 58, 64, 61, 63, 59, 62, 60, 65],
      humidity: [75, 78, 72, 80, 76, 79, 73, 77, 75, 81],
      temperature: [30, 32, 28, 34, 31, 33, 29, 32, 30, 35]
    },
    corn: {
      moisture: [40, 42, 38, 44, 41, 43, 39, 42, 40, 45],
      humidity: [60, 63, 57, 65, 61, 64, 58, 62, 60, 66],
      temperature: [25, 27, 23, 29, 26, 28, 24, 27, 25, 30]
    },
    sugarcane: {
      moisture: [50, 52, 48, 54, 51, 53, 49, 52, 50, 55],
      humidity: [70, 73, 67, 75, 71, 74, 68, 72, 70, 76],
      temperature: [27, 29, 25, 31, 28, 30, 26, 29, 27, 32]
    },
    soybean: {
      moisture: [38, 40, 36, 42, 39, 41, 37, 40, 38, 43],
      humidity: [58, 61, 55, 63, 59, 62, 56, 60, 58, 64],
      temperature: [24, 26, 22, 28, 25, 27, 23, 26, 24, 29]
    }
  }

  const timeLabels = [
    '00:00', '02:00', '04:00', '06:00', '08:00', 
    '10:00', '12:00', '14:00', '16:00', '18:00'
  ]

  // Anomaly detection function
  const detectAnomalies = (data, metric, thresholds) => {
    const anomalies = []
    const { min, max } = thresholds
    
    data.forEach((value, index) => {
      if (value < min || value > max) {
        anomalies.push({
          metric,
          value,
          time: timeLabels[index],
          severity: value < min * 0.8 || value > max * 1.2 ? 'critical' : 'warning',
          message: value < min 
            ? `${metric} is critically low (${value}${metric === 'temperature' ? '°C' : '%'})`
            : `${metric} is critically high (${value}${metric === 'temperature' ? '°C' : '%'})`
        })
      }
    })
    
    return anomalies
  }

  // Define thresholds for each crop and metric
  const getThresholds = (crop) => {
    const thresholds = {
      cotton: {
        moisture: { min: 40, max: 55 },
        humidity: { min: 60, max: 75 },
        temperature: { min: 25, max: 35 }
      },
      wheat: {
        moisture: { min: 30, max: 45 },
        humidity: { min: 50, max: 65 },
        temperature: { min: 18, max: 30 }
      },
      rice: {
        moisture: { min: 55, max: 70 },
        humidity: { min: 70, max: 85 },
        temperature: { min: 25, max: 38 }
      },
      corn: {
        moisture: { min: 35, max: 50 },
        humidity: { min: 55, max: 70 },
        temperature: { min: 20, max: 32 }
      },
      sugarcane: {
        moisture: { min: 45, max: 60 },
        humidity: { min: 65, max: 80 },
        temperature: { min: 22, max: 35 }
      },
      soybean: {
        moisture: { min: 33, max: 48 },
        humidity: { min: 53, max: 68 },
        temperature: { min: 19, max: 31 }
      }
    }
    return thresholds[crop] || thresholds.cotton
  }

  const fetchCropData = async (crop) => {
    setLoading(true)
    setError('')
    setAnomalies([])
    
    try {
      // TODO: Replace with actual API call
      // const response = await fetch(`/api/crop-data/${crop}`, {
      //   method: 'GET',
      //   headers: {
      //     'Authorization': `Bearer ${localStorage.getItem('token')}`
      //   }
      // })
      // const data = await response.json()
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Use sample data for demonstration
      const data = sampleData[crop] || sampleData.cotton
      setCropData(data)
      
      // Detect anomalies
      const thresholds = getThresholds(crop)
      const detectedAnomalies = [
        ...detectAnomalies(data.moisture, 'Moisture', thresholds.moisture),
        ...detectAnomalies(data.humidity, 'Humidity', thresholds.humidity),
        ...detectAnomalies(data.temperature, 'Temperature', thresholds.temperature)
      ]
      setAnomalies(detectedAnomalies)
    } catch (err) {
      setError('Failed to fetch crop data. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleCropChange = (e) => {
    const crop = e.target.value
    setSelectedCrop(crop)
    if (crop) {
      fetchCropData(crop)
    } else {
      setCropData(null)
      setAnomalies([])
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem('token')
  }

  // Individual chart options for each metric
  const getChartOptions = (metric, color) => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false
      },
      title: {
        display: true,
        text: `${metric} - ${selectedCrop.charAt(0).toUpperCase() + selectedCrop.slice(1)}`,
        font: {
          size: 16,
          weight: 'bold'
        }
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        min: metric === 'Temperature' ? 15 : 0,
        max: metric === 'Temperature' ? 40 : 100,
        title: {
          display: true,
          text: metric === 'Temperature' ? 'Temperature (°C)' : `${metric} (%)`
        }
      },
      x: {
        title: {
          display: true,
          text: 'Time'
        }
      }
    }
  })

  // Get chart data for individual metrics
  const getChartData = (metric, data, color) => ({
    labels: timeLabels,
    datasets: [
      {
        label: metric,
        data: data,
        borderColor: color,
        backgroundColor: color.replace('rgb', 'rgba').replace(')', ', 0.2)'),
        tension: 0.1,
        pointRadius: 4,
        pointHoverRadius: 6
      }
    ]
  })

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>🌱 Crop Health Prediction Dashboard</h1>
          <div className="user-info">
            <span>Welcome, {user?.name || user?.username}</span>
            <button onClick={handleLogout} className="logout-button">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        <div className="crop-selection">
          <h2>Select Crop to Monitor</h2>
          <div className="crop-dropdown">
            <select 
              value={selectedCrop} 
              onChange={handleCropChange}
              disabled={loading}
            >
              <option value="">Choose a crop...</option>
              {crops.map(crop => (
                <option key={crop.value} value={crop.value}>
                  {crop.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Fetching crop data...</p>
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {/* Anomaly Warnings */}
        {anomalies.length > 0 && (
          <div className="anomaly-warnings">
            <h3>⚠️ Anomaly Detection Alerts</h3>
            {anomalies.map((anomaly, index) => (
              <div 
                key={index} 
                className={`anomaly-warning ${anomaly.severity}`}
              >
                <div className="anomaly-icon">
                  {anomaly.severity === 'critical' ? '🚨' : '⚠️'}
                </div>
                <div className="anomaly-content">
                  <strong>{anomaly.message}</strong>
                  <span>Time: {anomaly.time}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {cropData && !loading && (
          <div className="charts-container">
            {/* Individual Charts */}
            <div className="chart-grid">
              <div className="chart-card moisture-chart">
                <Line 
                  data={getChartData('Moisture', cropData.moisture, 'rgb(75, 192, 192)')} 
                  options={getChartOptions('Moisture', 'rgb(75, 192, 192)')} 
                />
              </div>
              
              <div className="chart-card humidity-chart">
                <Line 
                  data={getChartData('Humidity', cropData.humidity, 'rgb(54, 162, 235)')} 
                  options={getChartOptions('Humidity', 'rgb(54, 162, 235)')} 
                />
              </div>
              
              <div className="chart-card temperature-chart">
                <Line 
                  data={getChartData('Temperature', cropData.temperature, 'rgb(255, 99, 132)')} 
                  options={getChartOptions('Temperature', 'rgb(255, 99, 132)')} 
                />
              </div>
            </div>
            
            {/* Data Summary */}
            <div className="data-summary">
              <h3>Current Readings</h3>
              <div className="summary-cards">
                <div className="summary-card moisture">
                  <h4>Moisture</h4>
                  <p>{cropData.moisture[cropData.moisture.length - 1]}%</p>
                </div>
                <div className="summary-card humidity">
                  <h4>Humidity</h4>
                  <p>{cropData.humidity[cropData.humidity.length - 1]}%</p>
                </div>
                <div className="summary-card temperature">
                  <h4>Temperature</h4>
                  <p>{cropData.temperature[cropData.temperature.length - 1]}°C</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {!selectedCrop && !loading && (
          <div className="welcome-message">
            <h3>Welcome to Crop Health Monitoring</h3>
            <p>Select a crop from the dropdown above to view real-time health data including moisture, humidity, and temperature readings.</p>
            <div className="features">
              <div className="feature">
                <span className="feature-icon">💧</span>
                <span>Moisture Monitoring</span>
              </div>
              <div className="feature">
                <span className="feature-icon">🌡️</span>
                <span>Temperature Tracking</span>
              </div>
              <div className="feature">
                <span className="feature-icon">💨</span>
                <span>Humidity Analysis</span>
              </div>
              <div className="feature">
                <span className="feature-icon">⚠️</span>
                <span>Anomaly Detection</span>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

export default Dashboard