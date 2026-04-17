import HeroSection from '@/components/home/HeroSection';
import ServicesPreview from '@/components/home/ServicesPreview';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import CoverageStrip from '@/components/home/CoverageStrip';
import ReviewsPreview from '@/components/home/ReviewsPreview';
import CTABanner from '@/components/home/CTABanner';
import ProjectGallerySection from '@/components/gallery/ProjectGallerySection';
import BookingWidget from '@/components/booking/BookingWidget';
import FAQSection from '@/components/faq/FAQSection';
import LocalBusinessSchema from '@/components/seo/LocalBusinessSchema';

export default function Home() {
  return (
    <>
      <LocalBusinessSchema />
      <HeroSection />
      <ServicesPreview />
      <WhyChooseUs />
      <ProjectGallerySection />
      <BookingWidget />
      <CoverageStrip />
      <ReviewsPreview />
      <FAQSection variant="home" />
      <CTABanner />
    </>
  );
}