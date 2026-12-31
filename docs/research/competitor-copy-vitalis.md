# BienVitalis copy playbook: how competitors write (20 Dec 2026)
Companion to research-vitalis.md. Sample: 18 pages whose headings were read (Better Stack 3, UptimeRobot 3, Checkly 3, Pingdom 2, Site24x7 3, Instatus 4).
Text comes from WebFetch extraction, so button placement and counts are approximate. Titles/descriptions were read from raw HTML.
Marks: [..] = fill with a verified fact. ⚠ = needs proof or a feature we have not confirmed. All "Ours" lines are original drafts.

## 1. Headline formulas (H1, n=18; one bucket each)
| Formula | Uses | Seen in (short fragment) | Ours |
|---|---|---|---|
| A. Category + audience | 4 | "designed for engineers" | Uptime monitoring for teams without a NOC |
| B. Category, plain | 2 | "Uptime Monitoring" | SSL certificate monitoring |
| C. Category + ease | 2 | "made easy" | Status pages without the busywork |
| D. Superlative ⚠ | 2 | "most reliable", "#1" | Do not use |
| E. Category + offer | 1 | "Free status page" | Uptime and on-call, free to try |
| F. Outcome / goal | 2 | "Earn trust", "catch downtime" | Keep customers informed while you fix it |
| G. Incident scenario | 3 | "Your API is down" | 3:10 AM. Checkout stops answering. |
| H. Short human promise | 2 | "Someone always picks up." | The right person hears about it. |

- Category words appear in most H1s (A to E = 11 of 18). Scenario and promise lines belong to challengers (Instatus, Checkly use case).
- "Know before your customers do" (ours) sits close to UptimeRobot's and Site24x7's "before your users do". Keep it only as an eyebrow or closing line.
- Recommendation: home = G or H headline with a category-rich subheadline; feature pages = A or C.

## 2. Subheadline structure
1. Mechanism chain, three verbs: catches, pages, updates (Instatus home). Best fit for a bundled product.
2. Scope + number: what is monitored + locations + interval (Checkly uptime; Instatus uptime) ⚠ needs real numbers.
3. Offer: free allowance + what's included (Better Stack) ⚠ needs a free plan.
4. Channel list: "by email, SMS, Slack..." (UptimeRobot, Instatus on-call).
Usually one or two sentences, about 15-30 words. No adjectives stacked before the noun.
- Ours (chain): Vitalis watches your website, API and SSL certificates, pages whoever is on call, and keeps your status page current.
- Ours (scope): HTTP, API and certificate checks every [interval] from [N] regions, with alerts by [channels].

## 3. Section order
### Home (common spine)
1. Hero: H1, sub, primary CTA, one friction remover
2. Trust strip: logos or user count ⚠
3. Core job first (monitoring), then incidents/on-call, then status page (Better Stack, Checkly: detect, communicate, resolve)
4. Proof: quotes, case studies, ratings ⚠
5. Consolidation or price comparison (Better Stack, Instatus)
6. Integrations
7. Pricing (UptimeRobot, Instatus)
8. FAQ (UptimeRobot; Instatus home showed none)
9. Closing CTA that repeats the hero idea
### Feature page
1. H1 + sub + CTA
2. What it catches (monitor types or failure list)
3. How it works in 3 steps (UptimeRobot SSL and status; Pingdom: set up, get notified, act)
4. Depth grid of 6-9 small features, noun-phrase headings
5. Related features (cross-links: monitoring to status page to on-call)
6. Fit / not fit, or facts box (Checkly uptime; unusual and credible without logos)
7. FAQ, 3-15 questions
8. Closing CTA
### Use-case page (Checkly API)
Scenario H1, then "three gaps" of the old approach, one section per capability, plugs into your stack, quotes ⚠, FAQ in the buyer's words, CTA that restates the thesis.
### Incident story page (Instatus)
Detect, confirm, page, inform, resolve, each H2 a short event with a timestamp. A demo company is used; we must label ours as an example.

