import styles from "./page.module.css";
import classNames from "classnames";
import NotionBlocks from "@/components/NotionBlocks/NotionBlocks";
import { getProjectBySlug } from '@/lib/notion';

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

function getHeadings(blocks) {
    return blocks.filter(b => b.type === 'heading_2' || b.type === 'heading_1')
        .map(b => {
            const rt = b[b.type].rich_text;
            return rt.map(t => t.plain_text).join('');
        });
}

export default async function ProjectPage({ params }) {
    const { page, blocks } = await getProjectBySlug(params.slug);

    const name = getProperty(page, 'Name', 'title');
    const summary = getProperty(page, 'summary', 'rich_text');
    const link = getProperty(page, 'link', 'url');
    const github = getProperty(page, 'github', 'url');
    const imageUrl = getProperty(page, 'imageUrl', 'files');
    const headings = getHeadings(blocks);

    return <div className="page white-background">
        <div className={classNames('content', styles.content)}>
            <div className={styles.columnWrapper}>
                <div className={styles.column}>
                    <h1 className={styles.projectTitle}>{name}</h1>
                    {(link || github) && (
                        <div className={styles.projectLinks}>
                            {link && <a href={link} target="_blank" rel="noopener noreferrer">View Project</a>}
                            {github && <a href={github} target="_blank" rel="noopener noreferrer">Github</a>}
                        </div>
                    )}
                    {summary && <p>{summary}</p>}
                </div>
                {imageUrl && (
                    <div className={styles.column}>
                        <img className={styles.projectImage} src={imageUrl} alt={name} />
                    </div>
                )}
            </div>

            {/*{headings.length > 0 && (*/}
            {/*    <section className={styles.tableOfContents}>*/}
            {/*        <h2 className={styles.sectionTitle}>Table of contents</h2>*/}
            {/*        {headings.map((heading, i) => (*/}
            {/*            <div key={i}>*/}
            {/*                <a href={`#${heading.toLowerCase().replace(/\s+/g, '-')}`}>{heading}</a>*/}
            {/*            </div>*/}
            {/*        ))}*/}
            {/*    </section>*/}
            {/*)}*/}

            <div className={styles.section}>
                <NotionBlocks blocks={blocks} />
            </div>
        </div>
    </div>;
}
