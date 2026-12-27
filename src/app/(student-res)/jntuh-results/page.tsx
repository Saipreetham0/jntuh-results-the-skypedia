import React from 'react';
import { Metadata } from 'next';
import { generateMetadata } from '@/lib/metadata';
import JntuhResultsClient from './JntuhResultsClient';

export const metadata: Metadata = generateMetadata({
    title: 'JNTUH Results 2026 - Check Your Semester Results Instantly',
    description: 'Check JNTUH B.Tech, M.Tech and B.Pharm semester results with your roll number. See internal marks, external marks, grades and credits.',
    path: '/jntuh-results'
});

export default function JntuhResultsLandingPage() {
    return <JntuhResultsClient />;
}
