'use client';

import { useEffect, useRef, useState } from 'react';
import Image from "next/image";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import SanityBlocks from "@/components/SanityBlocks/SanityBlocks";
import CanvasAnimation from "@/components/CanvasAnimation/CanvasAnimation";

function getSectionId(title) {
    return (title ?? '').toLowerCase().replace(/\s/g, '-');
}

const FRAMES = Array.from({ length: 35 }, (_, i) =>
    `/assets/folder_animation/folder_animation_${String(i + 2).padStart(5, '0')}.png`
);

export default function ProjectPageClient({ slug }) {
    const animRef = useRef(null);
    const pageRef = useRef(null);

    const [project, setProject] = useState(null);
    const [error, setError] = useState(null);
    const [loaded, setLoaded] = useState(false);
    const [loadingHidden, setLoadingHidden] = useState(false);
    const [contentVisible, setContentVisible] = useState(false);
    const [activeSection, setActiveSection] = useState(null);

    useEffect(() => {
        animRef.current?.start();
    }, []);

    useEffect(() => {
        fetch(`/api/project/${slug}`)
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch project');
                return res.json();
            })
            .then(data => {
                setProject(data);
                loadContent();
            })
            .catch(err => {
                console.error(err);
                setError(err);
                loadContent();
            });
    }, [slug]);

    function loadContent() {
        setLoaded(true);
        setTimeout(() => {
            setLoadingHidden(true);
            requestAnimationFrame(() => setContentVisible(true));
        }, 600);
    }

    useEffect(() => {
        if (!project?.sections?.length || !contentVisible) return;
        const root = pageRef.current;
        const observers = [];
        project.sections.forEach((section, i) => {
            if (!section.title) return;
            const el = document.getElementById(getSectionId(section.title));
            if (!el) return;
            const obs = new IntersectionObserver(
                ([entry]) => {
                    if (entry.isIntersecting) {
                        setActiveSection(i);
                        history.replaceState(null, '', `#${getSectionId(section.title)}`);
                    }
                },
                { root, rootMargin: '-20% 0px -70% 0px' }
            );
            obs.observe(el);
            observers.push(obs);
        });
        return () => observers.forEach(o => o.disconnect());
    }, [project, contentVisible]);

    return <div ref={pageRef} className="page white-background">
        <div
            className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] transition-all duration-[600ms] ease-in-out ${loaded ? 'opacity-0 blur-[10px]' : ''} ${loadingHidden ? 'hidden' : ''}`}
        >
            <CanvasAnimation ref={animRef} frames={FRAMES} className="w-full h-auto" fps={20} repeat />
        </div>

        <div className={`content transition-opacity ease-out duration-300 ${loadingHidden ? '' : 'hidden'} ${contentVisible ? '' : 'opacity-0'}`}>
            {error ? <p>There was an error loading this project.</p> : project && <>

                <Breadcrumb items={[
                    { label: 'Dora Do', href: '/', icon: true },
                    { label: project.type === 'art' ? 'Art' : 'Work', href: project.type === 'art' ? '/art' : '/work', icon: true },
                    { label: project.name, href: '#', icon: true },
                ]} />

                <div className="grid lg:grid-cols-[1fr_3fr] gap-4">
                    <div className="md:sticky top-4 self-start">
                        <h1 className="redaction35 text-2xl md:text-5xl leading-tight mb-6 cursor-default">{project.name}</h1>
                        {project.summary?.length > 0 && (
                            <div className="mb-8 max-w-[1000px] mx-auto">
                                <SanityBlocks content={project.summary} />
                            </div>
                        )}
                        {project.links?.length > 0 && (
                            <div className="flex flex-col gap-2 mb-8">
                                {project.links.map((link, i) => (
                                    <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="link">{link.label}</a>
                                ))}
                            </div>
                        )}
                        {project.tags?.length > 0 && (
                            <div className="flex gap-2 flex-wrap max-w-[1000px] mx-auto mb-8">
                                {project.tags.map(tag => (
                                    <span key={tag} className="text-xs uppercase tracking-widest border border-app-border px-2 py-1">{tag}</span>
                                ))}
                            </div>
                        )}
                        {project.sections?.some(s => s.title) && (
                            <nav className="mt-2 flex flex-col gap-1">
                                <h2 className="mb-1">Table of contents</h2>
                                {project.sections.map((section, i) =>
                                    section.title ? (
                                        <a
                                            key={i}
                                            href={`#${getSectionId(section.title)}`}
                                            className={`text-sm transition-opacity duration-150 ${activeSection === i ? 'opacity-100 font-medium' : 'opacity-50 hover:opacity-80'}`}
                                            onClick={e => {
                                                e.preventDefault();
                                                document.getElementById(getSectionId(section.title))?.scrollIntoView({ behavior: 'smooth' });
                                                history.replaceState(null, '', `#${getSectionId(section.title)}`);
                                            }}
                                        >
                                            {section.title}
                                        </a>
                                    ) : null
                                )}
                            </nav>
                        )}
                    </div>
                    <div className="mb-[100vh]">
                        {project.coverVideoUrl ? (
                            <video
                                className="w-full max-w-[1000px] h-auto mx-auto overflow-hidden mb-8 object-contain"
                                src={project.coverVideoUrl}
                                autoPlay
                                loop
                                muted
                                playsInline
                                controls
                            />
                        ) : project.imageUrl && (
                            <Image
                                className="w-full max-w-[1000px] h-auto mx-auto overflow-hidden mb-8 object-contain"
                                src={project.imageUrl}
                                alt={project.name}
                                width={project.imageWidth}
                                height={project.imageHeight}
                                sizes="50vw"
                                placeholder={project.imageLqip ? 'blur' : 'empty'}
                                blurDataURL={project.imageLqip ?? undefined}
                                priority
                            />
                        )}

                        <div className="mb-16 max-w-[1000px] mx-auto flex flex-col gap-10">
                            {project.sections?.map((section, i) => (
                                <div key={i} id={getSectionId(section.title)}>
                                    {section.title && <h2 className="text-3xl font-medium my-4 redaction10">{section.title}</h2>}
                                    <SanityBlocks content={section.content} columns={section.columns} />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </>}
        </div>
    </div>;
}
