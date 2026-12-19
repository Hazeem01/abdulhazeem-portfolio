import { Kicker, TextLink } from "@/components/Shared";

const workflows = [
  {
    title: "1. Supplier invoice intake and matching",
    trigger: "A supplier invoice arrives in a monitored accounts-payable inbox or is uploaded to a finance portal.",
    steps: "A mail rule or webhook creates a job and stores the original attachment. Document extraction proposes supplier name, invoice number, dates, currency, line items and totals, with page references where available. Integration code looks up the supplier and purchase order in the accounting or procurement system. Deterministic checks validate required fields, arithmetic, duplicate invoice numbers, tax treatment rules and agreed order tolerances. A reviewer sees the source beside the proposed bill and the checks before an authorised user approves posting.",
    integrations: "Shared mailbox or upload form, document storage, accounting software, procurement or purchase-order records, and a task queue for exceptions.",
    review: "A finance colleague approves the bill. Any new supplier, changed bank details, currency mismatch, duplicate, tax uncertainty, missing order or amount outside the agreed tolerance stays out of the automatic posting path. Verify bank-detail changes through a separate trusted channel.",
    exception: "Keep the source file and job identifier, label the reason for the hold, and route it to the correct finance queue. After an integration outage, retry safely with an idempotency key; before replaying a failed write, check whether the accounting system already created the bill.",
    fit: "AI can help when supplier layouts vary and field labels are inconsistent. Use ordinary parsing for stable structured feeds, and rules for reconciliation and approval. A model should not decide that a mismatch is acceptable or release payment.",
  },
  {
    title: "2. Customer enquiry triage and response preparation",
    trigger: "A new email or web form reaches a shared support or sales inbox.",
    steps: "A rule first identifies known channels, account identifiers and urgent markers. For less standard wording, a model can suggest a category, product, sentiment or intent and draft a reply using approved help-centre material. Search results should include the source passage and its revision date. The workflow assigns the request to a named queue and presents the message, evidence, draft and confidence or missing information together. Staff edit and send from the usual support system.",
    integrations: "Email or website forms, help-desk software, customer records, a maintained knowledge base and the team’s escalation queue.",
    review: "Staff send replies. Complaints, legal threats, safety concerns, account access, refunds, billing disputes and messages with no supporting source should be escalated. Do not let a generated answer invent a policy or imply that an action has been completed.",
    exception: "If sources conflict, the customer record cannot be found or the system is unavailable, assign the message to a person with a reason. Preserve the original text and avoid sending repeated replies when an event is delivered twice.",
    fit: "AI is useful for varied natural-language requests and draft preparation. Deterministic rules should handle known account routing, service hours and status lookups. If the inbox is small or requests follow a short fixed form, clearer forms and routing rules may be enough.",
  },
  {
    title: "3. Meeting notes to CRM follow-up",
    trigger: "A sales or account meeting ends and an authorised transcript or set of notes is available.",
    steps: "The workflow links notes to the correct account and opportunity, then proposes a short summary, named next steps, owners and dates. It can map statements to existing CRM fields and prepare a follow-up email from an approved template. Validation checks that a contact and opportunity match before anything is written. The account owner reviews the summary, edits the draft and approves selected CRM updates in one screen.",
    integrations: "Calendar or meeting platform, approved transcription storage, CRM, task management and business email.",
    review: "The account owner confirms commitments, dates, commercial terms and customer intent. Do not infer budget, authority, consent or a promise from ambiguous conversation. Restrict transcript access and retention to the organisation’s approved policy, and tell participants where required.",
    exception: "If the recording is missing, the speakers cannot be distinguished, the wrong opportunity may be linked or a date is ambiguous, create a review task with the uncertain item highlighted. Keep a source reference for each proposed change so corrections can be traced.",
    fit: "A model can organise unstructured notes. Deterministic automation should map verified values to CRM fields, create tasks and prevent duplicates. If meeting notes are already structured and reliably completed, use a form and direct integration instead.",
  },
  {
    title: "4. Purchase requests and approval routing",
    trigger: "A staff member submits a purchase request with a supplier, purpose, estimated amount and supporting documents.",
    steps: "A form captures required fields and checks the requester’s department. Rules apply the current approval matrix using amount, category, cost centre and delegated authority. AI may extract a quote’s line items or summarise a free-text business justification, but it only prepares information for the approver. The workflow attaches the quote, checks for an existing request and sends the item to the correct approver. Once approved, it creates a purchase-order request and records the decision trail.",
    integrations: "A staff form, identity provider, finance or procurement system, approval directory and notification service.",
    review: "Named approvers decide whether a purchase is appropriate. The workflow must not let a model grant approval, change a person’s authority or split a request to bypass a threshold. Show the source quote and the rule that selected the approver.",
    exception: "If cost-centre ownership is missing, approvers conflict, the quote has expired or the request crosses a policy boundary, hold it for procurement. If no approver responds, escalate according to a documented policy rather than silently approving.",
    fit: "This is usually a rules-first process. AI is optional for variable documents and summaries; approval authority and threshold decisions should be explicit, testable rules backed by current policy.",
  },
  {
    title: "5. Order status and fulfilment updates",
    trigger: "A payment, warehouse, carrier or booking system emits a verified order event.",
    steps: "A webhook or scheduled sync receives the event and checks its signature, order identifier and event version. Code maps known statuses into the company’s order lifecycle, rejects impossible transitions and records the event identifier. A template sends a clear update through the customer’s chosen channel. AI can help classify an unstructured carrier note or prepare a plain-language explanation, but the customer-facing message must be grounded in the verified order record.",
    integrations: "Commerce or booking platform, payment provider, warehouse system, carrier API, customer messaging and event logs.",
    review: "Routine verified events can be sent automatically under approved templates. A delivery dispute, suspected fraud, refund, cancellation outside policy or conflicting tracking data should go to an operations colleague. Never interpret a payment authorisation as proof of settlement unless the payment source says so.",
    exception: "Treat duplicate and out-of-order webhooks as normal conditions. Deduplicate by event ID, check the current state before updating, retry temporary failures with limits and place exhausted jobs in a visible reconciliation queue.",
    fit: "Stable APIs and event codes rarely need AI. Use it only for genuinely variable carrier text or for drafting an explanation after the underlying facts have been checked.",
  },
  {
    title: "6. Staff onboarding and access requests",
    trigger: "HR records an approved start date, role and manager for a new colleague.",
    steps: "A rules-based workflow creates a checklist from the person’s role, location and start date. It requests only the access groups and equipment defined for that role, assigns tasks to named owners and tracks due dates. AI may summarise a policy or help staff find onboarding instructions, linking to the current source. Identity and access systems receive approved, scoped requests; a responsible manager or system owner confirms access where required.",
    integrations: "HR information system, identity provider, IT service desk, equipment inventory, learning system and policy library.",
    review: "A manager and access owner approve privileges, especially administrator, finance, personal-data or production access. A language model must not decide entitlements from a job description. Termination, role changes and leave need their own verified events and controls.",
    exception: "If the start date, manager or role is missing, stop provisioning and ask HR to correct the record. Record each request and completion; make retries idempotent to avoid duplicate accounts or devices. Provide a manual urgent path with later reconciliation.",
    fit: "Most steps are deterministic. AI can assist with policy discovery or questions, but approvals, access rules and account creation should use identity data and explicit entitlements.",
  },
  {
    title: "7. Recurring operational reporting",
    trigger: "A defined reporting schedule arrives, or a manager requests a report for a fixed period.",
    steps: "A scheduled job fetches agreed fields from source systems, checks freshness and completeness, then calculates each measure using documented queries or code. It compares like-for-like periods only where definitions permit, and records the source, query version, time window and any excluded records. A model may turn validated figures into a short narrative, with each statement tied to the measure it describes. An owner checks the draft before it is shared.",
    integrations: "Operational databases or reporting APIs, a warehouse if already maintained, a chart or document service and an access-controlled distribution list.",
    review: "The data owner verifies definitions, context and unusual movements. Review is required before external publication, performance judgements or decisions about individuals. Show missing data, restatements and changes in definitions prominently.",
    exception: "If a source is late, a measure changes or totals do not reconcile, label the report incomplete and notify the owner. Do not fill gaps with generated estimates. Keep a repeatable calculation path so a report can be regenerated and compared.",
    fit: "Use SQL or code for arithmetic and established visualisation for charts. AI may help explain validated patterns in plain language, but should not manufacture a cause from correlation or replace a defined metric.",
  },
];

