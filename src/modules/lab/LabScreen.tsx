import { ModuleScreenShell } from '@/components/ModuleScreenShell';

export function LabScreen() {
  return (
    <ModuleScreenShell
      title="Diagnostics & Lab"
      subtitle="Track sample collection status and download diagnostic reports."
      badge="Module: lab"
      links={[{ label: 'All Records', href: '/records' }]}
    />
  );
}
