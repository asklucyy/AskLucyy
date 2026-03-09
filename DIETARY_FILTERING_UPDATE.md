# Dietary Filtering & Labeling Update

## Summary of Changes

Updated the dietary filtering and result-labeling logic in the Ask Lucyy app to use safer, more accurate wording that distinguishes between "venue is completely free of X" and "venue has X-free menu options."

---

## 1. Updated Functions

### `convertDietaryToLabel(preference: string): string`

**Location:** `/src/screens/ResultsScreen.tsx`

**Purpose:** Converts user-selected dietary preferences into user-friendly, accurate labels.

**Key Logic:**
- **"No X" preferences** (e.g., "No seafood", "No pork") → Converted to **"X-free options available"**
- **Standard preferences** (e.g., "Vegetarian", "Halal") → Converted to **"vegetarian options"**, **"halal options"**
- Uses cautious wording to avoid absolute claims unless explicitly verified

**Code:**
```typescript
const convertDietaryToLabel = (preference: string): string => {
  const lowerPref = preference.toLowerCase();
  
  // Handle "no X" preferences - convert to "X-free options available"
  if (lowerPref.startsWith('no ')) {
    const item = lowerPref.substring(3); // Remove "no "
    return `${item}-free options available`;
  }
  
  // Handle other dietary preferences
  const conversionMap: { [key: string]: string } = {
    'vegetarian': 'vegetarian options',
    'vegan': 'vegan options',
    'halal': 'halal options',
    'gluten-free': 'gluten-free options',
    'dairy-free': 'dairy-free options',
    'nut-free': 'nut-free options',
  };
  
  return conversionMap[lowerPref] || preference;
};
```

---

### `generateTitleText(): string`

**Location:** `/src/screens/ResultsScreen.tsx`

**Purpose:** Generates the dynamic title text for the Results screen based on user selections.

**Key Logic:**
- Combines cuisine and dietary preferences into natural-sounding phrases
- Uses the converted dietary labels from `convertDietaryToLabel()`
- Formats differently based on what filters are present:
  - **Both cuisine + dietary:** "{cuisine} restaurants with {dietary options}"
  - **Only cuisine:** "{cuisine} restaurants"
  - **Only dietary:** "restaurants with {dietary options}"

**Code:**
```typescript
const generateTitleText = () => {
  const cuisineText = cuisines && cuisines.length > 0 ? cuisines.join(', ') : '';
  const dietaryLabels = dietaryPreferences && dietaryPreferences.length > 0
    ? dietaryPreferences.map(convertDietaryToLabel)
    : [];
  
  // Build the title based on what filters are present
  if (cuisineText && dietaryLabels.length > 0) {
    // Both cuisine and dietary: "{cuisine} restaurants with {dietary options}"
    return `${cuisineText} restaurants with ${dietaryLabels.join(', ')}`;
  } else if (cuisineText) {
    // Only cuisine: "{cuisine} restaurants"
    return `${cuisineText} restaurants`;
  } else if (dietaryLabels.length > 0) {
    // Only dietary: "restaurants with {dietary options}"
    return `restaurants with ${dietaryLabels.join(', ')}`;
  }
  
  return 'restaurants';
};
```

---

## 2. What Changed

### Before:
```
Title: "Explore Northbridge' No seafood, Korean restaurants."
```
**Problem:** Misleading - sounds like the restaurant has zero seafood

### After:
```
Title: "Explore Northbridge' Korean restaurants with seafood-free options available."
```
**Benefit:** Clear, accurate - indicates the restaurant has seafood-free menu options

---

## 3. Key Distinctions

### Two Concepts Separated:

1. **"Venue is completely free of X"**
   - Requires explicit verification in restaurant data
   - Would use absolute wording like "seafood-free restaurant"
   - NOT currently used (future feature)

2. **"Venue has X-free menu options"** ✅ (Current Implementation)
   - Default interpretation for all dietary preferences
   - Uses cautious wording: "options available", "dishes available"
   - Safe and accurate for users

