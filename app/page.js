import VideoPlayer from "./_components/VideoPlayer";
import Link from "next/link";

const videoImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCuqGOa0Nuhj5R5HHPu13n9Ei3Xs9wtsBZnDvsKpmYGWIiTbN9eYDYgRBQFBDOUPm8vJ_3Scg7SSxjQNrtJdNjrJbZTSYJ_X6GWbd2ZH0UzvCfEVayXUIyf-OWziLNQezLugp423QzkfTwaNs-VgexLiSsAiuNKZL3VzZg7eaCWI1J--4-330srOBopZbugj0NH-JO_fQcnDy-B3M6apcTB_WtzWBtrqeLSXqxas8nNCHdeVJ7e82bVmiNJ9u3EuhartVk8VEI60Lqv";

const discoveryImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDCuG5Bnji5DhGmWwbjbgoQ8k8KHejiG5acdo_BgosYbQg83Xe5Q4ZvDIcpod5abXuLmU-OtVMHAJGhgzIAT81Jwnj1KS2Q-kyHLl6X_3CHJHxnL-HyMW6zOfTVM7Q7Xzl9VUtZsslrPSjXfGO4tEzOk4zlsHDrFGEbD5XEVtryBUlV7aXVXRYAG7Lvn4nMNrMDpU_UYbVvFD__y8Nhq8jrERXZAPl83BAMj4RNr7ec0Cj0WoCOSpkS9gMVh5bzoUIlgbXH27m13EMz";

const planningImage =
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCf6ZmqfyLq9aoZX25l9OQJ5n0FltbRqBhcUFtsd6jLNJF3_-N7hqiGH2WcyJwBCHmohfDfUCJletw3tkY6LrIV9Fi0cAP53ZSBmgiEaQCqlIbkx4ZQ0qL3Bv-UgQ38LXuIRxmluIFNalvhKzbKyYEIFNU7WrPxwZ-1kFJIdImvrBVo4qsU58bdh9HZQS2iIJmh_2K1LQspyiOA4SPRyXpKzXqkdzoVKlI1mm0NeotJZQE5mp4y1ZkTu-0x8om4zirXbbjKbq6UIWoB";

const founderImage =
  "/images/WhatsApp%20Image%202026-04-29%20at%205.20.56%20AM.jpeg";

export const metadata = {
  title: "TurnUpz",
  description: "The Operating System for Real-World Experiences.",
};

const moneyCards = [
  {
    icon: "confirmation_number",
    title: "Ticket Commissions",
    text: "Sustainable transaction fees scaled across major event ecosystems.",
  },
  {
    icon: "ad_units",
    title: "Featured Placements",
    text: "Algorithmic promotion for organizers to reach the right demographic segments.",
    featured: true,
  },
  {
    icon: "workspace_premium",
    title: "Premium Subscriptions",
    text: "Advanced analytics for organizers and exclusive perks for power users.",
  },
];

