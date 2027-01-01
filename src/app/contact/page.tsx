import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Mail, Trash2, AlertTriangle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Contact',
};

// Owner: replace these three values before launch. They are placeholders only.
const SUPPORT_EMAIL = 'support@vidya-ai.example';
const PRIVACY_EMAIL = 'privacy@vidya-ai.example';
const REGISTERED_OFFICE = 'Mumbai, Maharashtra, India';

export default function ContactPage() {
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
            <Mail className="w-5 h-5 text-white" />
          </div>
          <h1 className="font-display font-bold text-3xl">Contact us</h1>
        </div>

        <p className="text-sm text-text-tertiary mb-10">
          We reply to most emails within two business days.
        </p>

        <div className="space-y-8 text-sm text-text-secondary leading-relaxed">
          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">General support</h2>
            <p>
              Trouble signing in, a bug, a feature request, or a question about your institution
              license — email us at{' '}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-orange hover:underline">
                {SUPPORT_EMAIL}
              </a>
              . Please include your institution name so we can find your records.
            </p>
          </section>

          <section className="rounded-xl border border-card-border bg-card-light p-5">
            <div className="flex items-start gap-3 mb-2">
              <Trash2 className="w-5 h-5 text-orange flex-shrink-0 mt-0.5" />
              <h2 className="font-display font-bold text-lg text-text-primary">
                Delete my data / DPDP requests
              </h2>
            </div>
            <p>
              Under India&rsquo;s Digital Personal Data Protection Act, 2023, you can ask us to
              delete, correct, or show you the personal data we hold about you. Email us at{' '}
              <a href={`mailto:${PRIVACY_EMAIL}`} className="text-orange hover:underline">
                {PRIVACY_EMAIL}
              </a>{' '}
              from the email address you used to register. We will action the request within 30
              days and confirm in writing when it is done.
            </p>
            <p className="mt-2">
              For a deletion request, we will remove your name, email, phone, study history,
              quizzes, flashcards, and all related progress. We keep aggregate, anonymized usage
              logs for billing records as the law allows.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">
              For institution administrators
            </h2>
            <p>
              License renewals, seat changes, billing, and institution-level configuration go to
              the same support address above — please mention your institution join code in the
              subject line.
            </p>
          </section>

          <section className="rounded-xl border border-amber-300/40 bg-amber-50/40 p-5">
            <div className="flex items-start gap-3 mb-2">
              <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
              <h2 className="font-display font-bold text-lg text-text-primary">
                Safeguarding and content concerns
              </h2>
            </div>
            <p>
              If you believe another user is in distress or danger, or has posted harmful content,
              please write to the support address above with &ldquo;Urgent — Safeguarding&rdquo; in
              the subject line. We take these reports seriously and triage them on the same day.
            </p>
          </section>

          <section>
            <h2 className="font-display font-bold text-lg text-text-primary mb-2">Registered office</h2>
            <p>
              Vidya AI, {REGISTERED_OFFICE}.
            </p>
            <p className="text-xs text-text-tertiary mt-2">
              [Owner note: replace the email addresses and registered office in{' '}
              <code className="font-mono">src/app/contact/page.tsx</code> before launch. Same file
              for both.]
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
