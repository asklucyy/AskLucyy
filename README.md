# Ask Lucyy

A personalized food discovery app that helps you find restaurants based on your location, cuisine preferences, and dietary needs. Built with React Native (Expo) and Node.js, powered by Google Places API.

---

## 📋 What This Project Is

Ask Lucyy is an MVP travel food discovery app that:
- Helps users find restaurants in Perth, WA
- Filters by cuisine type and dietary preferences
- Shows real restaurant data from Google Places API
- Provides a simple, user-friendly interface

**Tech Stack:**
- **Frontend:** React Native with Expo
- **Backend:** Node.js + Express
- **API:** Google Places API (New)
- **Database:** None (MVP uses API only)

---

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or later)
- npm or yarn
- Google Places API key
- Expo Go app on your phone (optional, for mobile testing)

---

## 📦 Installation

### 1. Clone and Install Frontend

```bash
cd /Users/coyeeooi/CascadeProjects/AskLucyy
npm install
```

### 2. Install Backend Packages

```bash
cd backend
npm install
```

This installs:
- `express` - Web server framework
- `axios` - HTTP client for Google API calls
- `node-cache` - In-memory caching (5 min)
- `express-rate-limit` - Rate limiting (10 req/min)
- `cors` - Enable frontend-backend communication
- `dotenv` - Environment variable management

---

## 🔑 Add Your Google API Key

### 1. Create `.env` File

In the `/backend` folder, create a file called `.env`:

```bash
cd backend
touch .env
```

### 2. Add Your API Key

Open `.env` and add:

```
GOOGLE_PLACES_API_KEY=your_actual_api_key_here
PORT=3001
```

