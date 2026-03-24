'use client';

import { useEffect, useState, useReducer } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CalculatorInput, CalculatorOutput } from '@/lib/types';
import { Navbar } from '@/components/Navbar';
import { PriceBreakdown } from '@/components/PriceBreakdown';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';

// Contract form state
interface ContractForm {
  clientName: string;
  freelancerName: string;
  projectDescription: string;
  paymentTerms: string;
  deadline: string;
  revisionsAllowed: string;
}

export default function ResultsPage() {
  const router = useRouter();
  const [result, setResult] = useState<CalculatorOutput | null>(null);
  const [input, setInput] = useState<CalculatorInput | null>(null);

  // Contract form state
  const [contractForm, updateContractForm] = useReducer(
    (s: ContractForm, p: Partial<ContractForm>) => ({ ...s, ...p }),
    {
      clientName: '',
      freelancerName: '',
      projectDescription: '',
      paymentTerms: '50% upfront, 50% on delivery',
      deadline: '',
      revisionsAllowed: '2',
    }
  );
  const [contractLoading, setContractLoading] = useState(false);
  const [contractError, setContractError] = useState('');

  useEffect(() => {
    const r = sessionStorage.getItem('calculatorResult');
    const i = sessionStorage.getItem('calculatorInput');
    if (!r) {
      router.replace('/dashboard');
      return;
    }
    setResult(JSON.parse(r));
    if (i) setInput(JSON.parse(i));
  }, [router]);

  const handleGenerateJustification = () => {
    if (!result || !input) return;
    sessionStorage.setItem('justificationContext', JSON.stringify({
      adjustedHourlyRate: result.adjustedHourlyRate,
      experienceLevel: input.experienceLevel,
      projectComplexity: input.projectComplexity,
      urgency: input.urgency,
    }));
    router.push('/justification');
  };

  const handleGenerateContract = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!result) return;
    setContractError('');
    setContractLoading(true);
    try {
      const res = await fetch('/api/contract', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          clientName: contractForm.clientName,
          freelancerName: contractForm.freelancerName,
          projectDescription: contractForm.projectDescription,
          totalPrice: result.suggestedProjectPrice,
          paymentTerms: contractForm.paymentTerms,
          deadline: contractForm.deadline,
          revisionsAllowed: parseInt(contractForm.revisionsAllowed) || 2,
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        setContractError(err.error || 'Failed to generate contract');
        return;
      }
      const contract = await res.json();
      sessionStorage.setItem('contractOutput', JSON.stringify(contract));
      router.push('/contract');
    } catch {
      setContractError('Network error. Please try again.');
    } finally {
      setContractLoading(false);
    }
  };

  if (!result) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center h-[60vh]">
          <div className="animate-pulse text-[var(--text-muted)]">Loading...</div>
        </div>
      </>
    );
  }

  const marginVariant =
    result.profitMargin >= 50 ? 'success' : result.profitMargin >= 25 ? 'warning' : 'danger';

  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-10 space-y-8">
        {/* Hero Rate Card */}
        <Card glowing className="text-center py-10">
          <p className="text-sm text-[var(--text-secondary)] mb-2 uppercase tracking-widest">
            Your Adjusted Hourly Rate
          </p>
          <p className="font-mono text-7xl font-bold text-[var(--accent)] leading-none">
            ${result.adjustedHourlyRate.toFixed(2)}
            <span className="text-2xl text-[var(--text-muted)] font-normal">/hr</span>
          </p>
          <div className="mt-4 flex items-center justify-center gap-4 flex-wrap">
            <div className="text-center">
              <p className="text-xs text-[var(--text-muted)]">Project Price</p>
              <p className="font-mono text-xl font-semibold text-[var(--text-primary)]">
                ${result.suggestedProjectPrice.toLocaleString()}
              </p>
            </div>
            <div className="w-px h-8 bg-[var(--border)]" />
            <div className="text-center">
              <p className="text-xs text-[var(--text-muted)]">Base Rate</p>
              <p className="font-mono text-xl font-semibold text-[var(--text-secondary)]">
                ${result.baseHourlyRate.toFixed(2)}/hr
              </p>
            </div>
            <div className="w-px h-8 bg-[var(--border)]" />
            <div className="text-center">
              <p className="text-xs text-[var(--text-muted)]">Profit Margin</p>
              <Badge variant={marginVariant} size="md">
                {result.profitMargin.toFixed(1)}%
              </Badge>
            </div>
          </div>
        </Card>

        {/* Breakdown */}
        <Card>
          <h2 className="font-display text-base font-semibold text-[var(--text-primary)] mb-4">
            Rate Breakdown
          </h2>
          <PriceBreakdown output={result} />
        </Card>

        {/* Actions Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Justification Card */}
          <Card elevated className="flex flex-col justify-between gap-4">
            <div>
              <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center text-xl mb-3">
                ✍️
              </div>
              <h2 className="font-display text-base font-semibold text-[var(--text-primary)]">
                Generate Justification
              </h2>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                Let AI write a persuasive message to explain your rate to your client.
              </p>
            </div>
            <Button onClick={handleGenerateJustification} fullWidth>
              Generate Justification
            </Button>
          </Card>

          {/* Contract Form Card */}
          <Card elevated>
            <div className="w-10 h-10 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center text-xl mb-3">
              📄
            </div>
            <h2 className="font-display text-base font-semibold text-[var(--text-primary)] mb-3">
              Generate Contract
            </h2>
            <form onSubmit={handleGenerateContract} className="flex flex-col gap-3">
              <Input
                label="Your Name"
                placeholder="Jane Doe"
                value={contractForm.freelancerName}
                onChange={(e) => updateContractForm({ freelancerName: e.target.value })}
                required
              />
              <Input
                label="Client Name"
                placeholder="Acme Inc."
                value={contractForm.clientName}
                onChange={(e) => updateContractForm({ clientName: e.target.value })}
                required
              />
              <Textarea
                label="Project Description"
                placeholder="Describe the project scope..."
                rows={3}
                value={contractForm.projectDescription}
                onChange={(e) => updateContractForm({ projectDescription: e.target.value })}
                required
              />
              <Input
                label="Deadline"
                type="date"
                value={contractForm.deadline}
                onChange={(e) => updateContractForm({ deadline: e.target.value })}
                required
              />
              <Input
                label="Revisions Included"
                type="number"
                min="0"
                max="10"
                value={contractForm.revisionsAllowed}
                onChange={(e) => updateContractForm({ revisionsAllowed: e.target.value })}
              />
              {contractError && (
                <p className="text-xs text-[var(--danger)]">{contractError}</p>
              )}
              <Button type="submit" fullWidth loading={contractLoading}>
                Generate Contract
              </Button>
            </form>
          </Card>
        </div>

        {/* Recalculate */}
        <div className="text-center">
          <Link
            href="/dashboard"
            className="text-sm text-[var(--text-muted)] hover:text-[var(--accent)] transition-colors duration-200"
          >
            ← Recalculate with different inputs
          </Link>
        </div>
      </main>
    </>
  );
}
