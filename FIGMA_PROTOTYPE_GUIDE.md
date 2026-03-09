# Ask Lucyy - Figma Prototype Guide

## Complete Screen Flow & Interactions

### Navigation Flow
```
Welcome → Location → Loading #1 → Cuisine → Loading #2 → Dietary Preferences → Loading #3 → Results
```

---

## Screen 1: Welcome Screen

### Frame Size
- **Width:** 402px
- **Height:** 874px
- **Background:** #F6F0E7

### Elements

**1. Mascot Image**
- Asset: `mascot.png` (full logo with "ask LUCYY" text)
- Size: 150 x 150px
- Position: Centered horizontally, 100px from top
- Margin bottom: 60px

**2. Tagline Text**
- Text: "Your Personalised\nFoodie Mate"
- Font: JejuGothic Regular (or System fallback)
- Size: 16px
- Color: rgba(0, 0, 0, 0.7)
- Line height: 24px
- Alignment: Center
- Position: 60px below mascot

**3. Get Started Button**
- Width: 100% (with 48px horizontal padding from edges)
- Height: 56px
- Background: rgba(0, 0, 0, 0.8)
- Border radius: 28px
- Text: "Get Started"
- Font: JejuGothic Regular, 16px, Medium weight
- Text color: #FFFFFF
- Position: 60px from bottom

### Interactions
- **Button tap:** Navigate to Location screen with fade transition

---

## Screen 2: Location Screen

### Frame Size
- **Width:** 402px
- **Height:** 874px
- **Background:** #F6F0E7

### Elements

**1. Small Mascot (Header)**
- Asset: `blob.png` (orange blob with eyes only)
- Size: 50 x 50px
- Position: Top right corner, 20px from top, 36px from right

**2. Title**
- Text: "First,\nwhere shall we eat?"
- Font: Lusitana Bold (or System Bold fallback)
- Size: 32px
- Color: #000000
- Line height: 40px
- Position: 40px below header, 36px from left

**3. Search Input**
- Width: 100% (with 36px horizontal padding)
- Height: 56px
- Background: #FFFFFF
- Border radius: 14px
- Padding: 20px horizontal, 16px vertical
- Placeholder: "Search destination"
- Placeholder color: rgba(0, 0, 0, 0.5)
- Icon: Search/magnifying glass (20px, left side, 12px margin right)
- Position: 40px below title

**4. Popular Searches Label**
- Text: "Popular searches"
- Font: JejuGothic Regular, 14px
- Color: rgba(0, 0, 0, 0.5)
- Position: 32px below search input

**5. Location Chips**
- Layout: Flex wrap, horizontal, 12px gap
- Position: 16px below label
- Chips: "Perth CBD", "West Perth", "Northbridge", "Leederville", "Subiaco", "Fremantle"

**Individual Chip:**
- Background: #FFFFFF (default) / #F9A21B (selected)
- Border radius: 22.5px
- Padding: 12px vertical, 24px horizontal
- Text: JejuGothic Regular, 14px
- Text color: #000000 (default) / #FFFFFF (selected)

**6. Let's Go Button**
- Width: 100%
- Height: 56px
- Background: #000000 (enabled) / rgba(0, 0, 0, 0.3) (disabled)
- Border radius: 28px
- Text: "Let's go!"
- Font: JejuGothic Regular, 16px, Medium weight
- Text color: #FFFFFF (enabled) / rgba(255, 255, 255, 0.6) (disabled)
- Position: 40px from bottom

### Interactions
- **Chip tap:** Chip turns orange, button becomes enabled
- **Button tap (when enabled):** Navigate to Loading screen with fade transition
- **Input typing:** Button becomes enabled when text is entered

### States
- **Button disabled:** When no location selected or typed
- **Button enabled:** When location selected or text entered
- **Chip selected:** Orange background, white text

---

## Screen 3: Loading Screen

### Frame Size
- **Width:** 402px
- **Height:** 874px
- **Background:** #F6F0E7

### Elements

**1. Large Mascot**
- Asset: `blob.png`
- Size: 200 x 200px
- Position: Centered horizontally and vertically
- Margin bottom: 60px

**2. Loading Text**
- Text: "Crafting places just for you —\nhang tight"
- Font: JejuGothic Regular, 18px
- Color: #000000
- Line height: 28px
- Alignment: Center
- Position: 60px below mascot

### Interactions
- **Auto-navigate:** After 2 seconds, navigate to next screen with fade transition
- **Used 3 times in flow:**
  - After Location → Goes to Cuisine
  - After Cuisine → Goes to Dietary Preferences
  - After Dietary Preferences → Goes to Results

