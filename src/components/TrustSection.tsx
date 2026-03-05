import { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

interface TrustItem {
    icon: ReactNode;
    title: string;
    description: string;
}

interface TrustSectionProps {
    title: string;
    subtitle: string;
    items: TrustItem[];
    ctaText: string;
    ctaLink?: string;
    gradient?: string;
    iconColor?: string;
}

const TrustSection = ({
    title,
    subtitle,
    items,
    ctaText,
    ctaLink = "/contact",
    gradient = "bg-gradient-to-br from-blue-50 to-purple-50",
    iconColor = "text-blue-600"
}: TrustSectionProps) => {
    return (
        <section className={`py-20 ${gradient}`}>
            <div className="max-w-7xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                    {title}
                </h2>
                <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
                    {subtitle}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white/50 backdrop-blur-sm p-8 rounded-2xl border border-white/50 shadow-sm hover:shadow-md transition-all duration-300 h-full flex flex-col items-center group"
                        >
                            <div className={`${iconColor} mb-4 transform group-hover:scale-110 transition-transform duration-300`}>
                                {item.icon}
                            </div>
                            <h3 className="text-lg font-semibold mb-2 text-foreground">
                                {item.title}
                            </h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>

                <Link to={ctaLink}>
                    <Button
                        variant="hero"
                        size="xl"
                        className="shadow-glow hover:scale-105 transition-transform duration-300"
                    >
                        {ctaText}
                    </Button>
                </Link>
            </div>
        </section>
    );
};

export default TrustSection;
