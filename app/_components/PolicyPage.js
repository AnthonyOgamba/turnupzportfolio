import Link from "next/link";

export default function PolicyPage({ eyebrow, title, intro, sections }) {
  return (
    <main className="min-h-screen bg-[#0a0f1c] px-4 py-10 font-[Inter] text-[#e0e2ea] md:px-10">
      <div className="mx-auto max-w-5xl">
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

        <section className="mb-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#4da6ff]">
            {eyebrow}
          </p>
          <h1 className="mb-6 font-[Space_Grotesk] text-4xl font-bold leading-tight text-white md:text-6xl">
            {title}
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-[#c0c7d4]">{intro}</p>
        </section>

        <div className="grid gap-6">
          {sections.map((section) => (
            <section
              className="rounded-3xl border border-white/10 bg-[rgba(22,29,44,0.72)] p-6 shadow-[0_0_30px_rgba(77,166,255,0.06)] backdrop-blur-xl md:p-8"
              key={section.title}
            >
              <h2 className="mb-4 font-[Space_Grotesk] text-2xl font-semibold text-white">
                {section.title}
              </h2>
              <div className="space-y-4 text-[#c0c7d4]">
                {section.body.map((paragraph) => (
                  <p className="leading-7" key={paragraph}>
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
