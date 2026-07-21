'use client';

import { useEffect, useRef, useState } from 'react';
import Link from "next/link";
import CanvasAnimation from "@/components/CanvasAnimation/CanvasAnimation";
import { getImageUrl } from "@/utils/notion";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";

const FRAMES = Array.from({ length: 35 }, (_, i) =>
    `/assets/folder_animation/folder_animation_${String(i + 2).padStart(5, '0')}.png`
);

export default function ArtPage() {
    const pageRef = useRef(null);
    const animRef = useRef(null);

    const [projects, setProjects] = useState([]);
    const [error, setError] = useState(null);
    const [hoverImage, setHoverImage] = useState(null);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [loaded, setLoaded] = useState(false);
    const [loadingHidden, setLoadingHidden] = useState(false);
    const [contentVisible, setContentVisible] = useState(false);
    const posRef = useRef({ x: 0, y: 0 });
    const rafRef = useRef(null);
    const imgElRef = useRef(null);

    useEffect(() => {
        fetch('/api/work?type=art')
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch projects');
                return res.json();
            })
            .then(data => {
                setProjects(data);
                loadContent();
            })
            .catch(err => {
                console.error(err);
                setError(err);
                setProjects([]);
                loadContent();
            });
    }, []);

    useEffect(() => {
        animRef.current?.start();
    }, []);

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
        setLoaded(true);
        setTimeout(() => {
            setLoadingHidden(true);
            requestAnimationFrame(() => setContentVisible(true));
        }, 600);
    }

    return <div className="page" ref={pageRef}>
        <div
            className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] transition-all duration-[600ms] ease-in-out ${loaded ? 'opacity-0 blur-[10px]' : ''} ${loadingHidden ? 'hidden' : ''}`}
        >
            <CanvasAnimation ref={animRef} frames={FRAMES} className="w-full h-auto" fps={20} repeat />
        </div>

        <div
            className={`transition-opacity ease-out duration-300 ${loadingHidden ? '' : 'hidden'} ${contentVisible ? '' : 'opacity-0'}`}>
            <Breadcrumb items={[
                { label: 'Dora Do', href: '/', icon: true },
                { label: 'Art', href: '/art', icon: true },
            ]} />

            {error ? <p>There was an error loading projects.</p> : (
                <>
                    <ul>
                        {projects.map((project, i) => {
                            const imageUrl = getImageUrl(project);
                            const name = project.name ?? 'Untitled';
                            const slug = project.slug ?? project.id;
                            return <li key={project.id ?? i}>
                                <Link
                                    href={`/project/${slug}`}
                                    onMouseEnter={() => imageUrl && setHoverImage(imageUrl)}
                                    onMouseLeave={() => setHoverImage(null)}
                                >
                                    <span
                                        className="w-full block text-3xl md:text-5xl font-serif font-medium redaction10"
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
                            className="fixed pointer-events-none w-[30vw] rounded h-auto object-cover z-50"
                            style={{ left: mousePos.x, top: mousePos.y }}
                            decoding="async"
                            loading="eager"
                        />
                    )}
                </>
            )}
        </div>
    </div>;
}
