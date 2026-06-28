'use client';

import { PortableText } from '@portabletext/react';
import { urlFor } from '@/lib/sanity';

const components = {
    block: {
        h1: ({ children }) => <h1 className="text-3xl">{children}</h1>,
        h2: ({ children }) => <h2 className="text-2xl">{children}</h2>,
        h3: ({ children }) => <h3 className="text-xl">{children}</h3>,
        blockquote: ({ children }) => <blockquote>{children}</blockquote>,
        normal: ({ children }) => <p>{children}</p>,
    },
    list: {
        bullet: ({ children }) => <ul className="list-disc">{children}</ul>,
        number: ({ children }) => <ol>{children}</ol>,
    },
    marks: {
        code: ({ children }) => <code>{children}</code>,
        strong: ({ children }) => <strong>{children}</strong>,
        em: ({ children }) => <em>{children}</em>,
        underline: ({ children }) => <u>{children}</u>,
        'strike-through': ({ children }) => <s>{children}</s>,
        link: ({ value, children }) => (
            <a href={value?.href} target="_blank" rel="noopener noreferrer">{children}</a>
        ),
    },
    types: {
        image: ({ value }) => (
            <img
                src={urlFor(value).width(800).url()}
                alt={value?.alt || ''}
                style={{ maxWidth: '100%' }}
                loading="lazy"
                decoding="async"
            />
        ),
        video: ({ value }) => {
            const url = value?.url;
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

export default function SanityBlocks({ content }) {
    if (!content?.length) return null;
    return (
        <div className="flex flex-col gap-2">
            <PortableText value={content} components={components} />
        </div>
    );
}
