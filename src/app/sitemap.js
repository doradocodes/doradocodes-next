import { client } from '@/lib/sanity';

const siteUrl = 'https://doradocodes.com';

export default async function sitemap() {
    const projects = await client.fetch(
        `*[_type == "project"] { "slug": slug.current, _updatedAt }`
    );

    const staticRoutes = ['', '/work', '/art', '/about', '/cv', '/contact'].map(path => ({
        url: `${siteUrl}${path}`,
        lastModified: new Date(),
        changeFrequency: path === '' ? 'monthly' : 'monthly',
        priority: path === '' ? 1 : 0.8,
    }));

    const projectRoutes = projects.map(p => ({
        url: `${siteUrl}/project/${p.slug}`,
        lastModified: p._updatedAt ? new Date(p._updatedAt) : new Date(),
        changeFrequency: 'monthly',
        priority: 0.7,
    }));

    return [...staticRoutes, ...projectRoutes];
}
