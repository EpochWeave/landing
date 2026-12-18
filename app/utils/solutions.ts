// The automations we sell first. Feeds the nav, homepage, /solutions/* pages, footer,
// sitemap routes and structured data. Figures carry a source link; keep it that way.
export interface Solution {
  slug: string
  name: string
  /** One line under the name in the nav */
  short: string
  title: string
  description: string
  h1: string
  lead: string
  /** Which component from app/components/solution shows it */
  demo: 'order' | 'invoice' | 'call' | 'knowledge' | 'payments'
  steps: { name: string, text: string }[]
  checksTitle: string
  checks: string[]
  /** [file in public/assets/icons, name] */
  tools: [string, string][]
  fact?: { title: string, text: string, source: string, href: string }
  test: string
  faq: { q: string, a: string }[]
  /** Preselects this service in the contact form */
  service: 'ai-integration' | 'ai-automation' | 'custom-systems'
  posts: string[]
}

export const solutions: Solution[] = [
  {
    slug: 'order-entry-automation',
    name: 'Order entry',
    short: 'Emailed orders into your ERP or accounts',
    title: 'Sales Order Entry Automation for Wholesalers | EpochWeave',
    description: 'An AI agent reads purchase orders from email, PDF, Excel and WhatsApp, matches your SKUs and prices, and drafts the sales order for approval.',
    h1: 'Sales order entry automation for wholesalers',
    lead: 'Customers order in their own words, by email, PDF, spreadsheet and WhatsApp. The agent turns each one into a sales order in your system and asks you about the lines it cannot settle.',
    demo: 'order',
    steps: [
      { name: 'Reads the order as it arrives', text: 'It watches the orders inbox and opens the attachment, whether that is a clean PDF, a phone photo or three lines of text.' },
      { name: 'Matches it to your products', text: '"Blue gloves lrg" becomes GLV-BLU-L, using your catalogue, the customer\'s past orders and their own part numbers.' },
      { name: 'Compares it with your records', text: 'Price list, stock, credit limit, minimum order and delivery address are checked line by line.' },
      { name: 'Drafts, asks, then posts', text: 'Clean orders are drafted in full. Anything odd goes to a person with both values side by side, and the approved order is posted.' }
    ],
    checksTitle: 'What stops an order and asks you',
    checks: ['A price that differs from the customer\'s list', 'A product it cannot match with confidence', 'The same PO number sent twice', 'A new delivery address', 'An order over the credit limit', 'A quantity far from what this customer usually buys'],
    tools: [['outlook', 'Outlook'], ['gmail', 'Gmail'], ['whatsapp', 'WhatsApp'], ['pdf', 'PDF'], ['xlsx', 'Excel'], ['quickbooks', 'QuickBooks'], ['xero', 'Xero'], ['slack', 'Slack']],
    fact: { title: 'What typing costs', text: 'Typing in one sales order takes a median of 11 to 12 minutes, according to APQC figures quoted by Settlers.', source: 'Read the Settlers wholesale playbook', href: 'https://settlers.tech/playbooks/wholesale' },
    test: 'Send a few real orders with the customer names removed. You get back every line we read, the SKU we matched and what we would have asked you.',
    faq: [
      { q: 'Our customers all use different formats. Does that matter?', a: 'That is the reason to use AI here. Older tools need a template for each layout. A language model reads the order the way a person does, so a new layout needs no setup.' },
      { q: 'What if our ERP has no API?', a: 'We look for another safe way in, such as a file import your ERP already supports. If there is none, we tell you before you pay for anything.' },
      { q: 'Can a wrong order get through?', a: 'It can, as it can with a person typing. At the start every order waits for approval. You decide later which customers may go straight through, once you have seen the results.' }
    ],
    service: 'ai-automation',
    posts: ['automate-purchase-order-entry', 'reduce-manual-data-entry-small-business']
  },
  {
    slug: 'invoice-processing-automation',
    name: 'Invoice checking',
    short: 'Supplier bills matched before you pay',
    title: 'AI Invoice Processing and Three-Way Matching | EpochWeave',
    description: 'AI reads supplier invoices, matches them to the purchase order and delivery note, flags overcharges and duplicates, and drafts the bill in your accounts.',
    h1: 'AI invoice processing that checks before you pay',
    lead: 'Each supplier invoice is read, then matched three ways: what was billed, what you ordered and what arrived. Bills that agree are drafted in your accounts. The rest are held, with the reason written on them.',
    demo: 'invoice',
    steps: [
      { name: 'Collects invoices from everywhere', text: 'Email attachments, supplier portals and scans end up in one queue, with the supplier, date, tax and every line read out.' },
      { name: 'Finds the order and delivery', text: 'It looks up the purchase order and the goods received note, even when the invoice quotes the wrong reference.' },
      { name: 'Compares line by line', text: 'Quantity, unit price, tax and bank details are checked against your records.' },
      { name: 'Drafts the bill or the query', text: 'A match becomes a draft bill, coded to the right account. A mismatch becomes a note to the supplier, ready for you to send.' }
    ],
    checksTitle: 'What gets held for a person',
    checks: ['Units billed and never received', 'A unit price above the agreed one', 'An invoice already paid under another number', 'Bank details that have changed', 'Tax that does not add up', 'A supplier you have not bought from before'],
    tools: [['outlook', 'Outlook'], ['pdf', 'PDF'], ['xlsx', 'Excel'], ['google-drive', 'Google Drive'], ['xero', 'Xero'], ['quickbooks', 'QuickBooks'], ['slack', 'Slack']],
    fact: { title: 'What an invoice costs', text: 'The average company spends $10.18 to process one invoice and the best performers spend $2.36, according to Medius, citing Ardent Partners.', source: 'Read the Medius article', href: 'https://www.medius.com/blog/how-much-does-cost-process-invoice-where-you-save/' },
    test: 'Send a few supplier invoices with their orders. You get back the extracted fields, the matches and the differences we found.',
    faq: [
      { q: 'Does it pay the invoices?', a: 'No. It prepares bills and a person releases the money. We recommend keeping it that way.' },
      { q: 'Our accounting software already scans invoices. Why add this?', a: 'If scanning is all you need, keep it. This is for the next step: comparing the bill with the order and the delivery, and writing the query when they differ.' },
      { q: 'What happens with a poor scan?', a: 'The agent marks the fields it could not read and asks. It does not fill them with a guess.' }
    ],
    service: 'ai-automation',
    posts: ['reduce-manual-data-entry-small-business', 'automate-purchase-order-entry']
  },
  {
    slug: 'ai-phone-agent',
    name: 'Phone agent',
    short: 'Calls answered, jobs booked, notes saved',
    title: 'AI Phone Agent for Field Service and Clinics | EpochWeave',
    description: 'An AI phone agent answers when your team cannot, checks the customer and the diary, books the visit and hands urgent calls to a person.',
    h1: 'An AI phone agent for field service and clinics',
    lead: 'It picks up when the line is busy or the office is closed, finds the caller in your records, books a real slot and writes up the call. Urgent calls go to a person.',
    demo: 'call',
    steps: [
      { name: 'Answers and says what it is', text: 'Callers are told they are speaking to an AI assistant, and can ask for a person at any point.' },
      { name: 'Looks the caller up', text: 'Name, address, past jobs and open quotes come from your CRM while they talk.' },
      { name: 'Books against the real diary', text: 'It offers times your team has free, by skill and by area, and holds the slot.' },
      { name: 'Leaves everything written down', text: 'The job, the summary and the recording land in the customer record before the next call.' }
    ],
    checksTitle: 'What goes to a person straight away',
    checks: ['Anything you class as an emergency', 'A caller who asks for a human', 'A complaint', 'Medical or legal advice', 'A price that is not on your list', 'A question it has no source for'],
    tools: [['twilio', 'Twilio'], ['google-calendar', 'Google Calendar'], ['outlook', 'Outlook'], ['hubspot', 'HubSpot'], ['whatsapp', 'WhatsApp'], ['slack', 'Slack']],
    fact: { title: 'What happens to missed calls', text: 'Quo looked at 16.7 million missed business calls from three months of 2026. 69% had no callback within 48 hours.', source: 'Read the Quo report', href: 'https://quo.com/blog/ai-front-office-report' },
    test: 'Tell us the calls you get most. We set up a test number for you to ring and try to catch out.',
    faq: [
      { q: 'Will callers hate it?', a: 'Some would rather talk to a person, so the way out is always open. Most setups start with after-hours and overflow calls, where the other choice is voicemail.' },
      { q: 'Can we keep our number?', a: 'Yes. Your provider forwards unanswered calls to the agent, and you can switch that off whenever you like.' },
      { q: 'What does it cost to run?', a: 'Phone minutes and AI usage are billed by the providers. We estimate both from your call volume in the written proposal.' }
    ],
    service: 'ai-integration',
    posts: ['how-to-automate-lead-follow-up', 'ai-tools-for-agencies']
  },
  {
    slug: 'ai-knowledge-assistant',
    name: 'Company knowledge',
    short: 'Answers from your files, with the source',
    title: 'AI Knowledge Assistant for Company Documents | EpochWeave',
    description: 'Staff ask in Slack or Teams and get an answer from your own contracts, procedures and price lists, with the page it came from.',
    h1: 'An AI assistant that knows your company documents',
    lead: 'Staff ask a question in Slack or Teams. The assistant answers from your contracts, procedures and price lists, and shows the clause it used. With no source, it passes the question to a person.',
    demo: 'knowledge',
    steps: [
      { name: 'Connects to where files live', text: 'Google Drive, SharePoint, Notion and shared folders are read on a schedule, so answers follow the latest version.' },
      { name: 'Respects who may see what', text: 'An answer is built only from files the person asking is allowed to open.' },
      { name: 'Answers with the source', text: 'Every reply links to the document and the page, so a doubtful answer takes one click to check.' },
      { name: 'Shows you the gaps', text: 'Questions with no answer are collected into a list of the procedures somebody needs to write.' }
    ],
    checksTitle: 'Questions it is good at',
    checks: ['Can we return opened stock to this supplier?', 'Which discount may I give without approval?', 'What did we agree on delivery times?', 'How do I set up a new starter?', 'Which version of the spec is current?', 'Who signed off the last change?'],
    tools: [['google-drive', 'Google Drive'], ['notion', 'Notion'], ['pdf', 'PDF'], ['xlsx', 'Excel'], ['slack', 'Slack'], ['teams', 'Microsoft Teams'], ['claude', 'Claude']],
    test: 'Share one folder and the questions your staff really ask. You get the answers back with their sources, including the ones it could not answer.',
    faq: [
      { q: 'How is this different from uploading files to a chatbot?', a: 'It stays connected to your live files, follows their permissions and works where your team already talks. For five files and one person, the chatbot is enough.' },
      { q: 'Are our documents used to train AI models?', a: 'Not by default on the business APIs we build with, such as Anthropic and OpenAI. The assistant can run on your own provider account, and the proposal names every service that touches your files.' },
      { q: 'What if the documents contradict each other?', a: 'It shows both and says so. That is often the first useful thing it finds.' }
    ],
    service: 'ai-integration',
    posts: ['ai-tools-for-agencies', 'custom-crm-vs-off-the-shelf-software']
  },
  {
    slug: 'mpesa-etims-reconciliation',
    name: 'M-Pesa and eTIMS',
    short: 'Till and paybill receipts matched to invoices',
    title: 'M-Pesa Reconciliation and eTIMS Automation | EpochWeave',
    description: 'For Kenyan businesses: till and paybill payments matched to invoices, eTIMS invoices issued with the buyer PIN, and your books kept up to date.',
    h1: 'M-Pesa reconciliation and eTIMS automation',
    lead: 'For Kenyan businesses that still match till and paybill messages to invoices by hand. Each payment finds its invoice, the eTIMS record is issued, and the odd ones wait for you.',
    demo: 'payments',
    steps: [
      { name: 'Receives every payment', text: 'Till and paybill confirmations arrive from Safaricom\'s Daraja API as they happen. Nobody types in SMS codes.' },
      { name: 'Finds the invoice it belongs to', text: 'It matches on account number, amount, phone number and name, and handles part payments and one payment for several invoices.' },
      { name: 'Issues the eTIMS invoice', text: 'The buyer PIN is checked and the invoice goes out through your eTIMS provider or a KRA-approved integrator.' },
      { name: 'Posts it to your books', text: 'The receipt, the fee and the tax invoice number land in your accounts, ready for the return.' }
    ],
    checksTitle: 'What waits for you',
    checks: ['A payment with no account number', 'An amount that fits no open invoice', 'A buyer PIN that does not match the name', 'A reversed payment', 'A supplier bill with no eTIMS invoice', 'A sale paid twice'],
    tools: [['ui-smartphone', 'M-Pesa till and paybill'], ['ui-receipt', 'KRA eTIMS'], ['quickbooks', 'QuickBooks'], ['xero', 'Xero'], ['xlsx', 'Excel'], ['whatsapp', 'WhatsApp']],
    fact: { title: 'What KRA now asks for', text: 'From the 2026 year of income, KRA requires all declared income and expenses to be supported by valid electronic tax invoices.', source: 'Read the KRA notice', href: 'https://www.kra.go.ke/news-center/public-notices/2375-filing-of-2025-income-tax-returns' },
    test: 'Send one day of till or paybill statements and the open invoices. You get back every match and the payments that need a person.',
    faq: [
      { q: 'Is this tax advice?', a: 'No. Your accountant decides how things are treated. We make sure the records they need exist and agree with the money received.' },
      { q: 'Do we need to change our till or paybill number?', a: 'No. You keep your number. Safaricom has to switch on the API for it, and we prepare that application with you.' },
      { q: 'Does it work with a Pochi or a personal number?', a: 'Not properly. It needs a business till or paybill, because those can send confirmations to a system.' }
    ],
    service: 'ai-automation',
    posts: ['mpesa-reconciliation-etims', 'reduce-manual-data-entry-small-business']
  }
]

export function getSolution(slug: string): Solution | undefined {
  return solutions.find(solution => solution.slug === slug)
}
