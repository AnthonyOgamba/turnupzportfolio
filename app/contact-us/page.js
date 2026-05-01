import Link from "next/link";

const founderImage =
  "/images/WhatsApp%20Image%202026-04-29%20at%205.20.56%20AM.jpeg";

const contactRows = [
  {
    label: "Email",
    value: "anthony.n.ogamba@gmail.com",
    href: "mailto:anthony.n.ogamba@gmail.com",
    icon: "mail",
  },
  {
    label: "Mobile",
    value: "825 736 3099",
    href: "tel:8257363099",
    icon: "call",
  },
  {
    label: "LinkedIn",
    value: "Anthony Ogamba",
    href: "http://linkedin.com/in/anthony-ogamba-836201122",
    icon: "in",
  },
  {
    label: "Instagram",
    value: "Anthony Ogamba",
    href: "https://www.instagram.com/anthonyogamba_?igsh=ZGdvYTM2dTFpaXkw&utm_source=qr",
    icon: "ig",
  },
];

const inboxes = [
  {
    title: "For more information on what we are building",
    email: "support@turnupz.com",
  },
  {
    title: "For investment and partnership",
    email: "partner@turnupz.com",
  },
];

export const metadata = {
  title: "Contact Us | TurnUpz",
  description: "Contact Anthony Ogamba and the TurnUpz team.",
};

export default function ContactUs() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#0a0f1c] px-4 py-10 font-[Inter] text-[#e0e2ea] md:px-10">
      <div className="pointer-events-none fixed -left-40 top-20 h-[480px] w-[480px] rounded-full bg-[#4da6ff]/10 blur-[120px]" />
      <div className="pointer-events-none fixed -right-40 bottom-10 h-[480px] w-[480px] rounded-full bg-[#a855f7]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-6xl">
        <nav className="mb-12 flex items-center justify-between border-b border-white/10 pb-6">
          <Link href="/" aria-label="TurnUpz home">
            <img
              alt="TurnUpz logo"
              className="h-12 w-auto object-contain"
              src="/images/Turnup%20Logo.png"
            />
          </Link>
          <Link
            className="rounded-xl border border-[#4da6ff] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#4da6ff] transition-all hover:bg-[#4da6ff]/10"
            href="/"
          >
            Back Home
          </Link>
        </nav>

        <section className="grid items-center gap-10 rounded-[2rem] border border-white/10 bg-[rgba(22,29,44,0.72)] p-6 shadow-[0_0_35px_rgba(77,166,255,0.08)] backdrop-blur-xl md:grid-cols-[0.9fr_1.1fr] md:p-10">
          <div className="text-center md:text-left">
            <div className="mx-auto mb-6 h-44 w-44 overflow-hidden rounded-full border-2 border-[#4da6ff]/40 bg-[#101419] p-1 md:mx-0 md:h-56 md:w-56">
              <img
                alt="Anthony Ogamba, founder of TurnUpz."
                className="h-full w-full rounded-full object-cover object-[center_25%]"
                src={founderImage}
              />
            </div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-[#4da6ff]">
              Founder Contact
            </p>
            <h1 className="mb-3 font-[Space_Grotesk] text-4xl font-bold leading-tight text-white md:text-5xl">
              Anthony Ogamba
            </h1>
            <p className="font-[Space_Grotesk] text-xl font-semibold text-[#c0c7d4]">
              Founder & CEO, TurnUpz
            </p>
          </div>

          <div>
            <h2 className="mb-6 font-[Space_Grotesk] text-3xl font-semibold text-white">
              Contact Us
            </h2>
            <div className="grid gap-4">
              {contactRows.map((row) => (
                <a
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:border-[#4da6ff]/50 hover:bg-[#4da6ff]/10"
                  href={row.href}
                  key={row.label}
                  rel={
                    row.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  target={row.href.startsWith("http") ? "_blank" : undefined}
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#4da6ff]/15 font-[Space_Grotesk] text-sm font-bold uppercase text-[#a0caff]">
                    {row.icon}
                  </span>
                  <span>
                    <span className="block text-xs font-semibold uppercase tracking-widest text-white/40">
                      {row.label}
                    </span>
                    <span className="text-base font-semibold text-white transition-colors group-hover:text-[#a0caff]">
                      {row.value}
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="mt-8 grid gap-6 md:grid-cols-2">
          {inboxes.map((item) => (
            <a
              className="rounded-3xl border border-white/10 bg-[#181c21]/70 p-6 transition-all hover:border-[#4da6ff]/50 hover:bg-[#4da6ff]/10"
              href={`mailto:${item.email}`}
              key={item.email}
            >
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#4da6ff]">
                {item.title}
              </p>
              <p className="font-[Space_Grotesk] text-2xl font-semibold text-white">
                {item.email}
              </p>
            </a>
          ))}
        </section>
      </div>
    </main>
  );
}
