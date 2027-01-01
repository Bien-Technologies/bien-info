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
5. The product handles checkout, subscription changes and entitlement checks. Before charging customers, match each offer to its actual billing code, published price book, currency, billing period, seat rules, included usage, tax treatment, effective date and verified checkout. An operator publishes the price book following review. A website change alone cannot change a subscription.
6. Switch on each approved offer in Plans.tsx after sign-off. Check both currencies, the five-seat minimum, all actions and the plan passed to the contact form. Review mode displays pending offers. Keep the production export free of pending offers.

## Subscription model

See the numbered commercial decisions below. The underlying product records document different implementation names. Verify checkout separately before taking payments.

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

The commercial tiers below supersede earlier website proposals. The product records above describe implementation and do not replace these decisions.

## Outstanding decisions

- Confirm which plan cards may be published and verify checkout, tax treatment and trial terms. Do not advertise channels or rates for prepaid alerts.
- Approve the practice coach, feedback assistant, scenario assistant, custom agents, voice recording notice and Vitalis incident drafting separately. Only the roleplay partner is confirmed. Practice is scored automatically and a person decides when review is required.
- Approve Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati and Kannada separately for Elevate. The published languages are English, French, German, Spanish and Arabic.
- Confirm pilot length, cost, places, support, reply time, permitted data and exit process individually.

## Artwork and evidence

Keep the company homepage free of product screenshots. Use the original six Elevate crops on the product and pilot pages with visible sample data captions. Keep editorial layers separate. The pricing conversation uses an illustrative generated cutout over translucent colour and halftone layers. Vitalis combines the existing on-call illustration and a separate brand layer. Neither illustration represents a customer or measured result.

## Publishing checklist

- Keep NEXT_PUBLIC_WEB3FORMS_KEY aligned across the hosting project, the GitHub Pages repository variable and local builds in .env.local. Contact and beta pilot enquiries use the same live Web3Forms form. Its key determines the recipient. After any key change, rebuild and verify that both enquiry types reach sales@bientechnologies.com with the correct reply address. Without the key, the button opens an addressed draft and the visitor must send it.
- Configure Sanity with the existing project and dataset. The public article snapshot is for offline review only. Existing articles have editorial supplements keyed by slug. Revisit the supplements if their subject changes. Do not add individual author or reviewer names without approval.
- Use `npm run build:review` for a local preview only. Never publish its output. Run `npm run build` for a clean release export. The release check rejects visible review gaps. Pricing is shared by /pricing/, /solutions/ and /vitalis/. The seven plans are approved. Tax treatment remains outside the published copy. The pilot charge is a separate decision.
- The shared productApprovals.ts flags control the agents and additional Beta languages. Keep the language list consistent across product, pilot and contact pages.
- Keep the original screenshots outside public/. Use the voice and feedback phone crops below 640px. The desktop scenario and team images have enlarged views. Keep the sample data caption under every picture.
- Voice recording and Vitalis incident drafting use switches 38 and 35 in src/data/productApprovals.ts. Set a pilot term in beta-pilot/page.tsx only once an approved answer is available. Approved plan prices and limits appear in both exports.
- The release build checks sitemap and robots files, canonical paths, internal links, fragments, metadata and discovery. After deployment confirm /platform/ redirects to /responsible-ai/, and confirm the canonical www host and the updated XML in Search Console.

## Search ownership proposal awaiting approval

Keep /solutions/ and the six use-case summaries, /vitalis/, /blog/, the buying guides, /beta-pilot/, company, security, contact and legal pages on the corporate site. Consider moving the nine /roleplays/ resources to equivalent public HTML paths on bienelevate.com. Consider moving /guides/incident-response-drill/ to the same path on www.bienvitalis.com. Retain every current page until the new destinations exist and the owner approves. Use a permanent one-to-one redirect, preserve fragments, update internal links and regenerate both sitemaps. Avoid redirecting search visitors to a login screen.

## Measurement proposal — disabled

No tracking provider or event delivery is enabled. For review only, consider anonymous aggregate counts for confirmed pilot or demo submissions, product-site clicks, account and trial link clicks, scorecard use, calculator use and roleplay choices. A signup link click cannot establish that an account was created. Do not send form input, contact information, selected languages, team size, free text, query strings, full referrers, identifiers or scores. Do not count a mail draft as a successful submission.

