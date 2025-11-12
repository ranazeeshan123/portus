import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Target, Lightbulb, Shield, Users, Zap } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import Aurora from "@/components/Aurora";
import Reveal from "@/components/Reveal";

const About = () => {
  const values = [
    {
      icon: Target,
      title: "Precision in Craft",
      description: "Every pixel, line of code, and process reflects purpose and quality.",
    },
    {
      icon: Lightbulb,
      title: "Simplicity in Experience",
      description: "We turn complex digital challenges into elegant, intuitive solutions.",
    },
    {
      icon: Shield,
      title: "Operational Dependability",
      description: "We don't just build; we maintain and optimize what we create.",
    },
    {
      icon: Zap,
      title: "Creative Discipline",
      description: "Design can be bold — but always grounded in structure and intent.",
    },
    {
      icon: Users,
      title: "Collaboration by Design",
      description: "Every project is a joint journey, not a transaction.",
    },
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
        <Aurora variant="about" intensity="bold" />
        <div className="container mx-auto px-6 relative">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="mb-6">
              Gateway Connection
              <span className="block gradient-accent bg-clip-text text-white">The Meaning Behind Portus Nexus</span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              In Latin, <span className="text-accent font-semibold">Portus</span> means "gateway," and{" "}
              <span className="text-accent font-semibold">Nexus</span> means "connection." Together, they form our purpose: to
              connect businesses with the systems, designs, and operations that unlock their potential.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 md:py-32 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <Reveal className="mb-12" direction="up">
              <h2 className="mb-6">Our Story</h2>
              <p className="text-lg text-muted-foreground mb-4">
                We are the digital sibling of Paritas Nexus, extending the PNX Global commitment to precision, trust, and
                reliability into the world of design and technology.
              </p>
              <p className="text-lg text-muted-foreground mb-8">
                Born from a passion for connecting ideas to execution, Portus Nexus bridges the gap between creative vision and
                operational excellence.
              </p>
            </Reveal>
            
            <Reveal direction="up" delay={120}>
              <div className="border-2 border-accent/20 rounded-2xl p-12">
                <h3 className="text-3xl font-bold mb-4 gradient-accent bg-clip-text text-white">Our Mission</h3>
                <p className="text-lg text-muted-foreground">
                  To build, design, and operate systems that empower modern businesses to scale smoothly and look exceptional
                  doing it.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <Reveal className="max-w-6xl mx-auto text-center mb-16" direction="up">
            <h2 className="mb-6">Our Philosophy</h2>
            <h3 className="text-3xl gradient-accent bg-clip-text text-white font-bold mb-6">
              Design. Develop. Deliver.
            </h3>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We believe that great digital experiences are built on the intersection of creative vision and operational rigor.
              Beauty without structure is fleeting. Function without design is forgettable.
            </p>
          </Reveal>

          <div className="max-w-5xl mx-auto">
            <Card className="border-2 border-accent/20">
              <CardContent className="p-8 md:p-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                  <div>
                    <div className="text-4xl font-bold gradient-accent bg-clip-text text-white mb-2">Design</div>
                    <p className="text-muted-foreground">Intentional aesthetics that communicate and convert</p>
                  </div>
                  <div>
                    <div className="text-4xl font-bold gradient-accent bg-clip-text text-white mb-2">Develop</div>
                    <p className="text-muted-foreground">Scalable systems built for performance and growth</p>
                  </div>
                  <div>
                    <div className="text-4xl font-bold gradient-accent bg-clip-text text-white mb-2">Deliver</div>
                    <p className="text-muted-foreground">Continuous support that keeps you moving forward</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 md:py-32 bg-card">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <Reveal className="text-center mb-16" direction="up">
              <h2 className="mb-4">Core Values</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                The principles that guide everything we do.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {values.map((value, index) => (
                <Reveal key={index} delay={index * 90} direction="up">
                  <Card className="border-2 hover:border-accent transition-smooth">
                    <CardContent className="p-8">
                      <div className="mb-4 w-12 h-12 rounded-lg gradient-accent flex items-center justify-center">
                        <value.icon className="h-6 w-6 text-accent-foreground" />
                      </div>
                      <h4 className="font-semibold mb-2">{value.title}</h4>
                      <p className="text-sm text-muted-foreground">{value.description}</p>
                    </CardContent>
                  </Card>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-20 md:py-32">
        <div className="container mx-auto px-6">
          <Reveal className="max-w-4xl mx-auto" direction="up">
            <div className="gradient-hero rounded-2xl p-12 md:p-16 text-center text-primary-foreground">
              <h2 className="mb-6">Our Vision</h2>
              <p className="text-xl md:text-2xl opacity-90 mb-8">
                To be the most reliable partner for creative and operational growth — where design meets discipline, and
                innovation meets consistency.
              </p>
              <p className="text-lg opacity-80">
                We envision a world where businesses don't have to choose between beautiful design and reliable systems. At Portus
                Nexus, you get both.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 md:py-32 bg-card">
        <div className="container mx-auto px-6">
          <Reveal className="max-w-3xl mx-auto text-center mb-12" direction="up">
            <h2 className="mb-6">Ready to Build Together?</h2>
            <p className="text-xl text-muted-foreground mb-10">
              Let's connect your vision with the systems and support to make it thrive.
            </p>
          </Reveal>
          <div className="max-w-2xl mx-auto">
            <Reveal direction="up" delay={120}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;