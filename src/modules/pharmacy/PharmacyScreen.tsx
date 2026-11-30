import { ModuleScreenShell } from '@/components/ModuleScreenShell';

export function PharmacyScreen() {
  return (
    <ModuleScreenShell
      title="Pharmacy & Refills"
      subtitle="View active prescriptions, medication instructions, and refill requests."
      badge="Module: pharmacy"
      links={[{ label: 'All Records', href: '/records' }]}
    />
  );
}
