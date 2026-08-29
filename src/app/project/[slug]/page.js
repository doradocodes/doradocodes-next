import { client, urlFor } from '@/lib/sanity';
import ProjectPageClient from './ProjectPageClient';

async function getProjectMeta(slug) {
    return client.fetch(
        `*[_type == "project" && slug.current == $slug][0] {
            name, type, tags,
            "imageUrl": image.asset->url,
            "summary": summary[0].children[0].text
        }`,
        { slug }
    );
}

export async function generateMetadata({ params }) {
    const { slug } = await params;
    const project = await getProjectMeta(slug);
    if (!project) return { title: "Project Not Found" };

    const description = project.summary
        ? project.summary.slice(0, 160)
        : `${project.name} — a project by Dora Do.`;

    return {
        title: project.name,
        description,
        keywords: project.tags ?? [],
        openGraph: {
            title: `${project.name} | Dora Do`,
            description,
            images: project.imageUrl
                ? [{ url: project.imageUrl, alt: project.name }]
                : undefined,
        },
        twitter: {
            card: "summary_large_image",
            title: `${project.name} | Dora Do`,
            description,
            images: project.imageUrl ? [project.imageUrl] : undefined,
        },
    };
}

export default async function ProjectPage({ params }) {
    const { slug } = await params;
    return <ProjectPageClient slug={slug} />;
}
