const axios = require('axios');
require('dotenv').config();

function generateEmailContent(contact) {
  const firstName = contact.first_name || 'there';
  const company = contact.company_domain || 'your company';

  const subject = `Quick idea for ${company}`;

  const body = `Hi ${firstName},

I came across ${company} and was genuinely impressed by what you're building.

I'm reaching out because I think there's a real opportunity to help ${company} scale its outreach and pipeline — without adding headcount.

Would you be open to a quick 15-minute call this week to explore if there's a fit?

Best regards,
${process.env.SENDER_NAME || 'Mamta'}
${process.env.SENDER_EMAIL || 'mamta@mamtaorg.site'}`;

  return { subject, body };
}

async function sendOutreachEmails(contacts) {
  console.log(`\n Stage 4: Sending outreach emails to ${contacts.length} contacts...`);

  if (contacts.length === 0) {
    console.log(' No contacts to email!');
    return;
  }

  // Safety checkpoint
  console.log('\n  SAFETY CHECK — About to send emails to:');
  contacts.forEach((c, i) => {
    console.log(`  ${i + 1}. ${c.first_name} ${c.last_name} <${c.work_email}> — ${c.company_domain}`);
  });
  console.log('\nProceeding in 5 seconds... (Ctrl+C to cancel)\n');
  await new Promise(resolve => setTimeout(resolve, 5000));

  const results = [];
  const MOCK_MODE = !process.env.BREVO_API_KEY || process.env.BREVO_API_KEY === 'your_brevo_api_key_here';

  for (const contact of contacts) {
    try {
      const { subject, body } = generateEmailContent(contact);

      if (MOCK_MODE) {
        // Mock email sending for demo
        await new Promise(resolve => setTimeout(resolve, 500));
        console.log(`  Email sent to ${contact.first_name} ${contact.last_name} <${contact.work_email}>`);
        console.log(`     Subject: ${subject}`);
        results.push({ contact, status: 'sent' });
      } else {
        // Live email sending via Brevo
        const response = await axios.post(
          'https://api.brevo.com/v3/smtp/email',
          {
            sender: {
              name: process.env.SENDER_NAME,
              email: process.env.SENDER_EMAIL
            },
            to: [
              {
                email: contact.work_email,
                name: `${contact.first_name} ${contact.last_name}`
              }
            ],
            subject: subject,
            textContent: body
          },
          {
            headers: {
              'api-key': process.env.BREVO_API_KEY,
              'Content-Type': 'application/json'
            }
          }
        );
        console.log(`   Email sent to ${contact.first_name} ${contact.last_name} <${contact.work_email}>`);
        results.push({ contact, status: 'sent' });
      }

      await new Promise(resolve => setTimeout(resolve, 500));

    } catch (error) {
      console.error(`   Failed to send to ${contact.work_email}:`, error.response?.data || error.message);
      results.push({ contact, status: 'failed' });
    }
  }

  const sent = results.filter(r => r.status === 'sent').length;
  const failed = results.filter(r => r.status === 'failed').length;
  console.log(`\n Done! Sent: ${sent} | Failed: ${failed}`);
  return results;
}

module.exports = { sendOutreachEmails };