// Product screens are shown only where supplied and approved; concept artwork remains labeled.
export type StudyId = "pendpay" | "parcsal" | "bunitas" | "workforcejourney";
export interface Study {
  id: StudyId;
  name: string;
  sector: string;
  summary: string;
  role: string;
  subject: string;
  related: string;
  detail: [string, string][];
  tools: string;
}

export const studies: Study[] = [
  {
    id: "pendpay", name: "PendPay", sector: "Fintech & payment infrastructure",
    summary: "Connecting the terms of an agreement to milestone approvals, wallet activity and bank transfer updates.",
    role: "I helped the PendPay team plan and build a product for milestone-based payments. The engineering question that best illustrates this work is what happens when a client accepts only part of a delivery.",
    subject: "PendPay wallet, contract list and activity screens",
    related: "Systems Integration",
    detail: [
      ["When only part of the work is approved", "A single payment label can hide a lot. A client might accept one part of a job while another needs revision. Both parties need to see what was agreed, what has been approved and what remains open."],
      ["The agreement", "A sender can set out terms and divide the work into milestones. A recipient can question a term before accepting it, then submit a claim for completed work. The product includes a contract analysis step, while release decisions remain with the people involved."],
      ["Partial decisions", "The sender can approve, reject or release part of a milestone. The product records milestone events alongside the agreement and related financial entries. If there’s a dispute, participants can provide evidence for staff to review."],
      ["Following a transfer", "Approving work and receiving a bank confirmation are separate events. The application keeps a provider reference and checks for updates after the original request. Staff can review the transaction history when a transfer needs attention."],
      ["Pilot scope", "The project contributor confirms that PendPay was deployed and piloted with agreement and milestone workflows. The engineering distinction is between a client’s decision about the work and a provider’s report about the money."],
    ],
    tools: "React, React Native, Expo, Node.js, Express and PostgreSQL",
  },
  {
    id: "parcsal", name: "Parcsal", sector: "Logistics SaaS & marketplace architecture",
    summary: "A marketplace connecting senders with logistics companies and travellers who have space for a shipment.",
    role: "I contributed to planning and building the frontend, backend, database and APIs. My work also covered access controls, marketplace rules, payment infrastructure and external integrations.",
    subject: "Parcsal’s public sender page", related: "SaaS Product Engineering",
    detail: [], tools: "",
  },
  {
    id: "bunitas", name: "Bunitas", sector: "Marketplace & payment architecture",
    summary: "Bringing service variations, appointment availability and deposits together in a professional-services marketplace.",
    role: "I helped the team plan and build the Bunitas marketplace. The link between service selection, scheduling and payment is a useful example of the engineering behind a booking.",
    subject: "Overlapping windows of time and availability",
    related: "SaaS Product Engineering",
    detail: [
      ["What makes a slot bookable?", "A free start time is only part of the answer. A professional needs enough time for the chosen service, and the client needs a price that reflects the exact variation they selected."],
      ["From catalogue to appointment", "The API links a professional to a service and its variations. When a booking comes in, it calculates the end time, checks the appointment interval and records the agreed price and deposit. Keeping the variation label on the booking gives staff a reference if the catalogue changes."],
      ["The payment destination", "A professional can have time available before their payment account is ready. The API syncs Stripe Connect account flags and checks charge readiness when listing professionals and creating bookings. A booking and its payment are separate records; the schema snapshots selected variation, price and deposit details."],
      ["After checkout", "Payment events can arrive after a client leaves the checkout page. The backend processes those updates and supports staff-initiated refunds, including a corresponding transfer reversal where applicable."],
      ["Pilot scope", "The project contributor confirms that Bunitas was deployed and piloted. The supplied technical review covers the marketplace API, and the attached screens show the service discovery and booking interface. This case study focuses on the API workflow from selected service variation to booking and payment events."],
    ],
    tools: "TypeScript, Node.js, Express, Prisma, PostgreSQL and Stripe Connect",
  },
  {
    id: "workforcejourney", name: "WorkforceJourney", sector: "Multi-role product engineering",
    summary: "Four interactive portals exploring the same employment journey from referral through training and placement.",
    role: "I contributed to planning and building a pilot with four different views of the same employment journey. The team used sample records to explore how each participant would move the process forward.",
    subject: "Four paths sharing stages along a journey",
    related: "Custom Software Development",
    detail: [
      ["One journey, different decisions", "A referral partner wants to know what happens after an introduction. A candidate needs a next step. Employers and programme staff have different decisions to make about opportunities and progress."],
      ["Partner and employer views", "The partner prototype breaks a referral into short steps. In the employer view, a request describes the role, hours, number of openings and intended start date. The two views share a wider process while asking different questions."],
      ["Candidate and staff views", "The repository contains separate candidate and staff views with illustrative records. Staff screens include filtering and placement views. The audit found no persistent case workflow connecting a referral from one portal to the staff queue."],
      ["Shared language", "The four portals sit in one Next.js application. Shared stage definitions give people a common way to describe progress. Separate React components keep the tasks and details specific to each role."],
      ["Pilot scope", "The project contributor confirms that WorkforceJourney was deployed and piloted as a role-based prototype. Sample records demonstrate the interface and do not establish operational referrals, placements or candidate outcomes."],
    ],
    tools: "Next.js, React and TypeScript, with schema design in Prisma and PostgreSQL",
  },
];