Proposed wording for a later approval, contingent on actual provider behaviour:

> We count visits to our product sites from this website, use of guides and successful online enquiries. We use these totals to improve the website. Measurement events exclude the contents of enquiry forms and practice responses.

Before activation identify the provider, processing locations, data fields, retention, legal basis and any required consent controls. Recheck the wording and obtain separate approval. The website privacy notice describes the current site only.

## Beta pricing and sign-off · 1 January 2027

The owner explicitly approved the subscription model and publication of all seven plans (46–52). The development release build shows their monthly prices and allowances on /pricing/ and the matching product page. The public website offers Elevate free entry and paid plans, and a Vitalis free trial followed by paid plans. Do not offer Pulse. Keep tax claims and trial length unpublished. Custom scenarios (11) and practice paths (14) are enabled. Product items 1–45 are now enabled. Pilot items 53–59 remain disabled.

| ID | Offer | India per month | Global per month | Allowance |
| --- | --- | --- | --- | --- |
| 46 | Elevate Explore | Free | Free | Five lifetime sessions of up to five minutes shared by text and voice. Add one on the monthly signup anniversary. Unused extras expire, the original five remain. |
| 47 | Elevate Practice | ₹399 | US$9 | One person, eight ten-minute sessions monthly. |
| 48 | Elevate Coach | ₹699 per seat | US$15 per seat | Five seats minimum (₹3,495 or US$75). Each seat adds 20 sessions and 150 voice minutes to the shared monthly pool. |
| 49 | Elevate Enterprise | Quote | Quote | Agree access, usage and custom terms. SSO is subject to review. |
| 50 | Vitalis Watch | ₹299 | US$5 | 10 monitors, checks every 120 seconds. |
| 51 | Vitalis Respond | ₹999 | US$19 | 50 monitors, checks every 60 seconds. |
| 52 | Vitalis Enterprise | Quote | Quote | Agree monitor coverage and check intervals. |

Beta subscriptions are monthly. The annual option and advanced team tier were withdrawn. Vitalis Respond supersedes the 100-monitor draft. Record the Vitalis wallet as a product decision, without claiming availability on the site. Email and supported integrations are intended to be included. SMS, WhatsApp and calls share one prepaid currency balance across channels, with deductions by channel and destination. Show history and remaining alert estimates in the product. Purchased credit does not expire. Use manual top-ups and low-balance reminders during beta. Automatic top-up is a later option. Publish no channel rates.

The pricing page compares both products side by side on desktop. Each overview and product page uses the same catalogue. Switches 46–52 are enabled in src/components/Plans.tsx. Both release and review show INR and USD rates and the five-seat minimum for Coach. Contact links carry the product, request type and eligible plan. Signup, trial, enquiry and pilot application are distinct from payment. Before activating checkout, reconcile the billing code, tax treatment, customer-facing terms, checkout and actual entitlements. No billing code or live charge changed.

Release checks cover switches 1–45 for product details, responsible AI, agents and languages. Pilot entries 53–59 require an approved answer as well as a switch. Without answers, show the two product plan links. English, French, German, Spanish and Arabic are public. The seven additional Elevate languages are enabled as Beta options.

### Clean build evidence

The shared frontend checkout at 46139e225 used pnpm 12.10.0 with 30 dependency directories moved aside, a frozen lockfile and a reusable package cache. Both standalone apps passed their standard production build without a preview plugin. Playwright verified 42 interactive states at 360, 768 and 1440 pixels in light and dark themes with reduced motion. The full-page captures include both footers. The browser tests simulated session options. This is evidence for that local dependency revision, which differed from the earlier remote toolkit pin 28329b869. No unrelated frontend commits were published.

### Mobile welcome pages and release checks · 1 January 2027

Both standalone pages share bien-course-forge-frontend. Development commit b2f94d133 keeps the brand and menu trigger in one row at 320, 360 and 768 px (61 px high). Vitalis also uses the compact layout at 1024 px. The expanded navigation supports keyboard use, Escape, focus return and dismissal on section selection. Elevate footer links now have a navy background.

Both app builds passed again after the header changes. Elevate passed 19 focused tests and Vitalis passed 17. Chromium verified both menus at five widths through 1440 px and 42 interactive states in the full-page light and dark captures. Session settings were simulated. The four shipped files match the tested files byte for byte. The shared checkout also had unrelated local commits that were excluded from this push.

