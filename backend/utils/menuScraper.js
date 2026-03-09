/**
 * Proof-of-Concept Menu Scraper for Perth Restaurants
 * 
 * This module demonstrates web scraping and AI analysis of restaurant menus
 * to filter by dietary restrictions.
 */

const axios = require('axios');
const cheerio = require('cheerio');

/**
 * Scrape menu from a restaurant website
 * @param {string} websiteUrl - Restaurant website URL
 * @returns {Promise<string|null>} - Menu text or null if not found
 */
async function scrapeMenu(websiteUrl) {
  if (!websiteUrl) {
    return null;
  }

  try {
    console.log(`Scraping menu from: ${websiteUrl}`);
    
    // Fetch the website
    const response = await axios.get(websiteUrl, {
      timeout: 10000,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
      }
    });

    const html = response.data;
    const $ = cheerio.load(html);

    // Common menu selectors (adjust based on actual websites)
    const menuSelectors = [
      '.menu',
      '#menu',
      '[class*="menu"]',
      '[id*="menu"]',
      '.food-menu',
      '.dishes',
      '.menu-items',
      'section:contains("Menu")',
      'div:contains("Menu")'
    ];

    let menuText = '';

    // Try each selector
    for (const selector of menuSelectors) {
      const elements = $(selector);
      if (elements.length > 0) {
        elements.each((i, elem) => {
          const text = $(elem).text().trim();
          if (text.length > 50) { // Only consider substantial text
            menuText += text + '\n';
          }
        });
        
        if (menuText.length > 100) {
          break; // Found enough menu content
        }
      }
    }

    // If no menu found with selectors, try to find text containing food-related keywords
    if (menuText.length < 100) {
      const bodyText = $('body').text();
      const foodKeywords = ['appetizer', 'entree', 'main', 'dessert', 'dish', 'served with'];
      
      if (foodKeywords.some(keyword => bodyText.toLowerCase().includes(keyword))) {
        // Extract paragraphs that might contain menu items
        $('p, li, div').each((i, elem) => {
          const text = $(elem).text().trim();
          if (text.length > 20 && text.length < 500) {
            if (foodKeywords.some(keyword => text.toLowerCase().includes(keyword))) {
              menuText += text + '\n';
            }
          }
        });
      }
    }

    if (menuText.length > 100) {
      console.log(`Found menu text (${menuText.length} characters)`);
      return menuText.substring(0, 3000); // Limit to 3000 chars for AI analysis
    }

    console.log('No menu found on website');
    return null;

  } catch (error) {
    console.error('Error scraping menu:', error.message);
    return null;
  }
}

/**
 * Analyze menu with ChatGPT to check for dietary compliance
 * @param {string} menuText - Menu text to analyze
 * @param {string} dietaryPreference - Dietary restriction (e.g., "Vegan")
 * @param {string} openaiApiKey - OpenAI API key
 * @returns {Promise<Object>} - Analysis result with hasOptions, confidence, dishes
 */
async function analyzeMenuWithAI(menuText, dietaryPreference, openaiApiKey) {
  if (!menuText || !openaiApiKey) {
    return {
      hasOptions: false,
      confidence: 0,
      dishes: [],
      error: 'Missing menu text or API key'
    };
  }

  try {
    const prompt = `Analyze this restaurant menu for ${dietaryPreference} options.

Menu:
${menuText}

Please respond in JSON format with:
{
  "hasOptions": true/false,
  "confidence": 0-100 (how confident you are),
  "dishes": ["list of ${dietaryPreference} dish names"],
  "notes": "any important notes about cross-contamination or preparation"
}`;

    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions',
      {
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a dietary restriction expert analyzing restaurant menus. Always respond with valid JSON.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 500
      },
      {
        headers: {
          'Authorization': `Bearer ${openaiApiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const aiResponse = response.data.choices[0].message.content;
    
    // Parse JSON response
    const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      const analysis = JSON.parse(jsonMatch[0]);
      return {
        hasOptions: analysis.hasOptions || false,
        confidence: analysis.confidence || 0,
        dishes: analysis.dishes || [],
        notes: analysis.notes || ''
      };
    }

    return {
      hasOptions: false,
      confidence: 0,
      dishes: [],
      error: 'Could not parse AI response'
    };

  } catch (error) {
    console.error('Error analyzing menu with AI:', error.message);
    return {
      hasOptions: false,
      confidence: 0,
      dishes: [],
      error: error.message
    };
  }
}

/**
 * Test scraper with a specific restaurant
 * @param {string} restaurantName - Restaurant name
 * @param {string} websiteUrl - Website URL
 * @param {string} dietaryPreference - Dietary preference to check
 * @param {string} openaiApiKey - OpenAI API key (optional)
 */
async function testScraper(restaurantName, websiteUrl, dietaryPreference, openaiApiKey = null) {
  console.log(`\n=== Testing Menu Scraper ===`);
  console.log(`Restaurant: ${restaurantName}`);
  console.log(`Website: ${websiteUrl}`);
  console.log(`Checking for: ${dietaryPreference} options\n`);

  // Step 1: Scrape menu
  const menuText = await scrapeMenu(websiteUrl);
  
  if (!menuText) {
    console.log('❌ Could not extract menu from website');
    return {
      success: false,
      restaurant: restaurantName,
      menuFound: false
    };
  }

  console.log('✅ Menu extracted successfully');
  console.log(`Preview: ${menuText.substring(0, 200)}...\n`);

  // Step 2: Analyze with AI (if API key provided)
  if (openaiApiKey) {
    console.log('Analyzing menu with ChatGPT...');
    const analysis = await analyzeMenuWithAI(menuText, dietaryPreference, openaiApiKey);
    
    console.log('\n=== Analysis Results ===');
    console.log(`Has ${dietaryPreference} options: ${analysis.hasOptions ? 'YES' : 'NO'}`);
    console.log(`Confidence: ${analysis.confidence}%`);
    
    if (analysis.dishes && analysis.dishes.length > 0) {
      console.log(`\n${dietaryPreference} dishes found:`);
      analysis.dishes.forEach((dish, i) => {
        console.log(`  ${i + 1}. ${dish}`);
      });
    }
    
    if (analysis.notes) {
      console.log(`\nNotes: ${analysis.notes}`);
    }

    return {
      success: true,
      restaurant: restaurantName,
      menuFound: true,
      menuLength: menuText.length,
      analysis
    };
  }

  return {
    success: true,
    restaurant: restaurantName,
    menuFound: true,
    menuLength: menuText.length,
    menuPreview: menuText.substring(0, 500)
  };
}

module.exports = {
  scrapeMenu,
  analyzeMenuWithAI,
  testScraper
};
