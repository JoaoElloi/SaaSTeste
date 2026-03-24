'use client';

import { useReducer, useCallback, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CalculatorInput, ExperienceLevel, ProjectComplexity, Urgency } from '@/lib/types';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

// ─── State ────────────────────────────────────────────────────────────────────

interface FormState {
  monthlyGoal: string;
  monthlyExpenses: string;
  weeklyHours: string;
  estimatedProjectHours: string;
  experienceLevel: ExperienceLevel;
  projectComplexity: ProjectComplexity;
  urgency: Urgency;
}

interface FormErrors {
  monthlyGoal?: string;
  monthlyExpenses?: string;
  weeklyHours?: string;
  estimatedProjectHours?: string;
}

type FormAction =
  | { type: 'SET_FIELD'; field: keyof FormState; value: string }
  | { type: 'SET_TOGGLE'; field: 'experienceLevel' | 'projectComplexity' | 'urgency'; value: string };

const initialState: FormState = {
  monthlyGoal: '',
  monthlyExpenses: '',
  weeklyHours: '40',
  estimatedProjectHours: '40',
  experienceLevel: 'intermediate',
  projectComplexity: 'medium',
  urgency: 'normal',
};

function formReducer(state: FormState, action: FormAction): FormState {
  if (action.type === 'SET_FIELD') {
    return { ...state, [action.field]: action.value };
  }
  if (action.type === 'SET_TOGGLE') {
    return { ...state, [action.field]: action.value };
  }
  return state;
}

// ─── Toggle Group ─────────────────────────────────────────────────────────────

