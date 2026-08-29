const siteUrl = 'https://doradocodes.com';

export default function robots() {
    return {
        rules: { userAgent: '*', allow: '/', disallow: '/api/' },
        sitemap: `${siteUrl}/sitemap.xml`,
    };
}
