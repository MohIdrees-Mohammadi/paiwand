
import Banner from '@/components/Banner'
import FAQs from '@/components/FAQs'
import HeroCarousel from '@/components/HeroSection'
import ResettlementRoutes from '@/components/Resettlement'
import SocialIcons from '@/components/SocialIcons'
import WorkCategories from '@/components/WorkCategories'
import React from 'react'

const page = () => {
  return (
    <div>
      <HeroCarousel />
      <WorkCategories />
      <ResettlementRoutes />
      <SocialIcons />
      <FAQs />
      <Banner />
    </div>
  )
}

export default page