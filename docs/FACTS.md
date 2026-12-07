# Verified facts for site copy

Source of truth: Suweb's facts file, his git-counted ship log, and his live portfolio (suweb-mu.vercel.app). Do not add numbers that are not here. Ask Suweb first.

## Numbers
| Claim | Exact wording |
|---|---|
| Six products | 6 production products in 6 months for a Dubai-based client (Mar to Aug 2026): accounting/fintech, hiring, health tech, insurance, business identity, market intelligence |
| Repos and commits | 17 repositories, 1,350+ commits, counted from git |
| XpertRadius | Full system built in 3 days, live on day 4; the client expected 5 to 6 months. Saudi Arabia. Live at xpertradius.com |
| HiringTree | Built solo in 38 days: four portals (employer, recruitment office, training centre, candidate) plus a mobile app, Arabic and English. Live at hiringtree.net, early access. No user/traction numbers exist: never imply any |
| 272 to 7 | 272 database queries cut to 7 on an accounting screen (chart of accounts), a 97% cut, by removing N+1 patterns |
| Connection leak | Recurring 500s on a live payments path traced to database connections that were never reused under ASGI (reuse measured at zero); fixed, payments restored |
| 840 tests | 840 automated tests passed before an XpertRadius release |
| 19 repos | 19 repositories moved onto one AWS release path in a day |
| Countries | Shipped with teams in the UAE, Saudi Arabia, the US, the Netherlands and India |

## Projects (public, already shown on the live portfolio)
- **XpertRadius** (client, Saudi Arabia): software for internet providers: customer accounts, billing and the network servers customers log in through; two servers, if one stops the other takes over; English and Arabic. xpertradius.com
- **Attlas News** (built for a Dubai-based client): news website and mobile app; readers ask a question and get an answer built only from Attlas articles, with sources shown; AI summaries wait for an editor's approval; articles can be heard in English, Hindi and Arabic. attlasnews.com
- **Bluu Health** (client; formerly Zymedics, rebranded per Suweb on 6 Dec 2026): US telehealth for patients and license-verified doctors: video, audio, chat and in-person visits; before a prescription is sent it is checked against the patient's medicines, conditions, kidney function, allergies and DNA results (from the live site, 6 Dec 2026); lab results, an AI assistant, admin portal; health data and AI output kept out of the logs. Live at bluu.health. Hero clip recorded from the live site 6 Dec 2026 (public/media/bluu.*)
- **HiringTree** (own company): Saudi frontline hiring platform; a person reviews every job post before candidates see it; each applicant gets a match score with reasons. hiringtree.net
- **Hashtora** (built for a Dubai-based client): candidate matching that combines keyword search with search by meaning and shows the reasons for every match. hashtora.com
- **Freight document check** (demo, not a client project, built on invented sample documents): reads a commercial invoice and packing list, shows the source of every value, flags mismatches across documents, a person approves. https://freight-doc-check.vercel.app

## Contact
- Email on the current site: suweb@lenksolutions.com (Google Workspace MX on lenksolutions.com). Confirm with Suweb which inbox he reads.
- LinkedIn company page: linkedin.com/company/lenksolutions
- Portfolio: suweb-mu.vercel.app
- Based in Bengaluru, India; works Gulf hours. Never imply an office in the UAE or Saudi Arabia.

## US AI work (added 7 Dec 2026)
- Bluu Health is US telehealth (see Projects).
- AI publishing automation for a California company (EditorAIpro, Jun 2025 to Feb 2026, Suweb as AI & full-stack engineer): AWS Lambda with S3 and Stripe billing, CMS integrations, multilingual speech and text pipelines. Site copy leaves the company unnamed ("a California company").
