import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Receipt } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Refund Policy',
};

export default function RefundPolicyPage() {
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
            <Receipt className="w-5 h-5 text-white" />
          </div>
          <h1 className="font-display font-bold text-3xl">Refund Policy</h1>
        </div>

        <p className="text-sm text-text-tertiary mb-10">
          Last updated: January 2027
        </p>

        <div className="space-y-6 text-sm text-text-secondary leading-relaxed">
          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">In short</h2>
            <p>
              Vidya AI is licensed per institution, not per student. Individual students are never
              charged and therefore cannot request refunds. Institutions can request refunds
              subject to the terms below.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">If you are a student</h2>
            <p>
              You do not pay Vidya AI directly — your college or institution pays for your seat.
              If you believe you have been charged in error, please{' '}
              <Link href="/contact" className="text-orange hover:underline">contact us</Link>{' '}
              with a copy of the receipt and we will investigate and, if the charge is from us,
              refund it in full.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">If you are an institution</h2>
            <p>The following refund windows apply to institution licenses:</p>
            <ul className="list-disc pl-5 space-y-1.5 mt-2">
              <li>
                <strong className="text-text-primary">Within 14 days of activation</strong> — full
                refund, minus any usage-based costs (for example, AI compute billed to us on your
                behalf).
              </li>
              <li>
                <strong className="text-text-primary">Between 14 and 90 days</strong> — pro-rated
                refund for the unused portion of the license.
              </li>
              <li>
                <strong className="text-text-primary">After 90 days</strong> — no refund. You may
                choose not to renew at the end of the license term.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">What is not refundable</h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>AI usage already consumed by students on your institution&rsquo;s license.</li>
              <li>Setup, training, or onboarding services already delivered.</li>
              <li>Any fees more than 90 days old.</li>
            </ul>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">How to request a refund</h2>
            <p>
              Institution administrators can request a refund by emailing us from the
              administrator&rsquo;s registered email address. See the{' '}
              <Link href="/contact" className="text-orange hover:underline">Contact page</Link>{' '}
              for the current support address. Approved refunds are issued to the original payment
              method within 10 business days.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">Disputes</h2>
            <p>
              If you are unhappy with a refund decision, write to us explaining why and we will
              re-review within 14 days. If we still cannot agree, disputes are governed by the
              laws of India and the courts of Mumbai, Maharashtra. [Owner: update this city
              before launch if your registered office is elsewhere.]
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
