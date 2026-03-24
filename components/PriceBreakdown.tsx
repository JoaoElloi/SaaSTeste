'use client';

import { useState } from 'react';
import { CalculatorOutput } from '@/lib/types';

interface PriceBreakdownProps {
  output: CalculatorOutput;
}

interface SegmentTooltip {
  label: string;
  value: number;
  color: string;
}

interface TooltipState {
  visible: boolean;
  x: number;
  y: number;
  data: SegmentTooltip | null;
}

export function PriceBreakdown({ output }: PriceBreakdownProps) {
  const { breakdown, adjustedHourlyRate, baseHourlyRate } = output;
  const [tooltip, setTooltip] = useState<TooltipState>({
    visible: false,
    x: 0,
    y: 0,
    data: null,
  });

  // Build segments for the stacked bar
  const segments: { key: string; label: string; pct: number; color: string; dollars: number }[] = [
    {
      key: 'goal',
      label: 'Monthly Goal',
      pct: breakdown.goalContribution,
      color: 'var(--success)',
      dollars: (breakdown.goalContribution / 100) * adjustedHourlyRate,
    },
    {
      key: 'expenses',
      label: 'Expenses',
      pct: breakdown.expensesContribution,
      color: 'var(--warning)',
      dollars: (breakdown.expensesContribution / 100) * adjustedHourlyRate,
    },
    {
      key: 'experience',
      label: 'Experience Premium',
      pct: breakdown.experiencePremium,
      color: 'var(--accent)',
      dollars: adjustedHourlyRate - baseHourlyRate,
    },
    {
      key: 'complexity',
      label: 'Complexity Premium',
      pct: breakdown.complexityPremium,
      color: 'hsl(280, 70%, 60%)',
      dollars: (breakdown.complexityPremium / 100) * adjustedHourlyRate,
    },
    {
      key: 'urgency',
      label: 'Urgency Premium',
      pct: breakdown.urgencyPremium,
      color: 'var(--danger)',
      dollars: (breakdown.urgencyPremium / 100) * adjustedHourlyRate,
    },
  ].filter((s) => s.pct > 0);

  const handleMouseEnter = (e: React.MouseEvent, seg: (typeof segments)[0]) => {
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    const containerRect = (e.currentTarget as HTMLElement)
      .closest('.breakdown-container')
      ?.getBoundingClientRect();
    setTooltip({
      visible: true,
      x: rect.left - (containerRect?.left ?? 0) + rect.width / 2,
      y: -40,
      data: { label: seg.label, value: seg.pct, color: seg.color },
    });
  };

  const handleMouseLeave = () => setTooltip((t) => ({ ...t, visible: false }));

  return (
    <div className="breakdown-container relative flex flex-col gap-4">
      {/* Stacked Bar */}
      <div className="relative h-10 flex rounded-lg overflow-hidden border border-[var(--border)]">
        {segments.map((seg) => (
          <div
            key={seg.key}
            style={{ width: `${seg.pct}%`, backgroundColor: seg.color }}
            className="h-full transition-all duration-300 cursor-pointer hover:brightness-110 relative group"
            onMouseEnter={(e) => handleMouseEnter(e, seg)}
            onMouseLeave={handleMouseLeave}
            title={`${seg.label}: ${seg.pct.toFixed(1)}% ($${seg.dollars.toFixed(2)}/hr)`}
          />
        ))}
      </div>

      {/* Tooltip */}
      {tooltip.visible && tooltip.data && (
        <div
          className="absolute z-10 bg-[var(--bg-elevated)] border border-[var(--border)] rounded-lg px-3 py-2 text-xs shadow-xl pointer-events-none -translate-x-1/2"
          style={{ left: tooltip.x, top: tooltip.y }}
        >
          <div className="flex items-center gap-1.5">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: tooltip.data.color }}
            />
            <span className="text-[var(--text-secondary)]">{tooltip.data.label}</span>
          </div>
          <span className="font-mono font-semibold text-[var(--text-primary)]">
            {tooltip.data.value.toFixed(1)}%
          </span>
        </div>
      )}

      {/* Legend */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {segments.map((seg) => (
          <div key={seg.key} className="flex items-start gap-2">
            <div
              className="w-2.5 h-2.5 rounded-sm mt-1 flex-shrink-0"
              style={{ backgroundColor: seg.color }}
            />
            <div>
              <p className="text-xs text-[var(--text-muted)]">{seg.label}</p>
              <p className="text-sm font-mono font-medium" style={{ color: seg.color }}>
                {seg.pct.toFixed(1)}%
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
