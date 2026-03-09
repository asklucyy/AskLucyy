# Ask Lucyy - Complete Figma Design Specifications

## Project Overview
**App Name:** Ask Lucyy  
**Platform:** Mobile (iPhone)  
**Frame Size:** 402px × 874px  
**Design Style:** Warm, friendly, modern  

---

## Design System

### Color Palette
```
Background (Soft Beige): #F6F0E7
Primary Orange: #F9A21B
Black: #000000
White: #FFFFFF
Gray (Placeholders): #D3D3D3
Light Gray (Tags): #F5F5F5
Text Primary: #000000
Text Secondary: rgba(0, 0, 0, 0.5) or 50% opacity black
Disabled: rgba(0, 0, 0, 0.3) or 30% opacity black
Border: rgba(0, 0, 0, 0.1) or 10% opacity black
```

### Typography
```
Font Family: 
- Headings: Lusitana Bold (or System Bold as fallback)
- Body: Jeju Gothic Regular (or System Regular as fallback)

Sizes:
- Large Heading: 36px (Restaurant Detail name)
- Heading: 32px, Bold, Line height 40px
- Subheading: 20px, Bold
- Body Large: 18px, Line height 28px
- Body: 16px, Line height 24px
- Body Small: 14px, Line height 22px
- Caption: 12px
```

### Spacing System
```
Screen Padding: 24-36px horizontal, 20-40px vertical
Component Gaps: 
  - Chips: 12px
  - Labels to chips: 16px
  - Major sections: 32px
  - Title to input: 40px
  - Button to bottom: 40-60px
Header Margin: 20px from top, 40px margin bottom
```

### Border Radius
```
Buttons (Pill): 28px
Input Fields: 14px
Chips: 22.5px
Cards: 12px
Image Containers: 16px
Tags: 12px
```

### Component Sizes
```
Large Mascot: 200 × 200px (Loading screen)
Medium Mascot: 150 × 150px (Welcome screen)
Small Mascot: 50 × 50px (Header on other screens)
Button Height: 56px
Input Height: 56px
Search Icon: 20px
Back Button Touch Area: 40 × 40px
```

---

## Screen 1: Welcome Screen

### Frame Setup
- **Size:** 402 × 874px
- **Background:** #F6F0E7

### Elements (Top to Bottom)

**1. Status Bar Area**
- Height: 44px (standard iOS status bar)
- Leave empty for system status bar

**2. Top Spacer**
- Height: 100px
- Purpose: Push content down from top

**3. Mascot Image**
- **Asset:** mascot.png (full logo with "ask LUCYY" text)
- **Size:** 150 × 150px
- **Position:** Centered horizontally
- **Margin Bottom:** 60px

**4. Tagline**
- **Text:** "Your Personalised\nFoodie Mate"
- **Font:** Jeju Gothic Regular, 16px
- **Color:** rgba(0, 0, 0, 0.7)
- **Line Height:** 24px
- **Alignment:** Center
- **Position:** 60px below mascot

**5. Flexible Spacer**
- Auto-expand to push button to bottom

**6. Get Started Button**
- **Width:** 100% (with 48px padding from edges = 306px actual width)
- **Height:** 56px
- **Background:** rgba(0, 0, 0, 0.8)
- **Border Radius:** 28px
- **Text:** "Get Started"
- **Font:** Jeju Gothic Regular, 16px, Medium weight (500)
- **Text Color:** #FFFFFF
- **Position:** 60px from bottom
- **Alignment:** Center

### Interactions
- **Button Tap:** Navigate to Location screen with fade transition (300ms)

---

## Screen 2: Location Screen

### Frame Setup
- **Size:** 402 × 874px
- **Background:** #F6F0E7

### Elements (Top to Bottom)

**1. Header (20px from top)**
- **Layout:** Horizontal row, space-between
- **Left:** Empty spacer (flex: 1)
- **Right:** Small mascot (blob.png, 50 × 50px)
- **Padding:** 36px horizontal
- **Margin Bottom:** 40px

**2. Title**
- **Text:** "First,\nwhere shall we eat?"
- **Font:** Lusitana Bold, 32px
- **Color:** #000000
- **Line Height:** 40px
- **Position:** 40px below header, 36px from left
- **Margin Bottom:** 40px

