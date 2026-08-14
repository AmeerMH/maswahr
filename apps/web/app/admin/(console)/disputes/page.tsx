/* ============================================================
   مشوار · كونسول الإدارة — النزاعات (الصفحة).
   Server Component: يقرأ listDisputes() ويبني خريطة id→اسم/لون المعرض
   من getAgencies() (لأن Dispute يحمل agencyId فقط)، ثم يمرّرهما للكونسول
   التفاعلي. عربي فقط، RTL.
   ============================================================ */
import { listDisputes } from '@/lib/data/disputes';
import { getAgencies } from '@/lib/data/agencies';
import { L } from '@maswahr/core';
import DisputesConsole, { type AgencyMini } from '@/components/admin/disputes/DisputesConsole';

export default async function DisputesPage() {
  const [disputes, agencies] = await Promise.all([listDisputes(), getAgencies()]);

  // خريطة المعرض: المعرّف → الاسم العربي واللون (للعرض في القائمة والتفاصيل)
  const agencyById: Record<string, AgencyMini> = {};
  for (const a of agencies) agencyById[a.id] = { name: L(a.name, 'ar'), tint: a.tint };

  return <DisputesConsole disputes={disputes} agencyById={agencyById} />;
}
