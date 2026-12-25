'use client';

import { usePathname } from 'next/navigation';
import Cursor from '@/components/ui/Cursor';
import ScrollProgressBar from '@/components/ui/ScrollProgressBar';
import WhatsAppButton from '@/components/ui/WhatsAppButton';
import ChatbotLoader from '@/components/ui/ChatbotLoader';

export default function PortfolioWidgets() {
  const pathname = usePathname();

  if (pathname?.startsWith('/fallow-row') || pathname?.startsWith('/obsidian-lime')) {
    return null;
  }

  return (
    <>
      <Cursor />
      <ScrollProgressBar />
      <WhatsAppButton />
      <ChatbotLoader />
    </>
  );
}
