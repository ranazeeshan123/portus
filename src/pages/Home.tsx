import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Palette, Code2, Cog } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Home = () => {
  const services = [
    {
      icon: Palette,
      title: "Design",
      subtitle: "Brand, Web, UI/UX",
      description: "Design with purpose. Every visual element is intentional, every interaction thoughtful.",
    },
    {
      icon: Code2,
      title: "Development",
      subtitle: "Websites, Applications, Integrations",
      description: "Built to last. We code for performance, scalability, and long-term ease.",
    },
    {
      icon: Cog,
      title: "Operations",
      subtitle: "Process Automation, Technical Support",
      description: "Operated with precision. Continuous support ensures your systems stay reliable and aligned.",
    },
  ];

  const process = [
    { step: "01", title: "Discover", description: "We understand your goals, audience, and systems." },
    { step: "02", title: "Design", description: "We translate your vision into visual and functional structure." },
    { step: "03", title: "Develop", description: "We build and integrate scalable digital products." },
    { step: "04", title: "Deploy & Operate", description: "We keep your digital infrastructure running smoothly." },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-5"></div>
        <div className="container mx-auto px-6 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6 animate-in fade-in slide-in-from-bottom-4 duration-1000">
              Your Gateway to Seamless
              <span className="block gradient-accent bg-clip-text text-transparent">Digital Operations</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
              At Portus Nexus, we design, develop, and operate digital systems that help businesses scale with confidence.
              From concept to code to continuous support — we're your connection between vision and execution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
              <Button variant="hero" size="xl" asChild>
                <Link to="/#contact">
                  Let's Build Together <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button variant="heroPrimary" size="xl" asChild>
                <Link to="/services">Explore Our Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20 md:py-32 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="mb-4">What We Do</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From Vision to Function — We Handle the Flow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="border-2 hover:border-accent transition-smooth hover:shadow-lg hover:shadow-accent/10"
              >
                <CardContent className="p-8">
                  <div className="mb-6 w-14 h-14 rounded-lg gradient-accent flex items-center justify-center">
                    <service.icon className="h-7 w-7 text-accent-foreground" />
                  </div>
                  <h3 className="mb-2">{service.title}</h3>
                  <p className="text-accent font-medium mb-4">{service.subtitle}</p>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-6">
              We bridge the gap between creative design, powerful development, and dependable operations.
            </p>
            <Button variant="outline" size="lg" asChild>
              <Link to="/services">
                View All Services <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Portus Nexus Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="mb-4 text-center">Why Portus Nexus</h2>
            <h3 className="text-center text-muted-foreground mb-16">Where Creativity Meets Structure</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="mb-4 mx-auto w-12 h-12 rounded-full gradient-accent flex items-center justify-center">
                  <span className="text-accent-foreground font-bold text-xl">1</span>
                </div>
                <h4 className="font-semibold mb-2">Design with Purpose</h4>
                <p className="text-muted-foreground text-sm">
                  Every visual element is intentional, every interaction thoughtful.
                </p>
              </div>

              <div className="text-center">
                <div className="mb-4 mx-auto w-12 h-12 rounded-full gradient-accent flex items-center justify-center">
                  <span className="text-accent-foreground font-bold text-xl">2</span>
                </div>
                <h4 className="font-semibold mb-2">Built to Last</h4>
                <p className="text-muted-foreground text-sm">
                  We code for performance, scalability, and long-term ease.
                </p>
              </div>

              <div className="text-center">
                <div className="mb-4 mx-auto w-12 h-12 rounded-full gradient-accent flex items-center justify-center">
                  <span className="text-accent-foreground font-bold text-xl">3</span>
                </div>
                <h4 className="font-semibold mb-2">Operated with Precision</h4>
                <p className="text-muted-foreground text-sm">
                  Continuous support ensures your systems stay reliable, fast, and aligned with your goals.
                </p>
              </div>
            </div>

            <div className="text-center p-8 bg-card rounded-lg border border-border">
              <p className="text-xl italic text-muted-foreground">
                "We don't just build digital experiences — we maintain the connections that keep them alive."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 md:py-32 bg-card">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="mb-4">Our Process, Your Peace of Mind</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              A clear path from vision to execution.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {process.map((item, index) => (
                <div key={index} className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-lg gradient-primary flex items-center justify-center">
                      <span className="text-2xl font-bold text-primary-foreground">{item.step}</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">{item.title}</h4>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="mb-6">Ready to Connect Your Vision?</h2>
            <p className="text-xl text-muted-foreground mb-10">
              Let's build something that lasts.
            </p>
            <Button variant="hero" size="xl" asChild>
              <Link to="/#contact">
                Start a Project <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
