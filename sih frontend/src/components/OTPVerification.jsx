import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './OTPVerification.css'

const OTPVerification = ({ setIsAuthenticated, setUser }) => {
  const navigate = useNavigate()
  const [otp, setOtp] = useState('')
  const [error, setError] = useState('')
  const [timer, setTimer] = useState(60)
  const [canResend, setCanResend] = useState(false)
  const [registrationData, setRegistrationData] = useState(null)

  useEffect(() => {
    // Get registration data from localStorage
    const data = localStorage.getItem('registrationData')
    if (data) {
      setRegistrationData(JSON.parse(data))
    } else {
      // If no registration data, redirect to register
      navigate('/register')
    }
  }, [navigate])

  useEffect(() => {
    let interval = null
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer(timer - 1)
      }, 1000)
    } else {
      setCanResend(true)
    }
    return () => clearInterval(interval)
  }, [timer])

  const handleOtpChange = (e) => {
    const value = e.target.value.replace(/\D/g, '') // Only allow digits
    if (value.length <= 6) {
      setOtp(value)
      setError('')
    }
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    setError('')

    if (otp.length !== 6) {
      setError('Please enter a valid 6-digit OTP')
      return
    }

    try {
      // TODO: Replace with actual API call
      // const response = await fetch('/api/verify-otp', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     mobile: registrationData.mobile,
      //     otp: otp
      //   })
      // })
      
      // For demo purposes, accept any 6-digit OTP
      if (otp.length === 6) {
        // Clear registration data from localStorage
        localStorage.removeItem('registrationData')
        
        // Set user data and authenticate
        setUser({
          name: registrationData.name,
          username: registrationData.username,
          mobile: registrationData.mobile,
          email: registrationData.email
        })
        setIsAuthenticated(true)
      } else {
        setError('Invalid OTP. Please try again.')
      }
    } catch (err) {
      setError('OTP verification failed. Please try again.')
    }
  }

  const handleResendOtp = async () => {
    try {
      // TODO: Replace with actual API call
      // await fetch('/api/resend-otp', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({
      //     mobile: registrationData.mobile
      //   })
      // })
      
      // Reset timer
      setTimer(60)
      setCanResend(false)
      setError('')
      alert('OTP has been resent to your mobile number')
    } catch (err) {
      setError('Failed to resend OTP. Please try again.')
    }
  }

  if (!registrationData) {
    return <div>Loading...</div>
  }

  return (
    <div className="otp-container">
      <div className="otp-card">
        <div className="otp-header">
          <h1>📱 Verify Your Mobile</h1>
          <p>We've sent a 6-digit OTP to</p>
          <p className="mobile-number">+91 {registrationData.mobile}</p>
        </div>
        
        <form onSubmit={handleVerify} className="otp-form">
          <div className="form-group">
            <label htmlFor="otp">Enter OTP</label>
            <input
              type="text"
              id="otp"
              name="otp"
              value={otp}
              onChange={handleOtpChange}
              placeholder="000000"
              maxLength="6"
              required
              className="otp-input"
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="verify-button">
            Verify OTP
          </button>
        </form>

        <div className="otp-footer">
          <p>Didn't receive the OTP?</p>
          {canResend ? (
            <button onClick={handleResendOtp} className="resend-button">
              Resend OTP
            </button>
          ) : (
            <p className="timer">Resend in {timer}s</p>
          )}
        </div>

        <div className="demo-info">
          <small>Demo: Enter any 6-digit number to verify</small>
        </div>
      </div>
    </div>
  )
}

export default OTPVerification
