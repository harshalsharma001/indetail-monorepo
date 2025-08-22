'use client';

import SingleProject from 'client/src/app/components/SingleProject';
// import SingleProject from '@/app/components/SingleProject';
import { useParams } from 'next/navigation';

export default function Home() {
  const { id } = useParams();

  return <SingleProject id={id} />;
}
