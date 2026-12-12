'use client'

import dynamic from 'next/dynamic'

const PortfolioChatbot = dynamic(() => import('@/components/ui/PortfolioChatbot'), {
  ssr: false,
})

export default function ChatbotLoader() {
  return <PortfolioChatbot />
}
