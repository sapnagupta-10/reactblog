import HeroSection from "../components/HeroSection";
import FeatureCard from "../components/FeatureCard";
import TestimonialSection from "../components/TestimonialSection";
import CTABanner from "../components/CTABanner";

function LandingPage() {
  return (
    <>
      <HeroSection />

      <div className="feature-container">
        <FeatureCard
          title="HTML"
          description="Learn HTML easily with practical examples."
        />

        <FeatureCard
          title="CSS"
          description="Design beautiful responsive websites."
        />

        <FeatureCard
          title="React"
          description="Build modern web applications."
        />
      </div>

      <TestimonialSection />

      <CTABanner />
    </>
  );
}

export default LandingPage;
