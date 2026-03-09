# Ask Lucyy - Deployment Guide

Complete guide to deploy Ask Lucyy to TestFlight and App Store.

---

## 📋 Prerequisites

Before you start, make sure you have:

- [ ] Expo account (free - sign up at https://expo.dev)
- [ ] Apple ID
- [ ] Google Places API key
- [ ] Node.js installed
- [ ] Git installed

**For App Store (not TestFlight):**
- [ ] Apple Developer Account ($99/year)

---

## 🚀 Deployment Steps

### Step 1: Install EAS CLI

```bash
npm install -g eas-cli
```

### Step 2: Login to Expo

```bash
eas login
```

Enter your Expo credentials.

### Step 3: Update app.json

Replace `"owner": "your-expo-username"` with your actual Expo username.

### Step 4: Deploy Backend to Railway

**Option A: Using Railway CLI**

1. Install Railway CLI:
```bash
npm install -g @railway/cli
```

2. Login to Railway:
```bash
railway login
```

3. Initialize project:
```bash
cd backend
railway init
```

4. Add environment variables:
```bash
railway variables set GOOGLE_PLACES_API_KEY=your_key_here
railway variables set PORT=3001
```

5. Deploy:
```bash
railway up
```

6. Get your backend URL:
```bash
railway domain
```

**Option B: Using Railway Dashboard**

1. Go to https://railway.app
2. Sign up/login with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add environment variables in Settings:
   - `GOOGLE_PLACES_API_KEY`
   - `PORT=3001`
6. Deploy
7. Generate domain in Settings → Networking

### Step 5: Update Frontend API URL

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Update `.env` with your Railway backend URL:
```
EXPO_PUBLIC_API_URL=https://your-backend-url.railway.app
```

3. Update `eas.json` production env with same URL

### Step 6: Update API URLs in Code

Update these files to use environment variable:

**ResultsScreen.tsx:**
```typescript
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3001';
```

**RestaurantDetailScreen.tsx:**
```typescript
const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3001';
```

### Step 7: Configure EAS Build

```bash
eas build:configure
```

This will:
- Create `eas.json` (already created)
- Link your project to Expo

### Step 8: Build for iOS

**For TestFlight (no Apple Developer account needed):**
```bash
eas build --platform ios --profile preview
```

**For App Store (requires Apple Developer account):**
```bash
eas build --platform ios --profile production
```

This will:
- Upload your code to Expo servers
- Build the iOS app
- Take 10-20 minutes
- Give you a download link

### Step 9: Submit to TestFlight

**Option A: Automatic (recommended)**
```bash
eas submit --platform ios --latest
```

**Option B: Manual**
1. Download the `.ipa` file from EAS build
2. Upload to App Store Connect manually

### Step 10: Test on Device

1. Go to App Store Connect (https://appstoreconnect.apple.com)
2. Go to TestFlight tab
3. Add internal testers (yourself)
4. Install TestFlight app on iPhone
5. Accept invite and install Ask Lucyy
6. Test the app!

---

## 🔧 Troubleshooting

### Build Fails

**Error: "No bundle identifier"**
- Make sure `bundleIdentifier` is set in `app.json`

**Error: "Invalid credentials"**
- Run `eas credentials` to manage credentials
- Let EAS manage credentials automatically

### Backend Issues

**Error: "Cannot connect to backend"**
- Check Railway logs: `railway logs`
- Verify environment variables are set
- Test backend URL in browser: `https://your-url.railway.app/health`

### TestFlight Issues

**App not appearing in TestFlight**
- Check App Store Connect for processing status
- Can take 10-30 minutes after upload
- Check email for Apple notifications

---

## 💰 Cost Breakdown

**Free Tier (TestFlight):**
- EAS Build: 30 builds/month free
- Railway: 500 hours/month free
- Google Places API: $200 free credit/month
- **Total: $0/month** (for testing)

**Production (App Store):**
- Apple Developer: $99/year
- Railway Pro: $5-20/month
- Google Places API: $20-50/month
- **Total: ~$150-200/year**

---

## 📱 App Store Submission (After TestFlight)

When ready for App Store:

1. **Prepare Assets:**
   - App icon (1024x1024px)
   - Screenshots (6.5" and 5.5" iPhone)
   - Privacy policy URL
   - App description

2. **Create App Store Listing:**
   - Go to App Store Connect
   - Create new app
   - Fill in metadata
   - Upload screenshots

3. **Submit for Review:**
   - Build with production profile
   - Submit via EAS or manually
   - Wait 1-3 days for review

4. **Release:**
   - Once approved, release to App Store
   - Monitor reviews and crashes

---

## 🔄 Updating the App

**Update TestFlight:**
```bash
# Increment version in app.json
# Then build and submit
eas build --platform ios --profile preview
eas submit --platform ios --latest
```

**Update Production:**
```bash
# Increment version in app.json
eas build --platform ios --profile production
eas submit --platform ios --latest
```

---

## 📊 Monitoring

**Backend Logs:**
```bash
railway logs
```

**EAS Build Status:**
```bash
eas build:list
```

**App Store Connect:**
- https://appstoreconnect.apple.com
- Check crashes, reviews, analytics

---

## 🆘 Support

**Expo Documentation:**
- https://docs.expo.dev/build/introduction/

**Railway Documentation:**
- https://docs.railway.app/

**Apple Developer:**
- https://developer.apple.com/support/

---

## ✅ Checklist

Before submitting to App Store:

- [ ] Test all features on real device
- [ ] Verify backend is working
- [ ] Check all screens load correctly
- [ ] Test with different dietary preferences
- [ ] Verify location permissions work
- [ ] Test error handling
- [ ] Add privacy policy
- [ ] Create app icon
- [ ] Take screenshots
- [ ] Write app description
- [ ] Set pricing (free)
- [ ] Submit for review

---

**Good luck with your deployment! 🚀**
