[README.md](https://github.com/user-attachments/files/37048347/README.md)
# Sovaris — Website Blueprint

> **Single source of truth** for rebuilding the Sovaris website in a new folder. This README consolidates the supplied brand, page content, routes, interaction requirements, pricing logic, API contracts, database tables, and asset inventory.

## 1. Project overview
  
**Brand:** Sovaris  
**Root title:** `Sovaris | Fine-Tuned Open-Source AI Systems`  
**Meta description:** `Sovaris builds private AI systems by fine-tuning leading open-source models (Llama, Qwen, Mistral, DeepSeek) for your business requirements and integrating them directly inside your tools.`  
**Positioning:** Open-source AI engineering & integration.  
**Footer tagline:** `We tailor open-source AI models to your workflows and deploy them privately on your own infrastructure.`

Sovaris builds private AI systems around leading open-source models. The work includes model selection and fine-tuning, integration with existing business software, private deployment, and ongoing maintenance.

### Core value proposition

- **Ownership:** The customer controls the deployment, model configuration, data, and infrastructure.
- **Privacy:** Sensitive business records remain within the customer's servers or private cloud.
- **Flexibility:** Benchmark and choose among Llama, Qwen, Mistral, DeepSeek, and other suitable open-weight models.
- **Integration:** Connect AI to ERP, CRM, databases, internal applications, and approval workflows.
- **Long-run economics:** A one-time setup and fine-tuning fee plus lower ongoing maintenance can outperform recurring provider subscriptions for sustained workloads.

## 2. Design system and assets

### Fonts

Place the supplied font files in `public/type/`.

| Usage | Font | File |
|---|---|---|
| Body | DM Sans | `DMSans_400Regular.woff` |
| Body bold | DM Sans | `DMSans_700Bold.woff` |
| Display / headings | Inter | `Inter_400Regular.woff` |
| Editorial italic accent | Fraunces | `Fraunces_400Regular_Italic.woff` |

### Public assets

| Asset path | Purpose |
|---|---|
| `/favicon.svg` | Site favicon |
| `/private-ai-readiness-checklist.pdf` | Downloadable readiness checklist |
| `/industries.webp` | Four-quadrant industry photo sprite |
| `/services.webp` | 3×3 service photo sprite |
| `/field.webp` | Field image |
| `/studio.webp` | Studio image |

Checklist download filename: `Sovaris-Private-AI-Readiness-Checklist.pdf`.

Use the supplied assets where appropriate. Do not invent replacement asset paths; verify files exist in the new project before referencing them.

## 3. Complete route map

There are 25 page routes plus two API endpoints.

| Route | Page |
|---|---|
| `/` | Home |
| `/services` | Services overview |
| `/services/fine-tuning` | Model fine-tuning |
| `/services/integration` | System integration |
| `/services/knowledge` | Knowledge search |
| `/services/documents` | Document processing |
| `/services/automation` | AI agents & automation |
| `/services/deployment` | Private AI deployment |
| `/services/maintenance` | Maintenance & support |
| `/how-it-works` | Implementation process |
| `/models` | Open-source models |
| `/deployment` | Deployment & security |
| `/industries` | Industries overview |
| `/industries/manufacturing` | Manufacturing |
| `/industries/logistics` | Logistics & supply chain |
| `/industries/real-estate` | Real estate |
| `/industries/hospitality` | Hospitality |
| `/pricing` | Pricing overview |
| `/pricing/calculator` | Cost calculator |
| `/pricing/engagement-models` | Engagement models |
| `/resources` | Guides & checklist |
| `/resources/compare-ai-costs` | Compare AI costs |
| `/resources/test-a-private-ai-pilot` | Private AI pilot evaluation |
| `/resources/plan-a-private-deployment` | Private deployment planning |
| `/faq` | FAQs |
| `/api/enquiries` | `POST` enquiry endpoint |
| `/api/events` | `POST` opt-in aggregate analytics endpoint |

## 4. Navigation and footer

### Header navigation

- **Services** → `/services`
  - Services Overview — Explore our seven AI services.
  - Model Fine-Tuning — Adapt models to your terminology and tasks.
  - System Integration — Connect AI to your ERP, CRM and databases.
  - Knowledge Search — Find answers with links to approved sources.
  - Document Processing — Extract and verify invoice and contract data.
  - AI Agents & Automation — Route tasks and approvals across teams.
  - Private AI Deployment — Run AI on infrastructure you control.
  - Maintenance & Support — Monitor quality and manage upgrades.
- **How It Works** → `/how-it-works`
  - Implementation Process — Follow a project from discovery to rollout.
  - Open-Source Models → `/models` — Compare Llama, Qwen, Mistral and DeepSeek.
  - Deployment & Security → `/deployment` — Compare on-site, private cloud and hybrid options.
- **Industries** → `/industries`
  - Industries Overview — Explore workflows by industry.
  - Manufacturing — Check material shortages before production.
  - Logistics & Supply Chain — Manage delays and dock schedules.
  - Real Estate — Track lease renewals and notice periods.
  - Hospitality — Plan kitchen prep around bookings.
- **Pricing** → `/pricing`
  - Pricing Overview — Review setup costs and ongoing support.
  - Cost Calculator → `/pricing/calculator` — Estimate your break-even point.
  - Engagement Models → `/pricing/engagement-models` — Compare project scope and deliverables.
- **Resources** → `/resources`
  - Guides & Checklist — Plan a pilot with the readiness checklist.
  - AI Cost Comparison → `/resources/compare-ai-costs`.
  - Pilot Evaluation → `/resources/test-a-private-ai-pilot`.
  - Deployment Planning → `/resources/plan-a-private-deployment`.
  - FAQs → `/faq`.

**Header CTA:** `Book a demo`  
**Dropdown footer prompt:** `Need help choosing for your workflow?` → `Talk to an engineer →`

### Footer

- **Capabilities:** Services Overview, Model Fine-Tuning, System Integration, Open-Source Models.
- **How We Deliver:** Implementation Process, Deployment & Security, Industries Overview, Pricing Overview.
- **Resources:** Guides & Checklist, Compare AI Costs, Pilot Framework, FAQs.
- **Bottom links:** Privacy (opens Privacy modal), Calculator, FAQ.
- **Brand CTA:** `Free cost assessment`.

## 5. Home page content

### Hero

**Headline**
- `Open-source AI.`
- `Fine-tuned underneath.`

**Description:**  
`Sovaris fine-tunes leading open-source models (Llama, Qwen, Mistral, DeepSeek) on your business data, connects them directly to your ERP, CRM, and databases, and deploys them on infrastructure you own.`

**Actions**
- `Get cost assessment` — opens assessment modal.
- `Watch demo` — opens interactive 24-second demo walkthrough and tracks the `demo` event.

**Cost highlight card** (links to `/pricing/calculator`)
- Tag: `USD EXAMPLE` · `10-MONTH PAYBACK`
- Title: `$10,000 one-time + $200/mo vs $1,200/mo elsewhere`
- Link: `Open cost calculator`

### Open-source model strip

Label: `Open-source models we fine-tune`  
Items: `Llama`, `Qwen`, `Mistral`, `DeepSeek`, `More`. The `More` item expands a model details card.

### What we do

**Eyebrow:** `What we do`  
**Heading:** `Custom AI you own and run on your infrastructure.`  
**Lede:** `Every business has different data, rules, and software. Instead of selling a one-size-fits-all product, we adapt open-source AI directly around how your company operates.`  
**Header link:** `Explore all services` → `/services`

1. **01 — Select & fine-tune open-source AI**  
   We choose proven open-source models such as Llama, Qwen, Mistral, or DeepSeek and fine-tune them on your domain data, language, and rules so they perform for your exact business.  
   Link: `Explore open-source models` → `/models`
2. **02 — Integrate into your systems**  
   We implement the fine-tuned model directly inside your ERP, CRM, databases, and internal workflows, complete with role-based permissions, citations, and human approval steps.  
   Link: `See system integrations` → `/services/integration`
3. **03 — Own it for long-run savings**  
   Instead of paying heavy recurring provider fees forever, you pay a one-time setup fee plus low monthly maintenance. Once recovered, your system costs far less every year.  
   Link: `See the cost advantage` → `/pricing`

### How we do it

**Heading:** `Four clear steps from idea to live system.`  
**Lede:** `Whether you’re replacing high recurring AI bills or automating a manual team workflow, every engagement follows a transparent engineering process.`  
**Header link:** `See detailed architecture` → `/how-it-works`

1. **Understand your workflow:** Tell us the task, systems, and requirements. We benchmark your current monthly spend and identify the fastest payback opportunity.
2. **Fine-tune the right open model:** We test leading open-source models on your real examples, then fine-tune the best match for higher accuracy, speed, and tone.
3. **Deploy inside your systems:** We wire it into your existing software on your servers or private cloud with permissions, logs, and approval workflows.
4. **Maintain & keep saving:** A predictable low monthly fee covers updates, monitoring, and support while your business captures savings month after month.

### Long-run cost advantage

**Eyebrow:** `Cost-effective for the long run`  
**Heading:** `Recover setup in 10 months. Keep saving every year.`  
**Lede:** `Other providers keep charging high monthly fees forever. With Sovaris, you pay once for installation & fine-tuning, plus a small monthly maintenance fee.`

Example comparison:
- **Sovaris:** `$10,000` one-time setup and fine-tuning + `$200/month` maintenance.
- **Other providers:** `$1,200/month` = `$14,400/year`, never paid off.

Savings strip:
- Break-even: Month 10
- Year 3 savings: `$26,000`
- Year 5 savings: `$50,000`
- Year 10 savings: `$110,000`

CTAs: `Try the interactive calculator` → `/pricing/calculator`; `View full pricing breakdown` → `/pricing`.  
Chart title: `Cumulative Spend Over Time (USD Example)`; tag: `10-month recovery`.

### Why Sovaris

- **Full ownership & privacy:** Your company owns the deployment and fine-tuned configuration. Sensitive records stay strictly inside your servers or private cloud.
- **Open-source freedom:** Built on Llama, Qwen, Mistral, DeepSeek, or other open models. Upgrade smoothly anytime with zero proprietary lock-in.
- **Engineered to your requirements:** We fine-tune models around your workflows and integrate them directly into your existing software and approval rules.
- **Long-run cost advantage:** One-time setup plus low monthly maintenance replaces steep recurring bills, saving money year after year once recovered.

### Industry preview

Eyebrow: `Real-world workflows`  
Heading: `Fine-tuned AI in action across industries.`  
Header link: `All industry workflows` → `/industries`  
Footer note: `Each example uses fictional business records to show system integration.`  
Footer CTA: `Discuss this workflow` — opens the contact modal with the selected industry and topic pre-filled.

### Explore Sovaris hub

- **Services & Integration:** Fine-tuning, ERP/CRM integrations, RAG knowledge systems, document AI, and ongoing maintenance. → `/services`
- **How It Works & Models:** Explore our 3-layer architecture, 4-step rollout, and Llama, Qwen, Mistral & DeepSeek. → `/how-it-works`
- **Deployment & Security:** On-premise servers, private cloud VPCs, hybrid designs, role-based access, and licences. → `/deployment`
- **Resources & FAQs:** Download our readiness checklist, read practical guides, and review common questions. → `/resources`

### Closing CTA

**Heading:** `Start with one workflow.`  
**Description:** `Show us the recurring task or high monthly bill you want to replace with fine-tuned open-source AI.`  
Buttons: `Get a free AI cost assessment`; `Book a demo`.

## 6. Open-source models page

**Hero**
- Breadcrumb: `Open-Source Models`
- Eyebrow: `Model flexibility`
- Title: `Leading open-source models, fine-tuned to your rules.`
- Description: `You are never locked into a single vendor. We benchmark the latest open-weight models against your real data, fine-tune the strongest performer, and upgrade cleanly whenever better models arrive.`
- Actions: `Benchmark your workflow` (assessment modal); `Estimate long-run cost` → `/pricing/calculator`.

**Comparison heading:** `Which open-source model fits your use case?`  
**Lede:** `Every model below can be fine-tuned on your company’s approved examples and deployed on your own servers or private cloud.`

| Family | Strength / use | Reference | Description | Evaluation focus |
|---|---|---|---|---|
| Llama | Enterprise chat & internal copilots; internal assistants and policy Q&A | [Llama 3.3 70B Instruct](https://huggingface.co/meta-llama/Llama-3.3-70B-Instruct) | Fine-tune Meta’s open-weight Llama models on internal handbooks, SOPs, and terminology for accurate, cited answers tailored to business rules. | Citation accuracy, tone consistency, role-based access. |
| Qwen | Global teams & multilingual replies; multilingual support and operations | [Qwen3 32B](https://huggingface.co/Qwen/Qwen3-32B) | Fine-tune on customer conversations and product catalogs for multilingual workflows across English, Arabic, Hindi, European, and Asian languages. | Fluent domain review for meaning, brand tone, and order references. |
| Mistral | High-speed document extraction; documents, invoices and vision | [Mistral Small 3.1](https://huggingface.co/mistralai/Mistral-Small-3.1-24B-Instruct-2503) | Fine-tune compact, high-speed models to extract fields from scanned invoices, contracts, and forms into ERP or approval workflows. | Field-by-field measurement and escalation for uncertain entries. |
| DeepSeek | Complex analytical decisions; multi-step reasoning and planning | [DeepSeek-R1](https://huggingface.co/deepseek-ai/DeepSeek-R1) | Adapt reasoning models for operational analysis involving schedules, inventory, constraints, and margins. | Validate against real planning records and decision logic. |
| Other open models | Zero vendor lock-in; matched to hardware and requirements | [Pilot guide](/resources/test-a-private-ai-pilot) | Benchmark multiple candidates, including smaller efficient models where practical. | Commercial licence, memory footprint, speed, and long-run cost. |

**Closing CTA:** `Not sure which model fits best?` We’ll test two or three open-source candidates on your sample task and share exact accuracy and cost numbers.

## 7. Services

### Services overview

Breadcrumb: `Services`  
Eyebrow: `End-to-end AI engineering`  
Title: `Open-source AI built around your business.`  
Description: `We select the best open-source model for your task, fine-tune it on your data and rules, integrate it into your existing systems, and maintain it at a low recurring cost.`  
Section headings: `What we build and manage.` (Core capabilities); `Designed around your requirements.` (Every capability explained).  
Closing heading: `Ready to scope your workflow?`  
Closing copy: `Share one process and we’ll propose the open-source model, integration plan, and cost breakdown.`

### Seven service detail pages

Each detail page should use the supplied label, title, summary, detail, example, measurement, and five-part detail copy below.

#### 1. Model Fine-Tuning — `/services/fine-tuning`

- **Label / title:** Fine-Tuning — `Open-source model fine-tuning`
- **Summary:** Adapt leading open models to your domain, language, and rules.
- **Detail:** Benchmark open-source candidates (Llama, Qwen, Mistral, DeepSeek), curate approved examples, fine-tune weights and instructions, and optimize for target hardware rather than forcing the business into a generic chatbot.
- **Example:** Train a support and operations model to classify tickets using exact internal categories, terminology, and approval policies.
- **Measure:** Accuracy on held-out examples, edits per draft, latency, and compute cost per completed task.
- **Intro:** When the same ticket lands in three different queues, a generic model may be missing the distinctions your team makes every day.
- **Inputs:** Collect tickets specialists have already classified. Set aside difficult cases to test later.
- **Processing:** Compare a prompted model with a tuned version using the same categories and hardware.
- **Review:** Review routing errors with team leads and send uncertain cases to a person.
- **What you receive:** A model configured for your categories, an evaluation report and a release checklist.

#### 2. System Integration — `/services/integration`

- **Label / title:** Integration — `Business system integration`
- **Summary:** Embed fine-tuned AI directly inside the software you already run.
- **Detail:** Connect the model to ERP, CRM, databases, ticketing systems, and internal web apps through APIs, approved views, or event pipelines, respecting IT-defined read and write permissions.
- **Example:** Pull order status from the CRM and live inventory from the ERP inside one verified assistant response.
- **Measure:** Time saved switching systems, duplicate entries eliminated, and workflow reliability.
- **Intro:** Sales can see the order in the CRM, but only the warehouse knows whether the stock is still available.
- **Inputs:** Map customer IDs, product codes and order numbers across both systems.
- **Processing:** Connect read-only endpoints with each user’s access rights. Show the timestamp of each result.
- **Review:** Test missing records, stale quantities and conflicting statuses before enabling approved updates.
- **What you receive:** Documented connectors, permission rules and tests for common failure cases.

#### 3. Knowledge Search — `/services/knowledge`

- **Label / title:** Knowledge — `Enterprise knowledge & RAG`
- **Summary:** Give teams accurate answers grounded in approved company records.
- **Detail:** RAG searches only documents each user is allowed to see, passes relevant passages to the fine-tuned model, and displays clickable source citations so staff can verify facts.
- **Example:** Let a buyer check who can approve an order and view the exact clause from the latest purchasing policy.
- **Measure:** Citation precision, lookup time reduction, and safe refusal rate when evidence is missing.
- **Intro:** A buyer has two versions of the purchasing policy. Which one applies to this order?
- **Inputs:** Identify the approved document library, owners, effective dates and team permissions.
- **Processing:** Retrieve relevant passages before drafting a response. Include a link to the source and clause.
- **Review:** Check questions against expired policies and restricted files. Route unresolved questions to the policy owner.
- **What you receive:** A searchable knowledge base with source citations and a process for replacing outdated documents.

#### 4. Document Processing — `/services/documents`

- **Label / title:** Documents — `Document intelligence`
- **Summary:** Extract, compare, and validate invoices, contracts, and forms.
- **Detail:** Classify incoming files, extract structured fields using vision-capable open models, cross-check values against purchase orders or ledgers, and flag anomalies for human review.
- **Example:** Compare a scanned supplier invoice against a purchase order and highlight quantity or price discrepancies automatically.
- **Measure:** Field-level extraction accuracy, review minutes per file, and cost per approved document.
- **Intro:** A supplier bills for 120 units. Receiving recorded 100. Someone has to check the invoice before payment.
- **Inputs:** Collect representative scans, purchase orders and receipts. Agree on required fields.
- **Processing:** Extract line items and compare prices, quantities and totals against matching records.
- **Review:** Send discrepancies to accounts payable with the original page and field highlighted.
- **What you receive:** An extraction workflow, an exception queue and an export format for the accounting system.

#### 5. AI Agents & Automation — `/services/automation`

- **Label / title:** Automation — `AI agents & approval workflows`
- **Summary:** Automate repetitive multi-step tasks with human sign-off.
- **Detail:** Build reliable workflow agents that prepare drafts, gather cross-system evidence, trigger alerts, and route exceptions while retaining human approval gates for sensitive actions.
- **Example:** Detect a delayed shipment, inspect alternate dock slots, and draft a customer notification for dispatcher approval.
- **Measure:** End-to-end handling time, manual escalations, and exception resolution speed.
- **Intro:** A delayed truck can trigger a dozen messages across dispatch, warehouse operations and customer support.
- **Inputs:** Map the trigger, permitted actions and the person responsible for each decision.
- **Processing:** Connect the agent to shipment updates and dock availability so it can prepare a revised plan.
- **Review:** Require dispatcher approval before a message goes out. Record decisions and prevent duplicate sends.
- **What you receive:** An automated workflow with approval controls, an activity log and a manual fallback.

#### 6. Private AI Deployment — `/services/deployment`

- **Label / title:** Deployment — `Private deployment & security`
- **Summary:** Run on your servers or private cloud with complete data ownership.
- **Detail:** Size computing capacity, harden access controls, configure audit logging and backups, and verify commercial open-source licences so the company retains control over data and infrastructure.
- **Example:** Keep sensitive branch and finance records inside your own cloud VPC with department-level isolation.
- **Measure:** Blocked unauthorized access tests, uptime, backup recovery speed, and peak response latency.
- **Intro:** Your team wants to use private records while keeping inference and access logs inside your infrastructure.
- **Inputs:** Estimate peak usage, response times, model size and memory needs from a sample workload.
- **Processing:** Install the model on your servers or private cloud. Connect identity controls and restrict network access.
- **Review:** Run load tests, verify team isolation and rehearse restoring a backup with IT.
- **What you receive:** A private inference endpoint, a capacity report and operating instructions.

#### 7. Maintenance & Support — `/services/maintenance`

- **Label / title:** Maintenance — `Long-run maintenance & support`
- **Summary:** Keep your fine-tuned AI fast, accurate, and affordable over time.
- **Detail:** For a predictable low monthly fee, handle health monitoring, security patches, model updates, re-benchmarking when data shifts, and responsive escalation support.
- **Example:** Audit model drift quarterly, patch dependencies, test backups, and upgrade to a stronger open-source release when justified.
- **Measure:** System availability, incident resolution time, accuracy stability, and recurring spend.
- **Intro:** A policy update can make yesterday’s correct answer inaccurate even when the model is still online.
- **Inputs:** Agree on service hours, escalation contacts and questions that must always pass review.
- **Processing:** Track response time, errors and answer quality. Investigate changes against the previous release.
- **Review:** Test patches and updated models on staging before release. Keep a rollback path.
- **What you receive:** A support schedule, release history, incident reports and recurring quality checks.

## 8. How it works

**Hero**
- Breadcrumb: `How It Works`
- Eyebrow: `Engineering process`
- Title: `How we take open-source AI from model to live system.`
- Description: `No locked-in black box. We benchmark top open-source models against your real examples, fine-tune the best match, connect it directly to your tools, and support it long term.`

### Three-layer architecture

**Eyebrow:** `3-layer architecture`  
**Heading:** `From open-source model to your live systems.`  
**Lede:** `Sovaris takes a leading open-source model, fine-tunes it for your exact requirements, and wires it cleanly into your stack.`

1. **Your data & systems:** Connect approved records from ERP, CRM, databases, or internal folders. Map every role-based permission before a query runs.
2. **Fine-tuned open-source model:** Select Llama, Qwen, Mistral, DeepSeek, or another suitable model; fine-tune on workflows and domain rules; deploy inside the customer's environment.
3. **Verified business actions:** Deliver cited answers, extracted documents, or approval-ready drafts inside existing tools, with human sign-off where needed.

### Stakeholder priorities

- **CEO & CFO — Will it save money in the long run?** One-time setup and fine-tuning plus low monthly maintenance can replace high recurring fees. Example: `$10k + $200/month` versus `$1.2k/month`, with the stated example reaching break-even in 10 months. → `/pricing/calculator`
- **CIO & IT — Where does our data live?** Customer-controlled on-premises, private cloud, or hybrid infrastructure; verify licences, role-based access, audit logs, and backups before launch. → `/deployment`
- **Operations — Will it fit how our team actually works?** Fine-tune around one real workflow and embed it inside existing approvals, dashboards, and software. → `/industries`

### Four-step rollout

1. **Discovery & requirements:** Map workflow, data sources, security boundaries, and current monthly spend to confirm where fine-tuning creates value.
2. **Select & fine-tune model:** Benchmark Llama, Qwen, Mistral, DeepSeek, then fine-tune the strongest candidate on approved examples until target accuracy is met.
3. **Integrate into your systems:** Embed the model into ERP, CRM, internal apps, and approval flows with role-based permissions and audit logging.
4. **Low-cost maintenance & scale:** Monitoring, updates, and support under a small recurring maintenance fee while the customer retains long-run savings.

## 9. Deployment and security

**Hero**
- Breadcrumb: `Deployment & Security`
- Eyebrow: `Infrastructure ownership`
- Title: `Deployed inside your perimeter, under your full control.`
- Description: `Whether you choose on-premise hardware, your private cloud account, or a hybrid design, you own the environment, permissions, logs, and fine-tuned weights.`

### Deployment environments

- **On your servers:** Run the fine-tuned model on customer-owned hardware for maximum control, predictable hardware economics, and complete data locality.
- **In your private cloud:** Deploy inside an isolated VPC in the customer's AWS, GCP, Azure, or regional cloud account with strict network boundaries and scalable capacity.
- **Hybrid deployment:** Keep confidential records on-site while routing approved tasks to a private cloud instance. Configure and audit each boundary explicitly.

### Governance checklist

- **Permissions & data security:** Map role-based access to departments; test authorized and blocked requests before launch.
- **Audit logs & monitoring:** Track requests, cited sources, approvals, latency, and health alerts with clear escalation ownership.
- **Backups & recovery:** Back up model weights, vector indices, and system configurations; test actual recovery time.
- **Open-source licence review:** Verify exact commercial licence terms, attribution rules, and usage rights for every model.

### Four security pillars

1. **Your data never trains a public model:** Fine-tuning runs in an isolated environment dedicated to the organization. Weights and business records remain under customer control.
2. **On-premise & air-gapped capable:** Deploy on customer GPU servers or data-center hardware for strict regulatory or confidentiality requirements.
3. **Private cloud VPC ownership:** Run inside the customer's AWS, GCP, Azure, or regional cloud account with no third-party data retention as specified by the deployment.
4. **Commercial licence clarity:** Review and document the open-source licence of every model version before deployment.

## 10. Industries and interactive policy RAG demo

### Industries overview

Breadcrumb: `Industries`  
Eyebrow: `Industry workflows`  
Title: `Fine-tuned open-source AI in real operations.`  
Description: `Every industry has unique policies, documents, and approval chains. See how fine-tuned open-source models integrate cleanly into day-to-day business systems.`

Each workflow demo uses fictional business records. Keep the question, answer, suggested action, and record snippets together.

### Manufacturing — `/industries/manufacturing`

**Topic:** Production planning  
**Question:** `Do we have enough housings for Friday’s run?`  
**Answer:** `Line 2 is short by 120 housings. Friday’s plan calls for 800 and only 680 are available. The next delivery is on Monday.`  
**Suggested action:** `Ask purchasing to bring 120 units forward to Thursday.`  
**Records:**
- Production plan | Line 2 • Friday | 800 housings required
- Stock ledger | Bin A12 | 680 available
- Purchase order | PO-1842 | 300 due Monday

Detail content:
- Intro: Spot material shortages while purchasing still has time to act.
- Inputs: Match the production schedule to bills of materials for each line.
- Processing: Deduct reserved quantities and compare remaining stock with confirmed deliveries.
- Review: Give the planner a list of shortages and purchase orders that could cover them.
- Pilot evaluation: Measure warning time, emergency orders and production delays caused by missing parts.

### Logistics — `/industries/logistics`

**Topic:** Delivery exceptions  
**Question:** `Which shipment needs a customer update?`  
**Answer:** `Shipment SH-208 will miss the 4 pm receiving window by 90 minutes. The carrier’s latest arrival estimate is 5:30 pm.`  
**Suggested action:** `Draft a delay notice and request the next available dock slot.`  
**Records:**
- Dispatch record | SH-208 | Dock 4
- Dock calendar | Receiving closes | 4:00 pm
- Carrier update | Estimated arrival | 5:30 pm

Detail content:
- Intro: Give dispatchers time to respond when a carrier’s arrival estimate slips.
- Inputs: Read carrier updates and match each shipment to its receiving appointment.
- Processing: Compare arrival times with dock hours and flag deliveries at risk of missing their slot.
- Review: Prepare a rebooking request and customer update for dispatcher approval.
- Pilot evaluation: Track missed appointments, time to notify customers and manual calls per exception.

### Real estate — `/industries/real-estate`

**Topic:** Lease renewals  
**Question:** `Which lease renewal needs attention today?`  
**Answer:** `Unit 6B has 61 days left on its lease. The tenant needs 60 days’ notice, and the renewal letter is still awaiting approval.`  
**Suggested action:** `Send the draft to the leasing manager for review today.`  
**Records:**
- Lease register | Unit 6B | 61 days remaining
- Lease agreement | Notice period | 60 days
- Renewal log | Letter status | Pending approval

Detail content:
- Intro: Keep renewal deadlines visible across properties, tenants and approval queues.
- Inputs: Match signed leases and amendments to the correct units in the property register.
- Processing: Extract notice periods with links to clauses. Flag conflicting terms for review.
- Review: Prioritize upcoming deadlines and send draft letters to the leasing manager.
- Pilot evaluation: Monitor late notices, outstanding approvals and time spent checking each lease.

### Hospitality — `/industries/hospitality`

**Topic:** Kitchen operations  
**Question:** `How many extra portions should we prep tonight?`  
**Answer:** `Prepare 35 more portions. There are now 115 confirmed dinner guests, including the new group booking. The kitchen has planned for 80.`  
**Suggested action:** `Update the prep list for the chef to review before service.`  
**Records:**
- Reservations | Original guest count | 90 guests
- Group booking | Confirmed additions | 25 guests
- Prep sheet | Dinner service | 80 portions

Detail content:
- Intro: Help kitchen teams adjust prep quantities when reservations change before service.
- Inputs: Combine table reservations, group bookings and cancellations for each meal period.
- Processing: Compare confirmed guest counts with the kitchen’s latest prep sheet.
- Review: Show changes by service and let the chef approve quantities before updating the list.
- Pilot evaluation: Compare unused portions, last-minute purchases and time spent reconciling bookings.

### Interactive Policy RAG demo

**Document:** `Purchase approval policy` (`Sample company document`)

1. **Approval limit:** The purchasing manager may approve orders up to and including `$5,000`. Higher amounts need the finance director’s approval. Suggested question: `Who approves $8,000?`
2. **Supplier evidence:** Before placing an order with a new supplier, attach a signed quotation and a verified supplier record. Suggested question: `Which documents do I need?`
3. **Urgent requests:** For an urgent order, call the duty manager and record the reason for urgency. The usual approval limits still apply. Suggested question: `Can urgent orders skip approval?`

Support custom questions about amounts relative to `$5,000`, supplier paperwork, urgent-order rules, and polite out-of-scope refusal. Exact refusal: `This policy doesn’t cover that question. Ask the purchasing team for the relevant document.`

## 11. Pricing and engagement models

### Pricing overview

**Title:** `One-time setup recovered fast. Cost-effective for the long run.`

### USD example comparison

| Period | Other provider | Sovaris | Saved | Note |
|---|---:|---:|---:|---|
| Month 10 | $12,000 | $12,000 | $0 | One-time setup fully recovered |
| Year 1 (12m) | $14,400 | $12,400 | $2,000 | 14% lower total cost |
| Year 2 (24m) | $28,800 | $14,800 | $14,000 | 49% lower total cost |
| Year 3 (36m) | $43,200 | $17,200 | $26,000 | 60% lower total cost |
| Year 5 (60m) | $72,000 | $22,000 | $50,000 | 69% lower total cost |
| Year 10 (120m) | $144,000 | $34,000 | $110,000 | 76% lower total cost |

### Four pricing pillars

- **One-time setup & fine-tuning:** One payment to select the model, fine-tune on business data, connect systems, and test against real requirements.
- **Low monthly maintenance:** A small monthly fee for monitoring, updates, backups, and support instead of steep recurring per-seat or usage fees.
- **Recovered fast, cheaper for life:** Example `$10,000` setup + `$200/month` maintenance versus `$1,200/month` elsewhere. Stated payback is 10 months, followed by `$1,000` monthly savings.
- **Your infrastructure, your control:** Customer chooses servers or private cloud; compute capacity scales with actual workload.

### Engagement models

1. **Fine-Tuned Model** — Badge: `Foundation`; descriptor: `Open-source AI adapted for you`; CTA: `Discuss model fine-tuning`.
   - Best for companies wanting their own tuned open-source model running privately.
   - Build: select a model, fine-tune on company data, deploy on customer infrastructure.
   - Pricing: one-time setup and fine-tuning plus low monthly maintenance.
   - Token charges: no third-party per-token API fees on private inference.
   - Long-run value: savings continue after setup cost is recovered.
2. **System Build** — Badge: `Workflow`; descriptor: `Custom workflow integration`; CTA: `Discuss a system build`.
   - Best for teams targeting one high-impact process inside existing software.
   - Build: integrations, dashboards, approvals, and automation around the chosen model.
   - Pricing: scoped project fee with optional ongoing maintenance.
   - Token charges: use the customer's existing API or switch to a private model.
   - Long-run value: fast delivery focused on operational efficiency.
3. **Complete Deployment** — Badge: `Most popular`; descriptor: `Fine-tuned model + full integration`; CTA: `Get a tailored quote`.
   - Best for businesses wanting end-to-end private AI built to their requirements.
   - Build: fine-tune a model, integrate into ERP/CRM/tools, and add approval controls.
   - Pricing: one-time installation plus low monthly maintenance (example `$10k setup + $200/mo` vs `$1.2k/mo` elsewhere).
   - Token charges: no external per-token charges for everything running inside the deployment.
   - Long-run value: example payback around 10 months and lower total cost over time.

## 12. Cost calculator specification

### Currency presets

| Field | USD | AED | INR |
|---|---:|---:|---:|
| `setup` | 10000 | 36000 | 100000 |
| `support` | 200 | 720 | 2000 |
| `otherMonthly` | 1200 | 4320 | 12000 |
| `compute` | 0 | 0 | 0 |
| `extras` | 0 | 0 | 0 |
| `seats` | 40 | 40 | 40 |
| `seatPrice` | 30 | 108 | 300 |
| `requests` | 50000 | 50000 | 50000 |
| `input` | 2000 | 2000 | 2000 |
| `output` | 500 | 500 | 500 |
| `priceIn` | 5 | 18 | 400 |
| `priceOut` | 15 | 55 | 1200 |

### Modes and horizon

- Modes: `Simple`, `Subscriptions`, `API usage`, `Both`.
- Horizon presets: 12 months (1 Year), 36 months (3 Years), 60 months (5 Years; default), 120 months (10 Years).
- Slider: 12–120 months, step 6.

### Formulas

```text
subscription = seats * seatPrice
usage = ((input * priceIn + output * priceOut) * requests) / 1,000,000

baseline =
  otherMonthly                  when mode = Simple
  subscription                  when mode = Subscriptions
  usage                         when mode = API usage
  subscription + usage          when mode = Both

ongoing = support + compute + extras
monthlySavings = baseline - ongoing
breakeven = ceil(setup / monthlySavings), when monthlySavings > 0
```

CSV export filename: `Sovaris-long-run-cost-{currency}.csv`.

**Implementation note:** The supplied defaults and formula are the source of truth. Keep the calculator inputs, displayed outputs, chart, break-even estimate, and CSV export synchronized from one calculation function.

## 13. Resources and guides

### Five-slide rollout carousel

1. **Define the workflow.** Pick one recurring task that costs time or high recurring vendor fees. Assign one clear owner.
2. **Choose the open-source model.** Benchmark Llama, Qwen, Mistral, or DeepSeek against real documents, edge cases, and hardware budget.
3. **Fine-tune on your rules.** Adapt the selected model with approved examples, terminology, tone, and escalation logic.
4. **Integrate & verify.** Connect ERP, CRM, or knowledge base with role-based permissions and human review gates.
5. **Own it long term.** Recover one-time setup quickly, then run at low monthly maintenance cost for years.

### Three research guides

#### Compare AI costs — `/resources/compare-ai-costs`

Category: Finance  
Title: `How to compare AI costs for the long run`  
Description: Understand how one-time setup and fine-tuning plus low monthly maintenance compares with recurring provider bills over 1, 3, 5, and 10 years.  
Sections:
- Look beyond the first invoice
- See how fast a one-time setup recovers
- Include every real operating expense
- Evaluate the lifetime of your workflow

Further reading: OpenAI Subscription billing, OpenAI API pricing, AWS EC2 pricing.  
CTA: `Open the cost calculator` → `/pricing/calculator`.

#### Test a private AI pilot — `/resources/test-a-private-ai-pilot`

Category: Operations  
Title: `What a fine-tuned AI pilot should prove`  
Description: Choose one operational workflow, benchmark an open-source model on approved examples, and agree clear go/no-go criteria before full implementation.  
Sections:
- Start with one real business decision
- Benchmark before fine-tuning, then after
- Measure the whole task
- Scale with evidence

Further reading: NIST AI Risk Management Framework.  
CTA: `See our 4-step process` → `/how-it-works`.

#### Plan a private deployment — `/resources/plan-a-private-deployment`

Category: Technology  
Title: `Where should your fine-tuned model run?`  
Description: Compare on-premise servers, private cloud, and hybrid architecture and map the data, security, and licence checks IT needs.  
Sections:
- Follow one request end to end
- Match infrastructure to your workload
- Make role-based access testable
- Confirm licences & assign ownership

Further reading: NIST AI RMF, AWS On-demand compute.  
CTA: `Explore deployment & security` → `/deployment`.

## 14. FAQs

1. **What does Sovaris build?**  
   Sovaris builds private AI systems tailored to your company. Rather than selling a locked-in black-box product, we start with leading open-source AI models (such as Llama, Qwen, Mistral, and DeepSeek), fine-tune the chosen model for your exact use case, and implement it inside your systems per your business requirements.

2. **How does your pricing become more cost-effective in the long run?**  
   Rather than charging high recurring subscription fees indefinitely, Sovaris charges a one-time installation and fine-tuning fee plus low monthly maintenance. For example, `$10,000` setup and `$200/month` maintenance compared with `$1,200/month` elsewhere saves `$1,000/month` on ongoing fees and recovers the upfront investment in 10 months. From Month 11 onward, the business saves continuously for as long as it runs the system.

3. **Is the cost advantage only for 3 years?**  
   No. Three years is one checkpoint. The supplied example states `$2,000` saved in Year 1, `$14,000` in Year 2, `$26,000` in Year 3, `$50,000` in Year 5, and `$110,000` over 10 years.

4. **Can we change the open-source model later?**  
   Yes. Benchmark a newer open-source model against business requirements, re-tune if helpful, and upgrade without rewriting the business systems when integrations use open standards.

5. **Will we still pay per-token fees?**  
   Open-source models process tokens locally on customer infrastructure, so private inference has no third-party per-token API charges. The customer covers agreed maintenance and computing power.

6. **When is a standard subscription a better fit?**  
   If only a few people use AI occasionally, a ready-made monthly subscription can cost less. With steady usage across teams or processes, owning a fine-tuned open-source model may break even faster and win over the long run.

7. **Can we keep our existing ERP, CRM, and internal software?**  
   Yes. Integrate with existing tools through APIs, approved database views, or structured exports, respecting existing permissions and approval flows.

8. **How do you restrict access by department or role?**  
   Map each role to the exact documents, records, and actions it may access. Test allowed and blocked queries before launch.

9. **What happens if the model produces an uncertain answer?**  
   Use human-in-the-loop review gates, source citations, and explicit refusal rules when records are missing. The customer chooses which tasks are drafts for review and which can be automated.

10. **What should we bring to the initial consultation?**  
    One recurring workflow, a rough idea of current monthly AI or manual spend, and business goals. Do not include confidential files in the initial enquiry form.

## 15. Interactive demo walkthrough

The `Watch demo` action opens a 24-second walkthrough modal and records a `demo` event. The walkthrough has four chapters, each lasting six seconds:

1. **Question — `Can Line 2 run on Friday?`**  
   A production planner asks the fine-tuned operations model to check housing inventory against Friday’s schedule.
2. **Records — `Check the plan against stock.`**  
   Connected directly to ERP records, the workflow compares the production plan with the stock ledger and open purchase orders.
3. **Answer — `120 housings short.`**  
   There are 680 housings for a run of 800. The next shipment of 300 will not reach the factory until Monday. Show an `85% Available / 15% Shortfall` bar.
4. **Review — `Prepare a request for purchasing.`**  
   The planner checks the quantities and approves the message before it goes to purchasing. Show this draft:  
   `Could you move 120 housings from PO-1842 to Thursday’s delivery? Line 2 needs them for Friday’s run.`

## 16. Enquiry and assessment form API

### Endpoint

`POST /api/enquiries`

### Request schema

| Field | Rules |
|---|---|
| `purpose` | `"demo" \| "assessment" \| "quote" \| "pilot" \| "privacy"`; default `"demo"` |
| `name` | Trimmed string, 1–90 characters |
| `email` | Trimmed valid email, lowercase, max 254 characters |
| `company` | Trimmed string, 1–130 characters |
| `workflow` | Optional trimmed string, max 1,200 characters; default `""` |
| `website` | Must be literal `""`; honeypot field |

### Modal purposes

The enquiry modal supports demo, assessment, quote, pilot, and privacy requests. Industry workflow CTAs should pre-fill the selected industry and topic.

### Server guards

- Reject cross-site requests when `sec-fetch-site === "cross-site"`.
- Require JSON `content-type`.
- Reject request bodies larger than 10,000 bytes.
- Rate-limit to five submissions per email per rolling hour; return `429` when exceeded.
- Validate input with the supplied Zod schema.
- Keep the honeypot `website` value empty.

### Persistence

Insert into D1 table `demo_enquiries` with columns:

```sql
id
name
company
work_email
purpose
workflow
created_at
```

### Success response copy

`Request received. Thank you. Your request is saved for follow-up. No automatic email has been sent.`

Do not claim an email was sent automatically.

## 17. Privacy and opt-in analytics API

### Endpoint

`POST /api/events`

Respect browser privacy signals:
- `DNT: 1` / `navigator.doNotTrack`
- `Sec-GPC: 1` / `navigator.globalPrivacyControl`

Store opt-in consent in `localStorage` under:

```text
sovaris:count-actions = "yes"
```

Accepted payload:

```json
{
  "event": "calculator | demo | checklist | guide",
  "optedIn": true
}
```

Constraints:
- Payload size must be at most 150 bytes.
- Only accept the listed event values.
- Only count events when `optedIn` is `true` and privacy signals permit counting.
- Upsert aggregate counters into D1 table `site_event_counts` with columns `event` and `total`.

## 18. Functional requirements checklist

- [ ] All 25 page routes render and have appropriate metadata.
- [ ] Header navigation, dropdown descriptions, footer columns, and all internal links work.
- [ ] Header `Book a demo` opens the enquiry modal with purpose `demo`.
- [ ] Hero `Get cost assessment` opens the enquiry modal with purpose `assessment`.
- [ ] Hero `Watch demo` opens the 24-second walkthrough and records `demo` only with valid opt-in.
- [ ] Industry `Discuss this workflow` CTAs pre-fill industry and topic.
- [ ] Model strip `More` expands model details.
- [ ] Calculator supports all currencies, modes, horizon presets, slider, live outputs, chart, and CSV export.
- [ ] Privacy modal explains opt-in analytics and honors DNT/GPC.
- [ ] Checklist downloads with the specified filename.
- [ ] Enquiry endpoint validates payloads, applies guards and rate limits, persists records, and returns the exact confirmation message.
- [ ] Analytics endpoint accepts only valid opt-in events and upserts aggregate counts.
- [ ] Policy RAG demo handles suggested and custom questions, and refuses out-of-scope questions with the exact supplied response.
- [ ] Demo walkthrough chapters advance at six-second intervals and display the supplied sample records, result, and approval draft.

## 19. Content and calculation validation notes

The following figures are reproduced from the supplied blueprint. Before launch, verify the arithmetic and make the calculator, comparison table, and marketing copy consistent:

1. With `$10,000` setup, `$200/month` maintenance, and `$1,200/month` comparison spend, the cumulative Sovaris cost is `$12,000` at month 10, matching the comparison provider at `$12,000`. At month 12, Sovaris is `$12,400` and the comparison is `$14,400`, a `$2,000` saving.
2. The supplied Year 2 comparison row says Sovaris `$14,800` and savings `$14,000`; this is consistent with `$10,000 + (24 × $200)`.
3. The supplied Year 3 row says Sovaris `$17,200`, but `$10,000 + (36 × $200)` equals `$17,200`; savings are `$26,000`.
4. The supplied Year 5 row says Sovaris `$22,000`; savings are `$50,000`.
5. The supplied Year 10 row says Sovaris `$34,000`; savings are `$110,000`.
6. The supplied calculator `usage` formula and currency presets should be tested with representative inputs. In particular, confirm the intended units for `input`, `output`, `priceIn`, `priceOut`, and `requests` before presenting API usage estimates as real-world prices.
7. The source describes the model families as open-source/open-weight. Confirm each model's current licence and commercial-use terms before making a specific deployment or commercial-use claim.

## 20. Rebuild implementation guidance

Use this document as the content and behavior reference when rebuilding in a new folder.

Suggested implementation order:

1. Set up the application shell, fonts, metadata, favicon, navigation, footer, and shared page layout.
2. Build reusable page templates for service, industry, and resource detail pages.
3. Implement the home page and static content pages using the exact copy above.
4. Implement reusable enquiry modal and purpose-prefill behavior.
5. Build the demo walkthrough and policy RAG demo.
6. Implement calculator calculations, visualizations, horizon controls, and CSV export from a single calculation source.
7. Implement API validation, security guards, rate limiting, and D1 persistence.
8. Implement privacy preference storage and opt-in aggregate analytics.
9. Test every route, interaction, responsive state, and API failure/success case.

### Important implementation principles

- Treat the supplied copy and routes as the canonical baseline; do not silently invent claims, customer results, integrations, or pricing.
- Keep UI components reusable and keep page content data-driven where practical.
- Keep calculation logic separate from presentation.
- Never send confidential customer documents through the initial enquiry form.
- Do not claim a request has been emailed; the specified success message explicitly says no automatic email has been sent.
- Treat all industry records as fictional demonstration data.
- Confirm model licences, infrastructure assumptions, and actual project costs before turning illustrative claims into contractual promises.
