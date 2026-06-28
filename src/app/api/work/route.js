import { client, urlFor } from '@/lib/sanity';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const type = searchParams.get('type');

        const query = type
            ? `*[_type == "project" && type == $type] | order(_createdAt desc) { _id, name, slug, image }`
            : `*[_type == "project"] | order(_createdAt desc) { _id, name, slug, image }`;

        const results = await client.fetch(query, type ? { type } : {});

        const normalized = results.map(p => ({
            id: p._id,
            name: p.name,
            slug: p.slug?.current,
            imageUrl: p.image ? urlFor(p.image).width(800).url() : null,
        }));

        return Response.json(normalized);
    } catch (error) {
        console.error(error);
        return Response.json({ error: "Failed to fetch data" }, { status: 500 });
    }
}
