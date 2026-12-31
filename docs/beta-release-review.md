# BIEN website and subscription plan

Both products are in beta. A pilot application is an enquiry. It does not guarantee acceptance or create an account. There are no published customer references, endorsements, or outcome claims. The six approved Elevate crops use fictional sample data. The homepage approval sequence is a generic illustration.

## Decisions and ownership

Update this document with each pricing, subscription, sign-up or welcome-page decision. Record the product, evidence, approval status, code change and checks together. A prototype, catalogue entry or draft in this file does not authorise a public price.

| Surface | Source | Responsibility |
| --- | --- | --- |
| Company and product overview | bien-info, /solutions/ and /vitalis/ | Explain the products, introduce the pilot and route visitors to the correct product or enquiry. Keep product cards third on the homepage. |
| Standalone Elevate | bien-course-forge-frontend, apps/roleplay-coach/src/pages/LandingPage.tsx | Show an interactive roleplay example and the sign-up, enterprise and sign-in routes. |
| Standalone Vitalis | bien-course-forge-frontend, apps/network-monitor/src/pages/WelcomePage.tsx | Show an incident walkthrough and the trial, sales and sign-in routes. |
| Product integration | course-forge-workspace, lxp-frontend/lxp-ui | Pin the tested frontend commit. The welcome redesign landed in d6cce6fd4 on development under issue 1345. The workspace pin inspected was b514a6068, which includes that change. |

Use development for commits and pushes. Publishing the corporate site from main requires a separate release decision.

## Pricing workflow

1. Buyers compare both products on /pricing/ or use the matching product page. Both surfaces use src/components/Plans.tsx. Help buyers choose by practice audience and frequency for Elevate, or service coverage and detection time for Vitalis.
2. Elevate offers **Start free** and paid plans. Start free opens https://bienelevate.com/#/signup. Vitalis offers **Start a free trial** followed by a paid plan. Start a free trial opens https://www.bienvitalis.com/sign-up. Vitalis has no public free tier.
3. A pricing enquiry opens /contact/?type=information&product=elevate or the equivalent vitalis link. Preserve only a recognised, released plan for that product. A demo uses type=demo and lasts 20 minutes. A pilot uses type=pilot. None of these forms starts a subscription or takes payment.
4. The hosting setting supplies the Web3Forms key. A successful HTTP response and service acknowledgement are both required before clearing the form. On failure retain the answers, allow a retry and offer the sales email. Service acceptance alone does not prove inbox delivery.
5. The product handles checkout, subscription changes and entitlement checks. Before releasing prices, match each offer to its actual billing code, published price book, currency, billing period, seat rules, included usage, tax treatment, effective date and verified checkout. An operator publishes the price book following review. A website change alone cannot change a subscription.
6. Set the individual plan approval in Plans.tsx only after sign-off. Check both currencies and all calls to action. Verify that unapproved terms stay out of HTML, search, image captions and structured data. If approval is withdrawn, turn the affected offer off and rebuild.

## Subscription model

**Confirmed for the corporate website.** Elevate has a free entry point and paid options. Vitalis has a free trial and paid options. Pilot terms are independent. Keep prices, usage limits, trial lengths and costs out of both builds until confirmed. Review pages may label decisions awaiting confirmation. Do not calculate a draft quote.

**Elevate product decision record.** See course-forge-workspace/.cursor/plans/elevate_subscription_model_20261228.plan.md, especially the applied changes and subsequent corrections. The record describes the following model. Verify the active deployment and price book before quoting it.

| Product tier | Recorded behaviour |
| --- | --- |
| Discover, FREE | For eligible Elevate sign-ups with no trial or after trial expiry. One seat by policy. A workspace created for another product does not receive this fallback. Suspensions and hard locks still apply. |
| Practice Pass, TRIAL | A temporary trial with separate absolute allowances. Trial access and usage follow the product policy. |
| Spark, STARTER | Paid team subscription with a five-seat minimum. The recorded monthly pool adds 20 sessions and 150 voice minutes per seat. |
| Momentum, GROWTH | Paid team subscription with a 15-seat minimum. The recorded monthly pool adds 40 sessions and 300 voice minutes per seat. |
| Summit, ENTERPRISE | Quote and contract review. Confirm seats and allowances in the agreement. |

Paid seat changes go through the application minimum check. The licence ledger records purchased seats. Per-seat pools use the greatest of the ledger grant, subscription seat limit and plan minimum. Trial values and overrides are absolute. Check multi-product seat access, trial grant expiry, contract quantities and downgrade behaviour before promising enforcement. No minute packs are approved.

