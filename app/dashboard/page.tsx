import { Navbar } from '@/components/Navbar';
import { PricingForm } from '@/components/PricingForm';
import { Card } from '@/components/ui/Card';

export const metadata = {
  title: 'FreelanceOS — Price Calculator',
  description: 'Calculate your ideal freelance hourly rate based on your goals and project details.',
};

export default function DashboardPage() {
  return (
    <>
      <Navbar />
      <main className="max-w-4xl mx-auto px-4 py-10">
        {/* Page header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-[var(--text-primary)]">
            Price Calculator
          </h1>
          <p className="mt-2 text-[var(--text-secondary)]">
            Fill in your details and we&apos;ll calculate exactly what you should charge.
          </p>
        </div>

        {/* Form card */}
        <Card padding="lg">
          <PricingForm />
        </Card>
      </main>
    </>
  );
}
