import { Client } from "@notionhq/client";

const WORK_DATABASE_ID = '2b345b47c8d4800481b4f58959a4cf0e';

const notion = new Client({
    auth: process.env.NOTION_TOKEN,
});

export async function getProjects({ type }) {
    let filter = {};
    if (type) {
        filter = {
            property: "type",
            select: { equals: type }
        }
    }
    const databaseResponse = await notion.databases.retrieve({
        database_id: WORK_DATABASE_ID,
    });
    const datasourceId = databaseResponse?.data_sources?.[0]?.id;
    const response = await notion.dataSources.query({
        data_source_id: datasourceId,
        filter,
    });
    return response.results;
}

export async function getProjectById(id) {
    const [page, blocks] = await Promise.all([
        notion.pages.retrieve({ page_id: id }),
        notion.blocks.children.list({ block_id: id, page_size: 100 }),
    ]);
    return { page, blocks: blocks.results };
}

export async function getProjectBySlug({ type, slug }) {
    const projects = await getProjects({ type });
    const match = projects.find(p =>
        p.properties?.slug?.rich_text?.[0]?.plain_text === slug
    );
    if (!match) throw new Error(`Project not found: ${slug}`);
    return getProjectById(match.id);
}