---

## Screen 4: Cuisine Screen

### Frame Size
- **Width:** 402px
- **Height:** 874px
- **Background:** #F6F0E7

### Elements

**1. Small Mascot (Header)**
- Asset: `blob.png`
- Size: 50 x 50px
- Position: Top right corner, 20px from top, 36px from right

**2. Title**
- Text: "Great! Let's find\nsomething good.\nPick your cuisine."
- Font: Lusitana Bold, 32px
- Color: #000000
- Line height: 40px
- Position: 40px below header, 36px from left

**3. Search Input**
- Same as Location screen
- Placeholder: "Search cuisine"

**4. Popular Cuisines Label**
- Text: "Popular cuisines"
- Font: JejuGothic Regular, 14px
- Color: rgba(0, 0, 0, 0.5)
- Position: 32px below search input

**5. Cuisine Chips**
- Layout: Flex wrap, horizontal, 12px gap
- Position: 16px below label
- Chips: "Italian", "Japanese", "Chinese", "Thai", "Mexican", "Indian", "Korean", "Vietnamese", "French", "Greek"
- Style: Same as Location chips
- **Multiple selection allowed**

**6. Next Button**
- Same as Location screen "Let's go!" button
- Text: "Next"

### Interactions
- **Chip tap:** Toggle selection (can select multiple), chips turn orange when selected
- **Button tap (when enabled):** Navigate to Loading screen with fade transition
- **Button disabled:** When no cuisines selected
- **Button enabled:** When at least one cuisine selected

---

## Screen 5: Dietary Preferences Screen

### Frame Size
- **Width:** 402px
- **Height:** 874px
- **Background:** #F6F0E7

### Elements

**1. Small Mascot (Header)**
- Asset: `blob.png`
- Size: 50 x 50px
- Position: Top right corner, 20px from top, 36px from right

**2. Title**
- Text: "Any dietary preferences?"
- Font: Lusitana Bold, 32px
- Color: #000000
- Special: Word "dietary" in color #F9A21B (orange)
- Line height: 40px
- Position: 40px below header, 36px from left
- Margin bottom: 16px

**3. Subtitle**
- Text: "Halal, gluten-free, vegan —\nI've got you covered"
- Font: JejuGothic Regular, 16px
- Color: rgba(0, 0, 0, 0.5)
- Line height: 24px
- Position: 16px below title
- Margin bottom: 32px

**4. Search Input**
- Same as previous screens
- Placeholder: "Search dietary preferences"

**5. Popular Options Label**
- Text: "Popular options"
- Font: JejuGothic Regular, 14px
- Color: rgba(0, 0, 0, 0.5)
- Position: 32px below search input

**6. Dietary Chips**
- Layout: Flex wrap, horizontal, 12px gap
- Position: 16px below label
- Chips: "Vegetarian", "Halal", "Gluten-free", "Vegan", "Dairy-free", "Nut-free", "No seafood", "No pork"
- Style: Same as previous chips
- **Multiple selection allowed**

**7. Two Buttons (Side by Side)**
- Layout: Horizontal row, 12px gap between buttons
- Position: 40px from bottom

**Button 1: "Down for anything!"**
- Width: 50% (minus 6px for gap)
- Height: 56px
- Background: #FFFFFF
- Border: 2px solid #000000
- Border radius: 28px
- Text: "Down for anything!"
- Font: JejuGothic Regular, 16px, Medium weight
- Text color: #000000

**Button 2: "Let's go"**
- Width: 50% (minus 6px for gap)
- Height: 56px
- Background: #000000 (enabled) / rgba(0, 0, 0, 0.3) (disabled)
- Border radius: 28px
- Text: "Let's go"
- Font: JejuGothic Regular, 16px, Medium weight
- Text color: #FFFFFF (enabled) / rgba(255, 255, 255, 0.6) (disabled)

### Interactions
- **Chip tap:** Toggle selection (multiple allowed), chips turn orange when selected
- **"Down for anything!" tap:** Clear all selections and navigate to Loading screen immediately
- **"Let's go" tap (when enabled):** Navigate to Loading screen with fade transition
- **"Let's go" disabled:** When no dietary preferences selected
- **"Let's go" enabled:** When at least one preference selected

---

## Design System

