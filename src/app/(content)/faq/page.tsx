import type { Metadata } from 'next';
import { generateMetadata } from '@/lib/metadata';
import React from 'react';
import Link from "next/link";
import FAQSchema from "@/components/seo/FAQSchema";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { CardContent, CardHeader } from "@/components/ui/card";

export const metadata: Metadata = generateMetadata({
  title: 'JNTUH Results FAQ | Results, CGPA & Backlogs',
  description: 'Answers to the most common questions about JNTUH results, CGPA calculation, grading system, backlog checks, grace marks, and using TheSkypedia results portal.',
  path: '/faq',
});

// Types
interface FAQItem {
  id: string;
  question: string;
  answer: string;
  link?: { href: string; label: string };
}

// Plain text answers, so the page and the FAQ schema always match
const faqs: FAQItem[] = [
  {
    id: "consolidated-results",
    question: "What are consolidated results?",
    answer: "Consolidated results show your performance across all the semesters of your course in one place, including your overall CGPA.",
    link: { href: "/consolidated-results", label: "Check your consolidated results" },
  },
  {
    id: "sem-results",
    question: "What are semester results?",
    answer: "Semester results show your subject-wise marks, grades and credits for one semester, along with your SGPA.",
    link: { href: "/semester-wise-results", label: "View semester results" },
  },
  {
    id: "multiple-results",
    question: "Can I see results for my whole class?",
    answer: "Yes. Class Toppers shows the students in your batch with their CGPA ranking and a grade distribution chart.",
    link: { href: "/class-toppers", label: "View class results" },
  },
  {
    id: "benefits",
    question: "What are the benefits of using this website?",
    answer: "You can see all your results, backlogs and CGPA in one place with just your hall ticket number. It is free and needs no login.",
  },
  {
    id: "overall-backlogs",
    question: "Can I see my overall backlogs?",
    answer: "Yes. Enter your hall ticket number in the backlog checker to see every subject you still need to clear.",
    link: { href: "/check-backlogs", label: "Check your backlogs" },
  },
  {
    id: "overall-cgpa",
    question: "Can I see my overall CGPA?",
    answer: "Yes. Your overall CGPA is shown with your consolidated results. You can also work it out yourself with the CGPA calculator.",
    link: { href: "/cgpa-calculator", label: "Calculate your CGPA" },
  },
  {
    id: "check-result",
    question: "How can I check my JNTUH result?",
    answer: "Enter your 10-character hall ticket number on the results page. You will see your marks, grades and credits.",
    link: { href: "/jntuh-results", label: "Check your result" },
  },
  {
    id: "all-semester-results",
    question: "How can I check all my B.Tech semester results?",
    answer: "Open consolidated results and enter your hall ticket number. All your semesters are listed on one page.",
    link: { href: "/consolidated-results", label: "View all semester results" },
  },
  {
    id: "result-types",
    question: "What types of results can I view?",
    answer: "You can view consolidated results, single semester results, class results and backlogs.",
    link: { href: "/results-hub", label: "See all result pages" },
  },
  {
    id: "view-notifications",
    question: "How do I view notifications?",
    answer: "The notifications page lists the latest JNTUH result releases. You can filter them by degree and regulation.",
    link: { href: "/notifications", label: "View notifications" },
  },
  {
    id: "report-bug",
    question: "How do I report a problem?",
    answer: "Send us the details through the contact page, including the page you were on and what went wrong.",
    link: { href: "/contact", label: "Contact us" },
  },
  {
    id: "developers",
    question: "Who runs this website?",
    answer: "It is built and run by the TheSkypedia team. It is independent and not affiliated with JNTUH.",
    link: { href: "/about-us", label: "About us" },
  },
  {
    id: "consolidated-vs-single",
    question: "What is the difference between consolidated and single results?",
    answer: "Consolidated results show all your semesters. A single result shows one semester.",
  },
  {
    id: "credits-vs-backlogs",
    question: "What is the difference between credit eligibility and backlogs?",
    answer: "Credit eligibility tells you whether you have enough credits to be promoted to the next year. Backlogs are the individual subjects you have not passed yet.",
    link: { href: "/credit-eligibility-check", label: "Check credit eligibility" },
  },
];

const FAQPage = () => {
  const breadcrumbItems = [
    { name: "Home", path: "/" },
    { name: "FAQ", path: "/faq" },
  ];

  return (
    <div className="container mx-auto px-4 py-16">
      <BreadcrumbSchema items={breadcrumbItems} />
      <FAQSchema faqs={faqs.map(({ question, answer }) => ({ question, answer }))} />
      <div className="max-w-4xl mx-auto">
        <CardHeader className="text-center pb-6">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Frequently Asked Questions
          </h1>
          <p className="mt-2 text-base text-gray-600 dark:text-gray-300">
            Find answers to common questions about JNTUH results, grading system, SGPA/CGPA calculation, and portal tools.
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <h2 className="sr-only">All questions</h2>
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="text-left font-semibold">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-sm leading-relaxed">
                  <p>{faq.answer}</p>
                  {faq.link && (
                    <Link href={faq.link.href} className="inline-block mt-2 text-primary hover:underline">
                      {faq.link.label} →
                    </Link>
                  )}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="flex justify-center mt-8">
            <Button asChild>
              <Link href="https://theskypedia.com/telegram" target="_blank" rel="noopener noreferrer">
                Ask Questions on Telegram
              </Link>
            </Button>
          </div>
        </CardContent>
      </div>
    </div>
  );
};

export default FAQPage;