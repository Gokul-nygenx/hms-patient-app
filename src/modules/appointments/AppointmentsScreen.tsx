import { ModuleScreenShell } from '@/components/ModuleScreenShell';

export function AppointmentsScreen() {
  return (
    <ModuleScreenShell
      title="Visits & Appointments"
      subtitle="Schedule OPD visits, view upcoming consultations, and manage check-ins."
      badge="Module: appointments"
      links={[{ label: 'Browse Doctors', href: '/doctors' }]}
    />
  );
}
