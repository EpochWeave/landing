---
title: 'M-Pesa Reconciliation With eTIMS: A Guide for Kenyan Businesses'
description: 'How to match till and paybill payments to invoices automatically, issue eTIMS invoices and keep records that support your 2026 income tax return.'
date: 2026-12-17
readTime: '7 min read'
category: 'Finance'
---

Most Kenyan businesses have two records of the same sale. Safaricom knows that money arrived. The books know that an invoice was sent. Somebody sits between them with a statement and a highlighter.

A third record now has to agree with both: the electronic tax invoice.

## Why this matters more for 2026

KRA's notice on income tax returns says: "From the 2026 Year of Income onwards, all declared income and expenses must be supported by valid electronic tax invoices", generated through eTIMS or TIMS. You can read it on the [KRA website](https://www.kra.go.ke/news-center/public-notices/2375-filing-of-2025-income-tax-returns).

In practice, a supplier bill without an electronic invoice may not count as an expense, and a deposit in your till without one raises a question. Your accountant can tell you about the exceptions. This guide is about the records, and it is not tax advice.

## Why matching by hand goes wrong

- The customer types the wrong account number on the paybill, or none at all.
- A tenant or a parent pays in three parts.
- One payment covers four invoices.
- The name on M-Pesa belongs to a spouse or a driver.
- The bank settlement is one lump, with the fee already taken out.
- A payment is reversed two days later.

None of these are hard for a person to solve. There are just too many of them by the end of the month.

## What an automated flow looks like

### 1. Receive payments directly

A business till or paybill can send each confirmation to your own system through Safaricom's Daraja API. The amount, the time, the transaction code and the account number arrive seconds after the customer pays, and nobody forwards an SMS. You have to apply for this, and the shortcode has to be in the business's name.

### 2. Match in order of certainty

Start with exact rules: an account number that equals an open invoice, with the same amount. Those can be matched with no AI at all.

Then use AI for the messy remainder. It compares the typed reference, the payer's name, their phone number and their history with the open invoices, and proposes the likely match with a reason. "Account says KAMAU 12. Unit 12 is let to J. Kamau and owes this amount" is a proposal a person can approve in a second.

### 3. Hold what does not fit

An amount that fits nothing goes into a short list for a person. The agent can draft a message asking the sender which invoice they meant. It should never force a match to make the list look tidy.

### 4. Issue the tax invoice

Once the sale is known, the buyer's PIN is checked and the eTIMS invoice is issued through your provider or a KRA-approved integrator. The invoice number is stored next to the payment.

### 5. Post to the books

The receipt, the transaction fee and the tax invoice number go into QuickBooks, Xero or the system you use. At month end you are checking a list of exceptions instead of rebuilding the month.

## Check your suppliers as well

The same flow works on expenses. Each supplier bill is read and the agent looks for its electronic invoice number and your PIN on it. If either is missing, the supplier gets a request while the purchase is still fresh. In June it will be much harder to get.

## Who should automate this

It is worth a look if you receive more than about twenty mobile payments a day, or if one person spends several days each month on reconciliation. Property managers, schools, wholesalers, clinics and online shops usually qualify.

If you take five payments a day, a careful spreadsheet and the free eTIMS tools from KRA are enough. Spend the money elsewhere.

## Before you start

1. List every till, paybill and bank account that receives money.
2. Check whose name each one is in.
3. Write down which references customers should use, and print them on every invoice.
4. Agree with your accountant how fees, deposits and part payments are recorded.

The third step costs nothing and improves matching on its own.

We build this flow for Kenyan businesses. The [M-Pesa and eTIMS page](/solutions/mpesa-etims-reconciliation) shows how it works. If you send one day of statements and your open invoices, we will return the matches and the payments that need a person, free of charge.
