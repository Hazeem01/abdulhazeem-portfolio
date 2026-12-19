import { StudySection } from "@/components/StudySection";

const stack = [
  ["Interface", "Next.js, React, TypeScript, Tailwind CSS"],
  ["API and data", "Node.js, Express, PostgreSQL, Prisma"],
  ["Payments", "Stripe Checkout, Stripe Connect Express"],
  ["Background work and messaging", "Redis, BullMQ, Socket.IO"],
  ["File storage", "Azure Blob Storage"],
];

export default function Parcsal() {
  return (
    <>
      <StudySection title="The business problem">
        <p>A sender needs to know who covers a route, whether there’s room for the shipment and how to book. Carriers need to manage capacity across bookings. A traveller with space in a suitcase has a different offer again.</p>
      </StudySection>
      <StudySection title="Product vision">
        <p>Bring those choices into one search and booking experience. A customer can look for air cargo, sea cargo or air freight, or explore available luggage space on a traveller’s trip.</p>
      </StudySection>
      <StudySection title="What the product does">
        <p>Customers search by geography, discover shipment slots, request quotations and manage bookings from their dashboard. Carriers use their own dashboard to manage capacity, bookings and payout requests.</p>
        <p>The traveller marketplace connects senders with trips. Real-time messages, notifications and shipment status updates help everyone follow a booking. Administrators manage companies, verification and platform activity.</p>
      </StudySection>
      <figure className="spread search"><img loading="lazy" width="1440" height="940" src="/images/parcsal/browse.webp" alt="Shipment discovery with separate traveller and carrier options, location fields and filters" /><figcaption>Shipment discovery · Carrier and traveller search</figcaption></figure>
      <StudySection title="Architecture and data model">
        <p>The Next.js and React frontend connects to a Node.js and Express backend. PostgreSQL and Prisma model accounts, shipment listings, capacity, bookings, payments and marketplace relationships.</p>
        <p>Redis and BullMQ handle background jobs. Socket.IO supports real-time messaging, while Azure Blob Storage holds files. These pieces keep request handling, asynchronous work, live updates and uploaded documents in distinct parts of the system.</p>
      </StudySection>
      <StudySection title="Marketplace engineering">
        <p>A listing describes available shipment capacity; a booking records a customer’s request against it. Keeping supply and bookings separate lets carriers manage capacity while customers follow an individual shipment. Traveller luggage offers and carrier shipment slots use different marketplace workflows.</p>
        <p>Company verification and role-based permissions govern who can offer or manage services. Request-for-quotation workflows let a sender seek pricing before proceeding with a booking.</p>
      </StudySection>
      <StudySection title="Payment infrastructure">
        <p>Stripe Checkout handles payment sessions, and Stripe Connect Express supports carrier accounts. The implementation also includes recurring subscription billing.</p>
        <p>For an eligible destination charge, the platform payment allocates the designated amount to a connected carrier account. A carrier payout request is a separate workflow from that payment allocation, and checkout completion alone does not establish that funds reached a carrier’s bank.</p>
      </StudySection>
      <StudySection title="Engineering challenges">
        <p>The key challenge was keeping booking status, available capacity and payment state distinct. For example, a payment confirmation answers a different question from a carrier’s shipment update. The product needs to show each participant the right information for the decision they’re making.</p>
        <p>Shipment tracking uses recorded status updates. A customer looks up the booking to see its current stage.</p>
      </StudySection>
      <figure className="spread tracking"><img loading="lazy" width="1440" height="940" src="/images/parcsal/track.webp" alt="Booking ID lookup on the Parcsal shipment status page" /><figcaption>Shipment tracking · Status lookup by booking ID</figcaption></figure>
      <StudySection title="Technology stack">
        <dl>{stack.map(([area, tools]) => <div key={area}><dt>{area}</dt><dd>{tools}</dd></div>)}</dl>
      </StudySection>
      <StudySection title="Pilot scope">
        <p>The project contributor confirms Parcsal was deployed and piloted. The product scope includes shipment search, traveller listings, quotation and booking workflows, payment allocation and booking-status lookup. No commercial outcomes, adoption figures or revenue metrics are claimed here.</p>
      </StudySection>
    </>
  );
}
