
import Banner from '@/components/Banner'
import FAQs from '@/components/FAQs'
import HeroCarousel from '@/components/HeroSection'
import ResettlementRoutes from '@/components/Resettlement'
import WorkCategories from '@/components/WorkCategories'




const page = () => {
  return (
    <div>
      <HeroCarousel />
      <WorkCategories />
      <ResettlementRoutes />
      <FAQs />
      <Banner />
    </div>
  )
}

export default page