## 4. CTAs
| Pattern | Who | Ours |
|---|---|---|
| Start + verb/free (primary) | "Start free", "Start for free", "Start monitoring for free" | Start your free trial (already ours; keep it) |
| Trial with length | "START 30-DAY FREE TRIAL", "14 days free" | Start your [N]-day free trial ⚠ |
| Speed promise | "in 30 seconds" (UptimeRobot, Better Stack, Site24x7) | Set up your first monitor (add time only if timed) |
| Sales path (secondary) | "Book a demo" (most) | Talk to us |
| Explore feature (mid-page) | "Explore status page" | See how on-call works |
| Switch | "Migrate from Statuspage", "Import from Pingdom" | ⚠ only if an importer exists |
- Placement: header, hero, after each major block as a quieter link, pricing cards, closing section.
- Friction remover under the button: "no card needed" type line. Ours: [No card needed] · [Cancel any time] ⚠ verify both.
- One primary label everywhere; vary only the secondary links.

## 5. Phrasing patterns
**Pain** (name the event, not the emotion):
- Silent failure ("returns 200"): Ours: The page loads. The login behind it doesn't.
- Forgotten expiry: Ours: A certificate expired on Sunday, and a browser warning told your visitors first.
- Noise: Ours: One slow response shouldn't wake anyone.
- Customers as monitoring: Ours: If support tickets are your alerting, you're hearing late.
**Outcome**: short result, often two beats ("26 minutes. Zero tickets."). Ours: Paged, acknowledged, updated. (⚠ no timings or ticket counts presented as real.)
**Proof**: user counts, logo strips, review scores, named quotes, "Trusted by ..." H2 ⚠ we have none of these.
  Substitute with checkable facts, Checkly-style "in facts": what we check, where from, how often, how a failure is confirmed, what it does not prove.
**Objections** are answered inside headings and features, before the FAQ:
- False alarms: Ours: A failed check is retried [from where] before anyone is paged. ⚠
- Setup effort: Ours: Paste a URL. Choose who gets told.
- Tool sprawl: Ours: Monitoring, on-call and status page in one place.
- "Page stays up when we're down": Ours: ⚠ claim only if hosted separately.
- Fit: Ours: Good for [team type]. Not a replacement for application tracing. ⚠ confirm
**FAQ**: questions in the searcher's words; answers open with "Yes," or a definition or step 1. Mix four types:
- Definition (SEO): What is SSL monitoring?
- How-to: How do I get alerted when my site goes down?
- Trust: How do you avoid false alarms?
- Commercial: What happens when the trial ends? / Is the status page included?
Sample answer (ours): Yes. Add [channel] to your on-call schedule and Vitalis alerts whoever is on duty when a check fails.

## 6. Tone and sentence length
| Brand | Voice | H1/H2 length |
|---|---|---|
| Better Stack | confident, two-part claims ("X. No Y") | 4-9 words |
| UptimeRobot | friendly, plain, benefit bullets | 5-10 |
| Checkly | technical, precise, thesis headlines | 5-12 |
| Pingdom | corporate, descriptive | 2-8 |
| Site24x7 | formal, keyword-heavy | 2-10 |
| Instatus | story, short sentences, named people | 3-7 |
Target for Vitalis: calm and concrete. H2 up to 8 words, sentences under 20, paragraphs 1-2 sentences, "you" more than "we", no "AI-powered" unless it is true.

