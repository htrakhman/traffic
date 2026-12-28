import '../styles/site.css'
import SEO from '../components/seo/SEO'
import JsonLd, { schema } from '../components/seo/JsonLd'
import HomeHeader from '../components/home/HomeHeader'
import Hero from '../components/home/Hero'
import TopSellers from '../components/home/TopSellers'
import {
  GuidesAndTools,
  HOME_CATEGORIES,
  HowItWorks,
  PopularProducts,
  ShopByCategory,
  ShopByJob,
} from '../components/home/HomeSections'
import QuoteSection from '../components/home/QuoteSection'
import HomeFaq, { HOME_FAQ } from '../components/home/HomeFaq'
import HomeFooter from '../components/home/HomeFooter'

export default function Home() {
  return (
    <div className="tcs-site font-tcsBody">
      <SEO
        title="Traffic Control Barricades & Supplies for Sale | Wholesale"
        description="Traffic barricades, crowd control barriers, water-filled barriers, cones, signs and delineators for sale. Buy one piece or in bulk. Request a quote."
        canonicalPath="/"
      />
      <JsonLd data={schema.organization()} />
      <JsonLd data={schema.website()} />
      <JsonLd data={schema.service()} />
      <JsonLd data={schema.itemList(HOME_CATEGORIES.map((c) => ({ name: c.name, path: c.path })))} />
      <JsonLd data={schema.faqPage(HOME_FAQ)} />

      <HomeHeader />
      <main>
        <Hero />
        <TopSellers />
        <ShopByCategory />
        <ShopByJob />
        <PopularProducts />
        <HowItWorks />
        <QuoteSection />
        <GuidesAndTools />
        <HomeFaq />
      </main>
      <HomeFooter />
    </div>
  )
}
