# Khaleej Peptides — Google Shopping Setup Guide

## What's already done (in this branch)

1. **Product feed route updated** (`src/app/api/feed/route.ts`)
   - Feed URL: `https://khaleejpeptides.me/api/feed`
   - 36 product variants included (23 safe products across pens + vials)
   - 7 products excluded (retatrutide, tesamorelin, PT-141, IGF-1 LR3)
   - RSS 2.0 + Google namespace format, prerendered at build time

2. **GA4 tracking wired up** (`src/app/layout.tsx`)
   - Set `NEXT_PUBLIC_GA4_ID` env var to your GA4 Measurement ID
   - Google Ads tag already running: `AW-18299175469`

## What you need to do

### Step 1: Create a GA4 property (5 min)

1. Go to https://analytics.google.com
2. Click "Admin" (gear icon) → "Create Property"
3. Name it "Khaleej Peptides", set timezone to UAE, currency to AED
4. Copy the Measurement ID (starts with `G-`)
5. Add `NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX` to your hosting env vars
6. Redeploy

### Step 2: Set up Google Merchant Center (10 min)

1. Go to https://merchants.google.com
2. Sign in with the same Google account as your Ads account
3. "Add your business" → Business name: Khaleej Peptides
4. Country: United Arab Emirates
5. Website: https://khaleejpeptides.me
6. Verify & claim the website (HTML tag or Google Analytics method)

### Step 3: Submit the product feed (5 min)

1. In Merchant Center → Products → Feeds
2. Click "+" to add a primary feed
3. Country: United Arab Emirates, Language: English
4. Feed name: "Main Feed"
5. Method: **Scheduled fetch**
6. URL: `https://khaleejpeptides.me/api/feed`
7. Fetch frequency: Daily
8. File name: feed (it auto-detects XML)
9. Click "Create Feed" → "Fetch Now"

### Step 4: Link Google Ads (2 min)

1. In Merchant Center → Settings → Linked accounts
2. Find your Google Ads account (AW-18299175469)
3. Link it

### Step 5: Create a Shopping campaign (10 min)

1. In Google Ads → Campaigns → "+" → New campaign
2. Goal: Sales
3. Campaign type: Shopping
4. Select your Merchant Center account
5. Country: United Arab Emirates
6. Campaign name: "KP Shopping — Safe Products"
7. Bidding: Manual CPC, start at AED 0.50–1.00
8. Budget: start with AED 50/day
9. Create the campaign

### Step 6: Set up conversion tracking

Your Google Ads tag (`AW-18299175469`) is already on every page. You need to create a conversion action in Google Ads:

1. Google Ads → Goals → Conversions → "+" → Website
2. Category: Purchase
3. Conversion name: "Purchase"
4. Value: Use different values for each conversion
5. Count: Every conversion
6. Click "Create and continue"
7. Choose "Use Google Tag Manager" or "Add tag manually"
8. The tag fires on the thank-you / order-confirmation page

## Products in the feed (36 variants)

| Product | Form | Variants | Price Range |
|---------|------|----------|-------------|
| CJC-1295 No DAC + Ipamorelin | Pen | 3 | 750–1,350 AED |
| CJC-1295 No DAC | Pen | 2 | 650–900 AED |
| Ipamorelin | Pen | 3 | 700–1,200 AED |
| AOD-9604 | Pen | 3 | 700–1,450 AED |
| KLOW | Pen | 1 | 1,050 AED |
| GLOW | Pen | 1 | 950 AED |
| GHK-Cu | Pen | 2 | 650–800 AED |
| BPC-157 | Pen | 1 | 650 AED |
| NAD+ | Pen | 2 | 850–1,250 AED |
| Wolverine Stack | Pen | 2 | 750–1,050 AED |
| Kisspeptin-10 | Pen | 2 | 650–1,000 AED |
| SLU-PP-223 | Pen | 1 | 750 AED |
| SS-31 | Pen | 2 | 750–1,100 AED |
| MOTS-C | Pen | 2 | 750–1,050 AED |
| Selank | Pen | 1 | 750 AED |
| DSIP | Pen | 1 | 750 AED |
| Semax | Pen | 1 | 750 AED |
| CJC-1295 + Ipamorelin | Vial | 1 | 650 AED |
| MOTS-C | Vial | 1 | 750 AED |
| GHK-Cu | Vial | 1 | 550 AED |
| Wolverine Stack | Vial | 1 | 650 AED |
| GLOW | Vial | 1 | 750 AED |
| KLOW | Vial | 1 | 800 AED |

## Products EXCLUDED from the feed

| Product | Reason |
|---------|--------|
| GLP3 Reta (all sizes, pen) | Retatrutide — GLP-1 agonist, unapproved substance |
| GLP3 Reta + Cagrilintide | Contains retatrutide |
| GLP3 Reta (vial) | Retatrutide vial |
| Tesamorelin (pen + vial) | FDA-approved prescription drug (Egrifta) |
| PT-141 / Bremelanotide | FDA-approved prescription drug (Vyleesi) |
| IGF-1 LR3 | Recombinant growth factor — high refusal risk |

These products stay on the website for organic sales. They just don't go into the Google Shopping feed.

## Negative keywords to add immediately

Add these to the Shopping campaign as negative keywords:

```
buy peptides
peptide injection
peptide cycle
peptide dosage
how to inject
weight loss injection
semaglutide
tirzepatide
ozempic
wegovy
mounjaro
steroids
testosterone
HGH
human growth hormone
peptide pharmacy
prescription peptides
wholesale peptides
peptide supplier
free peptides
peptide jobs
```

## Bidding strategy

- **Start:** Manual CPC at AED 0.50–1.00
- **Why low:** Almost no competition (only SHLabz runs Google Ads in UAE peptides)
- **After 2 weeks:** If ROAS is positive, raise to AED 1.50–2.00
- **After 1 month:** Consider switching to Target ROAS if enough conversion data
