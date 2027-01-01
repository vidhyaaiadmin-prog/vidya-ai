import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, FileText } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms of Service',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-navy text-text-primary">
      <div className="max-w-3xl mx-auto px-6 py-12">
        <Link
          href="/login"
          className="inline-flex items-center gap-1.5 text-sm text-text-tertiary hover:text-orange transition mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </Link>

        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange to-violet flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <h1 className="font-display font-bold text-3xl">Terms of Service</h1>
        </div>

        <p className="text-sm text-text-tertiary mb-10">
          Last updated: January 2027
        </p>

        <div className="space-y-6 text-sm text-text-secondary leading-relaxed">
          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">1. Who we are</h2>
            <p>
              Vidya AI (&ldquo;the Service&rdquo;) is an AI-powered study companion licensed to
              educational institutions in India. These terms apply to every student, faculty
              member, and institution administrator who uses the Service.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">2. How access works</h2>
            <p>
              Students access Vidya AI through an institution join code provided by their college.
              Your right to use the Service depends on your institution maintaining an active
              license with us. If your institution&rsquo;s license ends, your access ends with it.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">3. What you agree to</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Use the Service only for your own learning.</li>
              <li>Do not share your account, join code, or session cookies with anyone.</li>
              <li>Do not try to break, scrape, or reverse-engineer the Service.</li>
              <li>Do not use the AI features to generate harmful, illegal, or deceptive content.</li>
              <li>Respect fellow students — leaderboard data and shared content must stay civil.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">4. AI-generated content</h2>
            <p>
              The Service uses AI models (Google Gemini) to answer questions, explain concepts,
              and grade work. AI can be wrong. You are responsible for double-checking anything
              important — especially exam prep, medical information, or legal matters. We are not
              liable for decisions you make based on AI output.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">5. Your content</h2>
            <p>
              You keep ownership of everything you submit (doubts, notes, quiz attempts). We store
              it only to provide the Service to you and to generate your progress analytics.
              We do not sell or share your personal data — see our{' '}
              <Link href="/privacy" className="text-orange hover:underline">Privacy Policy</Link>{' '}
              for the details.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">6. Fees and refunds</h2>
            <p>
              Students are not charged by Vidya AI — all fees are paid by your institution under
              its license. For the institution-level refund terms, see our{' '}
              <Link href="/refund-policy" className="text-orange hover:underline">Refund Policy</Link>.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">7. Age requirement</h2>
            <p>
              You must be at least 18 years old to use Vidya AI independently. If you are under 18,
              your parent or legal guardian must consent on your behalf as required by India&rsquo;s
              Digital Personal Data Protection Act, 2023. Contact us if you need help arranging this.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">8. We may end your access</h2>
            <p>
              We can suspend or end your account if you break these terms, abuse the AI features,
              or if your institution&rsquo;s license ends. When that happens we will delete or
              anonymize your data in line with our Privacy Policy.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">9. No warranty</h2>
            <p>
              The Service is provided on an &ldquo;as is&rdquo; basis. We do our best to keep it
              running and accurate, but we cannot guarantee uninterrupted service or error-free
              output. Our maximum liability to any individual user is limited to the fees we have
              received from their institution on that user&rsquo;s behalf in the preceding 12 months.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">10. Governing law</h2>
            <p>
              These terms are governed by the laws of India. Any dispute will be handled by the
              courts of Mumbai, Maharashtra. [Owner: update this city before launch if your
              registered office is elsewhere.]
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">11. Changes to these terms</h2>
            <p>
              We may update these terms from time to time. We will show you the new version next
              time you sign in, and continued use of the Service after the update means you accept
              the changes.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">12. Contact</h2>
            <p>
              Questions, complaints, or requests (including data-deletion requests under the DPDP
              Act): see our <Link href="/contact" className="text-orange hover:underline">Contact page</Link>.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
