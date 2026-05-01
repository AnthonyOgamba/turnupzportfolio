import PolicyPage from "../_components/PolicyPage";

export const metadata = {
  title: "Privacy Policy | TurnUpz",
  description: "How TurnUpz protects personal data, confidential submissions, and platform information.",
};

const sections = [
  {
    title: "Information We Collect",
    body: [
      "TurnUpz may collect contact details, company or investor affiliation, messages submitted through forms, prototype access requests, analytics events, and basic technical data such as browser, device, and approximate location signals.",
      "If you request investor materials, a demo, founder contact, or early access, we may collect additional context needed to evaluate the request, including your role, investment focus, organization, and reason for contacting TurnUpz.",
    ],
  },
  {
    title: "How We Use Information",
    body: [
      "We use information to respond to inquiries, manage investor and partner conversations, improve the TurnUpz platform, protect our systems, and understand interest in real-world experience technology.",
      "We may also use limited analytics to measure page performance, prototype engagement, and demand signals. These insights help us refine product direction without exposing individual users unnecessarily.",
    ],
  },
  {
    title: "Confidential Submissions",
    body: [
      "Messages, decks, attachments, investor notes, strategic proposals, and partnership materials submitted to TurnUpz are treated as confidential business communications when the nature of the submission reasonably indicates confidentiality.",
      "Please do not submit third-party trade secrets or information you are not authorized to share. By submitting information, you confirm that you have the right to provide it to TurnUpz for review and follow-up.",
    ],
  },
  {
    title: "Protection of TurnUpz Materials",
    body: [
      "The TurnUpz concept, product flows, investor materials, prototypes, designs, technical plans, market strategy, brand assets, and business model details are proprietary to TurnUpz unless expressly stated otherwise in writing.",
      "Access to this site or any private material does not grant permission to copy, reproduce, reverse engineer, publicly disclose, distribute, or build derivative work from TurnUpz confidential materials.",
    ],
  },
  {
    title: "Sharing and Disclosure",
    body: [
      "We do not sell personal information. We may share limited information with trusted service providers, legal advisors, security providers, or business partners who help operate TurnUpz and who are expected to handle information responsibly.",
      "We may disclose information if required by law, to protect TurnUpz rights, to investigate misuse, or to prevent unauthorized disclosure of confidential platform or investor information.",
    ],
  },
  {
    title: "Security and Retention",
    body: [
      "TurnUpz uses reasonable safeguards designed to protect personal and confidential information from unauthorized access, misuse, loss, and disclosure.",
      "We retain information only as long as needed for the purposes described here, including investor relations, legal recordkeeping, product development, security, and legitimate business needs.",
    ],
  },
  {
    title: "Your Choices",
    body: [
      "You may request access, correction, or deletion of personal information by contacting TurnUpz. Some information may be retained when necessary for legal, security, investor relations, or legitimate business reasons.",
      "If you receive future communications from TurnUpz, you may ask to be removed from non-essential updates while still allowing us to respond to active business or investor conversations.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <PolicyPage
      eyebrow="Privacy and Confidentiality"
      intro="This policy explains how TurnUpz handles personal information and protects confidential business communications connected to the platform, prototypes, investor outreach, and strategic materials."
      sections={sections}
      title="Privacy Policy"
    />
  );
}
