/**
 * Test script for menu scraper
 * 
 * Usage:
 * node test-scraper.js
 * 
 * Or with OpenAI API key:
 * OPENAI_API_KEY=your_key node test-scraper.js
 */

const { testScraper } = require('./utils/menuScraper');

// Test restaurants in Perth (you can add real websites here)
const testRestaurants = [
  {
    name: 'Vegan World Perth',
    website: 'https://www.veganworldperth.com.au',
    dietary: 'Vegan'
  },
  {
    name: 'Azabu',
    website: 'https://azabu.com.au',
    dietary: 'Vegetarian'
  },
  // Add more test cases here
];

async function runTests() {
  const openaiApiKey = process.env.OPENAI_API_KEY;
  
  if (!openaiApiKey) {
    console.log('⚠️  No OPENAI_API_KEY found. Running without AI analysis.');
    console.log('   Set OPENAI_API_KEY environment variable to enable AI analysis.\n');
  }

  for (const restaurant of testRestaurants) {
    await testScraper(
      restaurant.name,
      restaurant.website,
      restaurant.dietary,
      openaiApiKey
    );
    
    console.log('\n' + '='.repeat(50) + '\n');
    
    // Wait 2 seconds between requests to be polite
    await new Promise(resolve => setTimeout(resolve, 2000));
  }

  console.log('✅ All tests complete!');
}

runTests().catch(console.error);
