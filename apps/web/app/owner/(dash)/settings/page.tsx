/* ============================================================
   الإعدادات — (خادم)
   يقرأ المعرض الموقّع ويمرّر هويّته (واسم المالك) للوحات الإعدادات.
   ============================================================ */
import { ownerContext } from '../owner';
import { Settings } from '@/components/owner/settings/Settings';

export default async function SettingsPage() {
  const { agency, name } = await ownerContext();
  return <Settings agency={agency} ownerName={name} />;
}
