import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Palette, Layers, Globe, Workflow, Server, BarChart } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import Aurora from "@/components/Aurora";

const Services = () => {
  const designServices = [
    { icon: Palette, title: "Brand Identity & Style Systems", description: "Complete brand systems that define your visual identity" },
    { icon: Globe, title: "Website & UI/UX Design", description: "User-centered interfaces that delight and convert" },
    { icon: Layers, title: "Marketing Collateral & Creative Assets", description: "Cohesive visual materials across all touchpoints" },
  ];

  const developmentServices = [
    { icon: Globe, title: "Website & Web App Development", description: "Fast, scalable platforms built with modern technologies" },
    { icon: Workflow, title: "API Integrations & Automation", description: "Seamless connections between your tools and systems" },
    { icon: Server, title: "CMS & E-commerce Platforms", description: "Flexible content management and shopping experiences" },
  ];

  const operationsServices = [
    { icon: Server, title: "Technical Maintenance & Hosting", description: "Reliable infrastructure that scales with your business" },
    { icon: Workflow, title: "Workflow & Automation Support", description: "Streamlined processes that save time and reduce errors" },
    { icon: BarChart, title: "System Monitoring & Process Optimization", description: "Continuous improvement for peak performance" },
  ];

  const scrollToContact = () => {
    const contactSection = document.getElementById("contact");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <Aurora variant="services" intensity="bold" />
        <div className="container mx-auto px-6 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6">
              Solutions That Power
              <span className="block gradient-accent bg-clip-text text-white">Digital Growth</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Our services are designed to connect creativity with continuity. Each solution is backed by strong operational
              systems and a commitment to long-term partnership.
            </p>
          </div>
        </div>
      </section>

      {/* Design Services */}
      <section className="py-20 md:py-32 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <div className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent font-medium mb-4">Design</div>
              <h2 className="mb-4">Design That Defines</h2>
              <p className="text-xl text-muted-foreground max-w-3xl">
                From brand identity to user experience, we design visuals and interfaces that resonate. We focus on usability,
                clarity, and timeless aesthetics.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {designServices.map((service, index) => (
                <Card key={index} className="border-2 hover:border-accent transition-smooth">
                  <CardContent className="p-6">
                    <div className="mb-4 w-12 h-12 rounded-lg gradient-accent flex items-center justify-center">
                      <service.icon className="h-6 w-6 text-accent-foreground" />
                    </div>
                    <h4 className="font-semibold mb-2">{service.title}</h4>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Development Services */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <div className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent font-medium mb-4">Development</div>
              <h2 className="mb-4">Development That Delivers</h2>
              <p className="text-xl text-muted-foreground max-w-3xl">
                We build functional, scalable, and fast digital platforms that bring your ideas to life. Whether it's a custom
                app, integrated dashboard, or a marketing site — we develop with precision and purpose.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {developmentServices.map((service, index) => (
                <Card key={index} className="border-2 hover:border-accent transition-smooth">
                  <CardContent className="p-6">
                    <div className="mb-4 w-12 h-12 rounded-lg gradient-primary flex items-center justify-center">
                      <service.icon className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <h4 className="font-semibold mb-2">{service.title}</h4>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Operations Services */}
      <section className="py-20 md:py-32 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <div className="inline-block px-4 py-2 rounded-full bg-accent/10 text-accent font-medium mb-4">Operations</div>
              <h2 className="mb-4">Operations That Keep You Moving</h2>
              <p className="text-xl text-muted-foreground max-w-3xl">
                We don't stop at launch. Portus Nexus ensures your digital systems stay secure, optimized, and efficient. Think of
                us as your behind-the-scenes operations team — technical, reliable, and always available.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {operationsServices.map((service, index) => (
                <Card key={index} className="border-2 hover:border-accent transition-smooth">
                  <CardContent className="p-6">
                    <div className="mb-4 w-12 h-12 rounded-lg bg-secondary flex items-center justify-center">
                      <service.icon className="h-6 w-6 text-secondary-foreground" />
                    </div>
                    <h4 className="font-semibold mb-2">{service.title}</h4>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="mb-6">Build Smart. Operate Smooth.</h2>
            <p className="text-xl text-muted-foreground mb-10">Your digital ecosystem deserves both.</p>
          </div>
          <div className="max-w-2xl mx-auto">
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;