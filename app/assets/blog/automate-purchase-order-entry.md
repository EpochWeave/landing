---
title: 'How to Automate Purchase Order Entry From Email and PDF'
description: 'A practical guide for wholesalers: how AI reads emailed purchase orders, which checks to run before posting, what it costs and where it fails.'
date: 2026-12-17
readTime: '7 min read'
category: 'Operations'
---

If you sell to trade customers, you know the inbox. One buyer sends a tidy PDF. Another sends a spreadsheet with their own part numbers. A third writes "same as last time but 4 more of the blue ones". Someone on your team reads each one and types it into the system.

This guide explains how to hand that typing to an AI agent without handing over control.

## What manual order entry costs

APQC benchmarks put the median time to enter one sales order by hand at 11 to 12 minutes, as quoted in the [Settlers wholesale playbook](https://settlers.tech/playbooks/wholesale). Your own number matters more. Time ten orders this week, then multiply:

orders per week × minutes per order × 52 ÷ 12 ÷ 60 = hours per month

At 60 orders a week and 10 minutes each, that is 43 hours a month. You can try your figures in the [savings calculator](/#savings).

The typing is the visible part. The other costs are orders that wait until morning, old prices honoured by accident and the wrong item on the van.

## Why older tools struggled

Optical character recognition has existed for decades. It turns a picture of text into text, and it needs a template that says where the quantity sits on each customer's form. With forty customers you maintain forty templates, and a plain email has no layout at all.

A language model works differently. It reads the message for meaning, so "40 x blue gloves lrg" and a table row with the code GLV-BLU-L can both become the same line.

Reading is now the easy part. The value is in what happens next.

## The five steps that matter

### 1. Capture

Orders arrive by email, as attachments, on WhatsApp and through portals. Bring them into one queue first. Keep the original message attached to the order forever, because you will want it when a customer disputes a delivery.

### 2. Match products

The agent needs three sources: your catalogue, the customer's own part numbers and what that customer has bought before. Past orders settle most of the vague lines. If a cafe has bought the same large blue glove for two years, "blue gloves lrg" is not a mystery.

When two products are equally likely, the agent should ask. A guess here is worse than no automation.

### 3. Check the commercial terms

This is the step that pays. Before anything is posted, compare the order with your records:

- Is the price the one on this customer's list?
- Is there stock, and by when?
- Is the order within the credit limit and above the minimum?
- Has this PO number been used already?
- Is the delivery address one you know?

A tired person skips these on a Friday afternoon. Software does not.

### 4. Put exceptions in front of a person

Show the customer's version and your version next to each other, with the one question that needs an answer. The aim is a decision in ten seconds. If your team has to reopen the email and the price list, the automation has only moved the work.

### 5. Post and confirm

The approved order goes into the ERP or accounting system, the warehouse gets its pick list and the customer gets a confirmation that repeats what they will receive. That confirmation catches misunderstandings before the van leaves.

## Start with approval on everything

On day one, let the agent draft and let people approve. Record how often they change something. After a few weeks you will know which customers and which order types are safe to send straight through, and which never will be.

We would be suspicious of anyone who promises a fixed accuracy before seeing your documents. Ask them to run some of your real orders and show you every line.

## When not to do this

- You receive a handful of orders a week. The build will take years to pay back.
- Most customers would happily use a portal. Give them one.
- Your price list is out of date. The agent will flag every order. Fix the list first.
- Your large customers already send EDI. Keep it, and use AI for the long tail.

## What it costs to build

With us, an agent that reads orders, checks them and posts to one system starts at $1,500, plus the running cost of the AI and hosting. Larger ERPs and unusual rules cost more, and the proposal says how much before you commit.

You can see the whole flow on the [order entry page](/solutions/order-entry-automation), including a demo where you settle the price difference yourself. If you would like to see it on your own orders, send us a few with the customer names removed and we will return the results at no cost.
