import { Metadata } from 'next';

interface PageMetadata {
  title: string;
  description: string;
  keywords: string[];
  canonical?: string;
  ogImage?: string;
  noindex?: boolean;
}

export function generatePageMetadata({
  title,
  description,
  keywords,
  canonical,
  ogImage = 'https://jntuhresults.theskypedia.com/homepage.jpg',
  noindex = false,
}: PageMetadata): Metadata {
  const fullTitle = `${title} | JNTUH Results`;
  const baseUrl = 'https://jntuhresults.theskypedia.com';
  const canonicalUrl = canonical || baseUrl;

  return {
    title: { absolute: fullTitle },
    description,
    keywords: keywords.join(', '),

    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: 'JNTUH Results - TheSkypedia',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      locale: 'en_US',
      type: 'website',
    },

    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
      creator: '@theskypedia',
      site: '@theskypedia',
    },

    robots: {
      index: !noindex,
      follow: !noindex,
      nocache: false,
      googleBot: {
        index: !noindex,
        follow: !noindex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },

    alternates: {
      canonical: canonicalUrl,
    },

    other: {
      'theme-color': '#1C61E7',
    },
  };
}

// Specific metadata generators for calculator pages
export const calculatorMetadata = {
  cgpaCalculator: (): Metadata => generatePageMetadata({
    title: 'JNTUH CGPA Calculator (R22, R20, R18)',
    description: 'Free JNTUH CGPA calculator for R22, R20, R18 and R16. Enter your SGPA and credits to get your CGPA and percentage.',
    keywords: [
      'JNTUH CGPA Calculator',
      'CGPA Calculator JNTUH',
      'JNTUH CGPA Calculator Online',
      'Free JNTUH CGPA Calculator',
      'JNTU CGPA Calculator',
      'JNTUH R22 CGPA Calculator',
      'JNTUH R20 CGPA Calculator',
      'Calculate CGPA JNTUH',
      'JNTUH B.Tech CGPA',
      'Semester wise CGPA',
      'JNTUH Grade Calculator',
      'CGPA Calculator for JNTUH Students',
    ],
    canonical: 'https://jntuhresults.theskypedia.com/cgpa-calculator',
  }),

  cgpaToPercentage: (): Metadata => generatePageMetadata({
    title: 'JNTUH CGPA to Percentage Converter',
    description: 'Convert any JNTUH CGPA to a percentage with the official formula, (CGPA − 0.5) × 10. Free, for R22, R20 and R18.',
    keywords: [
      'CGPA to Percentage JNTUH',
      'JNTUH CGPA to Percentage',
      'CGPA to Percentage Calculator JNTUH',
      '6.76 CGPA to Percentage',
      '6.13 CGPA to Percentage',
      'JNTUH CGPA to Percentage Conversion Formula',
      'JNTUH CGPA to Percentage Conversion Certificate',
      'JNTUH CGPA to Percentage Converter',
      'CGPA Percentage Conversion',
      'JNTUH Grade to Percentage',
      'JNTUH R22 CGPA to Percentage',
      'CGPA to Percentage Conversion Formula',
    ],
    canonical: 'https://jntuhresults.theskypedia.com/cgpa-percentage-converter',
  }),

  percentageToCgpa: (): Metadata => generatePageMetadata({
    title: 'JNTUH Percentage to CGPA Calculator',
    description: 'Convert a percentage to CGPA for JNTUH R22, R20 and R18. See the result on a 10, 5 or 4 point scale, with the grade.',
    keywords: [
      'Percentage to CGPA Calculator JNTUH',
      'Percentage to CGPA JNTUH',
      'Convert Percentage to CGPA JNTUH',
      'JNTUH Percentage to CGPA',
      'Marks to CGPA Converter',
      'JNTUH Percentage Calculator',
      'Grade Conversion Calculator',
      'Percentage to Grade Point JNTUH',
      'CGPA from Percentage JNTUH',
      'JNTUH % to CGPA',
    ],
    canonical: 'https://jntuhresults.theskypedia.com/percentage-to-cgpa-calculator',
  }),

  sgpaToCgpa: (): Metadata => generatePageMetadata({
    title: 'JNTUH SGPA to CGPA Calculator',
    description: 'Convert SGPA to CGPA for JNTUH R22, R20 and R18. Enter the SGPA and credits for up to 8 semesters to get your weighted CGPA.',
    keywords: [
      'SGPA to CGPA Calculator JNTUH',
      'SGPA to CGPA JNTUH',
      'JNTUH SGPA Calculator',
      'Convert SGPA to CGPA',
      'JNTUH SGPA to CGPA Calculator R22',
      'Semester GPA to CGPA',
      'JNTUH SGPA Calculator R22',
      'SGPA CGPA Converter',
      'JNTUH Grade Calculator',
      'SGPA to CGPA Calculator with Credits',
    ],
    canonical: 'https://jntuhresults.theskypedia.com/sgpa-to-cgpa-calculator',
  }),

  marksPercentage: (): Metadata => generatePageMetadata({
    title: 'JNTUH Marks to Percentage Calculator',
    description: 'Work out your percentage and grade from the marks you obtained and the total marks. Free calculator for JNTUH B.Tech students.',
    keywords: [
      'Marks to Percentage Calculator JNTUH',
      'Marks Percentage Calculator',
      'JNTUH Marks Calculator',
      'Convert Marks to Percentage',
      'Calculate Percentage from Marks',
      'Exam Marks Percentage Calculator',
      'JNTUH Score Calculator',
      'Marks to Percentage',
      'Percentage from Marks Calculator',
      'B.Tech Marks Percentage',
      'Obtained Marks to Percentage',
    ],
    canonical: 'https://jntuhresults.theskypedia.com/marks-percentage-calculator',
  }),
};
