'use client';

import { useParams, useSearchParams } from 'next/navigation';
import AdminTeamMember from '@/app/components/AdminTeamMember';

export default function Page() {
  const params = useParams();
  const searchParams = useSearchParams();


  const slug = Array.isArray(params?.slug)
    ? params.slug[0]
    : params?.slug || '';

  const memberId = slug;
  const monthYear = searchParams.get('monthYear') || '';
  const page = searchParams.get('page') || '1';

  return (
    <AdminTeamMember memberId={memberId} monthYear={monthYear} page={page} isShowMemberLog={true}  />
  );
}
