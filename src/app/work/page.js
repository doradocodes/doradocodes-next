'use client';

import {useEffect, useRef, useState} from 'react';
import CanvasAnimation from "@/components/CanvasAnimation/CanvasAnimation";
import Breadcrumb from "@/components/Breadcrumb/Breadcrumb";
import HoverableList from "@/components/HoverableList/HoverableList";

const FRAMES = Array.from({length: 35}, (_, i) =>
    `/assets/folder_animation/folder_animation_${String(i + 2).padStart(5, '0')}.png`
);

export default function ProjectsPage() {
    const pageRef = useRef(null);
    const animRef = useRef(null);

    const [projects, setProjects] = useState([]);
    const [error, setError] = useState(null);
    const [loaded, setLoaded] = useState(false);
    const [loadingHidden, setLoadingHidden] = useState(false);
    const [contentVisible, setContentVisible] = useState(false);

    useEffect(() => {
        fetch('/api/work?type=work')
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch projects');
                return res.json();
            })
            .then(data => {
                setProjects(data);
                const urls = data.map(p => p.imageUrl ?? null).filter(Boolean);
                const promises = urls.map(url => new Promise(resolve => {
                    const img = new Image();
                    img.onload = resolve;
                    img.onerror = resolve;
                    img.src = url;
                }));
                Promise.all(promises);
                loadContent();
            })
            .catch(error => {
                console.log(error);
                setError(error);
                setProjects([]);
                loadContent();
            });
    }, []);

    useEffect(() => {
        // start the loading canvas animation
        animRef.current?.start();
    }, []);

    function loadContent() {
        setLoaded(true);
        setTimeout(() => {
            setLoadingHidden(true);
            requestAnimationFrame(() => setContentVisible(true));
        }, 600);
    }

    return <div className="page" ref={pageRef}>
        {/* Loading canvas — fixed center */}
        <div
            className={`fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] transition-all duration-[600ms] ease-in-out ${loaded ? 'opacity-0 blur-[10px]' : ''} ${loadingHidden ? 'hidden' : ''}`}
        >
            <CanvasAnimation ref={animRef} frames={FRAMES} className="w-full h-auto" fps={20} repeat/>
        </div>

        <div
            className={`transition-opacity ease-out duration-300 ${loadingHidden ? '' : 'hidden'} ${contentVisible ? '' : 'opacity-0'}`}>
            <Breadcrumb items={[
                {label: 'Dora Do', href: '/', icon: true},
                {label: 'Work', href: '/work', icon: true},
            ]}/>

            {error ? <p>There was an error loading projects.</p> : (
                <HoverableList items={projects.map(p => ({
                    id: p.id,
                    href: `/project/${p.slug ?? p.id}`,
                    label: p.name ?? 'Untitled',
                    imageUrl: p.imageUrl ?? null,
                }))} />
            )}
        </div>
    </div>;
}
