export const hero = {
  eyebrow: "Independent strategic AI consultancy",
  description: "Segasa helps leadership teams make AI practical. Your team learns to test ideas with employees, see what improves their work and decide where to invest.",
};

export const phases = [
  {
    title: "Understand",
    description: "In a short executive crash course, your leadership team explores where AI helps, where it falls short and which of your own working habits need to change.",
    outcome: "A shared challenge and a clear commitment from each leader.",
  },
  {
    title: "Focus",
    description: "Map problems with employees. Compare the value, feasibility, risks, data access and investment each idea requires. Could a simpler change solve the same problem?",
    outcome: "A prioritised problem map, one testable question and a baseline for comparison.",
  },
  {
    title: "Experiment",
    description: "Run a practical AI sprint with the people who do the work. Test awkward exceptions alongside routine cases. Record quality, effort and whether employees would keep using it.",
    outcome: "Evidence to continue, change or stop the pilot.",
  },
  {
    title: "Scale",
    description: "Review the evidence together. Agree what to fund, who can make decisions, which skills to build and who owns governance as more people start using AI.",
    outcome: "An investment agenda and a follow-on action plan your team can run independently.",
  },
];

export const invoices = [
  { invoice: "INV–0411", order: "PO–3071", issue: null },
  { invoice: "INV–0412", order: "PO–3073", issue: null },
  { invoice: "INV–0413", order: "PO–3075", issue: null },
  { invoice: "INV–0414", order: "PO–3076", issue: "Price mismatch" },
  { invoice: "INV–0415", order: "PO–3077", issue: null },
  { invoice: "INV–0416", order: "PO–3079", issue: null },
  { invoice: "INV–0417", order: null, issue: "Missing order" },
  { invoice: "INV–0418", order: "PO–3082", issue: null },
];

export const support = {
  manual: "The agent finds the order, copies the tracking ID and checks the carrier. Record handling time and how often the customer has to ask again.",
  assisted: "AI drafts a reply. The agent checks the carrier’s record before sending. Compare handling time and corrections, then ask which drafts agents would use again.",
};