**Vitalis product decision record.** See course-forge-workspace/.cursor/plans/network_monitor_welcome_signup_scope_20261120.plan.md and the seat correction in nm_roleplay_plan_pricing_benchmark_20261122.plan.md. The self-service route creates a workspace for a product-specific trial. Enterprise enquiries go to sales. Monitor count and check interval guide plan selection. Treat responder licences separately from monitor allowances. Verify trial expiry, payment requirements, notification charges and account access with the current product owner before publication.

**Unreconciled corporate drafts.** The earlier website draft used Explore, Practice, Coach and Enterprise for Elevate, and Watch, Respond and Enterprise for Vitalis. The draft offered monthly INR and USD pricing, a free session allowance and a team seat calculator. Its free allowance, individual tier and team names do not match the product record above. Do not map them by position or publish their draft rates. The proposed Vitalis alert balance also needs confirmation. No annual discount, automatic charge, cancellation, renewal, refund or tax policy is approved for website copy.

## Outstanding decisions

- Approve each plan name, price, currency, interval, limits and tax treatment, plus trial length and the handling of separately billed alerts.
- Approve the practice coach, feedback assistant, scenario assistant, custom agents, voice recording notice and Vitalis incident drafting separately. Only the roleplay partner is confirmed. Practice is scored automatically and a person decides when review is required.
- Approve Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati and Kannada separately for Elevate. The published languages are English, French, German, Spanish and Arabic.
- Confirm pilot length, cost, places, support, reply time, permitted data and exit process individually.

## Artwork and evidence

Keep the company homepage free of product screenshots. Use the original six Elevate crops on the product and pilot pages with visible sample data captions. Keep editorial layers separate. The pricing conversation uses an illustrative generated cutout over translucent colour and halftone layers. Vitalis combines the existing on-call illustration and a separate brand layer. Neither illustration represents a customer or measured result.

## Publishing checklist

- Keep NEXT_PUBLIC_WEB3FORMS_KEY aligned across the hosting project, the GitHub Pages repository variable and local builds in .env.local. Contact and beta pilot enquiries use the same live Web3Forms form. Its key determines the recipient. After any key change, rebuild and verify that both enquiry types reach sales@bientechnologies.com with the correct reply address. Without the key, the button opens an addressed draft and the visitor must send it.
- Configure Sanity with the existing project and dataset. The public article snapshot is for offline review only. Existing articles have editorial supplements keyed by slug. Revisit the supplements if their subject changes. Do not add individual author or reviewer names without approval.
- Use `npm run build:review` for a local preview only. Never publish its output. Run `npm run build` for a clean release export. The release check rejects visible review gaps. Pricing is shared by /pricing/, /solutions/ and /vitalis/. Confirm each plan and its tax treatment in src/components/Plans.tsx. The pilot charge is a separate decision.
- Enable approved agents individually in src/components/Agents.tsx. Keep the seven additional languages off in src/data/pilot.ts until release approval.
- Keep the original screenshots outside public/. Use the voice and feedback phone crops below 640px. The desktop scenario and team images have enlarged views. Keep the sample data caption under every picture.
- Voice recording and Vitalis incident drafting have separate switches in ElevateScreens.tsx and vitalis/page.tsx. Set a pilot term in beta-pilot/page.tsx only once an approved answer is available. Prices and limits stay hidden in both exports until approved.
- The release build checks sitemap and robots files, canonical paths, internal links, fragments, metadata and discovery. After deployment confirm /platform/ redirects to /responsible-ai/, and confirm the canonical www host and the updated XML in Search Console.

## Search ownership proposal awaiting approval

Keep /solutions/ and the six use-case summaries, /vitalis/, /blog/, the buying guides, /beta-pilot/, company, security, contact and legal pages on the corporate site. Consider moving the nine /roleplays/ resources to equivalent public HTML paths on bienelevate.com. Consider moving /guides/incident-response-drill/ to the same path on www.bienvitalis.com. Retain every current page until the new destinations exist and the owner approves. Use a permanent one-to-one redirect, preserve fragments, update internal links and regenerate both sitemaps. Avoid redirecting search visitors to a login screen.

## Measurement proposal — disabled

No tracking provider or event delivery is enabled. For review only, consider anonymous aggregate counts for confirmed pilot or demo submissions, product-site clicks, account and trial link clicks, scorecard use, calculator use and roleplay choices. A signup link click cannot establish that an account was created. Do not send form input, contact information, selected languages, team size, free text, query strings, full referrers, identifiers or scores. Do not count a mail draft as a successful submission.

Proposed wording for a later approval, contingent on actual provider behaviour:

> We count visits to our product sites from this website, use of guides and successful online enquiries. We use these totals to improve the website. Measurement events exclude the contents of enquiry forms and practice responses.

Before activation identify the provider, processing locations, data fields, retention, legal basis and any required consent controls. Recheck the wording and obtain separate approval. The website privacy notice describes the current site only.