### Corporate site checks

The release and review builds verified 38 canonical pages and 24 scenario links. The release browser pass covered 456 page, width and theme combinations. A separate forced-colour check found missing button borders, then passed on all 38 pages with corrected CSS. Before removal, the review calculator passed INR and USD pricing, four-seat rejection, fifteen-seat totals and Coach enquiry routing on desktop and mobile. A final CSS pass aligned review labels and filled the last tablet row on Vitalis. Contact testing used simulated responses. Accessibility automation does not certify WCAG conformance. No live transactions, form submissions or deployments were made.

### Approved pricing verification

Before calculator removal, the release build passed with review mode off. The exported HTML contained seven plans on /pricing/, four on /solutions/ and three on /vitalis/, with no pending labels. Chromium checks at 360 and 1440 px verified monthly INR and USD rates, the five-seat minimum and the 15-seat estimate (₹10,485 or US$225). The Coach enquiry retained its plan. No form was submitted and no billing settings changed.

### Customer-created practice and manager coaching

The owner confirmed custom practice, manager review, coaching, recommendations and paths. Enable 11 (scenario goals and assessment criteria) and 14 (practice paths and due dates). Pricing 46–52 stays enabled. The subsequent audit below supersedes the initial switch settings. The homepage, Elevate page, industry and workshop invitations, pilot, pricing and standalone welcome copy now lead with the customer's use case. The screenshot captions identify illustrative data to avoid implying customer outcomes.

Learning managers and workspace administrators can design scenarios and build paths. Managers can review sessions in scope, use coaching plans and suggest or assign follow-up practice. Custom authoring is subject to plan limits. Do not promise every learner can publish scenarios or access recordings. Evidence in bien-roleplay-coach includes RoleplayRoles, ScenarioDraftSupport, ScenarioDimensionController, PracticePathController, EvaluationReviewController, ManagerRecommendationController and TeamAssignmentController.

Verification covered the corporate release build, 38 canonical pages, 24 scenario links and 20 Chromium page and width combinations. The standalone build and 19 landing tests passed in the shared checkout. The 12 language files preserve newer device text on development.

## Product claim audit · development

The owner asked to enable every supported claim. All 43 outstanding product items are supported with the qualifications below. IDs 1–45 now appear alongside approved offers 46–52. These switches publish website copy. They do not change product settings, plan entitlements or billing. Code evidence does not verify a live tenant, provider configuration or app-store availability.

| IDs | What buyers can expect | Implementation evidence |
| --- | --- | --- |
| 1, 2, 3, 36 | Two passes on scored criteria, learner quotes for positive ratings, human review of significant differences and an appeal to another reviewer | CriterionJudge, SessionScoring, PracticeResultController, AppealCard |
| 4, 37 | View access history, download data and request deletion | LearnerDataController, AccessLogPage, DownloadPage, EraseLeavePage |
| 5–8 | Interrupt voice replies, review character mood, ask for guided hints and retry a moment | InterruptedReplies, MoodJourney, SessionHelpController, MomentRetryFlow |
| 9, 10 | Reflect on practice and follow up with a manager about applying the skill at work | ReflectionPanel, PracticeResultController, WorkCheckInDialog |
| 12, 13, 20 | Draft scenarios from documents or permitted transcripts and request colleague approval | DraftingWorkerHandlers, CapturedCallDrafting, WorkspaceScenarioEditionController |
| 15–17 | Compare team skills, export CSV, Excel and PDF reports, configure SSO and SCIM where available | TeamInsights.heatmap, ReportExportBuilder, SsoConfigurationsSection, monolith application.yml |
| 18, 19, 21 | Coaching questions, optional reviewer-controlled feedback drafts and custom agents with configurable approval policy | CoachQuestionService, EvaluationReviewController.getEvaluationReviewDraft, agentsApi, kernel ApprovalPolicy |
| 22–24 | Trace alert decisions with permission, prepare regulatory drafts and approve planned changes | PipelineAdminController, GroupExplainCard, RegulatoryClock, RegulatoryExport, MaintenanceController |
| 25–27 | Multi-step API checks, certificate, domain, DNS and heartbeat monitoring, connected-host resource usage | FlowDefinitionValidator, FlowRuns, MonitorCheckType, HostMetric |
| 28–30 | Configured alert channels, on-call schedules, cover, escalations, grouping and maintenance suppression | KernelEmailAlertNotifier, ConnectorChannelNotifiers, OnCallController, CoverRequestController, EscalationPolicyController, GroupingController, NmMaintenanceSuppression |
| 31–35 | Follow-up actions, customer status pages, service objectives, scheduled reports, supported imports and reviewed AI drafts | IncidentFollowUpController, StatusPageController, SloController, ReportController, MonitorImportController, AiSuggestionController. NetworkMonitorProductCatalog restricts 23, 29 and 35 by plan. |
| 38 | Consent for recorded voice practice and a text alternative | RecordingConsentStep, VoiceStreamWebSocketHandler |
| 39–45 | Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati and Kannada in the Elevate interface (Beta). Scenario and workspace policy determine practice, voice and assessment options. | supportedLocales, createRoleplayBienApp, PlatformLanguages, PracticeLanguageRules |