**3. Search Input**
- **Width:** 100% (with 36px horizontal padding)
- **Height:** 56px
- **Background:** #FFFFFF
- **Border Radius:** 14px
- **Padding:** 20px horizontal, 16px vertical
- **Placeholder:** "Search destination"
- **Placeholder Color:** rgba(0, 0, 0, 0.5)
- **Icon:** Search/magnifying glass (Feather icon, 20px, left side, 12px margin right)
- **Font:** Jeju Gothic Regular, 16px
- **Text Color:** #000000
- **Margin Bottom:** 32px

**4. Popular Searches Label**
- **Text:** "Popular searches"
- **Font:** Jeju Gothic Regular, 14px
- **Color:** rgba(0, 0, 0, 0.5)
- **Margin Bottom:** 16px

**5. Location Chips**
- **Layout:** Flex wrap, horizontal, 12px gap
- **Chips:** "Perth CBD", "West Perth", "Northbridge", "Leederville", "Subiaco", "Fremantle"

**Individual Chip (Default State):**
- **Background:** #FFFFFF
- **Border Radius:** 22.5px
- **Padding:** 12px vertical, 24px horizontal
- **Text:** Jeju Gothic Regular, 14px
- **Text Color:** #000000

**Individual Chip (Selected State):**
- **Background:** #F9A21B (orange)
- **Text Color:** #FFFFFF

**6. Flexible Spacer**
- Auto-expand

**7. Let's Go Button**
- **Width:** 100% (with 36px horizontal padding)
- **Height:** 56px
- **Border Radius:** 28px
- **Position:** 40px from bottom

**Button (Enabled State):**
- **Background:** #000000
- **Text:** "Let's go!"
- **Font:** Jeju Gothic Regular, 16px, Medium weight
- **Text Color:** #FFFFFF

**Button (Disabled State):**
- **Background:** rgba(0, 0, 0, 0.3)
- **Text Color:** rgba(255, 255, 255, 0.6)

### Interactions
- **Chip Tap:** Toggle selected state (single selection only)
- **Input Typing:** Enable button when text entered
- **Button Tap (enabled):** Navigate to Loading screen

---

## Screen 3: Loading Screen

### Frame Setup
- **Size:** 402 × 874px
- **Background:** #F6F0E7

### Elements (Centered)

**1. Large Mascot**
- **Asset:** blob.png
- **Size:** 200 × 200px
- **Position:** Centered horizontally and vertically
- **Margin Bottom:** 60px

**2. Loading Text**
- **Text:** "Crafting places just for you —\nhang tight"
- **Font:** Jeju Gothic Regular, 18px
- **Color:** #000000
- **Line Height:** 28px
- **Alignment:** Center
- **Position:** 60px below mascot

### Interactions
- **Auto-Navigate:** After 2 seconds, fade to next screen
- **Used 3 times in flow:**
  - After Location → Cuisine
  - After Cuisine → Dietary Preferences
  - After Dietary Preferences → Results

---

## Screen 4: Cuisine Screen

### Frame Setup
- **Size:** 402 × 874px
- **Background:** #F6F0E7

### Elements (Top to Bottom)

**1. Header (20px from top)**
- **Layout:** Horizontal row, space-between
- **Left:** Back arrow button (Ionicons arrow-back, 24px, black)
  - Touch area: 40 × 40px
- **Right:** Small mascot (blob.png, 50 × 50px)
- **Padding:** 36px horizontal
- **Margin Bottom:** 40px

**2. Title**
- **Text:** "Great! Let's find\nsomething good.\nPick your cuisine."
- **Font:** Lusitana Bold, 32px
- **Color:** #000000
- **Line Height:** 40px
- **Position:** 40px below header, 36px from left
- **Margin Bottom:** 40px

**3. Search Input**
- Same as Location screen
- **Placeholder:** "Search cuisine"
- **Margin Bottom:** 32px

**4. Popular Cuisines Label**
- **Text:** "Popular cuisines"
- **Font:** Jeju Gothic Regular, 14px
- **Color:** rgba(0, 0, 0, 0.5)
- **Margin Bottom:** 16px

**5. Cuisine Chips**
- **Layout:** Flex wrap, horizontal, 12px gap
- **Chips:** "Italian", "Japanese", "Chinese", "Thai", "Mexican", "Indian", "Korean", "Vietnamese", "French", "Greek"
- **Style:** Same as Location chips
- **Selection:** Multiple selection allowed

**6. Flexible Spacer**

**7. Next Button**
- Same style as Location screen "Let's go!" button
- **Text:** "Next"
- **Enabled:** When at least one cuisine selected

### Interactions
- **Back Button:** Navigate to Location screen
- **Chip Tap:** Toggle selection (multiple allowed)
- **Button Tap:** Navigate to Loading screen

