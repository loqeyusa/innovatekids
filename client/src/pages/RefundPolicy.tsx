import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function RefundPolicy() {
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
            <h1 className="text-3xl font-bold mb-6" data-testid="text-refund-title">Refund Policy</h1>
            <p className="text-muted-foreground mb-8">Last Updated: October 9, 2025</p>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">1. Overview</h2>
              <p>
                At Morris Mbetsa Innovation Training Program, we want you to be completely satisfied with 
                your program enrollment. This Refund Policy outlines the conditions under which refunds 
                will be provided for our educational programs.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">2. Program Pricing</h2>
              <p className="mb-4">Our programs are offered at the following rates:</p>
              <ul className="list-disc pl-6 mb-4">
                <li><strong>Young Innovators (Ages 8-12):</strong> $399 per child</li>
                <li><strong>Teen Builders (Ages 13-16):</strong> $499 per child</li>
                <li><strong>Future Leaders (Ages 17-18):</strong> $599 per child</li>
              </ul>
              <p>All fees are non-refundable except as outlined in this policy.</p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">3. Full Refund Eligibility</h2>
              <p className="mb-4">You are eligible for a 100% refund if:</p>
              <ul className="list-disc pl-6 mb-4">
                <li><strong>Cancellation Before Program Start:</strong> You cancel your enrollment at least 14 days 
                before the program start date</li>
                <li><strong>Program Cancellation:</strong> We cancel the program for any reason</li>
                <li><strong>Technical Issues:</strong> We are unable to provide the program due to technical failures 
                on our end</li>
                <li><strong>Mentor Unavailability:</strong> We cannot match your child with an appropriate mentor 
                within 30 days of enrollment</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">4. Partial Refund Eligibility</h2>
              <p className="mb-4">You may be eligible for a partial refund under the following conditions:</p>
              <ul className="list-disc pl-6 mb-4">
                <li><strong>7-13 Days Before Start:</strong> 50% refund if you cancel 7-13 days before the program 
                start date</li>
                <li><strong>First Week Withdrawal:</strong> 75% refund if your child withdraws within the first week 
                of the program due to dissatisfaction with the curriculum (one-time courtesy policy)</li>
                <li><strong>Medical Reasons:</strong> 50% refund with valid medical documentation if your child cannot 
                continue the program</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">5. No Refund Situations</h2>
              <p className="mb-4">No refunds will be provided in the following cases:</p>
              <ul className="list-disc pl-6 mb-4">
                <li>Cancellations made less than 7 days before the program start date</li>
                <li>Student withdrawal after the first week of the program (except for medical reasons)</li>
                <li>Removal from the program due to code of conduct violations</li>
                <li>Failure to participate in scheduled sessions without prior notice</li>
                <li>Change of mind after the program has commenced</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">6. Limited Slot Policy</h2>
              <p>
                <strong>Important Notice:</strong> Due to limited program capacity and our commitment to quality 
                mentorship, only a select number of applicants will be accepted into each program. Registration 
                does not guarantee program placement. If your application is not selected, you will receive a 
                full refund within 5-7 business days.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">7. Refund Request Process</h2>
              <p className="mb-4">To request a refund:</p>
              <ol className="list-decimal pl-6 mb-4">
                <li>Email your refund request to morris.mbetsa@numeraliot.com</li>
                <li>Include your registration details (child's name, program tier, registration date)</li>
                <li>Provide a reason for the refund request</li>
                <li>Attach any supporting documentation (for medical or special circumstances)</li>
              </ol>
              <p>
                We will review your request and respond within 3-5 business days. Approved refunds will be 
                processed within 7-10 business days to the original payment method.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">8. Program Transfer</h2>
              <p>
                Instead of a refund, you may request to transfer your enrollment to a future program session. 
                Transfer requests must be made at least 7 days before the current program start date. One free 
                transfer is permitted per enrollment; subsequent transfers may incur a $50 administrative fee.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">9. Payment Disputes</h2>
              <p>
                If you dispute a charge with your credit card company or payment provider before contacting us, 
                it may delay or prevent a refund. We encourage you to contact us directly first to resolve any 
                payment issues.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">10. Multi-Child Enrollments</h2>
              <p>
                For families enrolling multiple children, refund policies apply individually to each child's 
                enrollment. Partial withdrawal of one child does not affect the enrollment status of other siblings.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">11. Special Circumstances</h2>
              <p>
                We understand that exceptional circumstances may arise. If you believe your situation warrants 
                special consideration outside of this policy, please contact us directly. We review such requests 
                on a case-by-case basis and may offer alternative solutions such as program credits or extended 
                access to resources.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">12. Policy Updates</h2>
              <p>
                This Refund Policy may be updated from time to time. Any changes will be posted on this page 
                with an updated "Last Updated" date. Enrollments are subject to the refund policy in effect 
                at the time of registration.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">13. Contact Us</h2>
              <p className="mb-4">For refund requests or questions about this policy, please contact us at:</p>
              <div className="bg-muted p-4 rounded-lg">
                <p className="mb-2"><strong>Morris Mbetsa Innovation Training Program</strong></p>
                <p className="mb-2">Email: morris.mbetsa@numeraliot.com</p>
                <p className="mb-2">Phone: +1612 7300817</p>
                <p>Location: San Francisco, CA</p>
              </div>
            </section>

            <section className="mb-8 bg-orange-50 dark:bg-orange-950 p-6 rounded-lg border border-orange-200 dark:border-orange-800">
              <h3 className="text-xl font-semibold mb-3 text-orange-800 dark:text-orange-200">
                Important Reminder
              </h3>
              <p className="text-orange-700 dark:text-orange-300">
                Due to limited program slots, we encourage early registration. However, please note that 
                registration fees are only refundable under the conditions outlined above. We recommend 
                carefully reviewing program details and discussing with your child before enrolling.
              </p>
            </section>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
