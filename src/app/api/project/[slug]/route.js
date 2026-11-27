import { client, urlFor } from '@/lib/sanity';

export async function GET(request, { params: paramsPromise }) {
    try {
        const { slug } = await paramsPromise;
        const project = await client.fetch(
            `*[_type == "project" && slug.current == $slug][0] {
                _id, name, slug, type,
                "image": image { asset->{ url, metadata { dimensions { width, height }, lqip } } },
                coverVideo{ file{ asset->{ url } }, url },
                summary, tags, links,
                sections[]{
                    title,
                    columns,
                    content[]{
                        ...,
                        file{ asset->{ url } }
                    }
                }
            }`,
            { slug }
        );
        if (!project) return Response.json({ error: 'Not found' }, { status: 404 });
        const coverVideoUrl = project.coverVideo?.file?.asset?.url || project.coverVideo?.url || null;
        return Response.json({
            id: project._id,
            name: project.name,
            slug: project.slug?.current,
            type: project.type,
            tags: project.tags || [],
            links: project.links || [],
            imageUrl: project.image ? urlFor(project.image).width(1600).url() : null,
            imageWidth: project.image?.asset?.metadata?.dimensions?.width ?? 1600,
            imageHeight: project.image?.asset?.metadata?.dimensions?.height ?? 900,
            imageLqip: project.image?.asset?.metadata?.lqip ?? null,
            coverVideoUrl,
            summary: project.summary,
            sections: project.sections,
        });
    } catch (error) {
        console.error(error);
        return Response.json({ error: 'Failed to fetch project' }, { status: 500 });
    }
}