export default function Home() {
  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        rel="stylesheet"
      />

      <div className="min-h-screen overflow-x-hidden bg-[#0a0f1c] font-[Inter] text-[#e0e2ea] antialiased">
        <nav className="fixed top-0 z-50 w-full border-b border-white/10 bg-[#0a0f1c]/80 backdrop-blur-xl">
          <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8">
            <Link href="/" aria-label="TurnUpz home">
              <img
                alt="TurnUpz logo"
                className="h-12 w-auto object-contain"
                src="/images/Turnup%20Logo.png"
              />
            </Link>
            <Link
              className="neon-glow rounded-xl bg-[#4da6ff] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#003a67] transition-all duration-200 active:scale-95 sm:px-6"
              href="/contact-us"
            >
              Contact Us
            </Link>
          </div>
        </nav>

        <main className="pt-20">
          <section className="relative flex min-h-[660px] items-start justify-center overflow-hidden px-4 pt-32 md:px-10 md:pt-36">
            <div className="absolute inset-0 z-0">
              <div className="absolute -left-1/4 top-1/4 h-[600px] w-[600px] rounded-full bg-[#a0caff]/10 blur-[120px]" />
              <div className="absolute -right-1/4 bottom-1/4 h-[600px] w-[600px] rounded-full bg-[#ffb956]/5 blur-[120px]" />
            </div>
            <div className="relative z-10 max-w-4xl text-center">
              <h1 className="mb-4 font-[Space_Grotesk] text-5xl font-bold tracking-tight text-white sm:text-6xl">
                TurnUpz
              </h1>
              <p className="mb-6 font-[Space_Grotesk] text-3xl font-semibold text-[#4da6ff]">
                The Operating System for Real-World Experiences
              </p>
              <p className="mx-auto mb-10 max-w-2xl text-lg leading-7 text-[#c0c7d4]">
                Discover, plan, and experience events - all in one place. We
                connect the digital layer to physical presence with surgical
                precision.
              </p>
              <div className="flex flex-col justify-center gap-4 sm:flex-row">
                <a
                  className="neon-glow rounded-xl bg-[#4da6ff] px-8 py-4 font-[Space_Grotesk] text-lg font-semibold text-[#003a67] transition-all"
                  download
                  href="/assets/Turnupz-Building%20the%20Social%20Infrastructure%20for%20Real-World%20Experiences.pptx"
                >
                  Turnupz in Details
                </a>
                <a
                  className="rounded-xl border border-[#4da6ff] px-8 py-4 font-[Space_Grotesk] text-lg font-semibold text-[#4da6ff] transition-all hover:bg-[#a0caff]/5"
                  download
                  href="/assets/Turnupz%20Pitch_%20The%20Operating%20System%20for%20Real-World%20Experiences%20(1).pptx"
                >
                  Turnupz Pitch Deck
                </a>
              </div>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-12 md:px-10">
            <div className="mb-12 text-center">
              <h2 className="mb-2 font-[Space_Grotesk] text-3xl font-semibold text-white">
                We dont have a ticket problem
              </h2>
              <p className="italic text-[#c0c7d4] opacity-80">
                {'"We have an infrastructure problem - Anthony Ogamba, Founder of TurnUpz"'}
              </p>
            </div>
            <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl border border-[#a0caff]/20 shadow-[0_0_30px_rgba(77,166,255,0.1)]">
              <div className="relative aspect-video bg-[#1c2025]">
                <VideoPlayer thumbnail={videoImage} />
              </div>
            </div>
          </section>

          <section className="bg-[#181c21]/30 py-12">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-16 px-4 md:flex-row md:px-10">
              <div className="relative order-2 flex-1 md:order-1">
                <div className="grid grid-cols-2 gap-4">
                  <div className="glass-card translate-y-8 rounded-3xl p-4">
                    <img
                      alt="Smartphone mockup showing a dark mode event discovery app interface."
                      className="rounded-2xl shadow-2xl"
                      src={discoveryImage}
                    />
                  </div>
                  <div className="glass-card -translate-y-4 rounded-3xl p-4">
                    <img
                      alt="Smartphone display showing a social event planning map interface."
                      className="rounded-2xl shadow-2xl"
                      src={planningImage}
                    />
                  </div>
                </div>
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#a0caff]/20 blur-3xl" />
              </div>
              <div className="order-1 flex-1 md:order-2">
                <h2 className="mb-6 font-[Space_Grotesk] text-5xl font-bold leading-tight text-white">
                  Product Experience
                </h2>
                <p className="mb-8 text-lg leading-relaxed text-[#c0c7d4]">
                  Explore the full user journey - from discovering curated local
                  events to coordinating with friends and attending them. Our
                  interface is designed for minimal friction and maximum intent.
                </p>
                <a
                  className="group flex w-fit items-center gap-3 rounded-xl border border-[#4da6ff] px-8 py-4 font-[Space_Grotesk] text-lg font-semibold text-[#4da6ff] transition-all hover:bg-[#a0caff]/5"
                  href="https://www.figma.com/proto/FMZgXAidKJWt4cZLyH1HH7/turnUpApp-B-A-s-Prototype?node-id=5242-13094&t=Mzu7YBr00DkhqS3v-1&scaling=scale-down&content-scaling=fixed&page-id=17%3A778&starting-point-node-id=5242%3A13094&show-proto-sidebar=1"
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  View Figma Prototype
                  <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </a>
              </div>
            </div>
          </section>

          <section className="py-12">
            <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 rounded-[2rem] border border-white/5 bg-[#262a30] p-8 md:flex-row md:p-16">
              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#00f4fe]/30 bg-[#00f4fe]/10 px-3 py-1">
                  <span className="pulsing-dot" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#63f7ff]">
                    In Progress
                  </span>
                </div>
                <h2 className="mb-4 font-[Space_Grotesk] text-5xl font-bold leading-tight text-white">
                  Live Development
                </h2>
                <p className="max-w-lg text-lg leading-7 text-[#c0c7d4]">
                  {"We've already started building the infrastructure. Explore the early-stage live version of TurnUpz and see the future of experience management."}
                </p>
              </div>
              <a
                className="neon-glow whitespace-nowrap rounded-xl bg-[#e6feff] px-10 py-5 font-[Space_Grotesk] text-xl font-semibold text-[#003739] transition-all"
                href="https://turnupzweb.vercel.app/"
                rel="noopener noreferrer"
                target="_blank"
              >
                View Live App
              </a>
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-12 md:px-10">
            <div className="mb-16">
              <h2 className="mb-4 font-[Space_Grotesk] text-5xl font-bold leading-tight text-white">
                How People Experience Events
              </h2>
              <div className="h-px w-24 bg-[#a0caff] shadow-[0_0_10px_#4da6ff]" />
            </div>
            <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
              <div className="glass-card rounded-2xl p-8 transition-all duration-300 hover:border-[#a0caff]/40">
                <span className="material-symbols-outlined mb-6 block text-4xl text-[#4da6ff]">
                  visibility
                </span>
                <h3 className="mb-3 font-[Space_Grotesk] text-2xl font-semibold text-white">
                  Discover events passively
                </h3>
                <p className="text-[#c0c7d4]">
                  {"Users don't search; they absorb. TurnUpz prioritizes ambient discovery through social signals."}
                </p>
              </div>
              <div className="glass-card rounded-2xl border-[#a0caff]/20 p-8">
                <span className="material-symbols-outlined mb-6 block text-4xl text-[#a855f7]">
                  groups
                </span>
                <h3 className="mb-3 font-[Space_Grotesk] text-2xl font-semibold text-white">
                  Decisions are socially driven
                </h3>
                <p className="text-[#c0c7d4]">
                  Validation happens through the circle. We integrate social
                  graphs directly into the ticketing flow.
                </p>
              </div>
              <div className="glass-card rounded-2xl p-8 transition-all duration-300 hover:border-[#a0caff]/40">
                <span className="material-symbols-outlined mb-6 block text-4xl text-[#4da6ff]">
                  event_note
                </span>
                <h3 className="mb-3 font-[Space_Grotesk] text-2xl font-semibold text-white">
                  Planning happens outside
                </h3>
                <p className="text-[#c0c7d4]">
                  Legacy platforms fail at coordination. We bridge the gap
                  {' between "Interested" and "Going".'}
                </p>
              </div>
            </div>
            <div className="text-center">
              <div className="relative inline-block">
                <span className="material-symbols-outlined absolute -left-12 -top-12 text-8xl text-white/10">
                  format_quote
                </span>
                <p className="relative z-10 max-w-3xl font-[Space_Grotesk] text-2xl font-semibold italic leading-snug text-white md:text-3xl">
                  {'"I usually attend events when I see them or when friends mention them."'}
                </p>
              </div>
            </div>
          </section>

          <section className="bg-[#0b0e14] py-12">
            <div className="mx-auto max-w-7xl px-4 md:px-10">
              <h2 className="mb-16 text-center font-[Space_Grotesk] text-5xl font-bold leading-tight text-white">
                How TurnUpz Makes Money
              </h2>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                {moneyCards.map((card) => (
                  <div
                    className={`relative flex flex-col items-center overflow-hidden rounded-3xl border p-10 text-center ${
                      card.featured
                        ? "border-[#a0caff]/40 bg-[#a0caff]/10"
                        : "border-[#a0caff]/20 bg-[#a0caff]/5"
                    }`}
                    key={card.title}
                  >
                    {card.featured ? (
                      <div className="absolute right-0 top-0 bg-[#4da6ff] px-4 py-1 text-[10px] font-semibold tracking-widest text-[#003a67]">
                        SCALABLE
                      </div>
                    ) : null}
                    <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#4da6ff]/20">
                      <span className="material-symbols-outlined text-3xl text-[#a0caff]">
                        {card.icon}
                      </span>
                    </div>
                    <h4 className="mb-4 font-[Space_Grotesk] text-2xl font-semibold text-white">
                      {card.title}
                    </h4>
                    <p className="text-[#c0c7d4]">{card.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="relative overflow-hidden py-32">
            <div className="relative z-10 mx-auto max-w-4xl px-4 text-center">
              <h2 className="mb-8 font-[Space_Grotesk] text-5xl font-bold leading-tight text-white">
                Beyond Ticketing
              </h2>
              <div className="mx-auto mb-10 h-0.5 w-48 bg-gradient-to-r from-transparent via-[#a0caff] to-transparent shadow-[0_0_15px_#4da6ff]" />
              <p className="mb-8 font-[Space_Grotesk] text-2xl font-semibold leading-relaxed text-[#e0e2ea] md:text-3xl">
                TurnUpz is not just a ticketing platform - it is the{" "}
                <span className="text-[#a0caff]">infrastructure layer</span>{" "}
                for how people experience life together.
              </p>
              <p className="text-lg text-[#c0c7d4] opacity-70">
                Building the protocol for presence in the post-digital age.
              </p>
            </div>
            <div className="pointer-events-none absolute inset-0 z-0">
              <div className="absolute left-1/2 top-1/2 h-[300px] w-full -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#a0caff]/5 blur-[120px]" />
            </div>
          </section>

          <section className="mx-auto max-w-7xl px-4 py-12 md:px-10">
            <div className="glass-card rounded-[3rem] border-[#a0caff]/10 p-10 text-center md:p-20">
              <h2 className="mb-8 font-[Space_Grotesk] text-5xl font-bold leading-tight text-white">
                Get in Touch
              </h2>
              <div className="mb-12 pt-4">
                <img

                  alt="Professional portrait of Anthony Ogamba, founder of TurnUpz."
                  className="mx-auto mb-6 h-32 w-32 rounded-full border-2 border-[#a0caff]/40 object-cover object-[center_25%] p-1"
                  src={founderImage}
                />

                <p className="font-[Space_Grotesk] text-2xl font-semibold text-white">
                  Anthony Ogamba
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-widest text-[#4da6ff]">
                  FOUNDER
                </p>
              </div>
              <a
                className="neon-glow group mx-auto inline-flex items-center gap-3 rounded-xl border border-white/10 bg-[#31353b] px-8 py-4 font-[Space_Grotesk] text-lg font-semibold text-white transition-all"
                href="http://linkedin.com/in/anthony-ogamba-836201122"
                rel="noopener noreferrer"
                target="_blank"
              >
                <span className="material-symbols-outlined text-[#a0caff]">
                  link
                </span>
                Connect on LinkedIn
              </a>
            </div>
          </section>
        </main>

        <footer className="mt-12 w-full border-t border-white/10 bg-[#0a0f1c] py-12">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-8 md:flex-row">
            <div className="flex flex-col items-center gap-2 md:items-start">
              <div className="font-[Space_Grotesk] text-xl font-bold tracking-tight text-white">
                TurnUpz
              </div>
              <p className="text-center text-sm text-white/40 md:text-left">
                © 2024 TurnUpz. The Operating System for Real-World
                Experiences.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-8">
              <a className="text-sm font-semibold uppercase text-white/40 transition-all hover:text-[#4da6ff]" href="/privacy-policy">
                Privacy Policy
              </a>
              <a className="text-sm font-semibold uppercase text-white/40 transition-all hover:text-[#4da6ff]" href="/terms-of-service">
                Terms of Service
              </a>
              <a className="text-sm font-semibold uppercase text-white/40 transition-all hover:text-[#4da6ff]" href="/investor-relations">
                Investor Relations
              </a>
            </div>
          </div>
        </footer>
      </div>

      <style>{`
        .material-symbols-outlined {
          font-variation-settings: "FILL" 0, "wght" 400, "GRAD" 0, "opsz" 24;
        }

        .glass-card {
          background: rgba(22, 29, 44, 0.7);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .neon-glow:hover {
          box-shadow: 0 0 20px rgba(77, 166, 255, 0.4);
          transform: translateY(-2px);
        }

        .pulsing-dot {
          width: 8px;
          height: 8px;
          background-color: #a855f7;
          border-radius: 50%;
          display: inline-block;
          box-shadow: 0 0 8px #a855f7;
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(168, 85, 247, 0.7);
          }

          70% {
            transform: scale(1);
            box-shadow: 0 0 0 10px rgba(168, 85, 247, 0);
          }

          100% {
            transform: scale(0.95);
            box-shadow: 0 0 0 0 rgba(168, 85, 247, 0);
          }
        }
      `}</style>
    </>
  );
}
