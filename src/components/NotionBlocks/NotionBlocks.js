'use client';

function RichText({ richText }) {
    if (!richText?.length) return null;
    return richText.map((t, i) => {
        let node = t.plain_text;
        if (t.annotations?.code) node = <code key={i}>{node}</code>;
        if (t.annotations?.bold) node = <strong key={i}>{node}</strong>;
        if (t.annotations?.italic) node = <em key={i}>{node}</em>;
        if (t.annotations?.strikethrough) node = <s key={i}>{node}</s>;
        if (t.annotations?.underline) node = <u key={i}>{node}</u>;
        if (t.href) node = <a key={i} href={t.href} target="_blank" rel="noopener noreferrer">{node}</a>;
        return <span key={i}>{node}</span>;
    });
}

export default function NotionBlocks({ blocks }) {
    if (!blocks?.length) return null;

    const rendered = [];
    let i = 0;

    while (i < blocks.length) {
        const block = blocks[i];

        if (block.type === 'bulleted_list_item') {
            const items = [];
            while (i < blocks.length && blocks[i].type === 'bulleted_list_item') {
                items.push(<li key={i}><RichText richText={blocks[i].bulleted_list_item.rich_text} /></li>);
                i++;
            }
            rendered.push(<ul key={`ul-${i}`} className="list-disc">{items}</ul>);
            continue;
        }

        if (block.type === 'numbered_list_item') {
            const items = [];
            while (i < blocks.length && blocks[i].type === 'numbered_list_item') {
                items.push(<li key={i}><RichText richText={blocks[i].numbered_list_item.rich_text} /></li>);
                i++;
            }
            rendered.push(<ol key={`ol-${i}`}>{items}</ol>);
            continue;
        }

        switch (block.type) {
            case 'paragraph':
                rendered.push(<p key={block.id}><RichText richText={block.paragraph.rich_text} /></p>);
                break;
            case 'heading_1': {
                const text = block.heading_1.rich_text.map(t => t.plain_text).join('');
                rendered.push(<h1 className="text-3xl" key={block.id} id={text.toLowerCase().replace(/\s+/g, '-')}><RichText richText={block.heading_1.rich_text} /></h1>);
                break;
            }
            case 'heading_2': {
                const text = block.heading_2.rich_text.map(t => t.plain_text).join('');
                rendered.push(<h2 className="text-2xl" key={block.id} id={text.toLowerCase().replace(/\s+/g, '-')}><RichText richText={block.heading_2.rich_text} /></h2>);
                break;
            }
            case 'heading_3': {
                const text = block.heading_3.rich_text.map(t => t.plain_text).join('');
                rendered.push(<h3 className="text-xl" key={block.id} id={text.toLowerCase().replace(/\s+/g, '-')}><RichText richText={block.heading_3.rich_text} /></h3>);
                break;
            }
            case 'code':
                rendered.push(
                    <pre key={block.id}>
                        <code>{block.code.rich_text.map(t => t.plain_text).join('')}</code>
                    </pre>
                );
                break;
            case 'image': {
                const src = block.image.type === 'external'
                    ? block.image.external.url
                    : block.image.file.url;
                const caption = block.image.caption?.map(t => t.plain_text).join('') || '';
                rendered.push(<img key={block.id} src={src} alt={caption} style={{ maxWidth: '100%' }} />);
                break;
            }
            case 'video': {
                const src = block.video.type === 'external'
                    ? block.video.external.url
                    : block.video.file?.url;
                if (src) rendered.push(<video key={block.id} src={src} controls style={{ maxWidth: '100%' }} />);
                break;
            }
            case 'embed':
                rendered.push(<iframe key={block.id} src={block.embed.url} style={{ width: '100%', height: '500px', border: 'none' }} />);
                break;
            case 'divider':
                rendered.push(<hr key={block.id} />);
                break;
            case 'quote':
                rendered.push(<blockquote key={block.id}><RichText richText={block.quote.rich_text} /></blockquote>);
                break;
            default:
                break;
        }

        i++;
    }

    return <div className="flex flex-col gap-2">{rendered}</div>;
}
