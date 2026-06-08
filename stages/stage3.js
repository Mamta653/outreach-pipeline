const axios = require('axios');
require('dotenv').config();

async function resolveEmails(contacts) {
  console.log(`\n Stage 3: Resolving work emails for ${contacts.length} contacts...`);
  
  const enrichedContacts = [];

  for (const contact of contacts) {
    try {
      const linkedinUrl = contact.linkedin_url || contact.linkedin;

      if (!linkedinUrl) {
        console.log(`   No LinkedIn URL for ${contact.first_name} ${contact.last_name}, skipping...`);
        continue;
      }

      const response = await axios.post(
        'https://studio.eazyreach.app/api/v1/reveal',
        {
          linkedin_url: linkedinUrl
        },
        {
          headers: {
            'Authorization': `Bearer ${process.env.EAZYREACH_API_KEY}`,
            'Content-Type': 'application/json'
          }
        }
      );

      const email = response.data?.email || response.data?.work_email;

      if (email) {
        console.log(`   ${contact.first_name} ${contact.last_name}: ${email}`);
        enrichedContacts.push({
          ...contact,
          work_email: email
        });
      } else {
        console.log(`   No email found for ${contact.first_name} ${contact.last_name}`);
      }

      // Rate limit — wait 1 second between requests
      await new Promise(resolve => setTimeout(resolve, 1000));

    } catch (error) {
      console.error(`  Failed for contact:`, error.response?.data || error.message);
    }
  }

  console.log(` Total emails resolved: ${enrichedContacts.length}`);
  return enrichedContacts;
}

module.exports = { resolveEmails };