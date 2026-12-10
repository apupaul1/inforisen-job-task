import Advantages from "@/components/home/Advantages";
import AffiliatePanel from "@/components/home/AffiliatePanel";
import CompanyDescription from "@/components/home/CompanyDescription";
import HeroSection from "@/components/home/HeroSection";
import HowItWorks from "@/components/home/HowItWorks";
import KeyFeatures from "@/components/home/KeyFeatures";
import PaymentMethods from "@/components/home/PaymentMethods";
import Services from "@/components/home/Services";
import StorySection from "@/components/home/StorySection";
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
    </>
  );
}
