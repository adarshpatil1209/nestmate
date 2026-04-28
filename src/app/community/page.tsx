import { Metadata } from 'next';
import CommunityPageClient from './CommunityPageClient';

export const metadata: Metadata = {
  title: 'Student Housing Community | NestMate',
  description: 'Connect with students, share housing tips, and find roommates near your college. Real insights from verified students.',
};

export default function CommunityPage() {
  return <CommunityPageClient />;
}