export default function WorkflowAutomationArticle() {
  return <article className="wrap insight">
    <header className="page-intro insight-heading">
      <Kicker>Insights · Business automation</Kicker>
      <h1>AI workflow automation: 7 business processes you can automate today<span>.</span></h1>
      <p className="intro">Seven practical workflow designs, with triggers, integrations, review points and exception paths. See where AI can interpret messy inputs, where ordinary rules are safer, and what should stay with a person.</p>
      <div className="insight-byline"><span>By Hazeem Adenekan</span><span>Practical guide</span><span>About 14 minutes</span></div>
    </header>
    <div className="insight-layout">
      <nav className="insight-toc" aria-label="Article contents"><strong>In this guide</strong><a href="#workflow-principles">Start with the process</a>{workflows.map((workflow, index) => <a key={workflow.title} href={`#workflow-${index + 1}`}>{workflow.title.replace(/^\d+\. /, "")}</a>)}<a href="#implementation-checklist">Implementation checklist</a><a href="#workflow-faqs">FAQs</a></nav>
      <div className="insight-body">
        <p>Automation is most useful when it removes repetitive hand-offs without hiding how a decision was made. A purchase request, customer email or invoice may look like a single task, but each has inputs, rules, people with authority and cases that do not fit the normal path. Mapping those details first makes it easier to decide whether AI belongs anywhere in the workflow.</p>
        <section id="workflow-principles"><h2>Start with the process, then choose the tool</h2>
          <p>Traditional workflow automation moves known data between systems and applies explicit conditions: if an approved order arrives, update its status; if a request exceeds a delegated limit, send it to the next approver. These steps are usually easier to test because the inputs and outcomes are defined.</p>
          <p>AI-assisted steps are useful when software needs to interpret variable language or document layouts: classify an unusual enquiry, extract a field from a supplier’s invoice or organise meeting notes. A model’s answer is a proposal, not proof. Validate facts against the source system, apply business policy in code and ask a person to decide when the evidence is incomplete or the action matters.</p>
          <p>For each workflow below, the trigger starts the job; integrations provide or receive information; review boundaries limit authority; and the exception path describes what happens when the ordinary case fails. Adapt the design to your own systems, policies and data. “Automate today” means these are practical candidates to assess, not that every organisation should switch them on immediately.</p>
        </section>
        <section id="workflows"><h2>Seven business processes to assess</h2>{workflows.map((workflow, index) => <div className="insight-workflow" id={`workflow-${index + 1}`} key={workflow.title}><h3>{workflow.title}</h3><p><strong>Trigger:</strong> {workflow.trigger}</p><p><strong>Steps:</strong> {workflow.steps}</p><p><strong>Useful integrations:</strong> {workflow.integrations}</p><p><strong>Human review:</strong> {workflow.review}</p><p><strong>When it fails:</strong> {workflow.exception}</p><p><strong>Is AI appropriate?</strong> {workflow.fit}</p></div>)}</section>
        <section id="implementation-checklist"><h2>Implementation checklist</h2><p>Before piloting one of these processes, walk through the checklist with the staff who perform it and the owners of the systems involved:</p><ol><li><strong>Name the owner and outcome.</strong> Identify who is accountable, what counts as a correct completion and who can pause the workflow.</li><li><strong>Map the real steps.</strong> Include hand-offs, data sources, permission boundaries, delays and examples that do not follow the happy path.</li><li><strong>Separate rules from interpretation.</strong> Write down which decisions are fixed policy. Use ordinary code for arithmetic, thresholds, identity, routing and permissions. Add AI only to a specific task that needs variable language or layout interpreted.</li><li><strong>Define review and authority.</strong> Decide what may be prepared automatically, what requires approval and what must always be handled by an authorised person. Put evidence and the reason for escalation in front of the reviewer.</li><li><strong>Plan failures before launch.</strong> Cover missing data, duplicate events, timeouts, rate limits, partial writes, stale records and service outages. Use bounded retries, deduplication, an exception queue and a documented manual process.</li><li><strong>Protect data and access.</strong> Send only necessary information to approved services, use least-privilege credentials, retain source references and agree logging and retention with the relevant data and security owners.</li><li><strong>Test representative cases.</strong> Include ordinary, incomplete, ambiguous and adversarial inputs. Compare proposed results with a person’s decision and check that incorrect or repeated actions are caught.</li><li><strong>Pilot reversibly and review operations.</strong> Begin with a small queue or recommendations before enabling writes. Track error types, exceptions, review effort and integration failures; widen scope only when staff can operate the process safely.</li></ol>
          <p>A useful first measure is not simply how many jobs ran. Check whether the result was correct, how much work moved to exception handling, whether reviewers had enough evidence and whether the process can recover cleanly when a connected system is unavailable.</p>
        </section>
        <section id="workflow-faqs"><h2>Frequently asked questions</h2>
          <h3>What is AI workflow automation?</h3><p>It is a business process that combines software integrations and rules with an AI step for interpreting information such as unstructured text or varied documents. People remain responsible for decisions that need authority, context or judgement.</p>
          <h3>Which business process is best to automate first?</h3><p>Start with a recurring task that has a clear owner, accessible inputs, known rules and an exception path the team can manage. Map the current process before selecting a tool; a small rules-based improvement may be enough.</p>
          <h3>Can these workflows run without human review?</h3><p>Some low-impact, well-defined steps can run under explicit rules and monitoring. Keep a person involved for ambiguous cases, consequential decisions, external commitments and actions such as payment release or sensitive access approval. The right boundary depends on the process and its controls.</p>
          <h3>Does workflow automation always need AI?</h3><p>No. APIs, forms, webhooks, database queries and deterministic rules are suitable for stable inputs and repeatable decisions. AI is optional where a specific step needs flexible interpretation.</p>
          <h3>How do I handle a workflow exception?</h3><p>Stop the uncertain action, preserve the source and job identifier, explain why it was held and route it to a named person. Design retries to avoid duplicate writes and maintain a manual fallback for outages.</p>
          <h3>How can I connect automation to existing software?</h3><p>Check for supported APIs, webhooks or vendor integrations, then confirm authentication, permissions, rate limits and test environments. An integration should use only the access required and should expose failed or partial updates for reconciliation.</p>
        </section>
        <aside className="insight-cta"><Kicker>Take the next step</Kicker><h2>Choose one workflow and map its exceptions.</h2><p>We can help assess the process, connect the systems and decide where rules, AI assistance and human review belong.</p><TextLink href="/ai-automation">Explore AI automation services</TextLink><br /><TextLink href="/contact">Discuss a workflow</TextLink></aside>
        <p className="insight-author">Written by <strong>Hazeem Adenekan</strong>, a London-based software engineer working on custom software, integrations and AI automation.</p>
        <p>For the broader selection and implementation framework, read <a href="/insights/ai-automation-for-businesses">AI automation for businesses: practical workflows, costs and implementation</a>.</p>
        <TextLink href="/insights">Back to Insights</TextLink>
      </div>
    </div>
  </article>;
}
