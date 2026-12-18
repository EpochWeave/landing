// The three services. Feeds the nav, the homepage tabs, /services/* pages,
// the footer and structured data. Prices match the homepage pricing section.
export interface Service {
  slug: string
  name: string
  /** One line under the name in the nav */
  short: string
  /** Homepage tab text */
  card: string
  title: string
  description: string
  h1: string
  lead: string
  buildsTitle: string
  builds: { name: string, text: string }[]
  /** Drawn by public/assets/diagrams; icons live in public/assets/icons */
  diagram: Record<string, unknown>
  fit: string
  notFit: string
  price: string
  faq: { q: string, a: string }[]
  /** Slugs from solutions.ts that use this service */
  solutions: string[]
  /** Blog posts that go with this service */
  posts: string[]
}

export const services: Service[] = [
  {
    slug: 'ai-integration',
    name: 'AI integration',
    short: 'AI inside the tools you use',
    card: 'We put a language model inside the tools you pay for already. It reads your contracts, price lists and customer history, then answers staff and drafts replies with the source attached.',
    title: 'AI Integration Services for Business Software | EpochWeave',
    description: 'We connect AI models to your CRM, inbox, phone line and company files, so answers and drafts come from your own data and show their source.',
    h1: 'AI integration with your own business data',
    lead: 'A chatbot knows the internet. We connect models such as Claude to your CRM, files, phone line and inbox, so the answer comes from your price list and the action happens in your system.',
    buildsTitle: 'What we connect AI to',
    builds: [
      { name: 'Company documents', text: 'Contracts, procedures and specs become answers in Slack or Teams, each with a link to the clause.' },
      { name: 'Your phone line', text: 'An agent picks up missed calls, finds the caller in the CRM and books a real slot.' },
      { name: 'Your CRM', text: 'Calls and emails are read, the fields are filled in and the next step is proposed to the account owner.' },
      { name: 'Software you already sell', text: 'We add search, extraction or an assistant to your own product, with tests that measure the answers.' }
    ],
    diagram: {
      layout: 'bowtie',
      alt: 'AI reads company files in Google Drive and customer history in HubSpot, then answers in Slack, drafts in Outlook and books in Google Calendar.',
      sources: [{ label: 'Google Drive', icon: 'google-drive', sub: 'Contracts, prices' }, { label: 'HubSpot', icon: 'hubspot', sub: 'Customer history' }],
      core: { label: 'AI with your data', icon: 'claude' },
      targets: [{ label: 'Slack', icon: 'slack', sub: 'Answer with source' }, { label: 'Outlook', icon: 'outlook', sub: 'Quote drafted' }, { label: 'Calendar', icon: 'google-calendar', sub: 'Visit booked' }]
    },
    fit: 'The answer exists in your files or systems, and people lose time finding it.',
    notFit: 'The knowledge is in one person\'s head. Write it down first. We can help with that.',
    price: 'An AI agent connected to your systems starts at $1,500. You get one fixed price in writing after the test run.',
    faq: [
      { q: 'Which AI model do you use?', a: 'The one that does best in your test run. The proposal names it and estimates what it costs to run.' },
      { q: 'Is our data used to train it?', a: 'Not by default on the business APIs we build with, such as Anthropic and OpenAI. The AI can also run on your own account, so the data falls under your contract with the provider.' }
    ],
    solutions: ['ai-knowledge-assistant', 'ai-phone-agent'],
    posts: ['ai-tools-for-agencies', 'automate-purchase-order-entry']
  },
  {
    slug: 'ai-automation',
    name: 'AI automation',
    short: 'Agents that finish the paperwork',
    card: 'An agent takes a piece of work from start to finish: it reads the order, checks price and stock, posts what agrees and brings you the one line that does not.',
    title: 'AI Automation Services for Operations Teams | EpochWeave',
    description: 'AI agents that read orders, invoices and payments, check them against your records and post them to your systems, with a person on the exceptions.',
    h1: 'AI automation for orders, invoices and payments',
    lead: 'Older automation breaks when the input is messy. Our agents read emails, PDFs and photos, check them against your records, post what agrees and ask about the rest.',
    buildsTitle: 'Work an agent can finish',
    builds: [
      { name: 'Sales orders', text: 'Emailed and WhatsApp orders become checked sales orders in your ERP or accounts.' },
      { name: 'Supplier invoices', text: 'Each bill is matched to the order and the delivery before anyone pays it.' },
      { name: 'Payments and tax invoices', text: 'M-Pesa, card and bank receipts find their invoice, and the eTIMS record is issued.' },
      { name: 'Quotes from enquiries', text: 'The request is read, priced from your list and drafted in your layout for a person to send.' }
    ],
    diagram: {
      layout: 'lanes',
      alt: 'An order arriving in Outlook is read and checked by AI, then posted to QuickBooks, sent to a person on Slack when a price differs, or added to the Excel stock list.',
      input: { label: 'Outlook', icon: 'outlook', sub: 'Order arrives' },
      core: { label: 'AI reads and checks', icon: 'claude' },
      lanes: [{ label: 'QuickBooks', icon: 'quickbooks', sub: 'Clean order posted', done: true }, { label: 'Slack', icon: 'slack', sub: 'Price differs, you decide' }, { label: 'Excel', icon: 'xlsx', sub: 'Stock updated', done: true }]
    },
    fit: 'The same kind of document arrives every day and somebody retypes it.',
    notFit: 'It happens twice a year, or every case is new. We will tell you after the test run.',
    price: 'An AI agent starts at $1,500. Connecting two tools with fixed rules and no AI costs $297.',
    faq: [
      { q: 'Which tools can you connect?', a: 'Most tools with an API, including QuickBooks, Xero, Outlook, Gmail, HubSpot, Slack, Shopify, Stripe and WhatsApp. We check yours before quoting.' },
      { q: 'What happens when a step fails?', a: 'The agent stops, keeps the document and tells a named person. If what we built does not match the proposal, we fix it free.' }
    ],
    solutions: ['order-entry-automation', 'invoice-processing-automation', 'mpesa-etims-reconciliation'],
    posts: ['automate-purchase-order-entry', 'mpesa-reconciliation-etims']
  },
  {
    slug: 'custom-systems',
    name: 'Custom systems',
    short: 'Operations software you own',
    card: 'When the work lives in spreadsheets and five logins, we build the system it needs: orders, stock, payments and approvals on one screen, with the AI built in. You own the code.',
    title: 'Custom Business Software With AI Built In | EpochWeave',
    description: 'Operations desks, customer ordering portals and approval systems with AI built in. Projects start at $3,000 and you own the code.',
    h1: 'Custom systems for operations, with AI built in',
    lead: 'We build the software your operation runs on when no product fits: an order desk, a customer portal, an approval queue. The agents work inside it and your team sees every decision.',
    buildsTitle: 'Systems we build',
    builds: [
      { name: 'Operations desk', text: 'Orders, invoices and payments in one queue, sorted by what needs a person.' },
      { name: 'Customer ordering portal', text: 'Trade customers see their own prices and stock, reorder in a minute and download their invoices.' },
      { name: 'Approval and audit system', text: 'Who approved what, when and on which evidence, kept for your auditor.' },
      { name: 'Reporting across tools', text: 'Margin by customer, late suppliers and stock at risk, taken from the systems you already run.' }
    ],
    diagram: {
      layout: 'bowtie',
      alt: 'WhatsApp orders and paybill payments flow into one custom system that keeps stock, invoices and deliveries.',
      sources: [{ label: 'WhatsApp', icon: 'whatsapp', sub: 'Orders' }, { label: 'Paybill', icon: 'ui:smartphone', sub: 'Payments' }],
      core: { label: 'Your system', icon: 'ui:store' },
      targets: [{ label: 'Stock', icon: 'ui:package', sub: 'Reserved' }, { label: 'Invoices', icon: 'ui:receipt', sub: 'Issued and matched' }, { label: 'Deliveries', icon: 'ui:truck', sub: 'Route planned' }]
    },
    fit: 'You pay for several subscriptions and the real picture is still in a spreadsheet.',
    notFit: 'A product you can buy already does the job. Then we will suggest you buy it.',
    price: 'A custom system starts at $3,000. You get one fixed price in writing before work starts.',
    faq: [
      { q: 'Who owns the system?', a: 'You do: the code, the data and the accounts it runs on.' },
      { q: 'Who looks after it once it is live?', a: 'You can, or we can on an optional care plan from $500 a month that covers hosting and maintenance.' }
    ],
    solutions: ['order-entry-automation', 'mpesa-etims-reconciliation'],
    posts: ['custom-crm-vs-off-the-shelf-software', 'reduce-manual-data-entry-small-business']
  }
]

export function getService(slug: string): Service | undefined {
  return services.find(service => service.slug === slug)
}