## 7. SEO titles, descriptions, keywords
Title formulas seen (31-74 characters):
- "[Category] by [Brand]" (Better Stack)
- "[Category] | [Brand]" (UptimeRobot SSL)
- "Free [Category]: [variants] | [Brand]" (status pages)
- "[Category] Tool | [Job phrase] - [Brand]" (Site24x7)
- "[Brand] – [four categories]" (Instatus home) / "[Brand] – [benefit keyword]" (feature pages)
Descriptions (about 100-180): verb first (Monitor, Get, Create) + what + channels or numbers + short offer.
Keywords: website monitoring, uptime monitoring, API monitoring, SSL certificate monitoring, SSL expiry alerts, status page, hosted status page, on-call scheduling, escalation policies, incident management, downtime alerts, cron/heartbeat ⚠, domain expiry ⚠, SLO.
(Observed usage only; no search-volume data was checked.)
| Page | Title | Description |
|---|---|---|
| Home | Vitalis: Uptime, SSL, On-Call and Status Pages | Monitor your website, API and SSL certificates, alert whoever is on call and keep customers updated. Start a free trial. |
| Uptime | Website and API Uptime Monitoring \| Vitalis | Check websites and APIs around the clock and alert the on-call person when one fails. |
| SSL | SSL Certificate Monitoring and Expiry Alerts \| Vitalis | Get warned before an SSL certificate expires, with alerts sent to the people who can renew it. |
| On-call | On-Call Schedules and Escalations \| Vitalis | Set rotations and escalation steps so every alert reaches someone who can act. ⚠ confirm features |
| Status | Hosted Status Page for Incidents \| Vitalis | Publish incidents and maintenance on one page your customers can check. |
| SLO | SLO Tracking for Websites and APIs \| Vitalis | Set an availability target and see how much error budget is left. ⚠ confirm |
Also: one H1 per page, server-rendered text (a plain fetch of ours shows only a loading screen), one URL per feature.

## 8. Fill-in templates
**Home hero**
- H1: [Time or event]. [What just broke]. → Ours: 3:10 AM. Your API stops answering.
- Sub: Vitalis [detects], [pages], [informs]. → Ours: Vitalis spots the failure, pages your on-call engineer and helps you tell customers what's happening.
- Buttons: Start your free trial · See how it works
**Feature hero**: "[Category] that [ends a specific pain]" + "[What it checks]. [Who gets told]."
- Uptime: Uptime monitoring that skips the false alarm ⚠ / Websites and APIs, checked on a schedule you choose.
- SSL: Renew certificates before anyone sees a warning / Vitalis tracks expiry dates and reminds the right person.
- On-call: Every alert has an owner / Rotations and escalation steps decide who is told, and who is next.
- Status: Say it once, where customers look / Post an update and keep one honest record of the incident.
- SLO: Know how much downtime you can still afford / Set a target and watch the budget, not every blip.
**Story block (H2 sequence, label "Example incident")**
Caught. → Checked again. → Someone is paged. → Customers are told. → Back to green.
**Problem block**: "Three things a [basic check] misses" → a broken login behind a healthy page · an expiring certificate · an alert nobody saw.
**3 steps**: Add what you want watched. · Choose who gets alerted. · Publish your status page.
**Facts box**: We check [..] · From [..] · Every [..] · We alert by [..] · Confirmed by [..] · We don't [..]
**Fit box**: A good fit if [..]. Look elsewhere if [..].
**FAQ set (6 per feature page)**: What is [category]? · How do I set it up? · How often do you check? · How are false alarms handled? · Who gets notified? · What does the trial include?
**Closing CTA**: Ours: Hear it from your monitor, not your inbox. [Start your free trial]

## 9. Needs proof we do not have (do not invent)
- Customer logos, "trusted by N", user counts, review stars, badges, named quotes, case studies
- "#1", "most reliable", "no false positives", "instant"
- Money or time saved, competitor price comparisons, incident timings presented as real
- Check intervals, region counts, language counts, integration counts, SOC 2 or other compliance
- Free plan, trial length, no-card, migration/import, 30-second setup, support promises
- Features to confirm in product before writing: retry/confirmation logic, phone/SMS/push channels, escalation, domain/cron/DNS checks, custom domain and subscribers on status pages, maintenance windows, API/MCP scope
Safe today: the category, the workflow (detect, page, inform, learn), plain scenarios labelled as examples, and facts verified in the product.
