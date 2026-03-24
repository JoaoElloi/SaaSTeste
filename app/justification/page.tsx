'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/Button';
import { Textarea } from '@/components/ui/Textarea';
import { Card } from '@/components/ui/Card';
import { JustificationTone } from '@/lib/types';

type ToneOption = { value: JustificationTone; label: string };
const TONES: ToneOption[] = [
  { value: 'formal', label: 'Formal' },
  { value: 'friendly', label: 'Friendly' },
  { value: 'persuasive', label: 'Persuasive' },
];

export default function JustificationPage() {
  const router = useRouter();
  const [tone, setTone] = useState<JustificationTone>('persuasive');
  const [projectDescription, setProjectDescription] = useState('');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  const [context, setContext] = useState<{
    adjustedHourlyRate: number;
    experienceLevel: string;
    projectComplexity: string;
    urgency: string;
  } | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem('justificationContext');
    if (!raw) {
      router.replace('/dashboard');
      return;
    }
    setContext(JSON.parse(raw));
  }, [router]);

  const generate = async () => {
    if (!context) return;
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/justification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...context,
          tone,
          projectDescription: projectDescription || 'A freelance project',
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        setError(err.error || 'Failed to generate justification');
        return;
      }
      const txt = await res.text();
      setText(txt);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <>
      <Navbar />
      <main className="max-w-3xl mx-auto px-4 py-10 space-y-6">
        <div>
          <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">
            Price Justification
          </h1>
          <p className="mt-2 text-[var(--text-secondary)]">
            Generate a convincing message to explain your rate to your client.
          </p>
        </div>

        {/* Tone selector */}
        <Card>
          <p className="text-sm font-medium text-[var(--text-secondary)] mb-3">Tone</p>
          <div className="flex gap-2">
            {TONES.map((t) => (
              <button
                key={t.value}
                onClick={() => setTone(t.value)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-200 border ${
                  tone === t.value
                    ? 'bg-[var(--accent)]/10 border-[var(--accent)] text-[var(--accent)]'
                    : 'bg-[var(--bg-elevated)] border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Project description */}
          <div className="mt-4">
            <Textarea
              label="Project Description (optional)"
              placeholder="Briefly describe the project to personalize the message..."
              rows={2}
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
            />
          </div>

          <Button onClick={generate} loading={loading} fullWidth className="mt-4">
            {text ? 'Regenerate' : 'Generate Justification'}
          </Button>
        </Card>

        {/* Loading skeleton */}
        {loading && (
          <Card>
            <div className="space-y-3 animate-pulse">
              {[100, 90, 80, 70, 60].map((w, i) => (
                <div
                  key={i}
                  className="h-3 rounded bg-[var(--bg-elevated)]"
                  style={{ width: `${w}%` }}
                />
              ))}
            </div>
          </Card>
        )}

        {/* Output */}
        {text && !loading && (
          <Card>
            <Textarea
              ref={textareaRef}
              label="Your Justification"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={12}
              showCharCount
              className="font-body"
            />
          </Card>
        )}

        {error && (
          <div className="text-sm text-[var(--danger)] bg-[var(--danger)]/5 border border-[var(--danger)]/20 rounded-lg px-4 py-3">
            {error}
          </div>
        )}

        {/* Sticky bottom actions */}
        {text && !loading && (
          <div className="sticky bottom-4 no-print">
            <Card elevated className="flex items-center justify-between gap-3">
              <span className="text-sm text-[var(--text-muted)]">
                {text.length} characters
              </span>
              <div className="flex gap-2">
                <Button variant="secondary" onClick={generate}>
                  Regenerate
                </Button>
                <Button onClick={handleCopy}>
                  {copied ? '✓ Copied!' : 'Copy to Clipboard'}
                </Button>
              </div>
            </Card>
          </div>
        )}
      </main>
    </>
  );
}
