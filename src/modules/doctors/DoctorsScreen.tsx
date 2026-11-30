import { ModuleScreenShell } from '@/components/ModuleScreenShell';

export function DoctorsScreen() {
  return (
    <ModuleScreenShell
      title="Doctors Directory"
      subtitle="Browse specialties, doctor profiles, and live slot availability."
      badge="Module: doctors"
      links={[{ label: 'Book Appointment', href: '/appointments' }]}
    />
  );
}
