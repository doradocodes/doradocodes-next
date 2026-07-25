'use client'

import { useEffect, useRef, useState } from "react";
import CanvasAnimation from "@/components/CanvasAnimation/CanvasAnimation";
import clsx from "clsx";

const FRAMES = Array.from({ length: 35 }, (_, i) =>
    `/assets/folder_animation/folder_animation_${String(i + 2).padStart(5, '0')}.png`
);

const TOTAL = 3;

export default function Home() {
    const h1Ref = useRef(null);
    const loadedRef = useRef(0);
    const audioRef = useRef(null);
    const [ready, setReady] = useState(false);
    const [workVisible, setWorkVisible] = useState(false);
    const [artVisible, setArtVisible] = useState(false);
    const [cvVisible, setCvVisible] = useState(false);
    const [hoverTitle, setHoverTitle] = useState(false);

    useEffect(() => {
        audioRef.current = new Audio('/audio/switch_005.ogg');
        audioRef.current.preload = 'auto';
    }, []);

    const onLoad = () => {
        loadedRef.current += 1;
        if (loadedRef.current >= TOTAL) {
            setReady(true);
        }
    };

    function handleNav(e, href) {
        e.preventDefault();
        const audio = audioRef.current;
        if (!audio) { window.location.href = href; return; }
        audio.currentTime = 0;
        audio.onended = () => { window.location.href = href; };
        audio.play().catch(() => { window.location.href = href; });
    }

    return (
        <div className="w-full h-full flex flex-col justify-center items-center">
            <h1
                ref={h1Ref}
                className={clsx([
                    'text-7xl transition-all duration-1000 cursor-default select-none',
                    { 'opacity-0 blur-xl translate-y-4': !ready },
                    { 'opacity-100 blur-0 translate-y-0': ready },
                    { 'redaction35': !hoverTitle },
                    { 'redaction50': hoverTitle },
                ])}
                onMouseEnter={() => setHoverTitle(true)}
                onMouseLeave={() => setHoverTitle(false)}
            >Dora Do</h1>
            <p className={clsx([
                "max-w-xl py-4 text-center transition-all duration-1000 delay-200",
                { 'opacity-0 blur-xl translate-y-4': !ready },
                { 'opacity-100 blur-0 translate-y-0': ready },
            ])}>Full-stack software engineer, designer, educator, and artist. <br/> Rooted in education and thoughtful experiences.</p>
            <div className="w-full cursor-default select-none">
                <div className="gap-4 md:gap-10 flex justify-center items-center">
                    <a href="/work" onClick={(e) => handleNav(e, '/work')} className={`transition-all duration-700 ${workVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        <CanvasAnimation
                            frames={FRAMES}
                            className="transition-all duration-500 hover:rotate-3 max-w-full w-[150px] h-auto cursor-pointer"
                            fps={60}
                            onLoad={onLoad}
                            onReady={() => setWorkVisible(true)}
                            startDelay={1000}
                        />
                        <label className="text-center w-full block ">Work</label>
                    </a>
                    <a href="/art" onClick={(e) => handleNav(e, '/art')} className={`transition-all duration-700 ${artVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        <CanvasAnimation
                            frames={FRAMES}
                            className="transition-all duration-500 hover:-rotate-3 max-w-full w-[150px] h-auto cursor-pointer"
                            fps={60}
                            onLoad={onLoad}
                            onReady={() => setArtVisible(true)}
                            startDelay={1300}
                        />
                        <label className="text-center w-full block ">Art</label>
                    </a>
                    <a href="/cv" onClick={(e) => handleNav(e, '/cv')} className={`transition-all duration-700 ${cvVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                        <CanvasAnimation
                            frames={FRAMES}
                            className="transition-all duration-500 hover:rotate-3 max-w-full w-[150px] h-auto cursor-pointer"
                            fps={60}
                            onLoad={onLoad}
                            onReady={() => setCvVisible(true)}
                            startDelay={1600}
                        />
                        <label className="text-center w-full block ">CV</label>
                    </a>
                </div>
            </div>
        </div>
    );
}
