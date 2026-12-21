export const programme = {
  title: "AI investment programme",
  description: "How leadership teams and employees can test one AI investment, decide whether to continue and plan for adoption.",
  stages: [
    {
      title: "Set the terms of the test",
      body: "Suppose your support team wants AI to draft delivery updates. In a working session, directors try a few real cases with personal details removed. When an order ships in two parcels, can the draft tell the customer which one is delayed?",
      decision: "The service director sets aside time for testing. Agents and leaders agree to track whether customers get an accurate answer on first contact and choose who can pause the trial.",
    },
    {
      title: "Find the simplest option",
      body: "Agents walk through recent enquiries and record the time spent looking up orders, checking tracking links and correcting replies. They compare an AI draft with a simpler option, a template filled from the order system.",
      decision: "The data owner checks access permissions. Finance estimates the cost of each option, including the time agents spend reviewing it. Together you agree how much improvement would justify the extra cost.",
    },
    {
      title: "Put the idea to work",
      body: "Agents try both options on the same mix of ordinary orders, split shipments and delayed deliveries. They compare each draft with the carrier record before anything goes out. They log corrections, time to a usable reply and which option they would choose again.",
      decision: "At the review, employees show the leadership team a draft they had to rewrite. If AI confuses split shipments, keep those with an agent. For ordinary orders, take AI drafts forward only if they work better than the template. Otherwise, stop the pilot.",
    },
  ],
  brief: [
    { title: "Where to use AI", body: "Start with single-parcel orders where the carrier has a recent delivery update. Draft a reply that gives the latest status, links to the source and explains when the customer can expect another update." },
    { title: "Who decides", body: "The agent checks the order and carrier record before sending. If the records disagree, tracking is missing or the order has multiple parcels, leave the reply to the agent. The support lead can pause the trial." },
    { title: "How to judge it", body: "Do fewer customers contact support again about the same delivery within 48 hours? Compare that rate with the current process. Review handling time, corrections and voluntary use with agents. If accuracy falls, pause and investigate before expanding." },
  ],
  plan: [
    { period: "First month", action: "The support lead trials drafts for single-parcel orders with one team. Agents flag missing records and practise handling exceptions." },
    { period: "Second month", action: "The operations owner compares review time, errors and repeat use with the baseline. IT checks permissions and resolves recurring issues." },
    { period: "Third month", action: "The service director decides whether to extend the change. Finance updates the investment agenda and the team takes over training, oversight and future reviews." },
  ],
};
