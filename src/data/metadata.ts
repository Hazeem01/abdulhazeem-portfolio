export const origin = "https://www.hazeem.dev";

export const pages: Record<string, [string, string]> = {
  "/": ["Hazeem | Software Engineering & AI Automation", "Independent software engineering consultancy in London. I build custom software, automate business processes and develop SaaS products for teams worldwide."],
  "/services": ["Custom Software Development & SaaS Engineering | Hazeem", "Explore custom software development, SaaS product engineering, systems integration, AI automation and technical modernisation for your business."],
  "/ai-automation": ["AI Automation Consultant & Business Process Automation | Hazeem", "Connect your business systems and reduce repetitive work. Explore AI automation services for documents, customer support and operational workflows."],
  "/insights": ["Insights on Software Engineering & AI Automation | Hazeem", "Practical guides to business automation, software engineering and the decisions involved in building useful systems."],
  "/insights/ai-automation-for-businesses": ["AI Automation for Businesses: Practical Workflows, Costs and Implementation | Hazeem", "A practical guide to business AI automation: suitable workflows, system design, human review, implementation risks and the factors that shape cost."],
  "/insights/ai-workflow-automation": ["AI Workflow Automation: 7 Business Processes You Can Automate Today | Hazeem", "Explore seven practical business workflows with triggers, integrations, human review, failure handling and guidance on when AI or deterministic automation fits."],
  "/work": ["Software Engineering Projects & Case Studies | Hazeem", "Explore four professional product case studies across payments, logistics, professional services and workforce programmes, with engineering decisions and pilot context."],
  "/work/pendpay": ["PendPay | Payment Infrastructure Case Study | Hazeem", "Explore my contribution to a fintech project covering milestone approvals, partial releases and the distinction between approval and bank confirmation."],
  "/work/bunitas": ["Bunitas | Marketplace Engineering Case Study | Hazeem", "How a professional-services marketplace links service variations, available appointment intervals, deposits and Stripe Connect payments."],
  "/work/workforcejourney": ["WorkforceJourney | Multi-role Product Pilot | Hazeem", "Explore a deployed prototype with four role-specific portals, using sample records to illustrate an employment journey from referral to placement."],
  "/work/parcsal": ["Parcsal Case Study | Logistics SaaS Marketplace | Hazeem", "My engineering contributions to a logistics marketplace for customers, carriers and travellers, from shipment discovery to booking and payments."],
  "/about": ["About Hazeem Adenekan | Full-Stack Software Engineer", "Meet Hazeem, a London-based software engineer and product builder working on SaaS platforms, cloud infrastructure, integrations and AI-powered applications."],
  "/contact": ["Discuss Your Project | Contact Hazeem", "Book a consultation or send a project enquiry about business automation, a SaaS platform, custom software or an existing system."],
};

const escape = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function metadata(path: string) {
  const valid = Object.prototype.hasOwnProperty.call(pages, path);
  const [title, description] = valid ? pages[path] : ["Page not found | Hazeem", "Return to Hazeem’s homepage."];
  if (!valid) return '<title>Page not found | Hazeem</title><meta name="robots" content="noindex">';
  const url = origin + (path === "/" ? "/" : path);
  const isCase = path.startsWith("/work/");
  const isInsight = path.startsWith("/insights/");
  const workflowInsight = path === "/insights/ai-workflow-automation";
  const articleHeadlines: Record<string, string> = {
    "/insights/ai-automation-for-businesses": "AI Automation for Businesses: Practical Workflows, Costs and Implementation",
    "/insights/ai-workflow-automation": "AI Workflow Automation: 7 Business Processes You Can Automate Today",
  };
  const image = origin + (path === "/work/parcsal" ? "/images/parcsal/for-senders.webp" : path === "/work/bunitas" ? "/images/bunitas/service-catalogue-1600.webp" : "/images/hazeem-social.jpg");
  const personId = origin + "/#person";
  const websiteId = origin + "/#website";
  const pageId = url + "#webpage";
  const caseNames: Record<string, string> = {
    "/work/parcsal": "Parcsal", "/work/pendpay": "PendPay",
    "/work/bunitas": "Bunitas", "/work/workforcejourney": "WorkforceJourney",
  };
  const work = path.startsWith("/work/");
  const label = caseNames[path] || ({ "/services": "Services", "/ai-automation": "AI automation", "/work": "Work", "/about": "About", "/contact": "Contact", "/insights/ai-automation-for-businesses": "AI automation for businesses", "/insights/ai-workflow-automation": "AI workflow automation" }[path] || title);
  const breadcrumbs = path === "/" ? undefined : [
    { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
    ...(work ? [{ "@type": "ListItem", position: 2, name: "Work", item: origin + "/work" }] : []),
    ...(isInsight ? [{ "@type": "ListItem", position: 2, name: "Insights", item: origin + "/insights" }] : []),
    { "@type": "ListItem", position: work || isInsight ? 3 : 2, name: label, item: url },
  ];
  const page = work || isInsight
    ? { "@id": pageId, "@type": "Article", headline: articleHeadlines[path] || title, description, image, author: isInsight ? { "@type": "Person", name: "Hazeem Adenekan", url: origin + "/about" } : { "@id": personId }, articleSection: isInsight ? "Business automation" : "Case study", mainEntityOfPage: url, isPartOf: { "@id": websiteId } }
    : { "@id": pageId, "@type": "WebPage", name: title, description, url, isPartOf: { "@id": websiteId }, ...(path === "/" ? { mainEntity: { "@id": personId } } : {}) };
  const graph = [
    ...(path === "/" ? [
      { "@id": personId, "@type": "Person", name: "Abdulhazeem Adenekan", alternateName: "Hazeem",
        jobTitle: "Software Engineer and AI Automation Consultant", url: origin,
        image: origin + "/images/portraits/hero-1200.webp", sameAs: [
          "https://github.com/Hazeem01", "https://linkedin.com/in/abdulhazeem-adenekan", "https://x.com/adenekanhazeem",
        ], knowsAbout: ["Software engineering", "AI automation", "SaaS product development", "API integration"] },
      { "@id": websiteId, "@type": "WebSite", name: "Hazeem", url: origin, publisher: { "@id": personId } },
    ] : []),
    page,
    ...(breadcrumbs ? [{ "@id": pageId + "-breadcrumbs", "@type": "BreadcrumbList", itemListElement: breadcrumbs }] : []),
  ];
  return [
    '<title>' + escape(title) + '</title>',
    '<link rel="canonical" href="' + url + '">',
    ...(path === "/" ? ['<link rel="preload" as="image" href="/images/portraits/hero-800.webp" imagesrcset="/images/portraits/hero-480.webp 480w, /images/portraits/hero-800.webp 800w, /images/portraits/hero-1200.webp 1200w" imagesizes="(max-width: 740px) calc(100vw - 48px), (max-width: 1280px) 36vw, 460px" fetchpriority="high">'] : []),
    ...Object.entries({ description, "twitter:card": "summary_large_image", "twitter:title": title,
      "twitter:description": description, "twitter:image": image, "og:type": isCase || isInsight ? "article" : "website",
      "og:site_name": "Hazeem", "og:locale": "en_GB", "og:title": title, "og:description": description,
      "og:image": image, "og:url": url }).map(([key, value]) =>
      '<meta ' + (key.startsWith("og:") ? "property" : "name") + '="' + key + '" content="' + escape(value) + '">'),
    '<script type="application/ld+json">' + JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") + '</script>',
  ].join("\n    ");
}
