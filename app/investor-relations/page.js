import PolicyPage from "../_components/PolicyPage";

export const metadata = {
  title: "Investor Relations | TurnUpz",
  description: "Confidential investor information, access expectations, and TurnUpz opportunity overview.",
};

const sections = [
  {
    title: "Investor Overview",
    body: [
      "TurnUpz is building the operating system for real-world experiences: a platform that connects discovery, social planning, attendance intent, event infrastructure, and monetization into one coordinated flow.",
      "The company is positioned around a clear behavioral insight: people often decide where to go through friends, social signals, and passive discovery before they ever search a ticketing platform.",
    ],
  },
  {
    title: "What We Are Building",
    body: [
      "TurnUpz is designed to help users discover curated events, coordinate with friends, move from interest to attendance, and connect digital planning to physical presence.",
      "For organizers and partners, TurnUpz creates infrastructure for demand generation, audience insights, featured placement, and event conversion without forcing users through fragmented planning tools.",
    ],
  },
  {
    title: "Confidential Investor Materials",
    body: [
      "Investor decks, product prototypes, financial models, market strategy, roadmap details, user research, and founder notes are confidential unless TurnUpz clearly marks them as public.",
      "Access is provided only for evaluating a potential investment, partnership, or strategic relationship. Materials may not be shared, copied, posted, trained into AI systems, or used to build competing products.",
    ],
  },
  {
    title: "Data Room Access",
    body: [
      "Qualified investors may request access to additional materials such as the pitch deck, prototype walkthrough, product roadmap, market assumptions, early traction notes, and planned revenue streams.",
      "TurnUpz may require identity verification, investor fit review, and a non-disclosure agreement before granting access to sensitive documents or detailed company information.",
    ],
  },
  {
    title: "Business Model",
    body: [
      "The TurnUpz revenue model may include ticket commissions, featured event placement, organizer tools, premium subscriptions, partner campaigns, and analytics products for the experience economy.",
      "Specific forecasts, pricing, launch timelines, and revenue assumptions are preliminary and should be reviewed only in the context of confidential investor discussions.",
    ],
  },
  {
    title: "Forward-Looking Statements",
    body: [
      "Investor materials may include projections, market opportunities, product goals, partnerships, growth plans, and other forward-looking statements. These are not guarantees of future performance.",
      "Actual outcomes may differ based on product development, funding, user adoption, competition, market conditions, legal requirements, and execution risk.",
    ],
  },
  {
    title: "Contact Process",
    body: [
      "Investors interested in learning more should contact TurnUpz with their name, organization, investment focus, location, and the reason for the request.",
      "TurnUpz reserves the right to decline access, limit disclosures, or end investor discussions when confidentiality, strategic fit, or company priorities require it.",
    ],
  },
];

export default function InvestorRelations() {
  return (
    <PolicyPage
      eyebrow="Confidential Investor Access"
      intro="This page outlines the TurnUpz investor relations process and the confidentiality expectations that apply to private company materials, product plans, prototypes, and strategic information."
      sections={sections}
      title="Investor Relations"
    />
  );
}
