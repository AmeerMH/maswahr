'use server';
/* ============================================================
   مشوار · كونسول الإدارة — Server Actions (الطفرات).
   كل إجراء يتحقّق من صلاحية المشرف عبر requireRole('admin')، ثم ينفّذ
   التغيير ويعيد التحقّق من المسار ليُحدَّث العرض. تُستدعى من مكوّنات
   العميل (الجداول، الماستر-ديتيل) داخل transition.

   ملاحظة: decideVerification / resolveDispute موجودة في طبقة البيانات
   (lib/data). أمّا تعليق المعرض وتوثيق العميل فيُكتبان هنا مباشرةً عبر
   Prisma client المشترك (db) لأن دالّتيهما غير موجودتين في lib/data
   وطبقة البيانات يملكها فريق آخر — فنبقى داخل مسارنا.
   ============================================================ */
import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { requireRole } from '@/lib/auth';
import { decideVerification } from '@/lib/data/verification';
import { resolveDispute, type DisputeOutcome } from '@/lib/data/disputes';
import type { AgencyStatus } from '@maswahr/core';

/** تعليق/تفعيل معرض على المنصّة. */
export async function setAgencyStatusAction(id: string, status: AgencyStatus) {
  await requireRole('admin');
  await db.agency.update({ where: { id }, data: { status } });
  revalidatePath('/admin/agencies');
  revalidatePath('/admin');
}

/** اعتماد أو رفض طلب اعتماد (يُزيله من قائمة الانتظار بتغيير حالته). */
export async function decideVerificationAction(id: string, decision: 'approved' | 'rejected') {
  await requireRole('admin');
  await decideVerification(id, decision);
  revalidatePath('/admin/verification');
  revalidatePath('/admin');
}

/** فضّ نزاع لصالح العميل / المعرض / بالتناصف. */
export async function resolveDisputeAction(id: string, outcome: DisputeOutcome) {
  await requireRole('admin');
  await resolveDispute(id, outcome);
  revalidatePath('/admin/disputes');
  revalidatePath('/admin');
}

/** توثيق عميل أو إلغاء توثيقه. (الإبلاغ "report" لا يملك عمودًا في
 *  المخطّط الحالي، لذا يبقى مؤشّرًا في الواجهة فقط — انظر CustomersTable.) */
export async function setCustomerVerifiedAction(id: string, verified: boolean) {
  await requireRole('admin');
  await db.user.update({ where: { id }, data: { verified } });
  revalidatePath('/admin/customers');
}
