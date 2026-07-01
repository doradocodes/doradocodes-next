import { client, urlFor } from '@/lib/sanity';

export async function GET(request, { params }) {
    try {
        const project = await client.fetch(
            `*[_type == "project" && slug.current == $slug][0] {
                _id, name, slug, type, image, summary, tags, links,
                sections[]{
                    title,
                    columns,
                    content[]{
                        ...,
                        file{ asset->{ url } }
                    }
                }
            }`,
            { slug: params.slug }
        );
        if (!project) return Response.json({ error: 'Not found' }, { status: 404 });
        return Response.json({
            id: project._id,
            name: project.name,
            slug: project.slug?.current,
            type: project.type,
            tags: project.tags || [],
            links: project.links || [],
            imageUrl: project.image ? urlFor(project.image).width(1600).height(1200).url() : null,
            summary: project.summary,
            sections: project.sections,
        });
    } catch (error) {
        console.error(error);
        return Response.json({ error: 'Failed to fetch project' }, { status: 500 });
    }
}
