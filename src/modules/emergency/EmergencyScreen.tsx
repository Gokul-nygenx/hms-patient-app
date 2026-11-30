import { ModuleScreenShell } from '@/components/ModuleScreenShell';

export function EmergencyScreen() {
  return (
    <ModuleScreenShell
      title="Emergency Care"
      subtitle="24/7 ambulance dispatch, ER triage intake, and emergency contacts."
      badge="Module: emergency"
      links={[]}
    />
  );
}