Audited Elevate backend 8b9b11509, Vitalis b15807b9, frontend 0e5c93081 and mobile 4836a9e. The corporate Elevate page uses four existing WebP captures from frontend b4ec08489. ElevateCarBrowserService handles compatible Android Auto playback. WatchPractice.swift and assets/locales/en/roleplay.json describe opt-in status sharing for up to 30 seconds while the iPhone settings page stays open. The watch shows whether practice started today in UTC.

### Seven pilot terms remain unpublished

No approved answers were found for 53 duration, 54 fee, 55 capacity, 56 included support, 57 response time, 58 permitted data or 59 withdrawal. The enquiry form and account controls do not establish pilot commitments. Keep these entries disabled until the business supplies answers. Product subscriptions and trials do not determine pilot terms.

The release export passed sitemap, discovery and internal link checks across 38 canonical pages. Chromium passed 84 combinations across seven pages, four widths and three themes, including 62 dialog cases and 44 automated accessibility scans. The two tall phone images now fit before zooming. These tests did not exercise live AI providers, alert delivery, production tenants, physical devices or regulatory filing.

### Coach pricing display

The owner requested removal of the interactive seat calculator from the shared website pricing component. Keep the monthly price of ₹699 or US$15 per seat and the five-seat minimum of ₹3,495 or US$75 visible on /pricing/. The compact /solutions/ row shows the unit price and five-seat minimum. Seat entitlements, billing, enquiry routing and the Vitalis alert delay calculator are unchanged.

### Approved website revision for development

The owner’s instruction to remove the Coach seat calculator supersedes the calculator line in the website brief. Keep the five-seat minimum on both surfaces and the monthly minimum total on /pricing/. One INR or USD selection there applies to both products and persists on the product pages when browser storage is available. Rates, allowances, billing and the seven unanswered pilot terms remain unchanged.

- Home shows three benefits per product. Elevate has eight sections with a desktop section menu, role tabs and a phone accordion. The old agent, mobile and pricing anchors remain available.
- The Products menu and sitemap link to /solutions/features/. Six expandable groups keep details in the HTML, with Enterprise and On request labels. Industry pages and the buyer’s guide remain linked.
- Vitalis uses expandable monitoring, alerting, response and improvement groups. Monitor imports (34) are withdrawn. Report drafts (23) are Enterprise with a legal disclaimer. Selected plans are labelled. The alert delay calculator remains available.
- Eleven original screens from Archive.zip are delivered as AVIF with WebP fallback in public/elevate/screens. The hero pairs web voice with phone text. Managers see web or phone team activity, learners see web or phone feedback and administrators see the web scenario brief. The device row reuses phone text and feedback with Android coaching playback and Apple Watch practice status. Features uses phone recording with transcript and phone progress. Scores in these screens are sample data.
- Release scope is bien-info on development. No deployment, billing activation, pilot commitments or live enquiries.

The release build verified 39 canonical pages and 24 scenario links. Local Chrome passed 75 page, width and theme combinations across 360, 390, 768, 1024 and 1440 px, 50 automated accessibility scans, 60 image dialog checks and 84 interaction checks. Elevate measured 4,331 px at 1440 and 7,102 px at 390. Vitalis measured 3,943 px at 1440. Twenty full-page PNGs cover Home, Elevate, Features, Vitalis and Pricing in both themes at 1440 and 390. Physical devices and manual assistive technology testing remain outstanding. Automated results do not establish WCAG conformance.

