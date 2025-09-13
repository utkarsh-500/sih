# 🌱 Crop Health Prediction System

A modern React-based web application for monitoring crop health through real-time data visualization of moisture, humidity, and temperature readings.

## 🚀 Features

- **User Authentication**: Secure login and registration system
- **OTP Verification**: Mobile number verification for new users
- **Crop Selection**: Choose from multiple crop types (Cotton, Wheat, Rice, Corn, Sugarcane, Soybean)
- **Real-time Data Visualization**: Interactive line charts showing:
  - Moisture levels (%)
  - Humidity readings (%)
  - Temperature measurements (°C)
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Sample Data**: Pre-loaded sample data for demonstration purposes

## 🛠️ Technology Stack

- **Frontend**: React 19.1.1
- **Routing**: React Router DOM 6.28.0
- **Charts**: Chart.js 4.4.6 with React-ChartJS-2 5.2.0
- **Build Tool**: Vite 7.1.2
- **Styling**: CSS3 with modern gradients and animations

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sih-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

## 🎯 Usage

### Demo Login Credentials
- **Username**: `demo`
- **Password**: `password`

### Registration Flow
1. Click "Register here" on the login page
2. Fill in the registration form:
   - Full Name (required)
   - Username (required)
   - Password (required, min 6 characters)
   - Confirm Password (required)
   - Mobile Number (required, 10 digits)
   - Email Address (optional)
3. Complete OTP verification (enter any 6-digit number for demo)
4. Access the dashboard

### Dashboard Features
1. **Select Crop**: Choose from the dropdown menu
2. **View Data**: Real-time charts display moisture, humidity, and temperature
3. **Current Readings**: Summary cards show the latest values
4. **Logout**: Secure logout functionality

## 📊 Sample Data

The application includes sample data for demonstration:

- **Cotton**: Higher moisture (45-50%), humidity (65-71%), temperature (28-33°C)
- **Wheat**: Moderate moisture (35-40%), humidity (55-61%), temperature (22-27°C)
- **Rice**: High moisture (60-65%), humidity (75-81%), temperature (30-35°C)

## 🔌 API Integration

The application is designed with API integration in mind. Replace the demo API calls with actual endpoints:

### Authentication Endpoints
```javascript
// Login
POST /api/login
{
  "username": "string",
  "password": "string"
}

// Registration
POST /api/register
{
  "name": "string",
  "username": "string",
  "password": "string",
  "mobile": "string",
  "email": "string"
}

// OTP Verification
POST /api/verify-otp
{
  "mobile": "string",
  "otp": "string"
}

// Resend OTP
POST /api/resend-otp
{
  "mobile": "string"
}
```

### Data Endpoints
```javascript
// Fetch Crop Data
GET /api/crop-data/{cropType}
Headers: {
  "Authorization": "Bearer {token}"
}
```

## 📁 Project Structure

```
src/
├── components/
│   ├── Login.jsx              # Login page component
│   ├── Login.css              # Login page styles
│   ├── Register.jsx           # Registration page component
│   ├── Register.css           # Registration page styles
│   ├── OTPVerification.jsx    # OTP verification component
│   ├── OTPVerification.css    # OTP verification styles
│   ├── Dashboard.jsx          # Main dashboard component
│   └── Dashboard.css          # Dashboard styles
├── App.jsx                    # Main app component with routing
├── App.css                    # Global styles
├── main.jsx                   # Application entry point
└── index.css                  # Base styles
```

## 🎨 Design Features

- **Modern UI**: Clean, professional interface with gradient backgrounds
- **Responsive Layout**: Mobile-first design approach
- **Interactive Charts**: Smooth animations and hover effects
- **Loading States**: User-friendly loading indicators
- **Error Handling**: Comprehensive error messages and validation
- **Accessibility**: Proper form labels and keyboard navigation

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Customization

1. **Add New Crops**: Update the `crops` array in `Dashboard.jsx`
2. **Modify Sample Data**: Edit the `sampleData` object in `Dashboard.jsx`
3. **Styling**: Customize CSS files for different themes
4. **API Integration**: Replace demo functions with actual API calls

## 🚀 Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your preferred hosting service:
   - Vercel
   - Netlify
   - AWS S3
   - GitHub Pages

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions, please contact the development team or create an issue in the repository.

---

**Note**: This is a demonstration application with sample data. For production use, integrate with real IoT sensors and backend APIs for actual crop monitoring.