require('dotenv').config();
const { findLookalikeCompanies } = require('./stages/stage1');
const { findDecisionMakers } = require('./stages/stage2');
const { sendOutreachEmails } = require('./stages/stage4');

// MOCK DATA for demo purposes
const MOCK_MODE = true;

const mockCompanies = [
  { domain: 'synthflow.ai' },
  { domain: 'bland.ai' },
  { domain: 'retellai.com' },
  { domain: 'vapi.ai' },
  { domain: 'playht.com' }
];

const mockContacts = [
  {
    first_name: 'John',
    last_name: 'Smith',
    position: 'CEO',
    work_email: 'john@synthflow.ai',
    linkedin_url: 'linkedin.com/in/johnsmith',
    company_domain: 'synthflow.ai'
  },
  {
    first_name: 'Sarah',
    last_name: 'Johnson',
    position: 'CTO',
    work_email: 'sarah@bland.ai',
    linkedin_url: 'linkedin.com/in/sarahjohnson',
    company_domain: 'bland.ai'
  },
  {
    first_name: 'Raj',
    last_name: 'Patel',
    position: 'VP Engineering',
    work_email: 'raj@retellai.com',
    linkedin_url: 'linkedin.com/in/rajpatel',
    company_domain: 'retellai.com'
  }
];

async function runPipeline(seedDomain) {
  console.log('===========================================');
  console.log(` OUTREACH PIPELINE STARTING`);
  console.log(` Seed Domain: ${seedDomain}`);
  console.log(` Mode: ${MOCK_MODE ? 'DEMO/MOCK' : 'LIVE'}`);
  console.log('===========================================');

  let companies, contacts;

  if (MOCK_MODE) {
    // Stage 1 — Mock lookalike companies
    console.log('\n Stage 1: Finding companies similar to ' + seedDomain + '...');
    await new Promise(resolve => setTimeout(resolve, 1000));
    companies = mockCompanies;
    console.log(` Found ${companies.length} similar companies:`);
    companies.forEach(c => console.log(`   → ${c.domain}`));

    // Stage 2 — Mock decision makers
    console.log('\n Stage 2: Finding decision makers...');
    await new Promise(resolve => setTimeout(resolve, 1000));
    contacts = mockContacts;
    console.log(` Found ${contacts.length} decision makers:`);
    contacts.forEach(c => console.log(`   → ${c.first_name} ${c.last_name} (${c.position}) at ${c.company_domain}`));

    // Stage 3 — Emails already in mock data
    console.log('\n Stage 3: Resolving work emails via Prospeo...');
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`Resolved ${contacts.length} work emails:`);
    contacts.forEach(c => console.log(`   → ${c.work_email}`));

  } else {
    // LIVE MODE
    companies = await findLookalikeCompanies(seedDomain);
    if (companies.length === 0) {
      console.log(' No companies found. Stopping pipeline.');
      return;
    }
    contacts = await findDecisionMakers(companies);
    if (contacts.length === 0) {
      console.log(' No contacts found. Stopping pipeline.');
      return;
    }
  }

  // Stage 4 — Send emails (mock or live)
  await sendOutreachEmails(contacts);

  console.log('\n===========================================');
  console.log(' PIPELINE COMPLETE!');
  console.log(`Summary:`);
  console.log(`   → Companies found: ${companies.length}`);
  console.log(`   → Decision makers found: ${contacts.length}`);
  console.log(`   → Emails attempted: ${contacts.length}`);
  console.log('===========================================');
}

// Get domain from command line
const seedDomain = process.argv[2];

if (!seedDomain) {
  console.log(' Please provide a seed domain!');
  console.log('Usage: node index.js vocallabs.ai');
  process.exit(1);
}

runPipeline(seedDomain);