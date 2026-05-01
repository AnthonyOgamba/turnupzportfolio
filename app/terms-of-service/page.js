import PolicyPage from "../_components/PolicyPage";

export const metadata = {
  title: "Terms of Service | TurnUpz",
  description: "Terms for using TurnUpz materials, prototypes, pages, and investor information.",
};

const sections = [
  {
    title: "Acceptance of Terms",
    body: [
      "By accessing TurnUpz pages, prototypes, demos, investor materials, or related communications, you agree to use them only for lawful, authorized, and good-faith evaluation purposes.",
      "If you access private materials on behalf of an organization, you represent that you have authority to review those materials and to bind that organization to confidentiality and responsible-use obligations.",
    ],
  },
  {
    title: "Confidentiality",
    body: [
      "Non-public TurnUpz information, including pitch materials, product strategy, user flows, prototypes, revenue plans, market positioning, technical architecture, and founder communications, must be treated as confidential.",
      "You may not publish, forward, screenshot, record, summarize for public use, or share private TurnUpz information with third parties without written permission from TurnUpz.",
    ],
  },
  {
    title: "Intellectual Property",
    body: [
      "TurnUpz owns or controls the rights to its name, brand identity, copy, product concepts, interface designs, prototype flows, platform strategy, and other original materials displayed or shared through the site.",
      "No license, assignment, partnership, or ownership interest is granted by viewing the site. Any permission to use TurnUpz materials must be written and signed or clearly authorized by TurnUpz.",
    ],
  },
  {
    title: "Restricted Uses",
    body: [
      "You may not copy the TurnUpz concept, scrape the site, reverse engineer prototypes, use confidential details to build a competing product, or attempt to access areas not intended for you.",
      "You may not misrepresent your relationship with TurnUpz, imply endorsement without permission, or use TurnUpz materials for fundraising, marketing, recruiting, or public commentary without written approval.",
    ],
  },
  {
    title: "Investor and Partner Materials",
    body: [
      "Investor decks, data rooms, financial projections, metrics, product roadmaps, and partnership documents are provided for evaluation only and may contain confidential, forward-looking, or preliminary information.",
      "TurnUpz may revoke access to investor or partner materials at any time, especially if materials are misused, shared outside the intended audience, or accessed through unauthorized channels.",
    ],
  },
  {
    title: "No Investment Offer",
    body: [
      "Nothing on this site is an offer to sell securities or a solicitation to buy securities. Any investment opportunity, if available, will be handled through appropriate documentation and legal process.",
      "Forward-looking statements are based on current expectations and may change as the company, product, market, and regulatory environment evolve.",
    ],
  },
  {
    title: "Disclaimer and Limitation",
    body: [
      "TurnUpz materials are provided as-is for informational and evaluation purposes. We do not promise uninterrupted access, error-free content, or that all early-stage plans will remain unchanged.",
      "To the fullest extent permitted by law, TurnUpz is not liable for indirect, incidental, consequential, or speculative damages arising from use of the site or reliance on early-stage materials.",
    ],
  },
];

export default function TermsOfService() {
  return (
    <PolicyPage
      eyebrow="Terms and Protected Use"
      intro="These terms define how visitors, partners, investors, and reviewers may use TurnUpz content while protecting the confidentiality, intellectual property, and early-stage strategy behind the platform."
      sections={sections}
      title="Terms of Service"
    />
  );
}
