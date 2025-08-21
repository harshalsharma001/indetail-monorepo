'use client';

import SingleProject from '@/app/components/SingleProject';
import { useParams } from 'next/navigation';

export default function Home() {
  const { id } = useParams();

  return <SingleProject id={id} />;
}