**Important:**
- Never commit `.env` to git (it's already in `.gitignore`)
- Get your API key from [Google Cloud Console](https://console.cloud.google.com/)
- Enable "Places API (New)" in your Google Cloud project
- Enable billing (required for Places API)

---

## ▶️ Running the App

### 1. Start the Backend Server

```bash
cd backend
node server.js
```

You should see:
```
🚀 Ask Lucyy Backend Server running on http://localhost:3001
📍 API Endpoints:
   POST http://localhost:3001/api/search-restaurants
   POST http://localhost:3001/api/place-details
   GET  http://localhost:3001/health
```

### 2. Start the Frontend

In a new terminal:

```bash
cd /Users/coyeeooi/CascadeProjects/AskLucyy
npx expo start
```

### 3. Open the App

**Option A: Web Browser**
- Press `w` in the terminal
- Opens at `http://localhost:8081`

**Option B: iPhone (Expo Go)**
- Open Expo Go app
- Scan the QR code from terminal
- App loads on your phone

**Option C: iOS Simulator**
- Press `i` in the terminal (requires Xcode)

---

## 📡 Example API Requests

### Search Restaurants

```bash
curl -X POST http://localhost:3001/api/search-restaurants \
  -H "Content-Type: application/json" \
  -d '{
    "locationId": "northbridge",
    "cuisine": "Japanese",
    "dietaryPreference": "Vegan"
  }'
```

**Response:**
```json
{
  "query": "Vegan Japanese restaurant in Northbridge, Perth WA",
  "location": "Northbridge",
  "results": [
    {
      "placeId": "ChIJ...",
      "name": "Vegan World Perth",
      "address": "1/220 James St, Northbridge WA 6003, Australia",
      "type": "vegan_restaurant",
      "latitude": -31.946445899999997,
      "longitude": 115.8539582,
      "distanceKm": "0.5",
      "image": null
    }
  ]
}
```

### Get Place Details

```bash
curl -X POST http://localhost:3001/api/place-details \
  -H "Content-Type: application/json" \
  -d '{
    "placeId": "ChIJURykxaC7MioRTndq4Lynk0E",
    "selectedLocationId": "northbridge"
  }'
```

**Response:**
```json
{
  "placeId": "ChIJURykxaC7MioRTndq4Lynk0E",
  "name": "Vegan World Perth",
  "address": "1/220 James St, Northbridge WA 6003, Australia",
  "types": ["vegan_restaurant", "vegetarian_restaurant", "restaurant"],
  "latitude": -31.946445899999997,
  "longitude": 115.8539582,
  "distanceKm": "0.5"
}
```

---

## 📂 Project Structure

```
AskLucyy/
├── backend/                          # Node.js backend
│   ├── config/
│   │   └── locations.js             # Predefined Perth locations
│   ├── .env                         # API key (not in git)
│   ├── .env.example                 # Template
│   ├── .gitignore
│   ├── package.json
│   ├── server.js                    # Express server + API endpoints
│   └── README.md                    # Backend documentation
│
├── src/
│   └── screens/
│       ├── WelcomeScreen.tsx        # Landing page
│       ├── LocationScreen.tsx       # Select location
│       ├── LoadingScreen.tsx        # Loading animation
│       ├── CuisineScreen.tsx        # Select cuisine (single)
│       ├── DietaryPreferencesScreen.tsx  # Select dietary (single)
│       ├── ResultsScreen.tsx        # Restaurant list (from API)
│       └── RestaurantDetailScreen.tsx    # Restaurant details (from API)
│
├── assets/                          # Images, fonts
├── App.tsx                          # Entry point + navigation
├── package.json
└── README.md                        # This file
```

---

## 🎯 Features

### ✅ Implemented

- **Location Selection:** Perth CBD, West Perth, East Perth, Northbridge
- **Cuisine Selection:** Single cuisine selection
- **Dietary Preferences:** Single dietary preference or "Down for anything"
- **Real-time Search:** Fetches restaurants from Google Places API
- **Restaurant Details:** Shows name, address, types, distance
- **Loading States:** Spinner while fetching data
- **Error Handling:** User-friendly error messages
- **Caching:** 5-minute cache to reduce API costs
- **Rate Limiting:** 10 requests/minute per user

### 🚧 Coming Soon (Placeholders)

- Restaurant photos
- User reviews
- Ratings
- Opening hours
- Menu links
- About section

---

## 🔧 Configuration

### Allowed Locations

Only 4 locations are supported (defined in `backend/config/locations.js`):
- Perth CBD
- West Perth
- East Perth
- Northbridge

### API Cost Optimization

- **Minimal fields:** Only essential data requested
- **Caching:** 5-minute cache reduces duplicate calls
- **Rate limiting:** Prevents abuse
- **No photos/reviews:** Keeps costs low for MVP

**Expected Costs:**
- Development/testing: $0 - $10
- Testing with friends: $20 - $40

---

## 🐛 Troubleshooting

### Backend won't start

**Error:** `GOOGLE_PLACES_API_KEY not set`
- Make sure `.env` file exists in `/backend` folder
- Check that API key is correct
- Restart server after adding key

### No restaurants found

- Check that Google Places API (New) is enabled
- Verify billing is enabled on Google Cloud
- Try a different cuisine or location
- Check backend logs for errors

### Frontend can't connect to backend

- Make sure backend is running on `http://localhost:3001`
- Check that both servers are running
- Verify CORS is enabled (already configured)

---

## 📝 Development Notes

### Single Selection Only

For MVP simplicity:
- Users can select **one cuisine** at a time
- Users can select **one dietary preference** at a time
- This keeps Google Places queries simple and predictable

### No Database

The MVP doesn't use a database:
- All data comes from Google Places API
- No user accounts or favorites yet
- Can add database later if needed

### MVP Philosophy

This project prioritizes:
- ✅ Simple architecture
- ✅ Low cost
- ✅ Fast iteration
- ✅ Minimal infrastructure

---

## 📄 License

MIT

---

## 🙏 Acknowledgments

- Google Places API for restaurant data
- Expo for React Native development
- Express for backend framework
