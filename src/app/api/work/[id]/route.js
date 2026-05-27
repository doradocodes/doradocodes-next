import { getProjectById } from '@/lib/notion';

export async function GET(request, { params }) {
    try {
        const data = await getProjectById(params.id);
        return new Response(JSON.stringify(data), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch (error) {
        console.log(error);
        return new Response(JSON.stringify({ error: "Failed to fetch project" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}
