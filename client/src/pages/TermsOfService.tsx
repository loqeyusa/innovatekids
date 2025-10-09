import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function TermsOfService() {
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
            <h1 className="text-3xl font-bold mb-6" data-testid="text-terms-title">Terms of Service</h1>
            <p className="text-muted-foreground mb-8">Last Updated: October 9, 2025</p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">1. Acceptance of Terms</h2>
              <p>
                By accessing and using the Morris Mbetsa Innovation Training Program website and services 
                ("Services"), you accept and agree to be bound by these Terms of Service ("Terms"). If you 
                do not agree to these Terms, please do not use our Services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">2. Description of Services</h2>
              <p className="mb-4">
                We provide an educational platform offering innovation training programs for young learners 
                aged 8-18. Our Services include:
              </p>
              <ul className="list-disc pl-6 mb-4">
                <li>Hands-on innovation training programs across three age groups</li>
                <li>Global mentorship connections with industry professionals</li>
                <li>Educational resources and learning materials</li>
                <li>Program registration and management services</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">3. User Eligibility and Registration</h2>
              <p className="mb-4">
                <strong>Parent/Guardian Registration:</strong> Program registrations must be completed by a 
                parent or legal guardian. By registering, you confirm that you have the authority to enroll 
                the child/children in our programs.
              </p>
              <p className="mb-4">
                <strong>Mentor Registration:</strong> Mentors must be at least 18 years old and possess 
                relevant professional experience. We reserve the right to verify credentials and reject 
                applications that do not meet our standards.
              </p>
              <p>
                <strong>Accurate Information:</strong> You agree to provide accurate, current, and complete 
                information during registration and to update such information as necessary.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">4. Program Fees and Payment</h2>
              <p className="mb-4">Our programs are offered at the following pricing tiers:</p>
              <ul className="list-disc pl-6 mb-4">
                <li><strong>Young Innovators (Ages 8-12):</strong> $399 per child</li>
                <li><strong>Teen Builders (Ages 13-16):</strong> $499 per child</li>
                <li><strong>Future Leaders (Ages 17-18):</strong> $599 per child</li>
              </ul>
              <p>
                Payment is required at the time of registration. All fees are in USD unless otherwise stated. 
                We accept major credit cards and other payment methods as indicated on our platform.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">5. Program Participation</h2>
              <p className="mb-4">
                <strong>Commitment:</strong> Students are expected to actively participate in program activities 
                and maintain respectful communication with mentors and peers.
              </p>
              <p className="mb-4">
                <strong>Conduct:</strong> We maintain a zero-tolerance policy for harassment, discrimination, 
                or inappropriate behavior. Violations may result in immediate removal from the program without refund.
              </p>
              <p>
                <strong>Intellectual Property:</strong> Students retain ownership of their innovations and creations. 
                However, by participating, you grant us a non-exclusive license to showcase student work for 
                promotional and educational purposes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">6. Mentor Responsibilities</h2>
              <p className="mb-4">Mentors agree to:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Maintain professional conduct at all times</li>
                <li>Provide constructive feedback and guidance to students</li>
                <li>Protect student privacy and confidential information</li>
                <li>Report any concerns or issues to program administrators immediately</li>
                <li>Complete required background checks and verification processes</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">7. Cancellation and Refund Policy</h2>
              <p>
                Please refer to our separate <a href="/refund" className="text-primary hover:underline">Refund Policy</a> for 
                detailed information about cancellations, refunds, and program changes.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">8. Limitation of Liability</h2>
              <p>
                To the maximum extent permitted by law, Morris Mbetsa Innovation Training Program shall not be 
                liable for any indirect, incidental, special, consequential, or punitive damages, including loss 
                of profits, data, or other intangible losses resulting from your use of our Services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">9. Intellectual Property Rights</h2>
              <p>
                All content on our platform, including text, graphics, logos, and software, is the property of 
                Morris Mbetsa Innovation Training Program or its licensors and is protected by copyright and 
                other intellectual property laws. You may not reproduce, distribute, or create derivative works 
                without our express written permission.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">10. Privacy and Data Protection</h2>
              <p>
                Your use of our Services is also governed by our <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>. 
                By using our Services, you consent to our collection and use of personal information as described therein.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">11. Modifications to Services and Terms</h2>
              <p>
                We reserve the right to modify, suspend, or discontinue any aspect of our Services at any time. 
                We may also update these Terms from time to time. Continued use of our Services after changes 
                constitutes acceptance of the modified Terms.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">12. Dispute Resolution</h2>
              <p>
                Any disputes arising from these Terms or your use of our Services shall be resolved through 
                binding arbitration in accordance with the rules of the American Arbitration Association. 
                You waive your right to participate in class action lawsuits or class-wide arbitration.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">13. Governing Law</h2>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of the State of 
                California, United States, without regard to its conflict of law provisions.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">14. Contact Information</h2>
              <p className="mb-4">For questions about these Terms, please contact us at:</p>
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
