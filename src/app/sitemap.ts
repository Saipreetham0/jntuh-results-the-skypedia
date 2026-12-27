import { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';
import { getAllGuides } from '@/lib/content/guides';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.url;
  // Result pages have no lastModified: the build time would claim an update on every deploy.
  const contentDate = new Date('2026-04-09');
  const blogDate = new Date('2026-06-01');

  return [
    // ── Homepage ─────────────────────────────────────────────
    { url: baseUrl, changeFrequency: 'daily', priority: 1.0 },

    // ── Results pages  ─────
    { url: `${baseUrl}/jntuh-results-checker-fast-server`, changeFrequency: 'daily',  priority: 1.0 },
    { url: `${baseUrl}/jntuh-results`,                     changeFrequency: 'daily',  priority: 1.0 },
    { url: `${baseUrl}/jntuh-vercel`,                      changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/results-hub`,                       changeFrequency: 'daily',  priority: 0.9 },
    { url: `${baseUrl}/consolidated-results`,              changeFrequency: 'daily',  priority: 0.9 },
    { url: `${baseUrl}/semester-wise-results`,             changeFrequency: 'daily',  priority: 0.9 },
    { url: `${baseUrl}/check-backlogs`,                    changeFrequency: 'daily',  priority: 0.9 },
    { url: `${baseUrl}/mba-results`,                       changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/mtech-results`,                     changeFrequency: 'weekly', priority: 0.8 },

    // ── Calculators (static content) ──────────────────────────
    { url: `${baseUrl}/calculators`,                    lastModified: contentDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/cgpa-target-planner`,            lastModified: contentDate, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/cgpa-calculator`,                lastModified: contentDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/cgpa-percentage-converter`,      lastModified: contentDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/sgpa-to-cgpa-calculator`,        lastModified: contentDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/percentage-to-cgpa-calculator`,  lastModified: contentDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/marks-percentage-calculator`,    lastModified: contentDate, changeFrequency: 'weekly', priority: 0.8 },

    // ── Academic resources (static content) ───────────────────
    { url: `${baseUrl}/jntuh-previous-question-papers`, lastModified: contentDate, changeFrequency: 'weekly',  priority: 0.9 },
    { url: `${baseUrl}/syllabus`,                        lastModified: contentDate, changeFrequency: 'monthly', priority: 0.8 },
    ...(['cse', 'ece', 'eee', 'me', 'ce', 'it'] as const).map(branch => ({
      url: `${baseUrl}/syllabus/${branch}`,
      lastModified: contentDate,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${baseUrl}/calendar`,                        lastModified: contentDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/btech-colleges-tg`,               lastModified: contentDate, changeFrequency: 'monthly', priority: 0.7 },

    // ── Tools (static content) ────────────────────────────────
    { url: `${baseUrl}/grace-marks-eligibility`, lastModified: contentDate, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/class-toppers`,           lastModified: contentDate, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${baseUrl}/result-alerts`,           lastModified: contentDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/guides`,           lastModified: contentDate, changeFrequency: 'weekly',  priority: 0.8 },
    { url: `${baseUrl}/notifications`,    lastModified: contentDate, changeFrequency: 'weekly',  priority: 0.5 },

    // ── Content pages (static content) ───────────────────────
    { url: `${baseUrl}/faq`,      lastModified: contentDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${baseUrl}/about-us`, lastModified: contentDate, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/contact`,  lastModified: contentDate, changeFrequency: 'monthly', priority: 0.6 },

    // ── Legal pages (static content) ─────────────────────────
    { url: `${baseUrl}/privacy`,    lastModified: contentDate, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/terms`,      lastModified: contentDate, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/cookies`,    lastModified: contentDate, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/disclaimer`, lastModified: contentDate, changeFrequency: 'yearly', priority: 0.3 },

    // ── Blog index ────────────────────────────────────────────
    { url: `${baseUrl}/blog`, lastModified: blogDate, changeFrequency: 'weekly', priority: 0.8 },

    // ── Blog posts ────────────────────────────────────────────
    ...getAllGuides().map(guide => ({
      url: `${baseUrl}/blog/${guide.slug}`,
      lastModified: new Date(guide.updatedAt ?? guide.publishedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),

    // ── Programmatic: regulation × semester result pages ──────
    ...(['r22', 'r18'] as const).flatMap(reg =>
      (['1-1', '1-2', '2-1', '2-2', '3-1', '3-2', '4-1', '4-2'] as const).map(sem => ({
        url: `${baseUrl}/results/${reg}/${sem}`,
        changeFrequency: 'weekly' as const,
        priority: 0.8,
      }))
    ),
  ];
}
