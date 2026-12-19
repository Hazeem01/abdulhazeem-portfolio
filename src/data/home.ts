export const contact = {
  booking: import.meta.env.VITE_BOOKING_URL || "https://calendly.com/hazeem",
  linkedin: import.meta.env.VITE_LINKEDIN_URL || "https://www.linkedin.com/in/abdulhazeem-adenekan",
  github: import.meta.env.VITE_GITHUB_URL || "https://github.com/Hazeem01",
  email: "hazeem4877@gmail.com",
  phone: "+447340515936",
  resume: "/abdulhazeem-resume.pdf",
};

export const navigation = [
  { href: "/work", label: "Work" },
  { href: "/insights", label: "Insights" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const services = [
  {
    id: "automation",
    title: "AI and Business Automation",
    description: "I connect your inbox, documents and business systems so your team can spend less time copying data. AI can interpret a request, while clear rules decide what needs a person’s attention.",
    example: "Extract details from an invoice, check them against a purchase order and ask a person to review any mismatch.",
  },
  {
    id: "software",
    title: "Custom Software Development",
    description: "Shared spreadsheets work until several people need different views of the same job. I build internal tools, customer portals and full-stack applications around those responsibilities.",
    example: "Give customers a place to submit a request and check progress while staff assign work and record decisions.",
  },
  {
    id: "saas",
    title: "SaaS Product Engineering",
    description: "Turning a product idea into a subscription business means planning for different accounts, permissions and billing rules. I design the product, data model and cloud services together.",
    example: "Launch a multi-company workspace with team invitations, role-based access and subscription billing.",
  },
  {
    id: "integration",
    title: "API & Systems Integration",
    description: "When your sales and operations teams use separate systems, updates can go missing. I build APIs and data processing workflows that keep records consistent and make failures visible.",
    example: "Pass a paid order to fulfilment, return the shipment status and flag any records that need attention.",
  },
  {
    id: "modernisation",
    title: "Technical Modernisation",
    description: "If every release puts a critical process at risk, I trace the dependencies and identify the smallest safe change. We can replace fragile components in stages.",
    example: "Move a slow report into a background job, compare it with the original and switch over once the results agree.",
  },
];

export const unavailableSites = new Set(["https://bcplusnews.com/"]);

export const projectNames: Record<number, string> = {
  1: "Level Up LMS", 2: "Utleieskade", 3: "BC Plus Backend", 4: "BC+ News",
  5: "Jobsilo", 6: "SQL Explorer", 7: "Naijaways Global Services",
};

export const approach = [
  ["Understand", "We follow one real task from start to finish and find out where people wait or repeat work."],
  ["Strategise", "We choose a first release, agree on scope and decide how to judge whether it helps."],
  ["Design", "I map the data, sketch the interface and check the tricky decisions with the people doing the work."],
  ["Engineer", "I build the interface, APIs and infrastructure in stages, with working software for your team to try."],
  ["Deliver", "We test with realistic examples, plan the rollout and document how to run the system."],
];

export const bio = {
  heading: "I’m Hazeem Adenekan.",
  intro: "I’m a software engineer based in London, working with businesses worldwide. I like to see how a team handles a real request before deciding what software would help.",
  experience: "Across professional engagements, I’ve helped plan and build payment systems, logistics marketplaces and multi-role applications. I bring that experience to custom software and AI automation projects.",
};

export const questions = [
  ["Where should we start with AI automation?", "Bring one repetitive task to our first call. We’ll look at how often it happens, what information it uses and where someone needs to check the result. Sometimes a simple integration is enough."],
  ["Can you work with our existing software?", "Yes. I can review the code, integrations and operational constraints with your team, then propose changes in stages so the business can keep running."],
  ["Do you work with teams outside the UK?", "Yes. I’m based in London and work remotely with businesses worldwide. We agree on meeting times and how to share progress across time zones."],
  ["How much will a project cost?", "Cost depends on the scope, existing systems and level of support you need. Tell me about your priorities and any budget constraints so I can suggest a realistic first step."],
  ["What should I bring to the first conversation?", "A description of the problem, who it affects and what you’ve tried is enough. If you have a deadline or an existing platform, those details help too."],
];
