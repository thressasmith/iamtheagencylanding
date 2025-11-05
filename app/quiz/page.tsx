import { getAllGrants } from '@/lib/data';
import { QuizClient } from './QuizClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Grant Match Quiz - IAmTheAgency',
  description: 'Find the perfect grants for your business in 5 simple questions.',
};

export default async function QuizPage() {
  const grants = await getAllGrants();

  return <QuizClient grants={grants} />;
}
