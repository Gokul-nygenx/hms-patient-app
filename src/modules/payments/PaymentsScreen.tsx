import { ModuleScreenShell } from '@/components/ModuleScreenShell';

export function PaymentsScreen() {
  return (
    <ModuleScreenShell
      title="Billing & Payments"
      subtitle="View invoices, settle hospital bills via Razorpay, and download receipts."
      badge="Module: payments"
      links={[]}
    />
  );
}
