import { Client } from "@notionhq/client";

// Initializing a client
const notion = new Client({
    auth: process.env.NOTION_TOKEN,
});

export async function GET(request, { params }) {
    const pageId = params.id;
    try {
        const databaseResponse = await notion.blocks.children.list({
            block_id: pageId,
        });

        return new Response(JSON.stringify(databaseResponse.results), {
            status: 200,
            headers: { "Content-Type": "application/json" },
        });
    } catch(error) {
        console.log(error);
        return new Response(JSON.stringify({ error: "Failed to fetch data" }), {
            status: 500,
            headers: { "Content-Type": "application/json" },
        });
    }
}