### Use case discovery

The directory at /use-cases/ connects five industries, five teams and two operations guides. The homepage keeps Products third. Both the homepage and Elevate reuse the existing illustrations and link directly to the five industries. The IT link on Vitalis points to /use-cases/#it-operations. Elevate now has an industry section before pricing. It measured 4,845 px at 1440 and 7,593 px at 390.

All 40 canonical pages have incoming links. Discovery checks cover internal destinations, fragment links, breadcrumbs and the two-click limit from home without relying on the header. Eight articles already linked to a relevant practice, industry or guide. The general workplace AI procurement article retains its responsible AI link.

Local Chrome passed the navigation checks at 360, 390, 768, 1024 and 1440 px in System, Light and Dark, including simulated touch, keyboard, mouse and focus return. Automated accessibility scans covered the open menu and directory. Manual assistive technology and physical device testing remain outstanding. No live form submission or deployment.


## Final website update and trial wording (#1345)

- Keep the addresses, homepage hero, themes and paid prices. Use “Start a free trial” across the website and both product welcome pages. The English product headlines and introductions match. Localised trial actions follow the same meaning. Frontend development commit 134f51dcc.
- The approved Explore proposal of five lifetime sessions plus a monthly session conflicts with the current entitlement service and tier guard. Sign-up checks eligibility. Describe Explore as a trial pending implementation of recurring free access. No changes to billing, eligibility, paid allowances or the seat calculator removal.
- Reworked five industries, enterprise teams and four team situations. Added /use-cases/it-operations/, linked guides and articles, updated the directory, product features, currency defaults and enquiry context. Kept the exact supplied chronological uses of “first” and banking uses of “only”. Retain India for the business address and RBI geography.
- Verified a 41-page release export, sitemap, internal links, sharing pictures, metadata and structured data. Chrome checked five widths from 360 to 1440 in three themes, including menu interaction. 615 combinations passed and 82 automated accessibility scans reported no violations. No measured phone directory shifts. Banking measured 4,477px at 1440 and the other nine pages measured at most 3,071px. Verified INR and USD defaults, saved selection, contact headings, banking interest and four expanded Vitalis groups.
- Both standalone builds passed along with 20 Elevate and 17 Vitalis focused tests. Generated 24 website previews and offline speech for 41 page bodies. Human listening, manual assistive technology review, external destination availability and live enquiry delivery remain unverified. No publication or real enquiry.

## Final monthly pricing and theme controls

This decision supersedes earlier website pricing and the Explore proposal. The public catalogue in src/components/Plans.tsx supplies the pricing, Elevate, Vitalis and pilot pages and the contact plan lists. Both currencies are independent. No annual offers or seat calculator.

- Elevate Explore is a 14-day trial for up to five people. Practice costs ₹699 or US$7.99 monthly for one person with 40 voice minutes.
- Coach costs ₹1,299 or US$14.99 per seat with five seats minimum. Each seat adds 70 minutes and up to 20 sessions. Coach Plus costs ₹2,499 or US$28.99 per seat with 15 seats minimum, 140 minutes and up to 40 sessions per seat and custom manager and administrator roles. Both allowances are pooled. An additional 100 voice minutes costs ₹1,999 or US$22.99 by request.
- Vitalis Watch costs ₹499 or US$5.99 for ten monitors at two-minute intervals. Respond costs ₹1,999 or US$22.99 for 50 monitors at one-minute intervals. Both Enterprise plans remain custom.
- India uses INR and other countries use USD. Initialise from the browser time zone, respect the saved billing country and fall back to USD without JavaScript. Pass product, plan and country to trial links or editable enquiries. Confirm country before payment. Product entitlements, checkout and trial enforcement are outside this website change.
- System, Light and Dark share a segmented radio component with the country picker. Banking links directly to exercises and the English RBI report. At 390px the banking page measures 6,259px.
- The 41-page export, internal links, seat totals, eight initial country checks with changed and return visits, no-script fallback, 105 Chrome combinations across seven pages, and 14 automated accessibility scans passed. External destinations responded to HTTP checks. Manual assistive technology review remains outstanding. No live enquiry, checkout or deployment.
