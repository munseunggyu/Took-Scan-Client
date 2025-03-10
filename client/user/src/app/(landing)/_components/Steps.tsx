'use client'

import {
  HomeSection,
  HowToUse,
  Nav,
  Pricing,
} from '@/app/(landing)/_components'
import { useState } from 'react'

const Steps = () => {
  const [activeTab, setActiveTab] = useState('home')
  return (
    <div>
      <Nav activeTab={activeTab} onTabChange={setActiveTab} />
      {activeTab === 'home' && <HomeSection />}
      {activeTab === 'howToUse' && <HowToUse />}
      {activeTab === 'pricing' && <Pricing />}
    </div>
  )
}

export default Steps
