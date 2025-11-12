import { Link } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="pt-32 pb-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h1 className="mb-8 text-center">Privacy Policy</h1>
            
            <div className="prose prose-lg max-w-none bg-card p-8 rounded-lg border border-border">
              <p className="text-muted-foreground mb-6"><strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              
              <p className="mb-6">At Portus Nexus, we are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy explains how we collect, use, and safeguard your data.</p>
              
              <h2 className="mt-8 mb-4">1. Information We Collect</h2>
              <h3 className="font-semibold mb-2">Personal Information</h3>
              <p className="mb-4">We may collect personal information that you voluntarily provide to us, including:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Name and contact details (email, phone number)</li>
                <li>Business information (company name, role, industry)</li>
                <li>Project details and requirements</li>
                <li>Communication preferences</li>
              </ul>
              
              <h3 className="font-semibold mb-2">Automatically Collected Information</h3>
              <p className="mb-4">When you visit our website, we may automatically collect:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>IP address and browser type</li>
                <li>Device information and operating system</li>
                <li>Pages visited and time spent on our site</li>
                <li>Referral source and exit pages</li>
              </ul>
              
              <h2 className="mt-8 mb-4">2. How We Use Your Information</h2>
              <p className="mb-4">We use the information we collect to:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Provide and improve our services</li>
                <li>Respond to your inquiries and requests</li>
                <li>Personalize your experience on our website</li>
                <li>Send you relevant updates and communications</li>
                <li>Analyze website usage and optimize performance</li>
                <li>Comply with legal obligations</li>
              </ul>
              
              <h2 className="mt-8 mb-4">3. Data Protection</h2>
              <p className="mb-4">We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.</p>
              
              <h2 className="mt-8 mb-4">4. Data Sharing</h2>
              <p className="mb-4">We do not sell, trade, or rent your personal information to third parties. We may share your information with:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Trusted service providers who assist us in operating our website</li>
                <li>Legal authorities when required by law</li>
                <li>Professional advisors such as lawyers or accountants</li>
              </ul>
              
              <h2 className="mt-8 mb-4">5. Your Rights</h2>
              <p className="mb-4">You have the right to:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Access and receive a copy of your personal data</li>
                <li>Request correction of inaccurate information</li>
                <li>Request deletion of your personal data</li>
                <li>Object to processing of your personal data</li>
                <li>Request restriction of processing</li>
                <li>Data portability</li>
              </ul>
              
              <h2 className="mt-8 mb-4">6. Cookies</h2>
              <p className="mb-4">We use cookies to enhance your browsing experience. You can control cookie settings through your browser preferences.</p>
              
              <h2 className="mt-8 mb-4">7. Data Retention</h2>
              <p className="mb-4">We retain your personal information for as long as necessary to fulfill the purposes outlined in this policy, unless a longer retention period is required by law.</p>
              
              <h2 className="mt-8 mb-4">8. Contact Us</h2>
              <p className="mb-4">If you have questions about this Privacy Policy or concerns about your privacy, please contact us through our <Link to="/#contact" className="text-accent hover:underline">contact form</Link>.</p>
              
              <div className="mt-12 pt-6 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  This Privacy Policy may be updated periodically. We encourage you to review this policy regularly for any changes.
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

export default Privacy;