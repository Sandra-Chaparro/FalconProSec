---
# Copy this file, rename it (the file name becomes the URL slug, e.g.
# what-a-public-email-reveals.md -> /investigations/what-a-public-email-reveals),
# and fill in every field. Files starting with "_" are never published.
title: 'Investigation title'
description: 'One or two sentences summarising the investigation for cards, search results and social previews.'
question: 'The specific question this investigation answers?'
# investigation = original work (evidence across sources, analysis, testing)
# brief         = short analysis of a public case from published reporting
format: investigation
# proposed    = a question or topic you intend to examine
# in-progress = information is being gathered and analyzed
# published   = complete, with its findings available
# Proposed and in-progress investigations appear as a card only. The page
# below is created when status is published.
status: proposed
# pubDate is required once published
pubDate: 2026-01-01
# updatedDate: 2026-01-15
# topic: human-vulnerability | trust-identity | ai-decision-making | human-connections | human-safety
topic: human-vulnerability
# Also list it under Security & Privacy / Technology categories (optional), e.g.
# social-engineering, personal-privacy, security-awareness, online-exposure,
# artificial-intelligence, ai-security. Full list: SECTIONS in src/data/taxonomy.ts
categories: []
tags: ['example-tag']
# heroImage: ./images/my-image.jpg   # stored next to this file
# heroAlt: 'Describe the image for screen readers'
featured: false
draft: true # set to false to show it on the site, at any status
sources:
  - title: 'Title of the source document or page'
    url: 'https://example.org/source'
    publisher: 'Publisher or organisation'
    accessed: 2026-01-01
corrections: []
# corrections:
#   - date: 2026-02-01
#     note: 'Describe what was corrected and why.'
---

<!--
Not every heading is needed every time; leave out what does not apply. Keep
the human questions, though: who is affected, how, and what could reduce it.
Label interpretation and hypothesis as such. Do not present them as fact.
-->

## Research question

The question in full, who it affects, and why it is worth asking now.

## Background and context

What a reader needs to know first: how the technology works, what is already known, and who is exposed to the problem.

## Evidence and sources

What was examined and how, including anything built or tested. Link every factual claim to a source.

## Analysis and patterns identified

Look at the problem from each perspective it needs:

- **Technology:** what makes the problem possible.
- **Human behavior:** what people do, or are led to do, and why.
- **Assumptions exploited:** what trust, habit or vulnerability is being relied on.

Describe any patterns that recur, and be explicit about what is confirmed, what is interpretation, and what is uncertain.

## Findings and conclusions

What the evidence supports, how confident that is, what would change it, and what remains unknown.

## Implications for people and security

What this means for the people affected, and what individuals, organisations or designers could realistically do about it.
