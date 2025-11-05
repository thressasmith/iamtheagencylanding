import { getAllGrants } from '@/lib/data';
import { GrantsClient } from './GrantsClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Grants Database - IAmTheAgency',
  description: 'Browse our curated database of micro-grants and funding opportunities for Black women founders.',
};

export default async function GrantsPage() {
  const grants = await getAllGrants();

  return <GrantsClient grants={grants} />;
}
