

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  compress: true,
  poweredByHeader: false,

  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
    minimumCacheTTL: 60 * 60 * 24 * 30, // 30 days
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",

    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.gstatic.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "tailwindui.com",
      },
      {
        protocol: "https",
        hostname: "www.facebook.com",
      },
      {
        protocol: "https",
        hostname: "studentservices.jntuh.ac.in",
      },
      {
        protocol: "https",
        hostname: "pagead2.googlesyndication.com",
      },
    ],
  },

  experimental: {
    optimizeCss: false,
    turbopackFileSystemCacheForBuild: false,
  },

  redirects: async () => [
    { source: '/cookie-policy', destination: '/cookies', permanent: true },
    { source: '/privacy-policy', destination: '/privacy', permanent: true },
    { source: '/engineering-specializations-2025', destination: '/btech-colleges-tg', permanent: true },
    { source: '/forgot-password', destination: '/', permanent: false },
    // Links on result cards shared before the page moved to a query param
    { source: '/consolidated-results/:htno', destination: '/consolidated-results?rollNumber=:htno', permanent: false },
    { source: '/login', destination: '/', permanent: false },
    { source: '/signup', destination: '/', permanent: false },
    // Capture "jntuh vercel" branded searches — keep as 301 so SEO credit flows
    { source: '/vercel', destination: '/jntuh-vercel', permanent: true },
    { source: '/jntuh-results-vercel', destination: '/jntuh-vercel', permanent: true },
    // Legacy URL patterns that may appear in GSC as 404s
    { source: '/result', destination: '/jntuh-results', permanent: true },
    { source: '/results', destination: '/results-hub', permanent: true },
    // Links our hub pages used to publish that never existed
    { source: '/help', destination: '/contact', permanent: true },
    { source: '/results/fast', destination: '/jntuh-results-checker-fast-server', permanent: true },
    { source: '/results/supply', destination: '/blog/jntuh-supplementary-exam-guide', permanent: true },
    { source: '/results/consolidated', destination: '/consolidated-results', permanent: true },
    { source: '/results/archive', destination: '/semester-wise-results', permanent: true },
    { source: '/backlogs', destination: '/check-backlogs', permanent: true },
    { source: '/percentage-to-cgpa', destination: '/percentage-to-cgpa-calculator', permanent: true },
    { source: '/btech-marks-percentage-calculator', destination: '/marks-percentage-calculator', permanent: true },
    { source: '/blog/how-to-calculate-cgpa', destination: '/blog/how-to-calculate-cgpa-in-jntuh', permanent: true },
    { source: '/blog/how-to-calculate-cgpa-jntuh', destination: '/blog/how-to-calculate-cgpa-in-jntuh', permanent: true },
    { source: '/blog/jntuh-grading-system', destination: '/blog/jntuh-grading-system-explained', permanent: true },
    { source: '/blog/r22-regulation-changes', destination: '/blog/jntuh-r22-regulation-complete-guide', permanent: true },
    { source: '/blog/supply-exam-tips', destination: '/blog/jntuh-supplementary-exam-guide', permanent: true },
    { source: '/blog/cgpa-percentage-formula', destination: '/blog/jntuh-cgpa-to-percentage-formula', permanent: true },
    { source: '/cgpa', destination: '/cgpa-calculator', permanent: true },
    { source: '/check-result', destination: '/jntuh-results', permanent: true },
    { source: '/semester-results', destination: '/jntuh-results', permanent: true },
    { source: '/previous-question-papers', destination: '/jntuh-previous-question-papers', permanent: true },
  ],

  headers: async () => {
    return [
      {
        source: "/service-worker.js",
        headers: [
          {
            key: "Service-Worker-Allowed",
            value: "/",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=0, must-revalidate",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-DNS-Prefetch-Control",
            value: "on",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "origin-when-cross-origin",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains; preload",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
      {
        source: "/fonts/(.*)",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },

    ];
  },

  webpack: (config, { buildId, dev, isServer, defaultLoaders, nextRuntime, webpack }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        punycode: false,
      };
    }
    return config;
  },


};

export default nextConfig;
