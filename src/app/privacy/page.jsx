import React from 'react';
import Link from 'next/link';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
    title: 'Privacy Policy',
    description: 'How Agora4 collects, uses and protects personal information from candidates, '
        + 'hiring companies and website visitors.',
    path: '/privacy',
});

// Facts Fin must confirm before this page is published. Each TODO renders
// visibly, so an unconfirmed value can't slip through unnoticed.
const DETAILS = Object.freeze({
    controller: 'Agora Group Limited',
    tradingName: 'Agora4',
    companyNumber: 'TODO: company number',
    registeredAddress: 'TODO: registered office address',
    privacyEmail: 'TODO: privacy contact email',
    applicationRetention: 'TODO: retention period, e.g. 24 months',
    lastUpdated: '8 December 2026',
});

const Section = ({ title, children }) => (
    <section className="mt-10">
        <h2 className="text-xl font-semibold text-white mb-3">{title}</h2>
        <div className="space-y-3">{children}</div>
    </section>
);

const PrivacyPage = () => (
    <main className="min-h-screen px-6 pt-32 pb-20">
        <article className="max-w-3xl mx-auto text-white leading-relaxed">
            <h1 className="text-3xl md:text-4xl font-bold text-white">Privacy Policy</h1>
            <p className="mt-2 text-sm text-white/80">Last updated {DETAILS.lastUpdated}</p>

            <p className="mt-6">
                This policy explains what personal information {DETAILS.tradingName} collects when you use
                this website, apply for a role or contact us about hiring, how we use it, and the choices
                you have.
            </p>

            <Section title="Who we are">
                <p>
                    {DETAILS.tradingName} is a recruitment consultancy for crypto, fintech and trading firms,
                    and is part of {DETAILS.controller} (company number {DETAILS.companyNumber}, registered
                    office {DETAILS.registeredAddress}). {DETAILS.controller} is the controller of the
                    personal information described here.
                </p>
                <p>
                    Contact us about privacy at <span className="font-semibold">{DETAILS.privacyEmail}</span>.
                </p>
            </Section>

            <Section title="If you apply for a role">
                <p>
                    When you apply through our job board we collect your name, email address, professional
                    profile link, the achievement you describe, your CV and the role you applied for. You
                    don&apos;t need an account to apply.
                </p>
                <p>
                    We use this to assess your application, contact you about it and, where you agree,
                    introduce you to the hiring company for that role. We rely on our legitimate interest in
                    providing recruitment services. We won&apos;t send your CV to a hiring company without your
                    agreement, and we never contact your current employer without your permission.
                </p>
                <p>
                    Please don&apos;t include sensitive information, such as health details or identity
                    documents, in your CV or answers.
                </p>
            </Section>

            <Section title="If you contact us about hiring">
                <p>
                    The enquiry form on our <Link href="/for-employers" className="underline hover:text-white">For
                    Employers</Link> page collects your name, work email, company and message. It is emailed to
                    our team so we can reply. It isn&apos;t stored in our website database and isn&apos;t
                    used for marketing unless you ask us to keep in touch.
                </p>
            </Section>

            <Section title="Website analytics">
                <p>
                    We want to know which pages are useful and where people get stuck, so we measure how the
                    site is used with PostHog (hosted in the EU) and Vercel Web Analytics.
                </p>
                <ul className="list-disc pl-6 space-y-2">
                    <li>
                        <strong>No analytics cookies.</strong> Neither tool stores
                        anything on your device, and we don&apos;t use them to identify you.
                    </li>
                    <li>
                        We record pages viewed, clicks and key steps such as viewing a job or submitting a
                        form, using only anonymous IDs and page addresses.
                    </li>
                    <li>
                        We may record anonymised sessions to see how pages behave. Everything you type into a
                        form is masked and never recorded.
                    </li>
                    <li>
                        Your name, email address, CV and messages are never sent to our analytics tools, and
                        IP addresses are not stored.
                    </li>
                </ul>
                <p>
                    We rely on our legitimate interest in running and improving the website.
                </p>
            </Section>

            <Section title="Who we share information with">
                <p>
                    We share candidate information with a hiring company only for a role you&apos;ve applied
                    for or agreed to be put forward for. We also use trusted providers to run the service:
                    Vercel (website hosting), Supabase (database and CV storage, hosted in the EU) and Resend
                    (email delivery). They process information only on our instructions.
                </p>
                <p>
                    We don&apos;t sell personal information. If information is accessed from outside the UK,
                    we use recognised safeguards such as UK adequacy regulations or approved contract terms.
                </p>
            </Section>

            <Section title="How long we keep it">
                <p>
                    We keep application information for {DETAILS.applicationRetention} after our last contact
                    with you, unless you ask us to delete it sooner or we need to keep a record to meet a
                    legal obligation. Company enquiries are kept only as long as needed to respond and manage
                    the relationship.
                </p>
            </Section>

            <Section title="Your rights">
                <p>
                    You can ask to see the information we hold about you, correct it, delete it, restrict or
                    object to how we use it, or receive a copy to take elsewhere. Email{' '}
                    <span className="font-semibold">{DETAILS.privacyEmail}</span>; you don&apos;t need to use any
                    particular wording. We normally reply within one month.
                </p>
                <p>
                    If you&apos;re unhappy with how we&apos;ve handled your information, please tell us. You can
                    also complain to the UK Information Commissioner&apos;s Office at{' '}
                    <a href="https://ico.org.uk/make-a-complaint/" className="underline hover:text-white" target="_blank" rel="noopener noreferrer">
                        ico.org.uk
                    </a>.
                </p>
            </Section>

            <Section title="Changes to this policy">
                <p>
                    We&apos;ll update this page when our practices change. The date at the top shows when it
                    was last revised.
                </p>
            </Section>
        </article>
    </main>
);

export default PrivacyPage;
