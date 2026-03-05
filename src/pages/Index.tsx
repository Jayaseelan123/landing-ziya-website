import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import ZenSuite from "@/components/ZenSuite";
import GrowthStack from "@/components/GrowthStack";
import ProductShowcase from "@/components/ProductShowcase";
import Engines from "@/components/Engines";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main>
        <Hero />
        <Products />
        <ZenSuite />
        <GrowthStack />
        <ProductShowcase />
        <Engines />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
};

export default Index;