function ToggleGroup<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string; description?: string }[];
  value: T;
  onChange: (val: T) => void;
  label: string;
}) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-sm font-medium text-[var(--text-secondary)] tracking-wide">{label}</span>
      <div className="grid grid-cols-3 gap-2">
        {options.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={`px-3 py-2.5 rounded-lg text-sm font-medium border transition-all duration-200 text-center ${
              value === opt.value
                ? 'bg-[var(--accent)]/10 border-[var(--accent)] text-[var(--accent)]'
                : 'bg-[var(--bg-elevated)] border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)]/50 hover:text-[var(--text-primary)]'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export function PricingForm() {
  const router = useRouter();
  const [state, dispatch] = useReducer(formReducer, initialState);
  const [errors, setErrors] = useReducer(
    (s: FormErrors, a: Partial<FormErrors>) => ({ ...s, ...a }),
    {}
  );
  const [loading, setLoading] = useReducer((_: boolean, v: boolean) => v, false);
  const [liveRate, setLiveRate] = useReducer((_: number | null, v: number | null) => v, null);

  const setField = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) =>
    dispatch({ type: 'SET_FIELD', field, value: e.target.value });

  // Debounced live rate preview
  useEffect(() => {
    const timer = setTimeout(() => {
      const goal = parseFloat(state.monthlyGoal);
      const expenses = parseFloat(state.monthlyExpenses);
      const hours = parseFloat(state.weeklyHours);
      if (goal > 0 && hours > 0) {
        const totalMonthlyHours = hours * 4.33;
        const baseRate = (goal + (expenses || 0)) / totalMonthlyHours;
        const expMult = { beginner: 1.0, intermediate: 1.35, expert: 1.75 }[state.experienceLevel];
        const compMult = { simple: 1.0, medium: 1.25, complex: 1.6 }[state.projectComplexity];
        const urgMult = { normal: 1.0, fast: 1.2, rush: 1.5 }[state.urgency];
        setLiveRate(Math.round(baseRate * expMult * compMult * urgMult * 100) / 100);
      } else {
        setLiveRate(null);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [state]);

  const validate = useCallback((): boolean => {
    const newErrors: FormErrors = {};
    if (!state.monthlyGoal || parseFloat(state.monthlyGoal) <= 0)
      newErrors.monthlyGoal = 'Monthly goal must be greater than 0';
    if (!state.monthlyExpenses && state.monthlyExpenses !== '0')
      newErrors.monthlyExpenses = 'Monthly expenses is required (enter 0 if none)';
    if (!state.weeklyHours || parseFloat(state.weeklyHours) <= 0)
      newErrors.weeklyHours = 'Weekly hours must be greater than 0';
    if (!state.estimatedProjectHours || parseFloat(state.estimatedProjectHours) <= 0)
      newErrors.estimatedProjectHours = 'Estimated project hours must be greater than 0';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [state]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      const input: CalculatorInput = {
        monthlyGoal: parseFloat(state.monthlyGoal),
        monthlyExpenses: parseFloat(state.monthlyExpenses) || 0,
        weeklyHours: parseFloat(state.weeklyHours),
        estimatedProjectHours: parseFloat(state.estimatedProjectHours),
        experienceLevel: state.experienceLevel,
        projectComplexity: state.projectComplexity,
        urgency: state.urgency,
      };

      const res = await fetch('/api/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(input),
      });

      if (!res.ok) {
        const err = await res.json();
        alert(err.error || 'Calculation failed');
        return;
      }

      const output = await res.json();
      sessionStorage.setItem('calculatorResult', JSON.stringify(output));
      sessionStorage.setItem('calculatorInput', JSON.stringify(input));
      router.push('/results');
    } catch {
      alert('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Monthly Goal */}
        <Input
          label="Monthly Income Goal"
          type="number"
          min="0"
          step="100"
          placeholder="5000"
          prefix="$"
          value={state.monthlyGoal}
          onChange={setField('monthlyGoal')}
          onBlur={() => validate()}
          error={errors.monthlyGoal}
        />

        {/* Monthly Expenses */}
        <Input
          label="Monthly Expenses"
          type="number"
          min="0"
          step="50"
          placeholder="500"
          prefix="$"
          helperText="Tools, subscriptions, taxes estimate"
          value={state.monthlyExpenses}
          onChange={setField('monthlyExpenses')}
          onBlur={() => validate()}
          error={errors.monthlyExpenses}
        />

        {/* Weekly Hours */}
        <div className="flex flex-col gap-1.5">
          <Input
            label="Weekly Working Hours"
            type="number"
            min="1"
            max="168"
            placeholder="40"
            suffix="hrs"
            value={state.weeklyHours}
            onChange={setField('weeklyHours')}
            onBlur={() => validate()}
            error={errors.weeklyHours}
          />
          <input
            type="range"
            min="1"
            max="80"
            value={state.weeklyHours || 0}
            onChange={setField('weeklyHours')}
            className="w-full h-1 rounded-lg appearance-none cursor-pointer bg-[var(--border)] accent-[var(--accent)]"
            aria-label="Weekly hours slider"
          />
        </div>

        {/* Project Hours */}
        <Input
          label="Estimated Project Hours"
          type="number"
          min="1"
          step="5"
          placeholder="40"
          suffix="hrs"
          helperText="Total hours for this specific project"
          value={state.estimatedProjectHours}
          onChange={setField('estimatedProjectHours')}
          onBlur={() => validate()}
          error={errors.estimatedProjectHours}
        />
      </div>

      {/* Toggle groups */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <ToggleGroup<ExperienceLevel>
          label="Experience Level"
          value={state.experienceLevel}
          onChange={(v) => dispatch({ type: 'SET_TOGGLE', field: 'experienceLevel', value: v })}
          options={[
            { value: 'beginner', label: 'Beginner' },
            { value: 'intermediate', label: 'Intermediate' },
            { value: 'expert', label: 'Expert' },
          ]}
        />
        <ToggleGroup<ProjectComplexity>
          label="Project Complexity"
          value={state.projectComplexity}
          onChange={(v) => dispatch({ type: 'SET_TOGGLE', field: 'projectComplexity', value: v })}
          options={[
            { value: 'simple', label: 'Simple' },
            { value: 'medium', label: 'Medium' },
            { value: 'complex', label: 'Complex' },
          ]}
        />
        <ToggleGroup<Urgency>
          label="Urgency"
          value={state.urgency}
          onChange={(v) => dispatch({ type: 'SET_TOGGLE', field: 'urgency', value: v })}
          options={[
            { value: 'normal', label: 'Normal' },
            { value: 'fast', label: 'Fast' },
            { value: 'rush', label: 'Rush' },
          ]}
        />
      </div>

      {/* Live rate preview */}
      {liveRate !== null && (
        <Card className="mt-6 flex items-center justify-between" elevated>
          <span className="text-sm text-[var(--text-secondary)]">Live rate preview</span>
          <span className="font-mono text-2xl font-semibold text-[var(--accent)]">
            ${liveRate.toFixed(2)}<span className="text-sm text-[var(--text-muted)]">/hr</span>
          </span>
        </Card>
      )}

      {/* Submit */}
      <Button
        type="submit"
        fullWidth
        size="lg"
        loading={loading}
        className="mt-6"
      >
        Calculate My Rate
      </Button>
    </form>
  );
}
