# Mintaera Website

Next.js 15 + Tailwind CSS landing page for Mintaera.

## Run it on your computer

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Edit the text

All website text lives in the `content/` folder:

| File | What it controls |
|---|---|
| `content/site.ts` | Homepage text, contact details, stats, menus, testimonials |
| `content/services.ts` | All 22 service pages (/services/...) plus shared Why us, Process, FAQ per group |
| `content/industries.ts` | The 7 industry pages (/industries/...) |
| `content/caseStudies.ts` | Case study list + detail pages (/case-studies/...). **Sample content: replace with real projects** |
| `content/insights.ts` | Blog articles (/insights/...) |
| `content/company.ts` | About and Careers pages |

Anything in `[square brackets]` or shown as `XX` is a placeholder. Replace it before going live.
Privacy and Terms pages (`app/privacy`, `app/terms`) are templates: have them reviewed by your legal advisor.

Case study photos live in `public/case-studies/` as WebP (shown on the site) plus a JPG copy (used for link previews). To change one, add both files under a new name and update `image` in `content/caseStudies.ts`. Images are cached by browsers for 30 days, so always use a new file name when replacing a picture.

## Pages

`/` · `/services/` + 22 service pages · `/industries/` + 7 industry pages · `/case-studies/` + 4 case studies ·
`/insights/` + 5 articles · `/about/` · `/careers/` · `/contact/` · `/privacy/` · `/terms/`

## Brand colours

Set in `tailwind.config.ts`:

| Name | Hex | Used for |
|---|---|---|
| brand | `#0E9C8E` | Teal: buttons, accents, "era" |
| brand-300 | `#7FCFC4` | Light teal on dark backgrounds |
| brand-100 | `#DFF3F0` | Mint tints |
| ink | `#1C1C1C` | Charcoal text, "Minta" |
| ink-900 | `#0B2420` | Dark sections (hero, testimonials, contact) |

Fonts: **Poppins** (site) and **Montserrat** (logo). Both are bundled locally.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Go to https://vercel.com/new, then import the repository.
3. Keep the default settings (Framework: Next.js) and click **Deploy**.

Or from the command line: `npx vercel`

## Contact form → Google Sheets

Every message sent through the contact form is saved as a new row in a Google Sheet
(and, optionally, emailed to business@mintaeratech.com). How it works:

```
Contact form  →  /api/lead (on your Vercel site)  →  Google Apps Script  →  "Leads" tab in your Google Sheet
```

The sheet gets these columns automatically: Received, Name, Email, Company, Message, Page, Source, Status.
"Source" shows utm tags or the referring website; "Status" starts as "New" for you to update.

### One-time setup (about 5 minutes)

1. **Open the sheet.** Your leads sheet is already set in the script:
   https://docs.google.com/spreadsheets/d/1WYMepKQZwRvzbMsdGEQPL6PxYqMjnBFITmibgae0Ly0/edit
   (to use a different sheet, change `SHEET_ID` in `google-apps-script/Code.gs`).
2. **Add the script.** In the sheet open **Extensions → Apps Script**, delete what's there and paste
   everything from `google-apps-script/Code.gs`.
3. **Set a secret.** In the script, replace `CHANGE-ME-to-a-long-random-string` with a long random
   string (e.g. from passwordsgenerator.net, 32+ characters). Keep it; you need it in step 6.
   To turn off the email alert, set `NOTIFY_EMAIL = ""`.
4. **Deploy.** Click **Deploy → New deployment**, choose type **Web app**, set
   *Execute as:* **Me** and *Who has access:* **Anyone**, then **Deploy**.
   Approve the permissions Google asks for (it needs to edit this sheet and send the alert email).
5. **Copy the Web app URL** (it ends in `/exec`). Opening it in a browser should show
   `{"ok":true,"message":"Mintaera leads endpoint is running."}`.
6. **Add two environment variables in Vercel** (Project → Settings → Environment Variables):
   - `GOOGLE_SHEETS_WEBHOOK_URL` = the Web app URL from step 5
   - `GOOGLE_SHEETS_SECRET` = the secret from step 3

   Then redeploy the site (Deployments → ⋯ → Redeploy).
7. **Test it:** send a message from the contact form. A "Leads" tab appears with the new row.

For local testing, copy `.env.example` to `.env.local` and fill in the same two values.

**If you edit the script later**, use **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**
so the URL stays the same.

**Spam protection:** the form has a hidden "honeypot" field that bots fill in and people never see;
those submissions are dropped. The secret stops anyone posting to your sheet directly.

**If saving ever fails** (e.g. the variables aren't set), the visitor sees a message with a one-click
"email it to us instead" link, so the lead isn't lost.

## SEO and AI search (GEO)

Built in, on every page:

- **Titles, descriptions and keywords**: page-specific, keyword-first titles and meta descriptions; keyword sets per service and industry in `lib/seo.ts` (`serviceSeo`, `industrySeo`, `baseKeywords`).
- **Canonical links, Open Graph and Twitter cards**: correct link previews on LinkedIn, WhatsApp, X and Slack, using `public/og-image.png` (case studies use their own photo).
- **Structured data (schema.org JSON-LD)**: Organization and ProfessionalService (with the Jaipur address, email and social profiles), WebSite, Service, FAQPage, BreadcrumbList, Article/BlogPosting and Person (advisors). This is what Google rich results and AI assistants read.
- **`/sitemap.xml`**: every page, generated automatically from the content files.
- **`/robots.txt`**: open to Google, Bing and AI crawlers (ChatGPT, Claude, Perplexity, Gemini, Apple), with the form endpoint excluded.
- **`/llms.txt`** (`public/llms.txt`): a plain-language summary of Mintaera, its services, case study results and FAQs for AI answer engines. Update it when you add services or case studies, and replace `mintaeratech.vercel.app` in it when you move to your own domain.
- **Local signals**: `geo.region` / `geo.placename` meta tags and the postal address in structured data.

### After you connect your own domain

1. In Vercel → Settings → Environment Variables add `NEXT_PUBLIC_SITE_URL` = `https://www.mintaeratech.com` (your final domain), then redeploy. Canonical links, the sitemap and structured data switch to it.
2. **Google Search Console** (search.google.com/search-console): add the domain, choose the *HTML tag* method, copy the code from `content="..."` into a Vercel variable `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy and click Verify. Then submit `https://www.mintaeratech.com/sitemap.xml`.
3. **Bing Webmaster Tools**: import the site from Search Console (this also feeds ChatGPT and Copilot search).
4. **Google Business Profile**: create or update the Jaipur listing with the same name, address and website; it drives "near me" and map results.

To change a page's search title or keywords, edit `lib/seo.ts` (services, industries, case studies) or the `pageMeta({...})` block at the top of the page file.

## Project structure

```
app/            pages (one folder per route), layout, global styles
components/     Header, Footer, sections, page building blocks, forms
content/        ALL TEXT (edit here)
public/         images, favicon
```
