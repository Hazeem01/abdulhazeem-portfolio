import { FileText, MessagesSquare, Rows3, Mail } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Kicker, TextLink } from "./Shared";

const workflows = [
  {
    label: "Invoices", icon: FileText,
    input: "An invoice arrives as an email attachment.",
    automation: "Read the supplier, total and order number. Compare them with the purchase order and mark any differences.",
    review: "Accounts checks the exceptions and approves payment separately.",
  },
  {
    label: "Support", icon: MessagesSquare,
    input: "A customer asks where their order is.",
    automation: "Identify the order, retrieve its recorded status and draft a reply using those details.",
    review: "A member of the support team checks the draft and investigates missing or conflicting information.",
  },
  {
    label: "Data imports", icon: Rows3,
    input: "A partner sends a weekly spreadsheet.",
    automation: "Check the columns, flag duplicate entries and pass valid records to your internal system through an API.",
    review: "The operations team receives a list of rejected rows with reasons and can correct them before retrying.",
  },
  {
    label: "Sales enquiries", icon: Mail,
    input: "A potential customer describes a project by email.",
    automation: "Extract the request, check for an existing contact and prepare a follow-up task in your CRM.",
    review: "Sales reviews unclear requests and decides what to offer.",
  },
];

export default function WorkflowExamples() {
  return (
    <section className="wrap section workflow">
      <Kicker>Illustrative workflows</Kicker>
      <h2>What could you <em>automate?</em></h2>
      <p className="intro">Choose an example to see where automation could help and where a person would make the decision.</p>
      <Tabs defaultValue={workflows[0].label}>
        <TabsList aria-label="Example workflow" className="choices">
          {workflows.map(({ label, icon: Icon }) =>
            <TabsTrigger value={label} key={label}><Icon size={18} aria-hidden="true" />{label}</TabsTrigger>)}
        </TabsList>
        {workflows.map(item => (
          <TabsContent key={item.label} value={item.label}>
            <ol>
              {["Starting point", "Automated step", "Human review"].map((label, index) =>
                <li key={label}><span className="number">0{index + 1}</span>
                  <h3>{label}</h3><p>{[item.input, item.automation, item.review][index]}</p>
                </li>)}
            </ol>
          </TabsContent>
        ))}
      </Tabs>
      <TextLink href="/contact?service=automation">Discuss a workflow</TextLink>
    </section>
  );
}
