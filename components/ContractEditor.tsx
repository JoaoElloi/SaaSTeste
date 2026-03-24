'use client';

import {
  useState,
  useImperativeHandle,
  forwardRef,
  useEffect,
} from 'react';
import { ContractOutput } from '@/lib/types';

export interface ContractEditorHandle {
  getEditedContract: () => ContractOutput;
}

interface ContractEditorProps {
  contract: ContractOutput;
}

export const ContractEditor = forwardRef<ContractEditorHandle, ContractEditorProps>(
  function ContractEditor({ contract }, ref) {
    const [sections, setSections] = useState(contract.sections.map((s) => ({ ...s })));

    // Sync if contract prop changes
    useEffect(() => {
      setSections(contract.sections.map((s) => ({ ...s })));
    }, [contract]);

    useImperativeHandle(ref, () => ({
      getEditedContract: () => ({
        ...contract,
        sections,
      }),
    }));

    const updateSection = (index: number, body: string) => {
      setSections((prev) => {
        const updated = [...prev];
        updated[index] = { ...updated[index], body };
        return updated;
      });
    };

    return (
      <div className="flex flex-col gap-4 print-area">
        {/* Contract Header */}
        <div className="text-center pb-4 border-b border-[var(--border)]">
          <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
            {contract.title}
          </h2>
          <div className="mt-2 flex items-center justify-center gap-4 text-sm text-[var(--text-secondary)]">
            <span>
              <span className="text-[var(--text-muted)]">Freelancer:</span>{' '}
              <strong>{contract.parties.freelancer}</strong>
            </span>
            <span className="text-[var(--border)]">|</span>
            <span>
              <span className="text-[var(--text-muted)]">Client:</span>{' '}
              <strong>{contract.parties.client}</strong>
            </span>
          </div>
        </div>

        {/* Sections */}
        {sections.map((section, index) => (
          <div key={index} className="flex flex-col gap-2">
            <h3 className="font-display text-sm font-semibold text-[var(--text-primary)] uppercase tracking-wider">
              {index + 1}. {section.heading}
            </h3>
            <textarea
              value={section.body}
              onChange={(e) => updateSection(index, e.target.value)}
              rows={4}
              className="w-full bg-[var(--bg-elevated)] border border-[var(--border)] rounded-lg px-3 py-2.5 text-[var(--text-secondary)] text-sm resize-y focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent transition-all duration-200"
              aria-label={`Edit section: ${section.heading}`}
            />
          </div>
        ))}
      </div>
    );
  }
);
