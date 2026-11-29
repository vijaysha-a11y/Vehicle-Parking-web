# ParkEase - Vehicle Parking Web App

A modern, full-featured vehicle parking management system built with React, Vite, and Tailwind CSS.

## 🚀 Features

- **User Authentication**: Secure login and registration system
- **Parking Slot Management**: Real-time slot availability and booking
- **Vehicle Management**: Add and manage multiple vehicles
- **Booking System**: Easy booking with duration selection
- **Payment Integration**: Secure payment processing (ready for integration)
- **Booking History**: Complete history with filtering and sorting
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Real-time Updates**: Live status updates for parking slots

## 🛠️ Tech Stack

- **Frontend**: React 19.2.6 with Vite
- **Styling**: Tailwind CSS 4.3.0
- **Routing**: React Router DOM 7.15.0
- **HTTP Client**: Axios 1.16.0
- **Notifications**: React Toastify 11.1.0
- **Icons**: React Icons 5.6.0

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd vehicle-parking-web-app
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Environment Setup**

   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

4. **Start development server**

   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:5173
   ```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📁 Project Structure

```
src/
├── components/
│   ├── common/          # Reusable UI components
│   │   ├── Button.jsx
│   │   ├── Input.jsx
│   │   └── ProtectedRoute.jsx
│   └── parking/         # Parking-specific components
├── context/             # React Context providers
│   ├── AuthContext.jsx
│   └── ParkingContext.jsx
├── hooks/               # Custom React hooks
│   ├── useAuth.js
│   └── useParking.js
├── pages/               # Page components
│   ├── Dashboard.jsx
│   ├── Login.jsx
│   ├── ParkingSlots.jsx
│   └── ...
├── services/            # API services
│   ├── api.js
│   ├── authService.js
│   └── parkingService.js
├── utils/               # Utility functions
│   ├── constants.js
│   ├── helpers.js
│   └── validations.js
└── routes/              # Routing configuration
    └── AppRoutes.jsx
```

## 🔐 Authentication

The app uses JWT-based authentication with the following demo credentials:

- **Email**: admin@example.com
- **Password**: password123

## 🎨 Design System

- **Primary Color**: Blue (#2563eb)
- **Secondary Color**: Gray (#6b7280)
- **Success Color**: Green (#10b981)
- **Error Color**: Red (#ef4444)
- **Warning Color**: Yellow (#f59e0b)

## 🚀 Deployment

1. **Build the project**

   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting service (Netlify, Vercel, etc.)

## 🔧 Environment Variables

Create a `.env` file in the root directory:

```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=ParkEase
VITE_APP_VERSION=1.0.0
VITE_RAZORPAY_KEY_ID=your_razorpay_key
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_key
```

## 📱 Features Overview

### User Management

- User registration and login
- Profile management
- Password reset (ready for implementation)

### Parking Management

- View available parking slots
- Filter slots by type and status
- Real-time availability updates
- Booking with duration selection

### Vehicle Management

- Add multiple vehicles
- Vehicle type selection (Car, Bike, Truck)
- Vehicle information validation

### Booking System

- Instant booking confirmation
- Booking history with filtering
- Cancellation functionality
- Payment integration ready

### Payment Processing

- Multiple payment methods support
- Secure payment processing
- Receipt generation
- Transaction history

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For support, email support@parkease.com or join our Discord community.

---

Built with ❤️ using React and Vite
