import { ModuleScreenShell } from '@/components/ModuleScreenShell';

export function NoticesScreen() {
  return (
    <ModuleScreenShell
      title="Hospital Notices"
      subtitle="OPD schedule updates, camp announcements, and hospital advisories."
      badge="Module: notices"
      links={[]}
    />
  );
}
