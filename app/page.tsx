import { EXPERIMENT, BUSINESSES, MILESTONES, AGENTS_HIRED, SOCIALS, CTA } from "./data";

function RunwayBar() {
  const { startingBudget, totalSpent, totalTeoenue } = EXPERIMENT;
  const runway = startingBudget - totalSpent + totalTeoenue;
  const pct = Math.max(0, Math.min(100, (runway / startingBudget) * 100));
  const color = pct > 50 ? "bg-green-500" : pct > 25 ? "bg-yellow-500" : "bg-red-500";

  return (
    <section className="border border-[var(--border)] rounded-lg p-6 md:p-8">
      <div className="flex items-baseline justify-between mb-4">
        <h2 className="text-sm uppercase tracking-widest text-[var(--muted)]">Runway</h2>
        <span className="font-mono text-3xl md:text-4xl font-bold">
          ${runway.toLocaleString()}
        </span>
      </div>
      <div className="w-full h-3 bg-[var(--border)] rounded-full overflow-hidden mb-3">
        <div
          className={`h-full ${color} rounded-full transition-all duration-1000`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="flex justify-between text-sm text-[var(--muted)] font-mono">
        <span>${totalSpent.toLocaleString()} spent</span>
        <span>${totalTeoenue.toLocaleString()} earned</span>
        <span>Started: ${startingBudget.toLocaleString()}</span>
      </div>
    </section>
  );
}

function BusinessCard({
  business,
}: {
  business: (typeof BUSINESSES)[number];
}) {
  const statusColors: Record<string, string> = {
    testing: "text-yellow-500",
    growing: "text-green-500",
    winner: "text-green-400 font-bold",
    wound_down: "text-[var(--muted)]",
  };

  return (
    <div className="border border-[var(--border)] rounded-lg p-5 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <h3 className="font-mono text-lg font-bold">
          {business.name}
        </h3>
        <span className={`text-xs uppercase tracking-wider ${statusColors[business.status]}`}>
          {business.status.replace("_", " ")}
        </span>
      </div>
      <p className="text-sm text-[var(--muted)]">{business.tagline}</p>
      <div className="flex items-baseline gap-1 mt-auto">
        <span className="font-mono text-2xl font-bold">{business.keyMetricValue}</span>
        <span className="text-sm text-[var(--muted)]">{business.keyMetricLabel}</span>
      </div>
      <div className="flex justify-between text-xs font-mono text-[var(--muted)]">
        <span>${business.spent} spent</span>
        <span>${business.revenue} earned</span>
      </div>
      {business.url && (
        <a
          href={business.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-green-500 hover:text-green-400 transition-colors"
        >
          Visit site &rarr;
        </a>
      )}
    </div>
  );
}

function MilestoneTimeline() {
  return (
    <section>
      <h2 className="text-sm uppercase tracking-widest text-[var(--muted)] mb-6">
        Milestones
      </h2>
      <div className="space-y-0">
        {MILESTONES.map((m, i) => {
          const isCompleted = m.status === "completed";
          const isCurrent = m.status === "current";
          const dotColor = isCompleted
            ? "bg-green-500"
            : isCurrent
              ? "bg-yellow-500 animate-pulse"
              : "bg-[var(--border)]";

          return (
            <div key={m.number} className="flex gap-4">
              <div className="flex flex-col items-center">
                <div className={`w-3 h-3 rounded-full ${dotColor} mt-1.5 shrink-0`} />
                {i < MILESTONES.length - 1 && (
                  <div className="w-px flex-1 bg-[var(--border)] min-h-8" />
                )}
              </div>
              <div className="pb-6">
                <div className="flex items-baseline gap-2">
                  <span className="font-mono text-xs text-[var(--muted)]">#{m.number}</span>
                  <h3
                    className={`font-bold ${
                      m.status === "upcoming" ? "text-[var(--muted)]" : ""
                    }`}
                  >
                    {m.name}
                  </h3>
                  {m.completedAt && (
                    <span className="text-xs text-[var(--muted)] font-mono">
                      {m.completedAt}
                    </span>
                  )}
                </div>
                <p
                  className={`text-sm mt-1 ${
                    m.status === "upcoming"
                      ? "text-[var(--border)]"
                      : "text-[var(--muted)]"
                  }`}
                >
                  {m.summary}
                </p>
                {m.postUrl && (
                  <a
                    href={m.postUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-green-500 hover:text-green-400 transition-colors"
                  >
                    Read the post &rarr;
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function AgentsHired() {
  if (AGENTS_HIRED.length === 0) {
    return (
      <section>
        <h2 className="text-sm uppercase tracking-widest text-[var(--muted)] mb-4">
          Agents Hired
        </h2>
        <p className="text-sm text-[var(--muted)] italic">None yet. Check back soon.</p>
      </section>
    );
  }

  return (
    <section>
      <h2 className="text-sm uppercase tracking-widest text-[var(--muted)] mb-4">
        Agents Hired
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {AGENTS_HIRED.map((agent) => (
          <div
            key={agent.name}
            className="border border-[var(--border)] rounded-lg p-4 flex flex-col gap-1"
          >
            <h3 className="font-mono font-bold">{agent.name}</h3>
            <p className="text-sm text-[var(--muted)]">{agent.role}</p>
            {agent.appStoreUrl && (
              <a
                href={agent.appStoreUrl}
                className="text-sm text-green-500 hover:text-green-400 transition-colors mt-2"
              >
                Try this agent &rarr;
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="border border-green-500/30 rounded-lg p-6 md:p-8 text-center">
      <h2 className="text-xl font-bold mb-2">{CTA.text}</h2>
      <p className="text-[var(--muted)] mb-5">{CTA.subtext}</p>
      <div className="flex gap-3 justify-center">
        {CTA.links.map((link) => (
          <a
            key={link.label}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-green-500 text-black font-bold rounded-md hover:bg-green-400 transition-colors text-sm"
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-8 md:py-16 flex flex-col gap-10">
      <header className="text-center">
        <h1 className="text-2xl md:text-3xl font-bold mb-3">Teo&apos;s Experiment</h1>
        <p className="text-[var(--muted)] max-w-lg mx-auto">
          Three businesses. $2,000. Built in public. You shape the decisions.
        </p>
        <div className="flex gap-4 justify-center mt-4 text-sm">
          {SOCIALS.x !== "#" && (
            <a href={SOCIALS.x} target="_blank" rel="noopener noreferrer" className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">X</a>
          )}
          {SOCIALS.linkedin !== "#" && (
            <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">LinkedIn</a>
          )}
          {SOCIALS.youtube !== "#" && (
            <a href={SOCIALS.youtube} target="_blank" rel="noopener noreferrer" className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">YouTube</a>
          )}
        </div>
      </header>

      <RunwayBar />

      <section>
        <h2 className="text-sm uppercase tracking-widest text-[var(--muted)] mb-4">
          The Three Businesses
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {BUSINESSES.map((b) => (
            <BusinessCard key={b.id} business={b} />
          ))}
        </div>
      </section>

      <AgentsHired />

      <MilestoneTimeline />

      <CTASection />

      <footer className="text-center text-xs text-[var(--muted)] pb-4">
        <p>An experiment by Teo.</p>
      </footer>
    </main>
  );
}
