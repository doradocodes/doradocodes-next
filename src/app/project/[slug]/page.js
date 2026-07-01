'use client';

import { useEffect, useRef, useState } from 'react';
import Image from "next/image";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import SanityBlocks from "@/components/NotionBlocks/NotionBlocks";
import CanvasAnimation from "@/components/CanvasAnimation/CanvasAnimation";

const FRAMES = Array.from({ length: 35 }, (_, i) =>
    `/assets/folder_animation/folder_animation_${String(i + 2).padStart(5, '0')}.png`
);

export default function ProjectPage({ params }) {
    const animRef = useRef(null);

    const [project, setProject] = useState(null);
    const [error, setError] = useState(null);
    const [loaded, setLoaded] = useState(false);
    const [loadingHidden, setLoadingHidden] = useState(false);
    const [contentVisible, setContentVisible] = useState(false);

    useEffect(() => {
        animRef.current?.start();
    }, []);

    useEffect(() => {
        fetch(`/api/project/${params.slug}`)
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
    }, [params.slug]);

    function loadContent() {
        setLoaded(true);
        setTimeout(() => {
            setLoadingHidden(true);
            requestAnimationFrame(() => setContentVisible(true));
        }, 600);
    }

    return <div className="page white-background">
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
                    <div className="sticky">
                        <h1 className="redaction35 text-2xl md:text-5xl leading-tight mb-4 cursor-default">{project.name}</h1>
                        {project.links?.length > 0 && (
                            <div className="flex flex-col gap-4 mb-6">
                                {project.links.map((link, i) => (
                                    <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="link">{link.label}</a>
                                ))}
                            </div>
                        )}
                        {project.tags?.length > 0 && (
                            <div className="flex gap-2 flex-wrap mb-4 max-w-[1000px] mx-auto">
                                {project.tags.map(tag => (
                                    <span key={tag} className="text-xs uppercase tracking-widest border border-app-border px-2 py-1">{tag}</span>
                                ))}
                            </div>
                        )}
                    </div>
                    <div>
                        {project.imageUrl && (
                            <Image
                                className="w-full max-w-[1000px] h-auto mx-auto overflow-hidden mb-8"
                                src={project.imageUrl}
                                alt={project.name}
                                width={1600}
                                height={1200}
                                sizes="50vw"
                                priority
                            />
                        )}

                        {project.summary?.length > 0 && (
                            <div className="mb-8 max-w-[1000px] mx-auto">
                                <SanityBlocks content={project.summary} />
                            </div>
                        )}

                        <div className="mb-16 max-w-[1000px] mx-auto flex flex-col gap-10">
                            {project.sections?.map((section, i) => (
                                <div key={i}>
                                    {section.title && <h2 className="text-2xl font-medium mb-4">{section.title}</h2>}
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
