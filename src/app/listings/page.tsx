import { Metadata } from 'next';
import { ListingsPageClient } from './ListingsPageClient';

export const metadata: Metadata = {
  title: 'Find Student PGs & Flats | NestMate',
  description: 'Browse video-verified PGs and flats near your college. Zero broker fees, verified landlords.',
};

export default function ListingsPage() {
  return <ListingsPageClient />;
}