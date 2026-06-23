'use client';

import { useState, useEffect, useRef } from 'react';
import Link from "next/link";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import CanvasAnimation from "@/components/CanvasAnimation/CanvasAnimation";
import {NavArrowRight} from "iconoir-react";

function getImageUrl(project) {
    const files = project.properties?.imageUrl?.files;
    if (!files?.length) return null;
    const f = files[0];
    return f.type === 'external' ? f.external.url : f.file?.url ?? null;
}

function getName(project) {
    return project.properties?.Name?.title?.[0]?.plain_text ?? 'Untitled';
}

const FRAMES = Array.from({ length: 35 }, (_, i) =>
    `/assets/folder_animation/folder_animation_${String(i + 2).padStart(5, '0')}.png`
);

gsap.registerPlugin(useGSAP);

export default function ArtPage() {
    const pageRef = useRef(null);
    const loadingRef = useRef(null);
    const contentRef = useRef(null);

    const [projects, setProjects] = useState([]);
    const [hoverImage, setHoverImage] = useState(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const posRef = useRef({ x: 0, y: 0 });
    const rafRef = useRef(null);
    const imgElRef = useRef(null);

    useGSAP(() => {
        fetch('/api/work?type=art')
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch projects');
                return res.json();
            })
            .then(data => {
                setProjects(data);
                const urls = data.map(getImageUrl).filter(Boolean);
                const promises = urls.map(url => new Promise(resolve => {
                    const img = new Image();
                    img.onload = resolve;
                    img.onerror = resolve;
                    img.src = url;
                }));
                Promise.all(promises).then(loadContent);
            });
    }, { scope: pageRef });

    useEffect(() => {
        const onMouseMove = (e) => {
            posRef.current = { x: e.clientX, y: e.clientY };
            if (!rafRef.current) {
                rafRef.current = requestAnimationFrame(() => {
                    setMousePos({ ...posRef.current });
                    rafRef.current = null;
                });
            }
        };
        window.addEventListener('mousemove', onMouseMove);
        return () => window.removeEventListener('mousemove', onMouseMove);
    }, []);

    function loadContent() {
        loadingRef.current.classList.add('hidden');
        contentRef.current.classList.remove('hidden');
        setTimeout(() => {
            contentRef.current.classList.remove('opacity-0');
        }, 300);
    }

    return <div className="page" ref={pageRef}>
        <div ref={loadingRef} className="h-full flex items-center justify-center transition-all duration-300 ease-out">
            <div className="w-10 h-10 border-4 border-app-border border-t-font-dark rounded-full animate-spin" />
        </div>
        <div ref={contentRef} className="hidden opacity-0 transition-all ease-out duration-300">
            <div className="flex items-end gap-2 mb-6">
                <a href="/">
                    <h1 className="text-7xl font-medium">Dora Do</h1>
                </a>
                <NavArrowRight className="mb-3" width="3rem" height="3rem"/>
                <a href="/">
                    <CanvasAnimation frames={FRAMES} className="max-w-full w-[80px] h-auto cursor-pointer pb-1" fps={30} />
                </a>
                <h1 className="text-7xl">Art</h1>
            </div>

            <ul>
                {projects.map((project, i) => {
                    const imageUrl = getImageUrl(project);
                    const name = getName(project);
                    const slug = project.properties?.slug?.rich_text?.[0]?.plain_text ?? project.id;
                    return <li key={project.id ?? i}>
                        <Link
                            href={`/project/${slug}`}
                            onMouseEnter={() => imageUrl && setHoverImage(imageUrl)}
                            onMouseLeave={() => setHoverImage(null)}
                        >
                            <span
                                className="w-full block text-3xl md:text-5xl font-serif font-medium"
                                onMouseEnter={e => e.currentTarget.classList.add('redaction50')}
                                onMouseLeave={e => e.currentTarget.classList.remove('redaction50')}
                            >{name}</span>
                        </Link>
                    </li>;
                })}
            </ul>

            {hoverImage && (
                <img
                    ref={imgElRef}
                    src={hoverImage}
                    alt=""
                    className="fixed pointer-events-none w-[40vw] h-auto object-cover z-50"
                    style={{ left: mousePos.x, top: mousePos.y }}
                />
            )}
        </div>
    </div>;
}
