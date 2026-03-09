# Ask Lucyy Backend

Backend API server for Ask Lucyy MVP - integrates with Google Places API (New).

## Features

- ✅ Google Places Text Search integration
- ✅ Google Places Place Details integration
- ✅ In-memory caching (5 minutes)
- ✅ Rate limiting (10 requests/minute per IP)
- ✅ CORS enabled for frontend
- ✅ Minimal API cost design

## Prerequisites

- Node.js 16+ installed
- Google Cloud account with billing enabled
- Google Places API (New) enabled
- Google Places API key

## Setup

### 1. Install Dependencies

```bash
cd backend
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the `/backend` folder:

```bash
cp .env.example .env
```

Edit `.env` and add your Google Places API key:

```
GOOGLE_PLACES_API_KEY=your_actual_api_key_here
PORT=3001
```

### 3. Get Google Places API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing
3. Enable **Places API (New)**
4. Go to **Credentials** → **Create Credentials** → **API Key**
5. Copy the API key
6. **Restrict the key** (recommended):
   - Application restrictions: None (for development) or IP addresses (for production)
   - API restrictions: Select "Places API (New)"

## Running the Server

### Development Mode (with auto-reload)

```bash
npm run dev
```

### Production Mode

```bash
npm start
```

The server will start on `http://localhost:3001`

## API Endpoints

### 1. Search Restaurants

**POST** `/api/search-restaurants`

Search for restaurants based on location, cuisine, and dietary preference.

**Request Body:**
```json
{
  "location": "Northbridge",
  "cuisine": "Japanese",
  "dietaryPreference": "Vegan"
}
```

**Response:**
```json
{
  "results": [
    {
      "id": "ChIJ...",
      "name": "Restaurant Name",
      "address": "123 Main St, Northbridge WA 6003",
      "location": {
        "lat": -31.9467,
        "lng": 115.8589
      },
      "primaryType": "japanese_restaurant",
      "distance": "0.5 km away"
    }
  ],
  "query": "Vegan Japanese restaurant in Northbridge, Perth WA",
  "count": 10
}
```

**Allowed Locations:**
- Perth CBD
- West Perth
- East Perth
- Northbridge

**Dietary Preference:**
- Optional field
- Use "Down for anything" or omit for no dietary filter

---

### 2. Get Place Details

**GET** `/api/place-details/:placeId`

Get detailed information about a specific restaurant.

**Example:**
```
GET /api/place-details/ChIJ...
```

**Response:**
```json
{
  "id": "ChIJ...",
  "name": "Restaurant Name",
  "address": "123 Main St, Northbridge WA 6003",
  "location": {
    "lat": -31.9467,
    "lng": 115.8589
  },
  "types": ["restaurant", "food", "point_of_interest"]
}
```

---

### 3. Health Check

**GET** `/health`

Check server status and cache statistics.

**Response:**
```json
{
  "status": "ok",
  "timestamp": "2024-03-06T12:00:00.000Z",
  "cache": {
    "keys": 5,
    "stats": {
      "hits": 12,
      "misses": 5,
      "keys": 5
    }
  }
}
```

## Error Handling

### 400 Bad Request
- Missing required fields
- Invalid location

### 404 Not Found
- Place ID not found

### 429 Too Many Requests
- Rate limit exceeded (10 requests/minute)

### 500 Internal Server Error
- Google API error
- Server error

**Error Response Format:**
```json
{
  "error": "Error message here"
}
```

## Caching

- **Cache Duration:** 5 minutes
- **Cache Type:** In-memory (node-cache)
- **Cached Endpoints:** Both search and place details
- **Cache Key Format:**
  - Search: `search:{query}`
  - Details: `details:{placeId}`

**Benefits:**
- Reduces API costs
- Faster response times
- Lower latency for repeated queries

## Rate Limiting

- **Limit:** 10 requests per minute per IP address
- **Window:** 60 seconds
- **Applies to:** All `/api/*` endpoints

## Cost Optimization

This backend is designed for minimal Google Places API costs:

1. **Only 2 API endpoints used:**
   - Text Search (New)
   - Place Details (New)

2. **Minimal fields requested:**
   - Only essential data fields
   - No photos, reviews, ratings, opening hours

3. **Caching:**
   - 5-minute cache reduces duplicate API calls
   - Saves ~80% of API costs for repeated queries

4. **Rate limiting:**
   - Prevents abuse
   - Protects billing account

**Expected Costs:**
- Development/testing: $0 - $10
- Testing with friends: $20 - $40
- Production (small scale): $50 - $100/month

## Testing

### Test Search Endpoint

```bash
curl -X POST http://localhost:3001/api/search-restaurants \
  -H "Content-Type: application/json" \
  -d '{
    "location": "Northbridge",
    "cuisine": "Japanese",
    "dietaryPreference": "Vegan"
  }'
```

### Test Place Details Endpoint

```bash
curl http://localhost:3001/api/place-details/ChIJ...
```

### Test Health Check

```bash
curl http://localhost:3001/health
```

## Deployment

### Option 1: Heroku

```bash
# Install Heroku CLI
brew install heroku/brew/heroku

# Login
heroku login

# Create app
heroku create ask-lucyy-backend

# Set environment variables
heroku config:set GOOGLE_PLACES_API_KEY=your_key

# Deploy
git push heroku main
```

### Option 2: Railway

1. Go to [railway.app](https://railway.app)
2. Create new project
3. Connect GitHub repository
4. Add environment variables
5. Deploy

### Option 3: Render

1. Go to [render.com](https://render.com)
2. Create new Web Service
3. Connect GitHub repository
4. Add environment variables
5. Deploy

## Troubleshooting

### "GOOGLE_PLACES_API_KEY not set"
- Make sure `.env` file exists in `/backend` folder
- Check that the API key is correct
- Restart the server after adding the key

### "Places API (New) is not enabled"
- Go to Google Cloud Console
- Enable "Places API (New)" (not the old Places API)
- Wait a few minutes for it to activate

### "API key not valid"
- Check that the API key is correct
- Make sure billing is enabled on Google Cloud
- Check API key restrictions

### "Too many requests"
- Wait 1 minute before trying again
- Rate limit is 10 requests/minute per IP

## Project Structure

```
backend/
├── config/
│   └── locations.js       # Predefined locations config
├── .env                   # Environment variables (not in git)
├── .env.example          # Environment template
├── .gitignore            # Git ignore rules
├── package.json          # Dependencies
├── README.md             # This file
└── server.js             # Main server file
```

## License

MIT
