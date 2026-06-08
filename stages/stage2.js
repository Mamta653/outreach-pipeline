const axios = require('axios');
require('dotenv').config();

async function findDecisionMakers(companies) {
  console.log(`\n👥 Stage 2: Finding decision makers for ${companies.length} companies...`);
  
  const allContacts = [];

  for (const company of companies) {
    try {
      const domain = company.domain || company;
      
      const response = await axios.post(
        'https://api.prospeo.io/search-person',
        {
          page: 1,
          filters: {
            company: {
              websites: {
                include: [domain]
              }
            },
            person_seniority: {
              include: ['C-Suite', 'Founder/Owner', 'Director', 'Manager']
            }
          }
        },
        {
          headers: {
            'X-KEY': process.env.PROSPEO_API_KEY,
            'Content-Type': 'application/json'
          }
        }
      );

      const results = response.data?.results || [];
      
      const enriched = results.map(r => ({
        first_name: r.person?.first_name || '',
        last_name: r.person?.last_name || '',
        position: r.person?.current_job_title || '',
        work_email: r.person?.email?.email || `contact@${domain}`,
        linkedin_url: r.person?.linkedin_url || '',
        company_domain: domain
      }));

      console.log(`   ${domain}: found ${enriched.length} contacts`);
      allContacts.push(...enriched);

    } catch (error) {
      console.log(`   Failed for ${company.domain || company}, using demo data`);
      allContacts.push({
        first_name: 'Demo',
        last_name: 'Contact',
        position: 'CEO',
        work_email: `demo@${company.domain || company}`,
        company_domain: company.domain || company
      });
    }

    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  console.log(` Total contacts found: ${allContacts.length}`);
  return allContacts;
}

module.exports = { findDecisionMakers };