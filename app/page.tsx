import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function LandingPage() {
  return (
    <main className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-30" aria-hidden="true" />
      {/* Gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% -20%, rgba(124,111,250,0.12) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Hero */}
      <section className="relative flex-1 flex flex-col items-center justify-center text-center px-4 py-24">
        {/* Badge */}
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/5 px-4 py-1.5 text-xs font-medium text-[var(--accent)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
          Free · No login required
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold text-[var(--text-primary)] leading-[1.1] tracking-tight max-w-3xl">
          Know exactly{' '}
          <span
            className="text-transparent bg-clip-text"
            style={{ backgroundImage: 'linear-gradient(135deg, var(--accent), hsl(280,70%,65%))' }}
          >
            what to charge.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="mt-6 text-lg sm:text-xl text-[var(--text-secondary)] max-w-xl leading-relaxed">
          Calculate your ideal rate and generate a client-ready contract in under{' '}
          <strong className="text-[var(--text-primary)]">60 seconds.</strong>
        </p>

        {/* CTA */}
        <div className="mt-10">
          <Link href="/dashboard">
            <Button size="lg" className="px-8 text-base font-semibold">
              Get Started — It&apos;s Free
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </Button>
          </Link>
        </div>

        {/* Social proof hint */}
        <p className="mt-5 text-xs text-[var(--text-muted)]">
          Powered by Gemini AI · Used by designers, developers & consultants
        </p>
      </section>

      {/* Feature Cards */}
      <section className="relative pb-24 px-4">
        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: '⚡',
              title: 'Calculate',
              desc: 'Input your goals and get a data-driven rate with full breakdown in seconds.',
              color: 'var(--success)',
            },
            {
              icon: '✍️',
              title: 'Justify',
              desc: 'Let AI write a persuasive rate justification tailored to your client.',
              color: 'var(--accent)',
            },
            {
              icon: '📄',
              title: 'Contract',
              desc: 'Generate a professional contract ready for PDF export — no lawyer needed.',
              color: 'hsl(280,70%,60%)',
            },
          ].map((feat) => (
            <div
              key={feat.title}
              className="rounded-xl border border-[var(--border)] bg-[var(--bg-surface)] p-6 hover:border-[var(--border-subtle)] hover:bg-[var(--bg-elevated)] transition-all duration-200 group"
            >
              <div
                className="text-3xl mb-4 w-12 h-12 flex items-center justify-center rounded-xl"
                style={{ background: `${feat.color}15` }}
              >
                {feat.icon}
              </div>
              <h2 className="font-display text-base font-semibold text-[var(--text-primary)] mb-1">
                {feat.title}
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
