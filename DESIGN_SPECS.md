# Ask Lucyy - Design Specifications for Figma

## Color Palette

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

## Typography

**Fonts:**
- Headings: Lusitana (Bold & Regular)
- Body: JejuGothic (Regular)

**Font Sizes:**
- Large Heading: 32px (Location screen title)
- Body Text: 16-18px
- Tagline: 16px
- Button Text: 16px
- Small Text: 14px (chips, labels)

**Line Heights:**
- Heading: 40px
- Body: 24-28px

---

## Screen 1: Welcome Screen

### Layout
- **Canvas Size:** 402 x 874 (iPhone dimensions)
- **Background:** #F6F0E7

### Components

**Mascot (Full with "ask LUCYY" branding)**
- Position: Centered horizontally
- Top margin: 100px from top
- Size: 150 x 150px
- Image: mascot.png

**Tagline**
- Text: "Your Personalised\nFoodie Mate"
- Font: JejuGothic Regular, 16px
- Color: rgba(0, 0, 0, 0.7)
- Line height: 24px
- Alignment: Center
- Position: 60px below mascot

**Get Started Button**
- Width: 100% (with 48px horizontal padding)
- Height: 56px
- Background: rgba(0, 0, 0, 0.8)
- Border radius: 28px
- Text: "Get Started"
- Font: JejuGothic Regular, 16px, Medium weight
- Text color: #FFFFFF
- Position: 60px from bottom

---

## Screen 2: Location Screen

### Layout
- **Canvas Size:** 402 x 874
- **Background:** #F6F0E7
- **Horizontal padding:** 36px

### Components

**Small Mascot (Blob only)**
- Position: Top right corner
- Top margin: 20px
- Size: 50 x 50px
- Image: blob.png

**Title**
- Text: "First,\nwhere shall we eat?"
- Font: Lusitana Bold, 32px
- Color: #000000
- Line height: 40px
- Position: 40px below header

**Search Input**
- Width: 100%
- Height: 56px
- Background: #FFFFFF
- Border radius: 14px
- Padding: 16px horizontal, 20px vertical
- Placeholder: "Search destination"
- Placeholder color: rgba(0, 0, 0, 0.5)
- Icon: Search/magnifying glass (20px, left side, 12px margin right)
- Position: 40px below title

**Popular Searches Label**
- Text: "Popular searches"
- Font: JejuGothic Regular, 14px
- Color: rgba(0, 0, 0, 0.5)
- Position: 32px below search input

**Chips Container**
- Layout: Flex wrap, horizontal
- Gap: 12px between chips
- Position: 16px below label

**Individual Chip**
- Background: #FFFFFF
- Border radius: 22.5px
- Padding: 12px vertical, 24px horizontal
- Text: JejuGothic Regular, 14px
- Text color: #000000
- Chips: "Perth CBD", "West Perth", "Northbridge", "Leederville", "Subiaco", "Fremantle"

**Let's Go Button**
- Width: 100%
- Height: 56px
- Background: #000000 (enabled) / rgba(0, 0, 0, 0.3) (disabled)
- Border radius: 28px
- Text: "Let's go!"
- Font: JejuGothic Regular, 16px, Medium weight
- Text color: #FFFFFF (enabled) / rgba(255, 255, 255, 0.6) (disabled)
- Position: Bottom (40px from bottom)

---

## Screen 3: Loading Screen

### Layout
- **Canvas Size:** 402 x 874
- **Background:** #F6F0E7

### Components

**Large Mascot (Blob only)**
- Position: Centered horizontally and vertically
- Size: 200 x 200px
- Image: blob.png

**Loading Text**
- Text: "Crafting places just for you —\nhang tight"
- Font: JejuGothic Regular, 18px
- Color: #000000
- Line height: 28px
- Alignment: Center
- Position: 60px below mascot

---

## Spacing System

- **Extra Small:** 12px
- **Small:** 16px
- **Medium:** 20px, 24px
- **Large:** 32px, 36px
- **Extra Large:** 40px, 48px, 60px
- **Top spacer:** 100px

## Border Radius

- **Buttons:** 28px (pill shape)
- **Input fields:** 14px
- **Chips:** 22.5px

## Component States

### Buttons
- **Default:** Black background, white text
- **Disabled:** 30% opacity black, 60% opacity white text
- **Active/Pressed:** 80% opacity

### Input
- **Default:** White background
- **Focus:** (Same as default, no special state)

### Chips
- **Default:** White background
- **Pressed:** 70% opacity

---

## Assets Needed

1. **mascot.png** - Full mascot with "ask LUCYY" branding (150x150px)
2. **blob.png** - Orange blob with eyes only (50x50px for small, 200x200px for large)
3. **Search icon** - Magnifying glass (20x20px)

---

## Notes

- All screens use the same soft beige background (#F6F0E7)
- Maintain consistent 48px or 36px horizontal padding
- Use system fonts as placeholders until custom fonts are loaded
- All interactive elements should have subtle opacity changes on press
- Navigation uses fade transitions between screens