---

## Screen 5: Dietary Preferences Screen

### Frame Setup
- **Size:** 402 × 874px
- **Background:** #F6F0E7

### Elements (Top to Bottom)

**1. Header (20px from top)**
- **Layout:** Horizontal row, space-between
- **Left:** Back arrow button (24px, black)
- **Right:** Small mascot (blob.png, 50 × 50px)
- **Padding:** 36px horizontal
- **Margin Bottom:** 40px

**2. Title**
- **Text:** "Any dietary preferences?"
- **Font:** Lusitana Bold, 32px
- **Color:** #000000 (word "dietary" in #F9A21B orange)
- **Line Height:** 40px
- **Margin Bottom:** 16px

**3. Subtitle**
- **Text:** "Halal, gluten-free, vegan —\nI've got you covered"
- **Font:** Jeju Gothic Regular, 16px
- **Color:** rgba(0, 0, 0, 0.5)
- **Line Height:** 24px
- **Margin Bottom:** 32px

**4. Search Input**
- Same as previous screens
- **Placeholder:** "Search dietary preferences"
- **Margin Bottom:** 16px

**5. Dietary Chips (NO LABEL)**
- **Layout:** Flex wrap, horizontal, 12px gap
- **Margin Top:** 16px
- **Chips:** "Vegetarian", "Halal", "Gluten-free", "Vegan", "Dairy-free", "Nut-free", "No seafood", "No pork"
- **Style:** Same as previous chips
- **Selection:** Multiple selection allowed

**6. Flexible Spacer**

**7. Two Buttons (Side by Side)**
- **Layout:** Horizontal row, 12px gap between buttons
- **Position:** 40px from bottom

**Button 1: "Down for anything!"**
- **Width:** 50% (minus 6px for gap)
- **Height:** 56px
- **Background:** #FFFFFF
- **Border:** 2px solid #000000
- **Border Radius:** 28px
- **Text:** "Down for anything!"
- **Font:** Jeju Gothic Regular, 16px, Medium weight
- **Text Color:** #000000
- **Always Enabled**

**Button 2: "Let's go"**
- **Width:** 50% (minus 6px for gap)
- **Height:** 56px
- **Border Radius:** 28px

**Enabled State:**
- **Background:** #000000
- **Text Color:** #FFFFFF

**Disabled State:**
- **Background:** rgba(0, 0, 0, 0.3)
- **Text Color:** rgba(255, 255, 255, 0.6)

### Interactions
- **Back Button:** Navigate to Cuisine screen
- **Chip Tap:** Toggle selection (multiple allowed)
- **"Down for anything!":** Clear selections and navigate to Loading
- **"Let's go":** Navigate to Loading (enabled when ≥1 selected)

---

## Screen 6: Results Screen

### Frame Setup
- **Size:** 402 × 874px
- **Background:** #F6F0E7

### Elements (Top to Bottom)

**1. Header (20px from top)**
- **Layout:** Horizontal row, space-between
- **Left:** Back arrow button (24px, black)
- **Right:** Small mascot (blob.png, 50 × 50px)
- **Padding:** 24px horizontal
- **Margin Bottom:** 32px

**2. Title**
- **Line 1:** "Explore {location}"
  - Font: Lusitana Bold, 32px, Black
