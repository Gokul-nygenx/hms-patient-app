import { ModuleScreenShell } from '@/components/ModuleScreenShell';

export function HomeScreen() {
  return (
    <ModuleScreenShell
      title="HMS Patient Home"
      subtitle="Quick access to appointments, doctors, diagnostics, pharmacy, and urgent care."
      badge="Module: home"
      links={[{ label: 'Doctors Directory', href: '/doctors' }, { label: 'Appointments', href: '/appointments' }, { label: 'Lab Reports', href: '/lab' }, { label: 'Pharmacy', href: '/pharmacy' }, { label: 'Emergency', href: '/emergency' }, { label: 'Notices', href: '/notices' }, { label: 'Offers', href: '/offers' }, { label: 'Careers', href: '/careers' }, { label: 'Patient Sign In', href: '/auth' }]}
    />
  );
}
