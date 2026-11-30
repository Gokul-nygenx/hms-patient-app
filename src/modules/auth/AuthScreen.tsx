import { ModuleScreenShell } from '@/components/ModuleScreenShell';

export function AuthScreen() {
  return (
    <ModuleScreenShell
      title="Patient Authentication"
      subtitle="Sign in with OTP, email, or Supabase patient session placeholder."
      badge="Module: auth"
      links={[{ label: 'Back to Home', href: '/' }]}
    />
  );
}
