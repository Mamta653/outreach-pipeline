# Automated Cold Outreach Pipeline

A fully automated B2B cold outreach pipeline built for Vocallabs/Subspace SDE Intern Assignment.

## What it does
Takes one company domain as input and automatically:
1. Finds similar/lookalike companies (Ocean.io)
2. Finds decision makers with emails (Prospeo)
3. Sends personalized outreach emails (Brevo)

Zero human involvement after the initial input.

## Tech Stack
- Node.js
- Axios
- Dotenv

## Project Structure
outreach-pipeline/
├── index.js          # Main entry point
├── stages/
│   ├── stage1.js     # Ocean.io - Find lookalike companies
│   ├── stage2.js     # Prospeo - Find decision makers
│   ├── stage3.js     # Eazyreach (replaced by Prospeo)
│   └── stage4.js     # Brevo - Send emails
├── .env              # API keys (not committed)
└── package.json
## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure API keys in .env
OCEAN_API_KEY=your_key
PROSPEO_API_KEY=your_key
BREVO_API_KEY=your_key
SENDER_EMAIL=you@yourdomain.com
SENDER_NAME=Your Name
### 3. Run the pipeline
```bash
node index.js vocallabs.ai
```

## How it works

### Stage 1 — Find Lookalike Companies
Uses Ocean.io API to find companies similar to the seed domain based on firmographics and market segment.

### Stage 2 — Find Decision Makers
Uses Prospeo API to find C-suite and VP level contacts with verified emails for each company.

### Stage 3 — Send Outreach Emails
Uses Brevo API to send personalized cold outreach emails with a safety checkpoint before firing.

## Safety Checkpoint
Before emails are sent, the pipeline shows a summary of all contacts and waits 5 seconds — giving the user a chance to cancel with Ctrl+C.

## API Rate Limiting
Each stage includes a 1 second delay between API calls to respect rate limits.