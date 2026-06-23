import {Render, withContentValidation} from "@9gustin/react-notion-render";
import Image from "next/image";
import { getProjectBySlug } from '@/lib/notion';
import { getImageUrl } from "@/utils/notion";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import NotionBlocks from "@/components/NotionBlocks/NotionBlocks";

function getProperty(page, key, type) {
    const prop = page.properties?.[key];
    if (!prop) return null;
    switch (type) {
        case 'title': return prop.title?.[0]?.plain_text ?? null;
        case 'rich_text': return prop.rich_text?.[0]?.plain_text ?? null;
        case 'url': return prop.url ?? null;
        case 'files': {
            const f = prop.files?.[0];
            if (!f) return null;
            return f.type === 'external' ? f.external.url : f.file?.url ?? null;
        }
        default: return null;
    }
}

export default async function ProjectPage({ params }) {
    const { page, blocks } = await getProjectBySlug({ slug: params.slug });

    const name = getProperty(page, 'Name', 'title');
    const summary = getProperty(page, 'summary', 'rich_text');
    const link = getProperty(page, 'link', 'url');
    const github = getProperty(page, 'github', 'url');
    const imageUrl = getImageUrl(page);

    return <div className="page white-background">
        <div className="content">
            <Breadcrumb items={[
                { label: 'Dora Do', href: '/', icon: false },
                { label: 'Work', href: '/work', icon: true },
                { label: name, href: '#', icon: true },
            ]} />

            {imageUrl && (
                <Image
                    className="w-full max-w-[1000px] h-auto mx-auto overflow-hidden mb-8"
                    src={imageUrl}
                    alt={name}
                    width={1600}
                    height={1200}
                    sizes="50vw"
                    priority
                />
            )}

            {(link || github) && (
                <div className="flex justify-center gap-10 mb-10">
                    {link && <a href={link} target="_blank" rel="noopener noreferrer">View Project</a>}
                    {github && <a href={github} target="_blank" rel="noopener noreferrer">Github</a>}
                </div>
            )}

            <div className="mb-16 max-w-[1000px] mx-auto">
                <NotionBlocks blocks={blocks} />
            </div>
        </div>
    </div>;
}
