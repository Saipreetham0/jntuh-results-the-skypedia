import React from 'react';
import { Metadata } from 'next';
import { generateMetadata } from '@/lib/metadata';
import { ResponsiveAd } from '@/components/adsense';
import AD_SLOTS from '@/config/adSlots';
import ResultCheckerHero from '@/components/results/ResultCheckerHero';

export const metadata: Metadata = generateMetadata({
    title: 'JNTUH Results Fast Server - Check by Hall Ticket',
    description: 'A lightweight JNTUH results page for busy result days. Enter your hall ticket number to see B.Tech R22, R18 and R16 marks and grades.',
    path: '/jntuh-results-checker-fast-server'
});

export default function FastServerResultsPage() {
    return (
        <main className="bg-white dark:bg-gray-950 min-h-screen">
            {/* Checker Section */}
            <ResultCheckerHero title="JNTUH Results Fast Server" />

            {/* Ad Placements - Focused on Viewability */}
            <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
                <ResponsiveAd adSlot={AD_SLOTS.RESULTS.TOP_BANNER} />

                <div className="bg-gray-50 dark:bg-gray-900 p-8 rounded-3xl border border-gray-100 dark:border-gray-700">
                    <h2 className="text-xl font-bold mb-4">Quick Instructions</h2>
                    <ol className="list-decimal list-inside space-y-2 text-gray-600 dark:text-gray-400">
                        <li>Enter your 10-digit Hall Ticket Number (e.g., 21J21A0501).</li>
                        <li>Click on "Check Results" button.</li>
                        <li>Your semester-wise grades and SGPA will be displayed instantly.</li>
                        <li>If the server is slow, try clearing your browser cache and refresh.</li>
                    </ol>
                </div>

                <ResponsiveAd adSlot={AD_SLOTS.RESULTS.INLINE_1} />

                <ResponsiveAd adSlot={AD_SLOTS.RESULTS.BOTTOM_BANNER} format="auto" />
            </div>

        </main>
    );
}
