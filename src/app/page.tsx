import Advantages from "@/components/home/Advantages";
import AffiliatePanel from "@/components/home/AffiliatePanel";
import BlogPosts from "@/components/home/BlogPosts";
import PaymentGateways from "@/components/home/PaymentGateways";
import CompanyDescription from "@/components/home/CompanyDescription";
import Countries from "@/components/home/Countries";
import Faq from "@/components/home/Faq";
import HeroSection from "@/components/home/HeroSection";
import HowItWorks from "@/components/home/HowItWorks";
import KeyFeatures from "@/components/home/KeyFeatures";
import PaymentMethods from "@/components/home/PaymentMethods";
import ReviewPlatforms from "@/components/home/ReviewPlatforms";
import Services from "@/components/home/Services";
import StorySection from "@/components/home/StorySection";
import Testimonials from "@/components/home/Testimonials";
import WhoCanBenefit from "@/components/home/WhoCanBenefit";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CompanyDescription />
      <Services />
      <HowItWorks />
      <PaymentMethods />
      <KeyFeatures />
      <StorySection />
      <Advantages />
      <WhoCanBenefit />
      <AffiliatePanel />
      <ReviewPlatforms />
      <KeyFeatures />
      <Testimonials />
      <Countries />
      <Faq />
      <BlogPosts />
      <PaymentGateways />
    </>
  );
}
