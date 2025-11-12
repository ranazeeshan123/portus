import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Terms = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="mb-8 text-center">Terms and Conditions</h1>
            
            <div className="prose prose-lg max-w-none bg-card p-8 rounded-lg border border-border">
              <p className="text-muted-foreground mb-6"><strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              
              <p className="mb-6">Welcome to Portus Nexus. These terms and conditions outline the rules and regulations for the use of Portus Nexus's website and services.</p>
              
              <h2 className="mt-8 mb-4">1. Acceptance of Terms</h2>
              <p className="mb-4">By accessing this website, we assume you accept these terms and conditions. Do not continue to use Portus Nexus if you do not agree to all of the terms stated here.</p>
              
              <h2 className="mt-8 mb-4">2. Intellectual Property</h2>
              <p className="mb-4">Unless otherwise stated, Portus Nexus and/or its licensors own the intellectual property rights for all material on this website. All intellectual property rights are reserved.</p>
              
              <h2 className="mt-8 mb-4">3. User Responsibilities</h2>
              <p className="mb-4">You are responsible for maintaining the confidentiality of your account and password and for restricting access to your computer. You agree to accept responsibility for all activities that occur under your account.</p>
              
              <h2 className="mt-8 mb-4">4. Limitations of Liability</h2>
              <p className="mb-4">Portus Nexus shall not be held liable for any consequential, incidental, indirect, or special damages arising out of your use of this website or any services provided.</p>
              
              <h2 className="mt-8 mb-4">5. Service Availability</h2>
              <p className="mb-4">We aim to provide uninterrupted access to our services, but we do not guarantee that the website will be available at all times or that access will be error-free.</p>
              
              <h2 className="mt-8 mb-4">6. Changes to Terms</h2>
              <p className="mb-4">We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting to the website.</p>
              
              <h2 className="mt-8 mb-4">7. Governing Law</h2>
              <p className="mb-4">These terms shall be governed by and construed in accordance with the laws of the jurisdiction in which Portus Nexus operates.</p>
              
              <h2 className="mt-8 mb-4">8. Contact Information</h2>
              <p className="mb-4">If you have any questions about these Terms and Conditions, please contact us through our <Link to="/#contact" className="text-accent hover:underline">contact form</Link>.</p>
              
              <div className="mt-12 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  By using our services, you acknowledge that you have read, understood, and agree to be bound by these Terms and Conditions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Terms;