---

## 4. Reusable Pattern

This pattern applies to all dietary preferences:

| User Selection | Converted Label |
|----------------|-----------------|
| No seafood | seafood-free options available |
| No pork | pork-free options available |
| Dairy-free | dairy-free options |
| Gluten-free | gluten-free options |
| Nut-free | nut-free options |
| Vegetarian | vegetarian options |
| Vegan | vegan options |
| Halal | halal options |

**Pattern:** Always use "options" or "options available" to indicate accommodation, not absolute exclusion.

---

## 5. Example Outputs

### Example 1: No seafood + Korean
**User Selections:**
- Location: Fremantle
- Dietary: No seafood
- Cuisine: Korean

**Output:**
```
Explore Fremantle'
Korean restaurants with seafood-free options available.
```

---

### Example 2: No pork + Japanese
**User Selections:**
- Location: Perth
- Dietary: No pork
- Cuisine: Japanese

**Output:**
```
Explore Perth'
Japanese restaurants with pork-free options available.
```

---

### Example 3: Dairy-free + Brunch (multiple cuisines)
**User Selections:**
- Location: Melbourne
- Dietary: Dairy-free
- Cuisine: Cafe, Breakfast (assuming "brunch" maps to these)

**Output:**
```
Explore Melbourne'
Cafe, Breakfast restaurants with dairy-free options.
```

---

### Example 4: Multiple dietary preferences
**User Selections:**
- Location: Northbridge
- Dietary: Vegan, Gluten-free
- Cuisine: Italian

**Output:**
```
Explore Northbridge'
Italian restaurants with vegan options, gluten-free options.
```

---

### Example 5: Only dietary, no cuisine
**User Selections:**
- Location: Perth CBD
- Dietary: Halal
- Cuisine: (none)

**Output:**
```
Explore Perth CBD'
restaurants with halal options.
```

---

### Example 6: Only cuisine, no dietary
**User Selections:**
- Location: Subiaco
- Dietary: (none)
- Cuisine: Thai

**Output:**
```
Explore Subiaco'
Thai restaurants.
```

---

## 6. Safety & Accuracy

### Safety Measures:
✅ **No absolute claims** unless explicitly verified in data  
✅ **Cautious wording** ("options available", "can accommodate")  
✅ **Clear distinction** between "venue is X-free" vs "venue has X-free options"  
✅ **User-friendly labels** that accurately represent what's available  

### Future Enhancement:
When integrating with Google Places API or other data sources, we can add a flag to restaurant data:
```typescript
type Restaurant = {
  // ... existing fields
  fullyFreeOf?: string[]; // e.g., ['seafood', 'pork'] - explicitly verified
  hasOptionsFor?: string[]; // e.g., ['vegan', 'gluten-free'] - has menu options
};
```

Then use absolute wording only when `fullyFreeOf` is confirmed.

---

## 7. Code Comments Added

Added comprehensive comments in the code explaining:
- The distinction between "fully free of X" and "has X-free options"
- Why we use cautious wording by default
- How the conversion logic works
- The format of generated titles

---

## 8. Testing

To test the updated logic:

1. **Navigate through the app:**
   - Welcome → Location (select any) → Cuisine (select Korean) → Dietary (select "No seafood")

2. **Expected Result:**
   - Results screen title: "Explore [Location]' Korean restaurants with seafood-free options available."

3. **Try different combinations:**
   - No pork + Japanese
   - Dairy-free + multiple cuisines
   - Vegan + Gluten-free + Italian

All should display accurate, user-safe wording.

---

## 9. Summary

**What was fixed:**
- Misleading dietary labels that sounded like absolute claims
- Confusing wording like "No seafood, Korean restaurants"

**What was implemented:**
- Safe, accurate labels like "seafood-free options available"
- Clear distinction between "fully free" and "has options"
- Reusable pattern for all dietary preferences
- Comprehensive code comments

**Result:**
Users now see accurate, helpful information that doesn't mislead them about restaurant offerings.
