'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/Navbar';
import { ContractEditor, ContractEditorHandle } from '@/components/ContractEditor';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ContractOutput } from '@/lib/types';

export default function ContractPage() {
  const router = useRouter();
  const [contract, setContract] = useState<ContractOutput | null>(null);
  const [copied, setCopied] = useState(false);
  const editorRef = useRef<ContractEditorHandle | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem('contractOutput');
    if (!raw) {
      router.replace('/results');
      return;
    }
    setContract(JSON.parse(raw));
  }, [router]);

  const getFullText = () => {
    const edited = editorRef.current?.getEditedContract() ?? contract;
    if (!edited) return '';
    const lines = [
      edited.title.toUpperCase(),
      '',
      `Freelancer: ${edited.parties.freelancer}`,
      `Client: ${edited.parties.client}`,
      '',
      ...edited.sections.flatMap((s, i) => [
        `${i + 1}. ${s.heading.toUpperCase()}`,
        s.body,
        '',
      ]),
    ];
    return lines.join('\n');
  };

  const handleCopy = async () => {
    const text = getFullText();
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  if (!contract) {
    return (
      <>
        <Navbar />
        <div className="flex items-center justify-center h-[60vh]">
          <div className="animate-pulse text-[var(--text-muted)]">Loading contract...</div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-10">
        {/* Header */}
        <div className="mb-6 no-print">
          <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">
            Freelance Contract
          </h1>
          <p className="mt-2 text-[var(--text-secondary)]">
            Review and edit each section before exporting.
          </p>
        </div>

        {/* Two-column layout on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left: Editor */}
          <Card padding="lg" className="no-print">
            <h2 className="font-display text-sm font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-4">
              Edit Sections
            </h2>
            <ContractEditor ref={editorRef} contract={contract} />
          </Card>

          {/* Right: Preview */}
          <div>
            <div
              className="bg-white text-black rounded-xl p-8 shadow-2xl border border-gray-200 print-area"
              id="contract-preview"
            >
              {/* Preview header */}
              <div className="text-center border-b border-gray-300 pb-6 mb-6">
                <h2 className="text-xl font-bold text-gray-900 uppercase tracking-wider">
                  {contract.title}
                </h2>
                <p className="mt-2 text-sm text-gray-600">
                  Between{' '}
                  <strong className="text-gray-800">{contract.parties.freelancer}</strong> and{' '}
                  <strong className="text-gray-800">{contract.parties.client}</strong>
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {new Date().toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>

              {/* Sections preview */}
              {contract.sections.map((section, i) => (
                <div key={i} className="mb-5">
                  <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wide mb-1">
                    {i + 1}. {section.heading}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {section.body}
                  </p>
                </div>
              ))}

              {/* Signature area */}
              <div className="mt-8 pt-6 border-t border-gray-200 grid grid-cols-2 gap-8">
                <div>
                  <div className="h-12 border-b border-gray-400" />
                  <p className="text-xs text-gray-500 mt-1">Freelancer Signature</p>
                  <p className="text-sm font-medium text-gray-800">{contract.parties.freelancer}</p>
                </div>
                <div>
                  <div className="h-12 border-b border-gray-400" />
                  <p className="text-xs text-gray-500 mt-1">Client Signature</p>
                  <p className="text-sm font-medium text-gray-800">{contract.parties.client}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action bar */}
        <div className="mt-6 no-print">
          <Card elevated className="flex items-center justify-between flex-wrap gap-3">
            <p className="text-sm text-[var(--text-muted)]">
              Edit the sections on the left, then export below.
            </p>
            <div className="flex gap-3">
              <Button variant="secondary" onClick={handleCopy}>
                {copied ? '✓ Copied!' : 'Copy Full Contract'}
              </Button>
              <Button onClick={handlePrint}>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                </svg>
                Print / Save as PDF
              </Button>
            </div>
          </Card>
        </div>
      </main>
    </>
  );
}
