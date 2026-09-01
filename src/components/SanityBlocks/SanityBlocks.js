'use client';

import { PortableText } from '@portabletext/react';
import { urlFor } from '@/lib/sanity';

const components = {
    block: {
        h1: ({ children }) => <h1 className="col-span-full text-3xl">{children}</h1>,
        h2: ({ children }) => <h2 className="col-span-full text-2xl">{children}</h2>,
        h3: ({ children }) => <h3 className="col-span-full text-xl">{children}</h3>,
        blockquote: ({ children }) => <blockquote className="col-span-full">{children}</blockquote>,
        normal: ({ children }) => <p className="col-span-full">{children}</p>,
    },
    list: {
        bullet: ({ children }) => <ul className="col-span-full list-disc [&>li]:mb-2 pl-[1em]">{children}</ul>,
        number: ({ children }) => <ol className="col-span-full list-decimal ml-[1em] [&>li]:mb-2">{children}</ol>,
    },
    marks: {
        code: ({ children }) => <code>{children}</code>,
        strong: ({ children }) => <strong>{children}</strong>,
        em: ({ children }) => <em>{children}</em>,
        underline: ({ children }) => <u>{children}</u>,
        'strike-through': ({ children }) => <s>{children}</s>,
        link: ({ value, children }) => (
            <a className="underline underline-offset-2" href={value?.href} target="_blank" rel="noopener noreferrer">{children}</a>
        ),
    },
    types: {
        image: ({ value }) => (
            <img
                src={urlFor(value)?.width(800)?.url()}
                alt={value?.alt || ''}
                style={{ maxWidth: '100%' }}
                loading="lazy"
                decoding="async"
            />
        ),
        video: ({ value }) => {
            const url = value?.file?.asset?.url || value?.url;
            if (!url) return null;
            const isEmbed = url.includes('youtube.com') || url.includes('youtu.be') || url.includes('vimeo.com');
            return isEmbed
                ? <iframe src={url} style={{ width: '100%', height: '500px', border: 'none' }} allowFullScreen title={value?.caption || ''} />
                : <video src={url} controls style={{ maxWidth: '100%' }} />;
        },
        iframe: ({ value }) => (
            <iframe
                src={value?.url}
                title={value?.title || ''}
                style={{ width: '100%', height: `${value?.height ?? 500}px`, border: 'none' }}
                allowFullScreen
            />
        ),
    },
};

const GRID_COLS = { 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4' };

export default function SanityBlocks({ content, columns = 1 }) {
    if (!content?.length) return null;
    const gridClass = columns > 1
        ? `grid md:${GRID_COLS[columns] ?? 'grid-cols-2'} gap-4`
        : 'flex flex-col gap-2';
    return (
        <div className={gridClass}>
            <PortableText value={content} components={components} />
        </div>
    );
}