### Colors
```
Background: #F6F0E7 (Soft Beige)
Primary Orange: #F9A21B
Black: #000000
White: #FFFFFF
Text Primary: #000000
Text Secondary: rgba(0, 0, 0, 0.5)
Disabled: rgba(0, 0, 0, 0.3)
Button Background: rgba(0, 0, 0, 0.8)
```

### Typography
```
Headings: Lusitana Bold, 32px, Line height 40px
Body: JejuGothic Regular, 16-18px, Line height 24-28px
Labels: JejuGothic Regular, 14px
Buttons: JejuGothic Regular, 16px, Medium weight
```

### Spacing
```
Screen padding: 36px horizontal, 40px vertical
Component gaps: 12px (chips), 16px (labels to chips), 32px (major sections), 40px (title to input), 60px (button to bottom)
Top spacer: 100px (Welcome screen only)
Header margin: 20px from top, 40px margin bottom
```

### Border Radius
```
Buttons: 28px (pill shape)
Input fields: 14px
Chips: 22.5px
```

### Component Sizes
```
Large mascot: 200 x 200px (Loading screen)
Medium mascot: 150 x 150px (Welcome screen)
Small mascot: 50 x 50px (Header on other screens)
Button height: 56px
Input height: 56px
Search icon: 20px
```

---

## Figma Prototype Setup

### 1. Create Frames
- Create 6 frames (402 x 874px each)
- Name them: Welcome, Location, Loading, Cuisine, DietaryPreferences, Loading2
- Set background color to #F6F0E7 for all

### 2. Add Components
- Create component for small mascot (reusable across screens)
- Create component for search input (reusable)
- Create component for chip (with default and selected states)
- Create component for primary button (with enabled and disabled states)

### 3. Set Up Interactions

**Welcome Screen:**
- "Get Started" button → Click → Navigate to Location (Fade, 300ms)

**Location Screen:**
- Each chip → Click → Toggle variant (selected/unselected)
- "Let's go!" button → Click → Navigate to Loading (Fade, 300ms)
- Button has conditional: Only clickable when at least one chip selected

**Loading Screen:**
- Auto-navigate → After delay (2000ms) → Navigate to Cuisine (Fade, 300ms)

**Cuisine Screen:**
- Each chip → Click → Toggle variant (selected/unselected, multiple allowed)
- "Next" button → Click → Navigate to Loading2 (Fade, 300ms)
- Button has conditional: Only clickable when at least one chip selected

**Loading2 Screen:**
- Auto-navigate → After delay (2000ms) → Navigate to DietaryPreferences (Fade, 300ms)

**Dietary Preferences Screen:**
- Each chip → Click → Toggle variant (selected/unselected, multiple allowed)
- "Down for anything!" button → Click → Navigate to Loading3 (Fade, 300ms)
- "Let's go" button → Click → Navigate to Loading3 (Fade, 300ms)
- "Let's go" button has conditional: Only clickable when at least one chip selected

### 4. Component Variants

**Chip Component:**
- Variant 1: Default (white background, black text)
- Variant 2: Selected (orange background, white text)

**Button Component:**
- Variant 1: Enabled (black background, white text)
- Variant 2: Disabled (gray background, faded white text)

**Outline Button Component:**
- White background, black border, black text

### 5. Assets Needed
- `mascot.png` - Full logo (150x150px)
- `blob.png` - Orange blob only (50x50px for small, 200x200px for large)

---

## Quick Setup Checklist

- [ ] Create 6 frames (402 x 874px)
- [ ] Set background #F6F0E7 on all frames
- [ ] Import mascot.png and blob.png
- [ ] Create chip component with 2 variants
- [ ] Create button component with 2 variants
- [ ] Add all text elements with correct fonts and colors
- [ ] Set up click interactions on all buttons and chips
- [ ] Add auto-navigate delays on Loading screens (2000ms)
- [ ] Add fade transitions (300ms) between all screens
- [ ] Test prototype flow from start to finish

---

## Data to Pass Between Screens

**Location → Loading → Cuisine:**
- Selected location (string)

**Cuisine → Loading → Dietary Preferences:**
- Selected location (string)
- Selected cuisines (array of strings)

**Dietary Preferences → Loading → Results:**
- Selected location (string)
- Selected cuisines (array of strings)
- Selected dietary preferences (array of strings)

---

## Notes

- All transitions use fade animation (300ms)
- Loading screens auto-advance after 2 seconds
- Multiple chip selection allowed on Cuisine and Dietary screens
- Single selection on Location screen
- Buttons disabled state shows reduced opacity
- Selected chips change background to orange (#F9A21B)
- Use system fonts as fallback if custom fonts unavailable
