import Navigation from "@/components/Navigation";
import { Link } from "react-router-dom";
import ProductHero from "@/components/ProductHero";
import FeatureSection from "@/components/FeatureSection";
import PricingCard from "@/components/PricingCard";
import TrustSection from "@/components/TrustSection";
import Footer from "@/components/Footer";

import {
  Workflow,
  Zap,
  Users,
  Shield,
  Activity,
  Plug,
  Settings,
} from "lucide-react";

const ZiyaFlow = () => {
  const heroFeatures = [
    "Visual Workflow Builder",
    "500+ Pre-built Integrations",
    "No-Code Automation Platform",
    "Real-time Analytics",
  ];

  const heroStats = [
    { value: "10M+", label: "Tasks Automated" },
    { value: "25K+", label: "Active Workflows" },
    { value: "99.9%", label: "Uptime SLA" },
  ];

  // ✅ YOUR NEW detailedFeatures INSERTED HERE
  const detailedFeatures = [
    {
      title: "Visual Workflow Builder",
      description:
        "Design automation workflows visually with a drag-and-drop builder that simplifies complex processes.",
      icon: <Workflow className="h-8 w-8 text-white" />,
      benefits: [
        "Drag-and-drop workflow editor",
        "Create automated sequences in minutes",
        "Conditional triggers & actions",
        "Approval-based workflows",
        "Automate internal operations effortlessly",
        "Faster setup without technical skills",
      ],
    },
    {
      title: "500+ Pre-built Integrations",
      description:
        "Connect seamlessly with crms, marketing tools, support platforms, and productivity systems.",
      icon: <Plug className="h-8 w-8 text-white" />,
      benefits: [
        "crms tools like Salesforce, HubSpot & Zoho",
        "WhatsApp, Email & SMS integrations",
        "Payment gateways and ERP systems",
        "E-commerce platforms (Shopify, WooCommerce)",
        "Social media & ad platform sync",
        "API & webhook support for custom apps",
      ],
    },
    {
      title: "No-Code Automation Platform",
      description:
        "Build powerful automations without writing a single line of code, designed for business users and teams.",
      icon: <Settings className="h-8 w-8 text-white" />,
      benefits: [
        "Trigger-based automation templates",
        "Multi-step automation paths",
        "Automated campaigns and reminders",
        "Smart task & assignment routing",
        "Auto-syncing with data sources",
        "Empower teams without IT dependency",
      ],
    },
    {
      title: "Real-time Analytics",
      description:
        "Track automation performance, detect bottlenecks, and analyze workflow efficiency in real time.",
      icon: <Activity className="h-8 w-8 text-white" />,
      benefits: [
        "Live automation status visibility",
        "Workflow performance analytics",
        "Real-time alerts & notifications",
        "Team activity insights",
        "Optimize and scale operations",
        "Exportable analytics and reports",
      ],
    },
  ];

  const pricingPlans = [
    {
      name: "Starter",
      price: "₹999",
      period: "/month",
      description: "Perfect for small teams and simple automations",
      features: [
        "Up to 1,000 tasks/month",
        "5 active workflows",
        "Basic integrations (50+)",
        "Email support",
        "Standard templates",
        "Basic monitoring",
      ],
      notIncluded: [
        "Advanced AI features",
        "Custom integrations",
        "Priority support",
      ],
      ctaText: "Start Free Trial",
      ctaVariant: "outline" as const,
    },
    {
      name: "Professional",
      price: "₹1499",
      period: "/month",
      description: "Advanced automation for growing businesses",
      features: [
        "Up to 10,000 tasks/month",
        "Unlimited workflows",
        "All integrations (500+)",
        "Priority support",
        "Custom templates",
        "Advanced monitoring",
        "Team collaboration",
        "API access",
      ],
      isPopular: true,
      ctaText: "Start Free Trial",
      ctaVariant: "hero" as const,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      description: "Tailored solution for large organizations",
      features: [
        "Unlimited tasks",
        "Custom AI model training",
        "Dedicated success manager",
        "Custom integrations",
        "White-label options",
        "SLA guarantees",
        "Advanced security",
        "On-premise deployment",
      ],
      ctaText: "Contact Sales",
      ctaVariant: "outline" as const,
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      <ProductHero
        title="Automate Your Business Process with Intelligence"
        subtitle="Ziya Flow"
        description="Comprehensive business automation platform that streamlines workflows, eliminates manual tasks, and boosts productivity across your entire organization with AI-powered intelligence."
        features={heroFeatures}
        gradient="bg-gradient-to-br from-blue-500 to-purple-600"
        icon={<Workflow className="h-5 w-5 text-white" />}
        stats={heroStats}
        showSecondary={false}
      />

      <FeatureSection
        title="Build powerful automations without limits"
        subtitle="Everything you need to automate complex business process, integrate systems, and scale your operations efficiently."
        features={detailedFeatures}
      />

      <TrustSection
        title="Why businesses choose Ziya Flow for automation"
        subtitle="Built for reliability, scalability, and ease of use to streamline your operations."
        ctaText="Start Free 14-Day Trial"
        items={[
          {
            icon: <Zap className="h-12 w-12" />,
            title: "Lightning Fast",
            description: "Deploy workflows in minutes, not weeks"
          },
          {
            icon: <Shield className="h-12 w-12" />,
            title: "Enterprise Security",
            description: "SOC 2 Type II certified and GDPR compliant"
          },
          {
            icon: <Users className="h-12 w-12" />,
            title: "Team Collaboration",
            description: "Built for teams with role-based access"
          },
          {
            icon: <Plug className="h-12 w-12" />,
            title: "500+ Integrations",
            description: "Connect with all your favorite tools"
          }
        ]}
      />

      <PricingCard
        title="Automation plans that scale with your business"
        subtitle="From small teams to enterprise organizations, find the perfect plan to automate your process and boost productivity."
        plans={pricingPlans}
      />
      <Footer />
    </div>
  );
};

export default ZiyaFlow;
