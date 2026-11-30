import { ModuleScreenShell } from '@/components/ModuleScreenShell';

export function RecordsScreen() {
  return (
    <ModuleScreenShell
      title="Medical Records (EMR)"
      subtitle="Access visit summaries, prescriptions, discharge notes, and lab history."
      badge="Module: records"
      links={[{ label: 'Lab Reports', href: '/lab' }, { label: 'Pharmacy Prescriptions', href: '/pharmacy' }]}
    />
  );
}