- **Line 2:** "{cuisine} restaurants with {dietary options}"
  - Font: Lusitana Bold, 32px, Orange (#F9A21B)
- **Line Height:** 40px
- **Margin Bottom:** 32px

**Title Examples:**
```
Explore Northbridge
Korean restaurants with seafood-free options.

Explore Perth
Japanese restaurants with pork-free options.

Explore Subiaco
Italian restaurants.

Explore Melbourne
restaurants with vegan options, gluten-free options.
```

**3. Masonry Grid (2 Columns)**
- **Layout:** Two columns, staggered/Pinterest style
- **Column Gap:** 16px
- **Card Gap (vertical):** 16px
- **Padding:** 24px horizontal

**Restaurant Card:**
- **Background:** #FFFFFF
- **Border Radius:** 12px
- **Overflow:** Hidden

**Card Elements:**
1. **Image Placeholder**
   - Width: 100%
   - Height: 160px
   - Background: #D3D3D3
   - Text: "Images" (centered, white, 16px)

2. **Card Info Section**
   - Padding: 12px

3. **Restaurant Name**
   - Font: Jeju Gothic Regular, 16px, Semi-bold (600)
   - Color: #000000
   - Margin Bottom: 4px

4. **Rating Row**
   - Layout: Horizontal, gap 4px
   - Star Icon: ⭐ (14px)
   - Rating Text: "4.5" (Jeju Gothic, 14px, black)

### Sample Restaurant Data:
```
1. La Bella - ⭐ 4.5
2. The Golden Fork - ⭐ 4.8
3. Spice Garden - ⭐ 4.3
4. Burger Bliss - ⭐ 4.6
5. Sushi Paradise - ⭐ 4.7
6. Green Leaf Cafe - ⭐ 4.4
7. Mediterranean Delight - ⭐ 4.5
8. Dragon Palace - ⭐ 4.2
```

### Interactions
- **Back Button:** Navigate to Dietary Preferences
- **Card Tap:** Navigate to Restaurant Detail screen

---

## Screen 7: Restaurant Detail Screen

### Frame Setup
- **Size:** 402 × 874px
- **Background:** #F6F0E7
- **Scrollable:** Yes

### Elements (Top to Bottom)

**1. Fixed Header (20px from top)**
- **Layout:** Horizontal row, space-between
- **Left:** Back arrow button (24px, black)
- **Right:** Small mascot (blob.png, 50 × 50px)
- **Padding:** 24px horizontal
- **Background:** #F6F0E7 (to overlay scroll content)
- **Margin Bottom:** 16px

**2. Image Carousel**
- **Width:** 100% (with 24px horizontal margins = 354px)
- **Height:** 240px
- **Background:** #D3D3D3
- **Border Radius:** 16px
- **Text:** "Images" (centered, white, 18px)
- **Margin:** 24px horizontal
- **Margin Bottom:** 24px

**3. Restaurant Info Section**
- **Padding:** 24px horizontal

**3a. Restaurant Name**
- **Text:** "La Bella" (example)
- **Font:** Lusitana Bold, 36px
- **Color:** #000000
- **Margin Bottom:** 8px

**3b. Cuisine Types**
- **Text:** "Spanish-Australian, Lunch, Dinner, Cafe, Dessert..."
- **Font:** Jeju Gothic Regular, 16px
- **Color:** #000000
- **Line Height:** 24px
- **Margin Bottom:** 20px

**3c. Menu Button**
- **Width:** Auto (fit content)
- **Padding:** 12px vertical, 32px horizontal
- **Border Radius:** 24px
- **Border:** 2px solid #000000
- **Background:** #FFFFFF
- **Text:** "Menu"
- **Font:** Jeju Gothic Regular, 16px, Medium weight
- **Text Color:** #000000
- **Margin Bottom:** 24px

**3d. Divider**
- **Height:** 1px
- **Background:** rgba(0, 0, 0, 0.1)
- **Margin:** 24px vertical

**3e. Rating & Price Row**
- **Layout:** Horizontal, space-between
- **Margin Bottom:** 16px

**Left Side (Rating):**
- Star Icon: ⭐ (18px)
- Text: "4.5 (234)" 
- Font: Jeju Gothic, 16px, black
- Gap: 6px

**Right Side (Price):**
- Text: "$$"
- Font: Jeju Gothic, 18px, Semi-bold, black

**3f. Dietary Tags**
- **Layout:** Flex wrap, horizontal, 8px gap
- **Margin Bottom:** 20px

**Individual Tag:**
- Background: #F5F5F5
- Padding: 6px vertical, 12px horizontal
- Border Radius: 12px
- Text: "Vegetarian Options" (example)
- Font: Jeju Gothic, 12px, black

**Sample Tags:**
- "Vegetarian Options"
- "Vegan Options"
- "Gluten-free Options"

**3g. Address & Distance**
- **Layout:** Horizontal row, gap 8px
- **Icon:** Location outline (Ionicons, 20px, rgba(0,0,0,0.5))
- **Margin Bottom:** 12px

**Text Container:**
- Address: "123 Main Street, Northbridge, WA 6003"
- Font: Jeju Gothic, 14px, black, line height 20px
- Distance: "1.2 km away"
- Font: Jeju Gothic, 12px, rgba(0,0,0,0.5), margin top 2px

**3h. Opening Hours**
- **Layout:** Horizontal row, gap 8px
- **Icon:** Time outline (Ionicons, 20px, rgba(0,0,0,0.5))
- **Text:** "Open now • Closes 10:00 PM"
- **Font:** Jeju Gothic, 14px, black
- **Margin Bottom:** 24px

**3i. Divider**
- Same as previous divider

**3j. About Section**
- **Title:** "About"
- **Font:** Lusitana Bold, 20px, black
- **Margin Bottom:** 12px

**Description:**
- **Text:** "La Bella offers an authentic Spanish-Australian fusion dining experience with a cozy atmosphere. Our menu features traditional tapas, paella, and modern Australian dishes with a Mediterranean twist. Perfect for lunch, dinner, or a casual cafe visit."
- **Font:** Jeju Gothic, 14px, black
- **Line Height:** 22px
- **Margin Bottom:** 24px

**3k. Reviews Section**
- **Title:** "Reviews"
- **Font:** Lusitana Bold, 20px, black
- **Margin Bottom:** 12px

**Placeholder:**
- **Text:** "Reviews coming soon"
- **Font:** Jeju Gothic, 14px, rgba(0,0,0,0.5), italic
- **Margin Bottom:** 24px

**Bottom Padding:** 40px

### Interactions
- **Back Button:** Navigate to Results screen
- **Menu Button:** (Future: open menu or link)
- **Scroll:** Vertical scroll for all content

---

## Assets Required

### 1. mascot.png
- **Size:** 150 × 150px minimum
- **Format:** PNG with transparency
- **Content:** Full "ask LUCYY" logo with orange blob and text
- **Usage:** Welcome screen

### 2. blob.png
- **Size:** 50 × 50px minimum (also used at 200 × 200px)
- **Format:** PNG with transparency
- **Content:** Orange blob with eyes only (no text)
- **Usage:** Headers on all other screens, Loading screen (large)

---

## Navigation Flow

```
Welcome
  ↓ (Get Started)
Location
  ↓ (Let's go!)
Loading (2s)
  ↓
Cuisine
  ↓ (Next) | ← (Back to Location)
Loading (2s)
  ↓
Dietary Preferences
  ↓ (Let's go / Down for anything!) | ← (Back to Cuisine)
Loading (2s)
  ↓
Results
  ↓ (Tap restaurant card) | ← (Back to Dietary)
Restaurant Detail
  ← (Back to Results)
```

---

## Figma Setup Instructions

### 1. Create Frames
1. Create 7 frames, each 402 × 874px
2. Name them: Welcome, Location, Loading, Cuisine, DietaryPreferences, Results, RestaurantDetail
3. Set background color to #F6F0E7 for all

### 2. Create Color Styles
- Background: #F6F0E7
- Primary Orange: #F9A21B
- Black: #000000
- White: #FFFFFF
- Gray: #D3D3D3
- Light Gray: #F5F5F5
- Text Secondary: #000000 at 50% opacity
- Disabled: #000000 at 30% opacity

### 3. Create Text Styles
- Heading/32px Bold
- Heading/36px Bold
- Subheading/20px Bold
- Body/18px Regular
- Body/16px Regular
- Body/14px Regular
- Caption/12px Regular

### 4. Create Components

**Chip Component (with variants):**
- Variant 1: Default (white bg, black text)
- Variant 2: Selected (orange bg, white text)
- Auto-layout: Horizontal, padding 12px/24px, gap 0, radius 22.5px

**Button Component (with variants):**
- Variant 1: Enabled (black bg, white text)
- Variant 2: Disabled (gray bg, faded text)
- Auto-layout: Horizontal, padding 16px/0, height 56px, radius 28px

**Outline Button Component:**
- White bg, 2px black border, black text
- Auto-layout: Horizontal, padding 16px/0, height 56px, radius 28px

**Search Input Component:**
- White bg, radius 14px, height 56px
- Icon (20px) + text field
- Auto-layout: Horizontal, padding 16px/20px, gap 12px

**Restaurant Card Component:**
- White bg, radius 12px
- Image placeholder (160px height) + info section (padding 12px)
- Auto-layout: Vertical, gap 0

**Small Mascot Component:**
- 50 × 50px
- Reusable across screens

### 5. Set Up Interactions

**Welcome Screen:**
- "Get Started" button → Click → Navigate to Location (Fade, 300ms)

**Location Screen:**
- Each chip → Click → Toggle variant (selected/unselected)
- "Let's go!" button → Click → Navigate to Loading (Fade, 300ms)
- Button conditional: Only clickable when chip selected or text entered

**Loading Screen:**
- Auto-navigate → After delay (2000ms) → Navigate to next screen (Fade, 300ms)

**Cuisine Screen:**
- Back button → Click → Navigate to Location (Fade, 300ms)
- Each chip → Click → Toggle variant (multiple allowed)
- "Next" button → Click → Navigate to Loading (Fade, 300ms)
- Button conditional: Only clickable when ≥1 chip selected

**Dietary Preferences Screen:**
- Back button → Click → Navigate to Cuisine (Fade, 300ms)
- Each chip → Click → Toggle variant (multiple allowed)
- "Down for anything!" → Click → Navigate to Loading (Fade, 300ms)
- "Let's go" → Click → Navigate to Loading (Fade, 300ms)
- "Let's go" conditional: Only clickable when ≥1 chip selected

**Results Screen:**
- Back button → Click → Navigate to DietaryPreferences (Fade, 300ms)
- Restaurant card → Click → Navigate to RestaurantDetail (Fade, 300ms)

**Restaurant Detail Screen:**
- Back button → Click → Navigate to Results (Fade, 300ms)
- Scroll: Enable vertical scrolling

### 6. Add Content

Use the exact text content provided in each screen specification above.

---

## Copy-Paste Text Content

### Welcome Screen
```
Your Personalised
Foodie Mate

Get Started
```

### Location Screen
```
First,
where shall we eat?

Search destination

Popular searches

Perth CBD
West Perth
Northbridge
Leederville
Subiaco
Fremantle

Let's go!
```

### Loading Screen
```
Crafting places just for you —
hang tight
```

### Cuisine Screen
```
Great! Let's find
something good.
Pick your cuisine.

Search cuisine

Popular cuisines

Italian
Japanese
Chinese
Thai
Mexican
Indian
Korean
Vietnamese
French
Greek

Next
```

### Dietary Preferences Screen
```
Any dietary preferences?

Halal, gluten-free, vegan —
I've got you covered

Search dietary preferences

Vegetarian
Halal
Gluten-free
Vegan
Dairy-free
Nut-free
No seafood
No pork

Down for anything!
Let's go
```

### Results Screen
```
Explore Northbridge
Korean restaurants with seafood-free options.

La Bella
⭐ 4.5

The Golden Fork
⭐ 4.8

Spice Garden
⭐ 4.3

Burger Bliss
⭐ 4.6

Sushi Paradise
⭐ 4.7

Green Leaf Cafe
⭐ 4.4

Mediterranean Delight
⭐ 4.5

Dragon Palace
⭐ 4.2
```

### Restaurant Detail Screen
```
La Bella

Spanish-Australian, Lunch, Dinner, Cafe, Dessert...

Menu

⭐ 4.5 (234)                                    $$

Vegetarian Options
Vegan Options
Gluten-free Options

📍 123 Main Street, Northbridge, WA 6003
   1.2 km away

🕐 Open now • Closes 10:00 PM

About

La Bella offers an authentic Spanish-Australian fusion dining experience with a cozy atmosphere. Our menu features traditional tapas, paella, and modern Australian dishes with a Mediterranean twist. Perfect for lunch, dinner, or a casual cafe visit.

Reviews

Reviews coming soon
```

---

## Quick Checklist

- [ ] Create 7 frames (402 × 874px each)
- [ ] Set background #F6F0E7 on all frames
- [ ] Import mascot.png and blob.png
- [ ] Create color styles (8 colors)
- [ ] Create text styles (7 styles)
- [ ] Create chip component with 2 variants
- [ ] Create button component with 2 variants
- [ ] Create outline button component
- [ ] Create search input component
- [ ] Create restaurant card component
- [ ] Add all text content to each screen
- [ ] Set up click interactions on all buttons and chips
- [ ] Add auto-navigate delays on Loading screens (2000ms)
- [ ] Add fade transitions (300ms) between all screens
- [ ] Add back button interactions
- [ ] Enable scrolling on Restaurant Detail screen
- [ ] Test prototype flow from start to finish

---

## Notes for Client Presentation

1. **Interactive Prototype:** All screens are clickable and navigate properly
2. **Realistic Flow:** Includes loading states and back navigation
3. **Complete Journey:** From welcome to restaurant details
4. **Accurate Styling:** Matches the actual app implementation
5. **Ready for Development:** All measurements and colors documented

---

## Export Settings for Developers

When exporting assets from Figma:
- **Format:** PNG for images, SVG for icons
- **Scale:** @1x, @2x, @3x for iOS
- **Color Profile:** sRGB
- **Naming:** Use kebab-case (e.g., blob-mascot.png)

---

This specification provides everything needed to recreate the Ask Lucyy app interface in Figma Make for client presentations.
