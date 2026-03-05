import React from "react";
import {
    Users,
    Target,
    Rocket,
    ShieldCheck,
    Heart,
    Globe,
    Zap,
    Workflow,
    MessageCircle,
    Mic,
    BarChart3,
    Award
} from "lucide-react";
import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import TrustSection from "@/components/TrustSection";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";

const AboutPage = () => {
    const coreValues = [
        {
            icon: <Target className="h-8 w-8 text-blue-600" />,
            title: "Customer Centricity",
            description: "Everything we build starts with solving real customer problems and delivering exceptional value."
        },
        {
            icon: <Zap className="h-8 w-8 text-green-600" />,
            title: "Innovation First",
            description: "We constantly push the boundaries of what's possible in AI and business automation."
        },
        {
            icon: <ShieldCheck className="h-8 w-8 text-purple-600" />,
            title: "Integrity & Trust",
            description: "We believe in transparency, ethics, and building solutions that our users can rely on 100%."
        },
        {
            icon: <Users className="h-8 w-8 text-amber-600" />,
            title: "Empowerment",
            description: "Our tools are designed to empower human intelligence, not replace it, by removing repetitive toil."
        }
    ];

    return (
        <div className="min-h-screen bg-white">
            <Navigation />

            {/* Hero Section */}
            <section className="relative py-24 bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072')] opacity-10 bg-cover bg-center" />
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 text-sm font-medium mb-6">
                        <Rocket className="h-4 w-4" />
                        <span>Powering the Future of Work</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight">
                        The World's Most <span className="text-blue-200">Intelligent</span> <br /> Automation Suite
                    </h1>
                    <p className="text-xl text-blue-100 max-w-3xl mx-auto mb-10 leading-relaxed">
                        Ziya Suite was born from a simple mission: to help every business harness the power of AI to work smarter, move faster, and build better relationships with their customers.
                    </p>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="py-24 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-3xl font-bold text-slate-900 mb-4 flex items-center">
                                    <Target className="mr-3 h-8 w-8 text-blue-600" />
                                    Our Mission
                                </h2>
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    We are here to democratize AI technology for small and medium-sized enterprises. We believe that professional-grade automation shouldn't just be for tech giants. Our mission is to provide every business with the tools they need to automate repetitive tasks and focus on what truly matters: creativity and growth.
                                </p>
                            </div>
                            <div className="p-8 bg-blue-600 rounded-3xl text-white shadow-xl relative overflow-hidden group">
                                <div className="absolute top-0 right-0 -m-12 w-48 h-48 bg-white/10 rounded-full blur-3xl group-hover:scale-110 transition-transform" />
                                <h3 className="text-2xl font-bold mb-4 flex items-center">
                                    <Heart className="mr-3 h-6 w-6" />
                                    Our Vision
                                </h3>
                                <p className="text-blue-50 leading-relaxed">
                                    To become the global operating system for smart businesses, where AI and human intelligence work in perfect harmony to drive sustainable innovation and delight customers everywhere.
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="rounded-3xl overflow-hidden shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070"
                                    alt="Our Team"
                                    className="w-full h-auto"
                                />
                            </div>
                            <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block max-w-xs">
                                <div className="flex items-center space-x-4 mb-4">
                                    <div className="bg-green-100 p-2 rounded-lg">
                                        <Globe className="h-6 w-6 text-green-600" />
                                    </div>
                                    <div className="font-semibold text-slate-900">Global Presence</div>
                                </div>
                                <p className="text-sm text-slate-500">
                                    Supporting businesses across 30+ countries with 24/7 intelligent infrastructure.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values Section */}
            <section className="py-24 bg-white relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16 px-4">
                        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">The Values That Drive Us</h2>
                        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                            Behind every line of code we write and every feature we release are the core values that define the Ziya identity.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {coreValues.map((value, index) => (
                            <div key={index} className="p-8 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all duration-300 group h-full flex flex-col">
                                <div className="bg-white p-4 rounded-2xl shadow-sm mb-6 inline-block transform group-hover:-translate-y-1 transition-transform w-fit">
                                    {value.icon}
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                                <p className="text-slate-600 text-sm leading-relaxed flex-grow">{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Story / Narrative */}
            <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-3xl mx-auto text-center">
                        <div className="inline-block p-4 rounded-full bg-blue-500/20 mb-8">
                            <Award className="h-10 w-10 text-blue-400" />
                        </div>
                        <h2 className="text-3xl font-bold mb-8">A Journey of Transformation</h2>
                        <div className="space-y-6 text-lg text-slate-300 leading-relaxed text-left">
                            <p>
                                In 2021, a small team of engineers and customer success experts noticed a growing gap: large enterprises had access to high-end automation tools, while the rest of the business world was being left behind.
                            </p>
                            <p>
                                We started with Ziya Chat—a simple tool to help businesses manage customer queries. But as we listened to our users, we realized they needed more. They needed a way to orchestrate their entire business workflow without a PhD in computer science.
                            </p>
                            <p>
                                Today, Ziya Suite has evolved into a comprehensive ecosystem of AI products—from Voice AI to CRM and LMS tools—helping thousands of businesses regain their most precious resource: <strong>Time.</strong>
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trust Section Integration */}
            <TrustSection
                title="Trusted by Leaders, Preferred by Teams"
                subtitle="Join the thousands of forward-thinking companies that have chosen Ziya Suite for their automation journey."
                ctaText="Start Your Journey"
                gradient="bg-white"
                items={[
                    {
                        icon: <Zap className="h-12 w-12" />,
                        title: "Performance",
                        description: "Built for speed and high-concurrency operations."
                    },
                    {
                        icon: <ShieldCheck className="h-12 w-12" />,
                        title: "Reliability",
                        description: "99.99% uptime guarantee for all services."
                    },
                    {
                        icon: <Users className="h-12 w-12" />,
                        title: "Support",
                        description: "World-class human support at your fingertips."
                    },
                    {
                        icon: <BarChart3 className="h-12 w-12" />,
                        title: "Scalability",
                        description: "Scale from 1 to 100,000 users effortlessly."
                    }
                ]}
            />

            {/* Last CTA Section */}
            <section className="py-20 bg-blue-600 text-white text-center">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to work smarter?</h2>
                    <p className="text-xl text-blue-100 mb-10">
                        Join thousands of businesses already scaling with Ziya Suite automation.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/contact">
                            <Button size="xl" className="bg-white text-blue-600 hover:bg-blue-50 shadow-lg px-12">
                                Start Free Trial
                            </Button>
                        </Link>
                        <Link to="/contact">
                            <Button size="xl" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 px-12">
                                Speak to an Expert
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
            <Footer />
        </div>
    );
};

export default AboutPage;
