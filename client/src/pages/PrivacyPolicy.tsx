import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function PrivacyPolicy() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Button
          variant="ghost"
          onClick={() => setLocation('/')}
          className="mb-6"
          data-testid="button-back-home"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Home
        </Button>

        <Card>
          <CardContent className="p-8 prose prose-slate dark:prose-invert max-w-none">
            <h1 className="text-3xl font-bold mb-6" data-testid="text-privacy-title">Privacy Policy</h1>
            <p className="text-muted-foreground mb-8">Last Updated: October 9, 2025</p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">1. Introduction</h2>
              <p>
                Welcome to the Morris Mbetsa Innovation Training Program ("we," "our," or "us"). 
                We are committed to protecting your personal information and your right to privacy. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information 
                when you visit our website and use our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">2. Information We Collect</h2>
              <p className="mb-4">We collect information that you provide directly to us, including:</p>
              <ul className="list-disc pl-6 mb-4">
                <li><strong>Personal Information:</strong> Name, email address, phone number, and location when you register for our programs</li>
                <li><strong>Student Information:</strong> Information about children/students including names, ages, interests, and experience levels</li>
                <li><strong>Newsletter Subscriptions:</strong> Email addresses for our newsletter and updates</li>
                <li><strong>Mentor Information:</strong> Professional details including expertise area, business information, and skills for mentor applicants</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">3. How We Use Your Information</h2>
              <p className="mb-4">We use the information we collect to:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Process and manage program registrations</li>
                <li>Communicate with you about our programs, updates, and events</li>
                <li>Send you newsletters and educational content (if you've subscribed)</li>
                <li>Match students with appropriate mentors based on expertise and interests</li>
                <li>Improve our services and develop new educational programs</li>
                <li>Comply with legal obligations and protect our rights</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">4. Information Sharing and Disclosure</h2>
              <p className="mb-4">We do not sell your personal information. We may share your information only in the following circumstances:</p>
              <ul className="list-disc pl-6 mb-4">
                <li><strong>With Mentors:</strong> Student information may be shared with matched mentors to facilitate the educational experience</li>
                <li><strong>Service Providers:</strong> We may share information with third-party service providers who assist in operating our platform</li>
                <li><strong>Legal Requirements:</strong> When required by law or to protect our rights and safety</li>
                <li><strong>Business Transfers:</strong> In connection with any merger, sale, or transfer of our business</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">5. Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal information 
                against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission 
                over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">6. Children's Privacy</h2>
              <p>
                Our services are designed for educational purposes and involve children aged 8-18. We collect 
                information about children only from parents or legal guardians. We do not knowingly collect 
                personal information directly from children without parental consent. Parents have the right to 
                review, modify, or delete their children's information at any time.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">7. Your Rights and Choices</h2>
              <p className="mb-4">You have the right to:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Access and receive a copy of your personal information</li>
                <li>Correct or update your information</li>
                <li>Request deletion of your information</li>
                <li>Opt-out of marketing communications at any time</li>
                <li>Withdraw consent for data processing where applicable</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">8. Cookies and Tracking Technologies</h2>
              <p>
                We use cookies and similar tracking technologies to enhance your experience on our website. 
                You can control cookie preferences through your browser settings. Disabling cookies may limit 
                some functionality of our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">9. International Data Transfers</h2>
              <p>
                Your information may be transferred to and processed in countries other than your country of residence. 
                We ensure appropriate safeguards are in place to protect your information in accordance with this Privacy Policy.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">10. Updates to This Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of any material changes by 
                posting the new Privacy Policy on this page and updating the "Last Updated" date. We encourage you 
                to review this Privacy Policy periodically.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">11. Contact Us</h2>
              <p className="mb-4">If you have questions or concerns about this Privacy Policy, please contact us at:</p>
              <div className="bg-muted p-4 rounded-lg">
                <p className="mb-2"><strong>Morris Mbetsa Innovation Training Program</strong></p>
                <p className="mb-2">Email: morris.mbetsa@numeraliot.com</p>
                <p className="mb-2">Phone: +1612 7300817</p>
                <p>Location: San Francisco, CA</p>
              </div>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
