import Navigation from "@/components/Navigation";
import { Link } from "react-router-dom";
import ProductHero from "@/components/ProductHero";
import FeatureSection from "@/components/FeatureSection";
import PricingCard from "@/components/PricingCard";
import TrustSection from "@/components/TrustSection";
import Footer from "@/components/Footer";

import {
  UserCheck,
  BarChart3,
  Workflow,
  Shield,
  Users,
  Zap,
  Database,
  MessageCircle,
  Bot,
  TrendingUp,
  Globe,
} from "lucide-react";

const Ziyacrm = () => {
  const heroFeatures = [
    "AI Smart Lead Management",
    "Sales & Task Automation",
    "Add Campaign message",
    "Automation system",
  ];

  const heroStats = [
    { value: "50K+", label: "Active CRM Users" },
    { value: "300%", label: "Sales Productivity Boost" },
    { value: "90%", label: "Faster Lead Conversion" },
  ];

  // 🔥 UPDATED detailedFeatures SECTION
  const detailedFeatures = [
    {
      title: "AI Smart Lead Management",
      description:
        "Automatically capture, qualify, and route leads using intelligent AI that improves sales efficiency and accelerates conversions.",
      icon: <Bot className="h-8 w-8 text-white" />,
      benefits: [
        "AI-based lead scoring and prioritization",
        "Auto assignment to sales team members",
        "Instant follow-up automation",
        "Deep customer profile insights",
        "Lead stage tracking & pipeline management",
        "Reduce response time and increase win rate",
      ],
    },
    {
      title: "Sales & Task Automation",
      description:
        "Automate repetitive tasks, reminders, workflow sequences, and follow-ups to maximize productivity and close deals faster.",
      icon: <TrendingUp className="h-8 w-8 text-white" />,
      benefits: [
        "Automated workflows and task reminders",
        "Drag-and-drop workflow builder",
        "Sales funnel automation",
        "Automatic meeting and call scheduling",
        "Smart task routing and approvals",
        "Boost sales efficiency with automation",
      ],
    },
    {
      title: "Add Campaign message",
      description:
        "Track performance insights in real time with powerful dashboards and data-driven business metrics.",
      icon: <BarChart3 className="h-8 w-8 text-white" />,
      benefits: [
        "Live performance monitoring",
        "Sales & revenue forecasting",
        "Customer behavior insights",
        "Team performance measurement",
        "Conversion and campaign analysis",
        "Custom reports and export options",
      ],
    },
    {
      title: "Automation system",
      description:
        "Centralize your customer communication across WhatsApp, Email, SMS, and social channels for seamless engagement.",
      icon: <Globe className="h-8 w-8 text-white" />,
      benefits: [
        "Unified inbox for multi-platform messaging",
        "Connect with customers on preferred channels",
        "CRM and eCommerce integrations",
        "Smart notifications and routing",
        "Consistent brand engagement everywhere",
        "API & webhook support for custom integrations",
      ],
    },
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "₹999",
      period: "/month",
      description: "Ideal for freelancers & small sales teams",
      features: [
        "Up to 3,000 contacts",
        "Basic CRM dashboard",
        "Email & WhatsApp templates",
        "Task and deal tracking",
        "Basic lead automation",
        "Standard support",
      ],
      notIncluded: [
        "Team management",
        "Advanced workflows",
        "Analytics reports",
      ],
      ctaText: "Get Started",
      ctaVariant: "outline" as const,
    },
    {
      name: "Professional",
      price: "₹1499",
      period: "/month",
      description: "Perfect for growing businesses",
      isPopular: true,
      features: [
        "100,000 contacts",
        "Advanced automations",
        "Team roles & permissions",
        "Complete analytics dashboard",
        "Omnichannel messaging",
        "Lead scoring & automation",
        "Task automation & pipelines",
        "Priority support",
      ],
      ctaText: "Get Started",
      ctaVariant: "hero" as const,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "Enterprise grade CRM with full customization",
      features: [
        "Unlimited contacts",
        "Unlimited users",
        "Custom integrations & API",
        "On-premise deployment",
        "Advanced SLA & security",
        "Dedicated success team",
        "Custom AI model training",
        "White-label branding",
      ],
      notIncluded: [],
      ctaText: "Contact Sales",
      ctaVariant: "outline" as const,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <ProductHero
        title="Smart AI-Powered CRM for Modern Businesses"
        subtitle="Ziya CRM"
        description="Accelerate sales, automate workflows, personalize customer journeys, and grow faster with AI-driven CRM designed for high performance business operations."
        features={heroFeatures}
        gradient="bg-gradient-to-br from-green-500 to-teal-600"
        icon={<Database className="h-5 w-5 text-white" />}
        stats={heroStats}
        showSecondary={false}
      />

      <FeatureSection
        title="One platform for complete customer lifecycle management"
        subtitle="Manage leads, automate communication, track sales, handle support, and analyze performance — all from one powerful CRM system."
        features={detailedFeatures}
      />

      <TrustSection
        title="Trusted by top-performing sales teams worldwide"
        subtitle="Improve your conversions with smart automation & real-time performance tracking."
        ctaText="Try Ziya CRM Free"
        gradient="bg-gradient-to-br from-green-50 to-teal-50"
        iconColor="text-teal-600"
        items={[
          {
            icon: <Zap className="h-12 w-12" />,
            title: "Lightning fast performance",
            description: "Super responsive CRM interface"
          },
          {
            icon: <Shield className="h-12 w-12" />,
            title: "Secure and compliant",
            description: "End-to-end encryption & backups"
          },
          {
            icon: <Users className="h-12 w-12" />,
            title: "Team collaboration",
            description: "Assign, comment & track tasks"
          },
          {
            icon: <BarChart3 className="h-12 w-12" />,
            title: "Analytics intelligence",
            description: "Predictive insights to grow faster"
          }
        ]}
      />

      <PricingCard
        title="Choose the best CRM plan for your growth"
        subtitle="Flexible plans built for individuals, teams, and enterprise organizations."
        plans={pricingPlans}
      />
      <Footer />
    </div>
  );
};

export default Ziyacrm;
