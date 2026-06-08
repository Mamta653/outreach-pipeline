const axios = require('axios');
require('dotenv').config();

async function findLookalikeCompanies(seedDomain) {
  console.log(`\n Stage 1: Finding companies similar to ${seedDomain}...`);
  
  try {
    const response = await axios.post(
      'https://api.ocean.io/v1/lookalikes',
      {
        domain: seedDomain,
        limit: 10
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OCEAN_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const companies = response.data.companies || response.data;
    console.log(`Found ${companies.length} similar companies`);
    return companies;

  } catch (error) {
    console.error(' Stage 1 failed:', error.response?.data || error.message);
    return [];
  }
}

module.exports = { findLookalikeCompanies };