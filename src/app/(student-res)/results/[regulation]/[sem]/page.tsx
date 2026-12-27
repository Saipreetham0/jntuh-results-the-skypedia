import { Metadata } from 'next';
import { generateMetadata as constructMetadata } from '@/lib/metadata';
import BreadcrumbSchema from '@/components/seo/BreadcrumbSchema';
import SemesterResultsClient from '@/components/results/SemesterResultsClient';
import Link from 'next/link';
import { MARKS_SCHEME, promotionRule } from '@/lib/regulations';
import FAQSectionDynamic from '@/components/seo/FAQSectionDynamic';

type Props = {
    params: Promise<{
        regulation: string;
        sem: string;
    }>;
};

// Map URL semantics to readable titles
const formatRegulation = (reg: string) => reg.toUpperCase();
const formatSemester = (sem: string) => `B.Tech ${sem.replace('-', '-')} Semester`;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { regulation, sem } = await params;
    const regTitle = formatRegulation(regulation);
    const semTitle = formatSemester(sem);

    return constructMetadata({
        title: `JNTUH B.Tech ${regTitle} ${sem} Results 2026`,
        description: `Check JNTUH ${regTitle} ${semTitle} results with your hall ticket number. See marks, grades and credits, plus the pass marks and promotion rule.`,
        path: `/results/${regulation}/${sem}`,
    });
}

// Anything not listed below is a 404
export const dynamicParams = false;

// Generate static params for common combinations to speed up initial requests (Optional but recommended)
export async function generateStaticParams() {
    const regulations = ['r22', 'r20', 'r18', 'r16', 'r15', 'r13'];
    const semesters = ['1-1', '1-2', '2-1', '2-2', '3-1', '3-2', '4-1', '4-2'];

    const params = [];

    for (const regulation of regulations) {
        for (const sem of semesters) {
            params.push({ regulation, sem });
        }
    }

    return params;
}

export default async function DynamicResultPage({ params }: Props) {
    const { regulation, sem } = await params;
    const regTitle = formatRegulation(regulation);
    const semTitle = formatSemester(sem);

    const scheme = MARKS_SCHEME[regulation];
    const promotion = promotionRule(regulation, sem);

    const faqs = [
        {
            question: `When were JNTUH ${regTitle} ${sem} Results released?`,
            answer: `JNTUH does not publish a fixed date. New releases for ${regTitle} ${sem} and other semesters are listed on our notifications page as they are announced.`
        },
        {
            question: `How to check JNTUH ${regTitle} ${sem} Results?`,
            answer: `Enter your 10-digit Hall Ticket Number in the search box above to view your ${regTitle} ${sem} marks, grades, and credits instantly.`
        },
        {
            question: `What is the pass mark for JNTUH ${regTitle}?`,
            answer: scheme
                ? `In ${regTitle} theory subjects you need ${scheme.pass}.`
                : `For ${regTitle}, a student must secure at least 35% marks in the external examination and 40% in total (Internal + External) to pass.`
        },
        {
            question: `How to calculate percentage from ${regTitle} SGPA/CGPA?`,
            answer: `For JNTUH ${regTitle}, the formula to convert CGPA to percentage is (CGPA - 0.5) * 10.`
        }
    ];

    return (
        <>
            <BreadcrumbSchema
                items={[
                    { name: 'Home', path: '/' },
                    { name: 'Results', path: '/jntuh-results' },
                    { name: `${regTitle} ${sem}`, path: `/results/${regulation}/${sem}` }
                ]}
            />
            <SemesterResultsClient
                title={`JNTUH ${regTitle} ${sem} Results`}
                description={`Check your Marks, Grades & Credits for ${regTitle} ${sem} Exams`}
                regulation={regulation}
                semester={sem}
            />
            <div className="bg-gray-50 dark:bg-gray-900 pb-12">
                <div className="container mx-auto px-4 max-w-4xl">
                    {scheme && promotion && (
                        <section className="mb-8 p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-300 space-y-3">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">After your {regTitle} {sem} results</h2>
                            <p><strong>Next step:</strong> {promotion}</p>
                            <p><strong>Marks:</strong> each theory subject has {scheme.split}. To pass you need {scheme.pass}.</p>
                            <p className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-blue-700 dark:text-blue-400">
                                <Link href="/notifications" className="underline">Latest result releases</Link>
                                <Link href="/check-backlogs" className="underline">Check backlogs</Link>
                                <Link href="/credit-eligibility-check" className="underline">Credit eligibility</Link>
                                <a href={scheme.source} target="_blank" rel="noopener noreferrer" className="underline">{regTitle} regulations (PDF)</a>
                            </p>
                        </section>
                    )}
                    <FAQSectionDynamic
                        faqs={faqs}
                        title={`Frequently Asked Questions about ${regTitle} ${sem}`}
                        description={`Common queries regarding JNTUH ${regTitle} ${sem} results, grading, and revaluation.`}
                    />
                </div>
            </div>
        </>
    );
}
