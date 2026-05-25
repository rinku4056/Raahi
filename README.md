# Raahi - Travel & Hotel Booking Platform

A full-stack travel and hotel booking platform built with Angular 17+ and Node.js/Express.

## Features

### 🏨 Hotel Booking
- Search hotels by city with advanced filters (star rating, amenities, hotel type, price range)
- Date-based room availability checking
- Multi-room booking support
- Review system with user verification
- Room cancellation with refund policies

### ✈️ Travel Booking
- Multi-mode transport booking (Flight, Bus, Train)
- Seat selection with real-time availability
- Boarding/dropping point selection for buses
- Passenger management
- Travel ticket generation with QR codes

### 💰 Payment & Wallet
- Virtual wallet system
- Razorpay integration for top-ups
- Multiple payment methods
- Transaction history

### 🎁 Loyalty Program
- Tiered rewards (Bronze, Silver, Gold, Platinum)
- Earn coins on bookings (multiplier based on tier)
- Redeem coins for discounts
- Coin clawback on cancellations
- Transaction ledger with expiry tracking

### 🗺️ Itinerary Management
- Create custom trips
- Auto-sync confirmed bookings
- Calendar export (.ics format)
- Activity categorization (travel, hotel, dining, sightseeing)
- Optimistic deletion on booking cancellation

### 📊 Admin Dashboard
- Statistics cards (total bookings, revenue, users)
- Travel and hotel booking management
- User management

### 👤 User Features
- Authentication with JWT
- Profile management
- Booking history with filters
- Review management
- Personalized recommendations

## Tech Stack

### Frontend
- **Framework**: Angular 17+ (Standalone Components)
- **State Management**: Signals
- **Styling**: Bootstrap 5, SCSS
- **Icons**: Bootstrap Icons
- **HTTP Client**: Angular HttpClient with interceptors
- **Storage**: SessionStorage for state persistence

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js v5.x
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (jsonwebtoken)
- **Payment**: Razorpay integration
- **Testing**: Mocha + Chai
- **Code Coverage**: NYC + Mochawesome

## Project Structure

```
raahi/
├── frontend-main/          # Angular frontend
│   ├── src/
│   │   ├── app/
│   │   │   ├── auth/              # Authentication
│   │   │   ├── hotel/             # Hotel module
│   │   │   ├── travel/            # Travel module
│   │   │   ├── itineraries/       # Itinerary management
│   │   │   ├── profile/           # User profile & loyalty
│   │   │   ├── dashboard/         # Admin dashboard
│   │   │   ├── recommendation/    # Recommendations
│   │   │   └── ...
│   │   └── styles.scss            # Global styles
│   └── angular.json
│
└── backend-main/           # Node.js/Express backend
    ├── src/
    │   ├── controllers/
    │   ├── models/
    │   ├── routes/
    │   ├── middleware/
    │   ├── services/
    │   └── app.js
    ├── test/                # Mocha test files
    └── package.json
```

## Installation

### Prerequisites
- Node.js (v18+)
- MongoDB (local or cloud)
- Angular CLI (`npm install -g @angular/cli`)

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend-main
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file (or configure environment):
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

4. Seed the database (optional):
```bash
node src/seed.js
```

5. Start the server:
```bash
npm start
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend-main
```

2. Install dependencies:
```bash
npm install
```

3. Update environment configuration in `src/.environment.ts`:
```typescript
export const env = {
  baseUrl: 'http://localhost:5000/api'
};
```

4. Start development server:
```bash
ng serve
```

5. Open browser at `http://localhost:4200`

## Testing

### Backend Tests
```bash
cd backend-main
npm test
```

View coverage report:
```bash
open coverage/index.html
```

## Key Features Explained

### State Persistence
- Uses **sessionStorage** to preserve booking state across page reloads
- Automatically restores passenger data, seat selection, and search parameters

### Optimistic Updates
- Wallet balance updates immediately in navbar
- Loyalty coins reflect instantly across components
- Cancelled bookings automatically removed from itineraries

### Smart Filtering
- Multi-select filters (amenities, hotel types)
- Date-based availability checking
- Price range filtering

### Review System
- Eligibility validation (confirmed booking or past check-in date)
- Star rating by category (cleanliness, service, location, etc.)
- Image upload support
- User name enrichment with N+1 query prevention

### Loyalty System
- Tiered progression (200/600/1500 coins for next tier)
- Earn multipliers (1x → 1.5x → 2x → 3x)
- Max redemption limits (10% of booking value)
- Automatic clawback on cancellations

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration

### Hotels
- `GET /api/hotels` - Search hotels with filters
- `GET /api/hotels/:id` - Get hotel details
- `POST /api/hotel-bookings` - Create booking
- `PUT /api/hotel-bookings/:id/cancel` - Cancel booking

### Travel
- `GET /api/travel` - Search travel services
- `POST /api/bookings/travel` - Create travel booking
- `PUT /api/bookings/travel/:id/cancel` - Cancel booking

### Loyalty
- `GET /api/loyalty/:userId` - Get loyalty account
- `POST /api/loyalty/:userId/redeem` - Redeem coins
- `POST /api/loyalty/:userId/cancel` - Process cancellation

### Reviews
- `GET /api/reviews?entityId=xxx` - Get reviews for hotel
- `POST /api/reviews` - Add review
- `PUT /api/reviews/:id` - Update review

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is for educational purposes.

## Authors

- Development Team - Raahi Platform
